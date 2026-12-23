import { NextRequest, NextResponse } from "next/server";
import { sameOrigin, failure } from "@/lib/server/checkout_proxy";
import {
  buildWhatsappConfirmUrl,
  logOrderToGoogleSheets,
  validateDropshipOrder,
} from "@/lib/server/dropship_checkout";
import {
  buildOrderRecord,
  resolveAuthenticatedUser,
  saveOrderToSupabase,
} from "@/lib/server/supabase_orders";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "Same-origin request required.");

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return failure(400, "Invalid JSON payload.");
  }

  const parsed = validateDropshipOrder(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: { code: "VALIDATION_ERROR", message: parsed.message, details: { fields: parsed.fields } } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const { data, product, lineItems, shippingInr, totalInr, orderId } = parsed;
  const itemsSummary = lineItems.map((l) => `${l.product.title} x ${l.quantity}`).join(" | ");
  const totalQty = lineItems.reduce((sum, l) => sum + l.quantity, 0);
  const verifiedAuth = await resolveAuthenticatedUser(request.headers.get("authorization"));

  if (data.paymentMethod === "COD") {
    const orderRecord = buildOrderRecord({
      orderId,
      userId: verifiedAuth?.userId ?? null,
      status: "Pending COD Confirm",
      data,
      lineItems,
      shippingInr,
      totalInr,
    });

    const [sheetLogged, supabaseSaved] = await Promise.all([
      logOrderToGoogleSheets({
        event: "order.created",
        order_id: orderId,
        status: "Pending COD Confirm",
        payment_method: "COD",
        product_slug: lineItems.map((l) => l.product.slug).join(", "),
        product_title: itemsSummary,
        quantity: totalQty,
        total_inr: totalInr,
        customer_name: data.customerName,
        phone: data.phone,
        email: data.email,
        address: `${data.addressLine1}, ${data.city}, ${data.state} - ${data.pincode}`,
      }),
      saveOrderToSupabase(orderRecord, verifiedAuth?.token),
    ]);

    const whatsappUrl = buildWhatsappConfirmUrl({
      orderId,
      itemsSummary,
      totalInr,
      paymentLabel: "COD",
      customerName: data.customerName,
      city: data.city,
      pincode: data.pincode,
    });

    return NextResponse.json(
      {
        ok: true,
        data: {
          orderId,
          status: "Pending COD Confirm",
          totalInr,
          paymentMethod: "COD",
          sheetLogged,
          supabaseSaved,
          whatsappUrl,
        },
      },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  }

  // PREPAID_RAZORPAY (fail-closed if Razorpay env keys are not configured)
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "RAZORPAY_NOT_CONFIGURED",
          message: "Online payment is temporarily unavailable. Please choose Cash on Delivery.",
          details: {},
        },
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const rzpResp = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: totalInr * 100,
        currency: "INR",
        receipt: orderId,
        notes: { product_slug: product.slug, items_count: String(lineItems.length), qty: String(totalQty) },
      }),
      cache: "no-store",
    });

    if (!rzpResp.ok) {
      return NextResponse.json(
        { ok: false, error: { code: "PAYMENT_GATEWAY_ERROR", message: "Could not start payment. Try COD or retry.", details: {} } },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const rzpOrder = (await rzpResp.json()) as { id: string; amount: number; currency: string };
    const orderRecord = buildOrderRecord({
      orderId,
      userId: verifiedAuth?.userId ?? null,
      status: "PendingPayment",
      data,
      lineItems,
      shippingInr,
      totalInr,
      razorpayOrderId: rzpOrder.id,
    });

    const [, supabaseSaved] = await Promise.all([
      logOrderToGoogleSheets({
        event: "order.created",
        order_id: orderId,
        razorpay_order_id: rzpOrder.id,
        status: "PendingPayment",
        payment_method: "PREPAID_RAZORPAY",
        product_slug: lineItems.map((l) => l.product.slug).join(", "),
        product_title: itemsSummary,
        quantity: totalQty,
        total_inr: totalInr,
        customer_name: data.customerName,
        phone: data.phone,
        email: data.email,
        address: `${data.addressLine1}, ${data.city}, ${data.state} - ${data.pincode}`,
      }),
      saveOrderToSupabase(orderRecord, verifiedAuth?.token),
    ]);

    return NextResponse.json(
      {
        ok: true,
        data: {
          orderId,
          status: "PendingPayment",
          paymentMethod: "PREPAID_RAZORPAY",
          totalInr,
          supabaseSaved,
          razorpay: {
            keyId,
            orderId: rzpOrder.id,
            amountPaise: rzpOrder.amount,
            currency: rzpOrder.currency,
          },
        },
      },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: { code: "PAYMENT_GATEWAY_ERROR", message: "Payment service unavailable.", details: {} } },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
