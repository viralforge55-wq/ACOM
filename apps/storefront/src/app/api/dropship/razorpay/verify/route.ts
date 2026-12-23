import { NextRequest, NextResponse } from "next/server";
import { sameOrigin, failure } from "@/lib/server/checkout_proxy";
import {
  buildWhatsappConfirmUrl,
  logOrderToGoogleSheets,
  resolveOrderLineItems,
  verifyRazorpaySignature,
} from "@/lib/server/dropship_checkout";
import { markOrderPaidInSupabase } from "@/lib/server/supabase_orders";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "Same-origin request required.");

  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keySecret) {
    return NextResponse.json(
      { ok: false, error: { code: "RAZORPAY_NOT_CONFIGURED", message: "Payment verification unavailable.", details: {} } },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return failure(400, "Invalid JSON payload.");
  }

  const orderId = String(body.orderId ?? "").trim();
  const razorpayOrderId = String(body.razorpay_order_id ?? "").trim();
  const razorpayPaymentId = String(body.razorpay_payment_id ?? "").trim();
  const signature = String(body.razorpay_signature ?? "").trim();
  const customerName = String(body.customerName ?? "").trim();
  const city = String(body.city ?? "").trim();
  const pincode = String(body.pincode ?? "").trim();

  if (!verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, signature, keySecret)) {
    return NextResponse.json(
      { ok: false, error: { code: "INVALID_SIGNATURE", message: "Payment signature verification failed.", details: {} } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const rawItems = Array.isArray(body.items) && body.items.length > 0
    ? body.items.map((it) => {
        const rec = (it && typeof it === "object" ? it : {}) as Record<string, unknown>;
        return { productSlug: String(rec.productSlug ?? ""), quantity: Number(rec.quantity) || 1 };
      })
    : [{ productSlug: String(body.productSlug ?? "").trim(), quantity: Math.max(1, Math.min(5, Number(body.quantity) || 1)) }];

  const resolved = resolveOrderLineItems(rawItems);
  const totalInr = resolved.ok ? resolved.totalInr : 0;
  const itemsSummary = resolved.ok
    ? resolved.lineItems.map((l) => `${l.product.title} x ${l.quantity}`).join(" | ")
    : String(body.productSlug ?? "");

  await Promise.all([
    logOrderToGoogleSheets({
      event: "payment.verified",
      order_id: orderId,
      razorpay_order_id: razorpayOrderId,
      razorpay_payment_id: razorpayPaymentId,
      status: "PAID",
      payment_method: "PREPAID_RAZORPAY",
      total_inr: totalInr,
    }),
    markOrderPaidInSupabase({
      orderId,
      razorpayOrderId,
      razorpayPaymentId,
    }),
  ]);

  const whatsappUrl = buildWhatsappConfirmUrl({
    orderId,
    itemsSummary,
    totalInr,
    paymentLabel: `PAID (${razorpayPaymentId})`,
    customerName,
    city,
    pincode,
  });

  return NextResponse.json(
    { ok: true, data: { orderId, status: "PAID", paymentId: razorpayPaymentId, whatsappUrl } },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
