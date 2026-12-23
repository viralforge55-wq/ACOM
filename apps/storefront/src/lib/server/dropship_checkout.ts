import crypto from "node:crypto";
import { DROPSHIP_LAUNCH_CATALOG, type DropshipLaunchProduct } from "@/lib/dropship_catalog";

export { DROPSHIP_LAUNCH_CATALOG, type DropshipLaunchProduct };

export type OrderLineItem = {
  product: DropshipLaunchProduct;
  quantity: number;
  lineTotalInr: number;
};

export type OrderInput = {
  productSlug: string;
  quantity: number;
  items: Array<{ productSlug: string; quantity: number }>;
  paymentMethod: "PREPAID_RAZORPAY";
  customerName: string;
  phone: string;
  email: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
};

export type ValidatedOrder =
  | {
      ok: true;
      data: OrderInput;
      product: DropshipLaunchProduct;
      lineItems: OrderLineItem[];
      shippingInr: number;
      totalInr: number;
      orderId: string;
    }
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

export function resolveOrderLineItems(
  rawItems: Array<{ productSlug: string; quantity: number }>,
): { ok: true; lineItems: OrderLineItem[]; shippingInr: number; totalInr: number } | { ok: false; message: string } {
  if (!rawItems.length || rawItems.length > 10) {
    return { ok: false, message: "Add at least one product to your bag." };
  }
  const merged = new Map<string, number>();
  for (const entry of rawItems) {
    const slug = String(entry.productSlug ?? "").trim().toLowerCase();
    const qty = Number(entry.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 5) {
      return { ok: false, message: "Quantity must be between 1 and 5 per item." };
    }
    const product = findDropshipProduct(slug);
    if (!product || !product.inStock) {
      return { ok: false, message: "One or more selected products are unavailable." };
    }
    merged.set(slug, Math.min(5, (merged.get(slug) ?? 0) + qty));
  }

  const lineItems: OrderLineItem[] = [];
  let subtotal = 0;
  let maxShipping = 0;
  for (const [slug, quantity] of merged.entries()) {
    const product = findDropshipProduct(slug)!;
    const lineTotalInr = product.priceInr * quantity;
    subtotal += lineTotalInr;
    if (product.shippingInr > maxShipping) maxShipping = product.shippingInr;
    lineItems.push({ product, quantity, lineTotalInr });
  }
  return { ok: true, lineItems, shippingInr: maxShipping, totalInr: subtotal + maxShipping };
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

  // Support both multi-item `items: [...]` and legacy single `{ productSlug, quantity }`
  let requestedItems: Array<{ productSlug: string; quantity: number }> = [];
  if (Array.isArray(obj.items) && obj.items.length > 0) {
    requestedItems = obj.items.map((it) => {
      const rec = (it && typeof it === "object" ? it : {}) as Record<string, unknown>;
      return { productSlug: String(rec.productSlug ?? ""), quantity: Number(rec.quantity) };
    });
  } else if (obj.productSlug) {
    requestedItems = [{ productSlug: String(obj.productSlug ?? ""), quantity: Number(obj.quantity) }];
  } else {
    return { ok: false, message: "Add at least one product to your bag.", fields: ["items"] };
  }

  const resolved = resolveOrderLineItems(requestedItems);
  if (!resolved.ok) {
    return { ok: false, message: resolved.message, fields: ["items"] };
  }

  const paymentMethod = String(obj.paymentMethod ?? "PREPAID_RAZORPAY").trim().toUpperCase();
  if (paymentMethod !== "PREPAID_RAZORPAY") {
    return {
      ok: false,
      message: "Prepaid online payment (UPI / Card / Net Banking) is required for all orders.",
      fields: ["paymentMethod"],
    };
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

  const primary = resolved.lineItems[0];
  return {
    ok: true,
    product: primary.product,
    lineItems: resolved.lineItems,
    shippingInr: resolved.shippingInr,
    totalInr: resolved.totalInr,
    orderId: generateOrderId(),
    data: {
      productSlug: primary.product.slug,
      quantity: primary.quantity,
      items: resolved.lineItems.map((l) => ({
        productSlug: l.product.slug,
        quantity: l.quantity,
      })),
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
  productTitle?: string;
  quantity?: number;
  itemsSummary?: string;
  totalInr: number;
  paymentLabel: string;
  customerName: string;
  city: string;
  pincode: string;
}): string {
  const num = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const itemsLine = params.itemsSummary
    ? `Items: ${params.itemsSummary}`
    : `Item: ${params.productTitle ?? ""} x ${params.quantity ?? 1}`;
  const text = [
    `Hi ACOM! Confirming my order:`,
    `Order ID: ${params.orderId}`,
    itemsLine,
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
