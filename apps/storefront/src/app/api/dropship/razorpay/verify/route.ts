import { NextRequest, NextResponse } from "next/server";
import { sameOrigin, failure } from "@/lib/server/checkout_proxy";
import {
  buildWhatsappConfirmUrl,
  findDropshipProduct,
  logOrderToGoogleSheets,
  verifyRazorpaySignature,
} from "@/lib/server/dropship_checkout";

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
  const productSlug = String(body.productSlug ?? "").trim();
  const quantity = Math.max(1, Math.min(5, Number(body.quantity) || 1));
  const customerName = String(body.customerName ?? "").trim();
  const city = String(body.city ?? "").trim();
  const pincode = String(body.pincode ?? "").trim();

  if (!verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, signature, keySecret)) {
    return NextResponse.json(
      { ok: false, error: { code: "INVALID_SIGNATURE", message: "Payment signature verification failed.", details: {} } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const product = findDropshipProduct(productSlug);
  const totalInr = product ? product.priceInr * quantity : 0;

  await logOrderToGoogleSheets({
    event: "payment.verified",
    order_id: orderId,
    razorpay_order_id: razorpayOrderId,
    razorpay_payment_id: razorpayPaymentId,
    status: "PAID",
    payment_method: "PREPAID_RAZORPAY",
    total_inr: totalInr,
  });

  const whatsappUrl = buildWhatsappConfirmUrl({
    orderId,
    productTitle: product?.title ?? productSlug,
    quantity,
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
