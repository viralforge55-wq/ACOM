"use client";

import Script from "next/script";
import { FormEvent, useEffect, useState } from "react";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";

type OrderResult = {
  orderId: string;
  status: string;
  totalInr?: number;
  whatsappUrl?: string;
};

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void };
  }
}

export default function OrderPage() {
  const [selectedSlug, setSelectedSlug] = useState(DROPSHIP_LAUNCH_CATALOG[0]?.slug ?? "");
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "PREPAID_RAZORPAY">("COD");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<OrderResult | null>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (slug && DROPSHIP_LAUNCH_CATALOG.some((p) => p.slug === slug)) {
      setSelectedSlug(slug);
    }
  }, []);

  const activeProduct = DROPSHIP_LAUNCH_CATALOG.find((p) => p.slug === selectedSlug) ?? DROPSHIP_LAUNCH_CATALOG[0];
  const totalInr = (activeProduct?.priceInr ?? 0) * quantity;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const fd = new FormData(event.currentTarget);

    const customerPayload = {
      productSlug: selectedSlug,
      quantity,
      paymentMethod,
      customerName: String(fd.get("customerName") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      addressLine1: String(fd.get("addressLine1") ?? ""),
      city: String(fd.get("city") ?? ""),
      state: String(fd.get("state") ?? ""),
      pincode: String(fd.get("pincode") ?? ""),
    };

    try {
      const resp = await fetch("/api/dropship/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customerPayload),
      });
      const json = await resp.json();
      if (!json.ok) {
        setError(json.error?.message || "Could not place order.");
        return;
      }

      if (paymentMethod === "COD") {
        setResult({
          orderId: json.data.orderId,
          status: json.data.status,
          totalInr: json.data.totalInr,
          whatsappUrl: json.data.whatsappUrl,
        });
        return;
      }

      // Prepaid Razorpay popup
      const rzp = json.data.razorpay;
      if (!window.Razorpay || !rzp) {
        setError("Razorpay checkout is loading. Please try again or pick Cash on Delivery.");
        return;
      }

      const instance = new window.Razorpay({
        key: rzp.keyId,
        amount: rzp.amountPaise,
        currency: rzp.currency,
        name: "ACOM Store",
        description: `${activeProduct.title} × ${quantity}`,
        order_id: rzp.orderId,
        prefill: {
          name: customerPayload.customerName,
          email: customerPayload.email,
          contact: customerPayload.phone,
        },
        handler: async (payResp: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const vResp = await fetch("/api/dropship/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: json.data.orderId,
              productSlug: selectedSlug,
              quantity,
              customerName: customerPayload.customerName,
              city: customerPayload.city,
              pincode: customerPayload.pincode,
              ...payResp,
            }),
          });
          const vJson = await vResp.json();
          if (vJson.ok) {
            setResult({
              orderId: vJson.data.orderId,
              status: "PAID",
              totalInr,
              whatsappUrl: vJson.data.whatsappUrl,
            });
          } else {
            setError(vJson.error?.message || "Payment verification failed.");
          }
        },
      });
      instance.open();
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass = "w-full rounded-md border border-line bg-surface p-3 text-sm text-ink";

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-1">
          <h1 className="font-serif text-3xl text-ink">Direct Order — Fast Delivery</h1>
          <p className="text-sm text-ink/70">
            No login required · Cash on Delivery (Shadowfax) or Prepaid UPI / Card (Razorpay).
          </p>
        </header>

        {result ? (
          <section className="space-y-4 rounded-xl border border-line bg-surface p-6">
            <h2 className="text-xl font-semibold text-ink">Order Received ✅</h2>
            <p className="text-sm text-ink/80">
              Order ID: <strong>{result.orderId}</strong>
              <br />
              Status: <strong>{result.status}</strong>
              {result.totalInr ? (
                <>
                  <br />
                  Total: <strong>₹{result.totalInr}</strong>
                </>
              ) : null}
            </p>
            {result.whatsappUrl && (
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white"
              >
                Confirm on WhatsApp
              </a>
            )}
            <button
              onClick={() => setResult(null)}
              className="block text-sm underline text-ink/70"
            >
              Place another order
            </button>
          </section>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-line bg-surface p-6">
            {error && (
              <p role="alert" className="rounded-md border border-red-400 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="space-y-3">
              <label className="block text-sm font-semibold">Select Product</label>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className={inputClass}
              >
                {DROPSHIP_LAUNCH_CATALOG.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title} — ₹{p.priceInr}
                  </option>
                ))}
              </select>
              {activeProduct && (
                <div className="flex items-start gap-4 rounded-lg border border-line p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeProduct.imageUrl}
                    alt={activeProduct.title}
                    className="h-24 w-24 shrink-0 rounded-md border border-line bg-white object-contain p-1"
                  />
                  <div className="space-y-1 text-sm">
                    <div className="text-xs font-medium uppercase tracking-wide text-accent">
                      {activeProduct.category}
                    </div>
                    <div className="font-semibold text-ink">{activeProduct.title}</div>
                    <p className="text-xs text-ink/70">{activeProduct.shortDesc}</p>
                  </div>
                </div>
              )}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {DROPSHIP_LAUNCH_CATALOG.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`shrink-0 rounded-md border p-1 transition ${
                      p.slug === selectedSlug ? "border-accent ring-2 ring-accent/30" : "border-line"
                    }`}
                    title={p.title}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-12 w-12 rounded object-contain bg-white"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block text-sm font-semibold">
                Quantity
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(5, Number(e.target.value) || 1)))}
                  className={`mt-1 ${inputClass}`}
                />
              </label>
              <div className="flex flex-col justify-end rounded-md border border-line p-3 text-sm">
                <span className="text-xs text-ink/60">Total (Free Shipping)</span>
                <span className="text-xl font-bold">₹{totalInr}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-semibold">Payment Method</span>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("COD")}
                  className={`rounded-md border p-3 font-medium ${
                    paymentMethod === "COD" ? "border-accent bg-accent/10" : "border-line"
                  }`}
                >
                  Cash on Delivery (COD)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("PREPAID_RAZORPAY")}
                  className={`rounded-md border p-3 font-medium ${
                    paymentMethod === "PREPAID_RAZORPAY" ? "border-accent bg-accent/10" : "border-line"
                  }`}
                >
                  UPI / Card (Razorpay)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input name="customerName" required placeholder="Full Name" className={inputClass} />
              <input name="phone" required placeholder="10-digit Mobile (WhatsApp)" className={inputClass} />
            </div>
            <input name="email" type="email" placeholder="Email (optional)" className={inputClass} />
            <input name="addressLine1" required placeholder="House / Street / Landmark" className={inputClass} />
            <div className="grid grid-cols-3 gap-3">
              <input name="city" required placeholder="City" className={inputClass} />
              <input name="state" required placeholder="State" className={inputClass} />
              <input name="pincode" required placeholder="PIN Code" maxLength={6} className={inputClass} />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
            >
              {busy
                ? "Processing..."
                : paymentMethod === "COD"
                  ? `Place COD Order — ₹${totalInr}`
                  : `Pay ₹${totalInr} with Razorpay`}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
