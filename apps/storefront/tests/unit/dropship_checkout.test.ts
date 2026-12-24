import assert from "node:assert/strict";
import crypto from "node:crypto";
import { describe, it } from "node:test";
import {
  buildWhatsappConfirmUrl,
  validateDropshipOrder,
  verifyRazorpaySignature,
} from "../../src/lib/server/dropship_checkout";

describe("dropship checkout helpers", () => {
  it("computes server-authoritative total and rejects client price tampering", () => {
    const valid = validateDropshipOrder({
      productSlug: "electric-neck-pulse-massager-3in1",
      quantity: 2,
      paymentMethod: "PREPAID_RAZORPAY",
      customerName: "Prem Kumar",
      phone: "9876543210",
      email: "prem@example.com",
      addressLine1: "123 MG Road",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    });
    assert.equal(valid.ok, true);
    if (valid.ok) assert.equal(valid.totalInr, 1258);

    const codRejected = validateDropshipOrder({
      productSlug: "electric-neck-pulse-massager-3in1",
      quantity: 1,
      paymentMethod: "COD",
      customerName: "Prem Kumar",
      phone: "9876543210",
      addressLine1: "123 MG Road",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    });
    assert.equal(codRejected.ok, false);

    const tampered = validateDropshipOrder({
      productSlug: "electric-neck-pulse-massager-3in1",
      quantity: 1,
      paymentMethod: "PREPAID_RAZORPAY",
      price: 1,
      customerName: "Prem",
      phone: "9876543210",
      addressLine1: "123 MG Road",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    });
    assert.equal(tampered.ok, false);
  });

  it("verifies Razorpay HMAC-SHA256 signatures strictly", () => {
    const secret = "rzp_test_secret_123456";
    const orderId = "order_Test123";
    const payId = "pay_Test456";
    const sig = crypto.createHmac("sha256", secret).update(`${orderId}|${payId}`).digest("hex");

    assert.equal(verifyRazorpaySignature(orderId, payId, sig, secret), true);
    assert.equal(verifyRazorpaySignature(orderId, payId, "0".repeat(64), secret), false);
    assert.equal(verifyRazorpaySignature(orderId, "pay_TAMPER", sig, secret), false);
  });

  it("computes multi-item server-authoritative total and rejects tampering", () => {
    const multi = validateDropshipOrder({
      items: [
        { productSlug: "electric-neck-pulse-massager-3in1", quantity: 1 }, // 599
        { productSlug: "9-in-1-electric-spin-scrubber-mop", quantity: 2 }, // 2598
      ],
      paymentMethod: "PREPAID_RAZORPAY",
      customerName: "Prem Kumar",
      phone: "9876543210",
      addressLine1: "123 MG Road",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    });
    assert.equal(multi.ok, true);
    if (multi.ok) {
      assert.equal(multi.lineItems.length, 2);
      assert.equal(multi.shippingInr, 60);
      assert.equal(multi.totalInr, 3257);
    }
  });

  it("builds valid WhatsApp confirm URL", () => {
    const url = buildWhatsappConfirmUrl({
      orderId: "ACOM-261220-ABC123",
      productTitle: "Neck Massager",
      quantity: 1,
      totalInr: 799,
      paymentLabel: "COD",
      customerName: "Prem",
      city: "Hyderabad",
      pincode: "500001",
    });
    assert.ok(url.startsWith("https://wa.me/"));
    assert.ok(url.includes("ACOM-261220-ABC123"));
  });
});
