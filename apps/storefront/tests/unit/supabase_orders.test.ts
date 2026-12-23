import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validateDropshipOrder } from "../../src/lib/server/dropship_checkout";
import { buildOrderRecord, extractBearerToken } from "../../src/lib/server/supabase_orders";

describe("supabase orders helpers", () => {
  it("extracts bearer token strictly", () => {
    assert.equal(extractBearerToken(null), null);
    assert.equal(extractBearerToken(""), null);
    assert.equal(extractBearerToken("Basic abcdefghijklmnop"), null);
    assert.equal(extractBearerToken("Bearer short"), null);
    assert.equal(
      extractBearerToken("Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test"),
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test",
    );
  });

  it("builds server-authoritative order row for authenticated and guest orders", () => {
    const validated = validateDropshipOrder({
      items: [
        { productSlug: "electric-neck-pulse-massager-3in1", quantity: 1 },
        { productSlug: "portable-mini-car-vacuum-cleaner", quantity: 1 },
      ],
      paymentMethod: "PREPAID_RAZORPAY",
      customerName: "Prem Kumar",
      phone: "9876543210",
      email: "prem@example.com",
      addressLine1: "123 MG Road",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    });

    assert.equal(validated.ok, true);
    if (!validated.ok) return;

    const guestRow = buildOrderRecord({
      orderId: validated.orderId,
      userId: null,
      status: "PendingPayment",
      data: validated.data,
      lineItems: validated.lineItems,
      shippingInr: validated.shippingInr,
      totalInr: validated.totalInr,
    });

    assert.equal(guestRow.user_id, null);
    assert.equal(guestRow.items.length, 2);
    assert.equal(guestRow.subtotal_inr, validated.totalInr - validated.shippingInr);
    assert.equal(guestRow.shipping_inr, 60);
    assert.equal(guestRow.total_inr, 1758);
    assert.equal(guestRow.email, "prem@example.com");

    const userRow = buildOrderRecord({
      orderId: validated.orderId,
      userId: "11111111-2222-3333-4444-555555555555",
      status: "PendingPayment",
      data: validated.data,
      lineItems: validated.lineItems,
      shippingInr: validated.shippingInr,
      totalInr: validated.totalInr,
      razorpayOrderId: "order_Test123",
    });

    assert.equal(userRow.user_id, "11111111-2222-3333-4444-555555555555");
    assert.equal(userRow.status, "PendingPayment");
    assert.equal(userRow.razorpay_order_id, "order_Test123");
  });
});
