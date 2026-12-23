"use client";

import Script from "next/script";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Lock, Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { useCart } from "@/components/CartContext";
import { ThermalReceipt } from "@/components/ThermalReceipt";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type OrderResult = {
  orderId: string;
  status: string;
  totalInr: number;
  items: Array<{ title: string; unitPriceInr: number; quantity: number }>;
  shippingInr: number;
  whatsappUrl?: string;
};

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void };
  }
}

export default function OrderPage() {
  const { user } = useAuth();
  const { items, hydrated, addItem, setItemQty, removeItem, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "PREPAID_RAZORPAY">("COD");
  const [emailInput, setEmailInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<OrderResult | null>(null);

  useEffect(() => {
    if (user?.email && !emailInput) {
      setEmailInput(user.email);
    }
  }, [user?.email, emailInput]);

  // If navigated via `/order?product=<slug>`, ADD to existing bag (never overwrite!)
  useEffect(() => {
    if (!hydrated) return;
    const slug = new URLSearchParams(window.location.search).get("product");
    if (slug && DROPSHIP_LAUNCH_CATALOG.some((p) => p.slug === slug)) {
      if (!items.some((i) => i.slug === slug)) {
        addItem(slug, 1);
      }
      // Strip query param cleanly so reloads don't re-add deleted items
      window.history.replaceState({}, "", "/order");
    }
  }, [hydrated, addItem, items]);

  const bagLines = useMemo(() => {
    return items
      .map((entry) => {
        const product = DROPSHIP_LAUNCH_CATALOG.find((p) => p.slug === entry.slug);
        if (!product) return null;
        return { product, quantity: entry.quantity };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [items]);

  const receiptItems = useMemo(
    () =>
      bagLines.map((l) => ({
        title: l.product.title,
        unitPriceInr: l.product.priceInr,
        quantity: l.quantity,
      })),
    [bagLines],
  );

  const subtotalInr = bagLines.reduce((sum, l) => sum + l.product.priceInr * l.quantity, 0);
  const shippingInr = bagLines.reduce((max, l) => Math.max(max, l.product.shippingInr), 0);
  const totalInr = subtotalInr + shippingInr;
  const totalCount = bagLines.reduce((sum, l) => sum + l.quantity, 0);

  const suggestions = useMemo(() => {
    const inBag = new Set(items.map((i) => i.slug));
    return DROPSHIP_LAUNCH_CATALOG.filter((p) => !inBag.has(p.slug));
  }, [items]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (bagLines.length === 0) {
      setError("Add at least one product to your bag.");
      return;
    }
    setBusy(true);
    setError("");
    const fd = new FormData(event.currentTarget);

    const payloadItems = bagLines.map((l) => ({
      productSlug: l.product.slug,
      quantity: l.quantity,
    }));

    const customerPayload = {
      items: payloadItems,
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
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      const supabase = getSupabaseBrowserClient();
      if (supabase) {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData.session?.access_token) {
          headers.Authorization = `Bearer ${sessionData.session.access_token}`;
        }
      }

      const resp = await fetch("/api/dropship/order", {
        method: "POST",
        headers,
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
          items: receiptItems,
          shippingInr,
          whatsappUrl: json.data.whatsappUrl,
        });
        clearCart();
        return;
      }

      const rzp = json.data.razorpay;
      if (!window.Razorpay || !rzp) {
        setError("Online checkout is loading. Please try again or pick Cash on Delivery.");
        return;
      }

      const snapshotItems = receiptItems;
      const snapshotShipping = shippingInr;
      const instance = new window.Razorpay({
        key: rzp.keyId,
        amount: rzp.amountPaise,
        currency: rzp.currency,
        name: "ACOM Store",
        description: `${totalCount} item(s)`,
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
              items: payloadItems,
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
              items: snapshotItems,
              shippingInr: snapshotShipping,
              whatsappUrl: vJson.data.whatsappUrl,
            });
            clearCart();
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

  const lineInput =
    "w-full border-0 border-b border-white/[0.16] bg-transparent px-0 py-3 text-sm text-[#F8F9FA] placeholder:text-zinc-500 transition focus:border-amber-400 focus:outline-none";

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <h1 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-[#F8F9FA] sm:text-6xl">
            Checkout
          </h1>
          <div className="flex items-center gap-3 pb-1 text-xs">
            <span className="font-semibold text-amber-400">01 Bag ({totalCount})</span>
            <span className="h-[1px] w-6 bg-amber-500/50" />
            <span className={result ? "text-zinc-500" : "font-semibold text-[#F8F9FA]"}>
              02 Details
            </span>
            <span className={`h-[1px] w-6 ${result ? "bg-amber-500" : "bg-white/10"}`} />
            <span className={result ? "font-semibold text-amber-400" : "text-zinc-500"}>
              03 Confirmed
            </span>
          </div>
        </header>

        {result ? (
          <section className="mx-auto max-w-lg space-y-6 py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold uppercase tracking-tight text-[#F8F9FA]">
                Order Confirmed
              </h2>
              <p className="text-sm text-zinc-300">
                Order ID: <strong className="text-amber-400">{result.orderId}</strong>
              </p>
            </div>
            <ThermalReceipt
              items={result.items}
              shippingInr={result.shippingInr}
              paymentMethod={paymentMethod}
              orderId={result.orderId}
            />
            {result.whatsappUrl && (
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-none bg-amber-500 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0D10] shadow-[0_10px_28px_rgba(245,158,11,0.35)] transition hover:bg-amber-400"
              >
                Confirm on WhatsApp →
              </a>
            )}
            <div className="flex flex-wrap items-center justify-center gap-5">
              {user && (
                <Link
                  href="/account"
                  className="inline-block text-xs font-semibold text-amber-400 underline underline-offset-4 hover:text-amber-300"
                >
                  View in My Account →
                </Link>
              )}
              <Link
                href="/#catalog"
                className="inline-block text-xs font-medium text-zinc-400 underline underline-offset-4 hover:text-amber-300"
              >
                Continue shopping
              </Link>
            </div>
          </section>
        ) : bagLines.length === 0 ? (
          <section className="rounded-3xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-12 text-center ring-1 ring-white/[0.04]">
            <h2 className="text-2xl font-bold text-[#F8F9FA]">Your shopping bag is empty</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Add one or more gadgets from the collection below to check out together.
            </p>
            <Link
              href="/#catalog"
              className="mt-6 inline-block rounded-full bg-amber-500 px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0B0D10] transition hover:bg-amber-400"
            >
              Browse Collection
            </Link>
          </section>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* LEFT COLUMN: Editorial Underline Form */}
            <form onSubmit={onSubmit} className="space-y-12 lg:col-span-7">
              {error && (
                <p
                  role="alert"
                  className="border-l-2 border-red-400 bg-red-950/40 px-4 py-3 text-xs text-red-200"
                >
                  {error}
                </p>
              )}

              <div className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight text-[#F8F9FA]">
                  Information
                </h2>
                <div className="space-y-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Personal Information
                  </p>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <input name="customerName" required placeholder="Full Name" className={lineInput} />
                    <input name="phone" required placeholder="10-digit Mobile (WhatsApp)" className={lineInput} />
                  </div>
                  <input
                    name="email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Email Address (optional)"
                    className={lineInput}
                  />
                </div>

                <div className="space-y-4 pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Shipping Information
                  </p>
                  <input name="addressLine1" required placeholder="House / Street / Landmark" className={lineInput} />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <input name="city" required placeholder="City" className={lineInput} />
                    <input name="state" required placeholder="State" className={lineInput} />
                    <input name="pincode" required placeholder="PIN Code" maxLength={6} className={lineInput} />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight text-[#F8F9FA]">Delivery</h2>
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-amber-400">
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#F8F9FA]">Standard Delivery</p>
                        <p className="text-xs text-zinc-400">
                          Tracked Shadowfax shipping · varies by location
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-amber-400">
                      {shippingInr === 0 ? "Free" : `₹${shippingInr}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight text-[#F8F9FA]">Payment</h2>
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("COD")}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:bg-white/[0.02]"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${paymentMethod === "COD" ? "border-amber-400" : "border-zinc-600"}`}>
                        {paymentMethod === "COD" && <span className="h-2 w-2 rounded-full bg-amber-400" />}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#F8F9FA]">Cash on Delivery (COD)</p>
                        <p className="text-xs text-zinc-400">Pay exact amount upon delivery</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-zinc-300">₹{totalInr.toLocaleString("en-IN")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("PREPAID_RAZORPAY")}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:bg-white/[0.02]"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${paymentMethod === "PREPAID_RAZORPAY" ? "border-amber-400" : "border-zinc-600"}`}>
                        {paymentMethod === "PREPAID_RAZORPAY" && <span className="h-2 w-2 rounded-full bg-amber-400" />}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#F8F9FA]">UPI / Card (Online)</p>
                        <p className="text-xs text-zinc-400">Instant online confirmation</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                      UPI · Visa · MC
                    </span>
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-none bg-amber-500 px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0D10] shadow-[0_12px_32px_rgba(245,158,11,0.3)] transition hover:bg-amber-400 disabled:opacity-50"
                >
                  {busy
                    ? "Processing…"
                    : paymentMethod === "COD"
                      ? `Place COD Order — ₹${totalInr.toLocaleString("en-IN")}`
                      : `Pay & Place Order — ₹${totalInr.toLocaleString("en-IN")}`}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
                  <Lock className="h-3 w-3 text-amber-400" />
                  Zero hidden fees · Secure checkout · No account needed
                </p>
                <p className="text-center text-[11px] leading-relaxed text-zinc-500">
                  By placing this order, you agree to our{" "}
                  <Link href="/terms" className="text-amber-400 underline underline-offset-2 hover:text-amber-300">
                    Terms
                  </Link>
                  ,{" "}
                  <Link href="/shipping-policy" className="text-amber-400 underline underline-offset-2 hover:text-amber-300">
                    Shipping
                  </Link>
                  , and{" "}
                  <Link href="/return-policy" className="text-amber-400 underline underline-offset-2 hover:text-amber-300">
                    24-Hr Video-Proof Return Policy
                  </Link>
                  .
                </p>
              </div>
            </form>

            {/* RIGHT COLUMN: Multi-Item Shopping Bag + Live POS Thermal Receipt */}
            <aside className="space-y-8 lg:col-span-5">
              <div className="space-y-5">
                <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-3">
                  <h2 className="text-xl font-semibold tracking-tight text-[#F8F9FA]">
                    Shopping Bag ({totalCount})
                  </h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] font-medium text-zinc-400 transition hover:text-amber-300"
                  >
                    Clear all
                  </button>
                </div>

                {/* All Added Items */}
                <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                  {bagLines.map(({ product, quantity }) => (
                    <div key={product.slug} className="flex items-start gap-4 py-4">
                      <Link
                        href={`/shop/${product.slug}`}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#13161B] ring-1 ring-white/[0.06]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col gap-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/shop/${product.slug}`}
                            className="text-xs font-semibold leading-snug text-[#F8F9FA] hover:text-amber-300"
                          >
                            {product.title}
                          </Link>
                          <span className="shrink-0 text-xs font-bold tabular-nums text-amber-400">
                            ₹{(product.priceInr * quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-400">
                          {product.category} · ₹{product.priceInr} each
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center border border-white/[0.14] text-xs">
                            <button
                              type="button"
                              onClick={() => setItemQty(product.slug, quantity - 1)}
                              className="px-2 py-0.5 text-zinc-200 transition hover:bg-white/[0.06]"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="min-w-[26px] text-center font-semibold tabular-nums text-[#F8F9FA]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setItemQty(product.slug, quantity + 1)}
                              className="px-2 py-0.5 text-zinc-200 transition hover:bg-white/[0.06]"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.slug)}
                            className="inline-flex items-center gap-1 text-[11px] text-zinc-400 transition hover:text-red-300"
                          >
                            <Trash2 className="h-3 w-3" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Multi-Item Handheld POS Thermal Receipt */}
                <div className="pt-2">
                  <ThermalReceipt
                    items={receiptItems}
                    shippingInr={shippingInr}
                    paymentMethod={paymentMethod}
                  />
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Below Checkout: Quick-Add More Products */}
        {suggestions.length > 0 && (
          <section className="space-y-5 border-t border-white/[0.08] pt-10">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                  Add More To Your Order
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#F8F9FA]">You May Also Like</h2>
              </div>
              <Link href="/#catalog" className="text-xs font-semibold text-amber-400 hover:underline">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {suggestions.map((item) => (
                <div
                  key={item.slug}
                  className="group flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] transition hover:ring-amber-500/35"
                >
                  <Link href={`/shop/${item.slug}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0F1217]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      {item.category}
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-[#F8F9FA]">
                      {item.title}
                    </p>
                  </Link>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-bold tabular-nums text-amber-400">
                      ₹{item.priceInr.toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      onClick={() => addItem(item.slug, 1)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold text-zinc-100 ring-1 ring-white/[0.1] transition hover:bg-amber-500 hover:text-[#0B0D10]"
                    >
                      <Plus className="h-3 w-3" /> Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
