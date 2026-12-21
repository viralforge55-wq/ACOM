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

  const activeProduct =
    DROPSHIP_LAUNCH_CATALOG.find((p) => p.slug === selectedSlug) ?? DROPSHIP_LAUNCH_CATALOG[0];
  const totalInr = (activeProduct?.priceInr ?? 0) * quantity;
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");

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

  const inputClass =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Step Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              No Login Required
            </p>
            <h1 className="font-serif text-3xl font-medium text-ink">Express Order Checkout</h1>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="font-semibold text-accent">1. Item</span>
            <span>→</span>
            <span className={result ? "text-muted" : "font-semibold text-ink"}>2. Address</span>
            <span>→</span>
            <span className={result ? "font-semibold text-accent" : "text-muted"}>3. Confirm</span>
          </div>
        </div>

        {result ? (
          <section className="mx-auto max-w-lg space-y-5 rounded-3xl border border-line bg-surface p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-2xl text-accent">
              ✓
            </div>
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-medium text-ink">Order Confirmed</h2>
              <p className="text-sm text-muted">
                Order ID: <strong className="text-ink">{result.orderId}</strong>
              </p>
            </div>
            <div className="rounded-2xl bg-pedestal p-4 text-sm text-ink">
              <p>
                Status: <strong>{result.status}</strong>
              </p>
              {result.totalInr ? (
                <p className="mt-1">
                  Total: <strong className="tabular-nums">₹{result.totalInr}</strong> (Free Delivery)
                </p>
              ) : null}
            </div>
            {result.whatsappUrl && (
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Confirm on WhatsApp →
              </a>
            )}
            <button
              onClick={() => setResult(null)}
              className="text-xs font-medium text-muted underline underline-offset-2 hover:text-ink"
            >
              Place another order
            </button>
          </section>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Visual Product Pedestal + Demo Video Slot */}
            <section className="space-y-4 lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-pedestal p-8">
                <div className="absolute left-5 top-5 flex gap-2">
                  <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
                    Free Delivery
                  </span>
                  <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink">
                    COD Available
                  </span>
                </div>

                {activeProduct?.videoUrl ? (
                  <a
                    href={activeProduct.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-5 top-5 rounded-full bg-ink px-3 py-1 text-[10px] font-semibold text-white"
                  >
                    ▶ Watch Demo
                  </a>
                ) : (
                  <a
                    href={`https://wa.me/${waNum}?text=${encodeURIComponent(`Hi ACOM! Please send the demo video for: ${activeProduct?.title ?? ""}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-5 top-5 rounded-full bg-surface px-3 py-1 text-[10px] font-semibold text-ink hover:bg-accent hover:text-white"
                  >
                    ▶ Demo on WhatsApp
                  </a>
                )}

                <div className="mt-6 flex aspect-square items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeProduct?.imageUrl}
                    alt={activeProduct?.title}
                    className="h-full w-full rounded-2xl object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {DROPSHIP_LAUNCH_CATALOG.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`shrink-0 rounded-xl bg-pedestal p-1.5 transition ${
                      p.slug === selectedSlug
                        ? "ring-2 ring-accent"
                        : "opacity-75 hover:opacity-100"
                    }`}
                    title={p.title}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-14 w-14 rounded-lg object-contain mix-blend-multiply"
                    />
                  </button>
                ))}
              </div>

              {activeProduct && (
                <div className="space-y-1.5 rounded-2xl border border-line bg-surface p-4 text-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                    {activeProduct.category} · {activeProduct.powerSpec}
                  </p>
                  <p className="font-serif text-lg font-medium text-ink">{activeProduct.title}</p>
                  <p className="text-xs leading-relaxed text-muted">{activeProduct.shortDesc}</p>
                </div>
              )}
            </section>

            {/* Right: Clean Checkout Form */}
            <form
              onSubmit={onSubmit}
              className="space-y-4 rounded-3xl border border-line bg-surface p-6 lg:col-span-6 sm:p-8"
            >
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              <div className="flex items-end justify-between border-b border-line pb-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Math.min(5, Number(e.target.value) || 1)))
                    }
                    className="mt-1 w-20 rounded-xl border border-line bg-pedestal px-3 py-2 text-center text-sm font-semibold text-ink"
                  />
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wide text-muted">Total Payable</p>
                  <p className="text-3xl font-semibold tabular-nums text-ink">₹{totalInr}</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("COD")}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      paymentMethod === "COD"
                        ? "border-accent bg-accent/5 font-semibold text-ink"
                        : "border-line text-muted hover:border-ink/30"
                    }`}
                  >
                    <p className="font-semibold text-ink">Cash on Delivery</p>
                    <p className="mt-0.5 text-[11px] text-muted">Pay at doorstep</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("PREPAID_RAZORPAY")}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      paymentMethod === "PREPAID_RAZORPAY"
                        ? "border-accent bg-accent/5 font-semibold text-ink"
                        : "border-line text-muted hover:border-ink/30"
                    }`}
                  >
                    <p className="font-semibold text-ink">UPI / Card</p>
                    <p className="mt-0.5 text-[11px] text-muted">Via Razorpay</p>
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <input name="customerName" required placeholder="Full Name" className={inputClass} />
                <input
                  name="phone"
                  required
                  placeholder="10-digit Mobile (WhatsApp)"
                  className={inputClass}
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email (optional)"
                  className={inputClass}
                />
                <input
                  name="addressLine1"
                  required
                  placeholder="House / Street / Landmark"
                  className={inputClass}
                />
                <div className="grid grid-cols-3 gap-2.5">
                  <input name="city" required placeholder="City" className={inputClass} />
                  <input name="state" required placeholder="State" className={inputClass} />
                  <input
                    name="pincode"
                    required
                    placeholder="PIN"
                    maxLength={6}
                    className={inputClass}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent-hover disabled:opacity-50"
              >
                {busy
                  ? "Processing..."
                  : paymentMethod === "COD"
                    ? `Place COD Order — ₹${totalInr}`
                    : `Pay ₹${totalInr} with Razorpay`}
              </button>
              <p className="text-center text-[11px] text-muted">
                Quality checked before dispatch · No hidden shipping charges
              </p>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
