import crypto from "node:crypto";
import { DROPSHIP_LAUNCH_CATALOG, type DropshipLaunchProduct } from "@/lib/dropship_catalog";

export { DROPSHIP_LAUNCH_CATALOG, type DropshipLaunchProduct };

export type OrderInput = {
  productSlug: string;
  quantity: number;
  paymentMethod: "COD" | "PREPAID_RAZORPAY";
  customerName: string;
  phone: string;
  email: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
};

export type ValidatedOrder =
  | { ok: true; data: OrderInput; product: DropshipLaunchProduct; totalInr: number; orderId: string }
  | { ok: false; message: string; fields: string[] };

const PHONE_RE = /^[6-9][0-9]{9}$/;
const PINCODE_RE = /^[1-9][0-9]{5}$/;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function findDropshipProduct(slug: string): DropshipLaunchProduct | undefined {
  const clean = (slug || "").trim().toLowerCase();
  return DROPSHIP_LAUNCH_CATALOG.find((p) => p.slug === clean);
}

export function generateOrderId(): string {
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `ACOM-${stamp}-${rand}`;
}

export function validateDropshipOrder(raw: unknown): ValidatedOrder {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, message: "Invalid order request body.", fields: [] };
  }
  const obj = raw as Record<string, unknown>;

  // Reject any client-supplied pricing or status tampering.
  const forbidden = ["price", "unit_price", "total", "amount", "discount", "status"].filter(
    (k) => k in obj,
  );
  if (forbidden.length > 0) {
    return { ok: false, message: "Pricing fields cannot be supplied by client.", fields: forbidden };
  }

  const productSlug = String(obj.productSlug ?? "").trim().toLowerCase();
  const product = findDropshipProduct(productSlug);
  if (!product || !product.inStock) {
    return { ok: false, message: "Selected product is unavailable.", fields: ["productSlug"] };
  }

  const qty = Number(obj.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 5) {
    return { ok: false, message: "Quantity must be between 1 and 5.", fields: ["quantity"] };
  }

  const paymentMethod = String(obj.paymentMethod ?? "").trim().toUpperCase();
  if (paymentMethod !== "COD" && paymentMethod !== "PREPAID_RAZORPAY") {
    return { ok: false, message: "Choose COD or Prepaid (Razorpay).", fields: ["paymentMethod"] };
  }

  const customerName = String(obj.customerName ?? "").trim();
  const phone = String(obj.phone ?? "").replace(/\D/g, "").slice(-10);
  const email = String(obj.email ?? "").trim().toLowerCase();
  const addressLine1 = String(obj.addressLine1 ?? "").trim();
  const city = String(obj.city ?? "").trim();
  const state = String(obj.state ?? "").trim();
  const pincode = String(obj.pincode ?? "").trim();

  if (customerName.length < 2 || customerName.length > 100) {
    return { ok: false, message: "Enter a valid full name.", fields: ["customerName"] };
  }
  if (!PHONE_RE.test(phone)) {
    return { ok: false, message: "Enter a valid 10-digit Indian mobile number.", fields: ["phone"] };
  }
  if (email && !EMAIL_RE.test(email)) {
    return { ok: false, message: "Enter a valid email address.", fields: ["email"] };
  }
  if (addressLine1.length < 6 || !city || !state) {
    return { ok: false, message: "Complete delivery address, city, and state.", fields: ["addressLine1"] };
  }
  if (!PINCODE_RE.test(pincode)) {
    return { ok: false, message: "Enter a valid 6-digit Indian PIN code.", fields: ["pincode"] };
  }

  const totalInr = product.priceInr * qty + product.shippingInr;
  return {
    ok: true,
    product,
    totalInr,
    orderId: generateOrderId(),
    data: {
      productSlug: product.slug,
      quantity: qty,
      paymentMethod,
      customerName,
      phone,
      email,
      addressLine1,
      city,
      state,
      pincode,
    },
  };
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  signature: string,
  secret: string,
): boolean {
  if (!razorpayOrderId || !razorpayPaymentId || !signature || !secret) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature.trim().toLowerCase(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function buildWhatsappConfirmUrl(params: {
  orderId: string;
  productTitle: string;
  quantity: number;
  totalInr: number;
  paymentLabel: string;
  customerName: string;
  city: string;
  pincode: string;
}): string {
  const num = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const text = [
    `Hi ACOM! Confirming my order:`,
    `Order ID: ${params.orderId}`,
    `Item: ${params.productTitle} x ${params.quantity}`,
    `Total: ₹${params.totalInr} (${params.paymentLabel})`,
    `Name: ${params.customerName}, ${params.city} - ${params.pincode}`,
  ].join("\n");
  const encoded = encodeURIComponent(text);
  return num ? `https://wa.me/${num}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export async function logOrderToGoogleSheets(payload: Record<string, unknown>): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;
  try {
    const resp = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, timestamp: new Date().toISOString() }),
      cache: "no-store",
    });
    return resp.ok;
  } catch {
    return false;
  }
}
