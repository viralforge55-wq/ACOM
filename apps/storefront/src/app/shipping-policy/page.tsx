import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, CheckCircle2, MapPinOff, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description:
    "Flat ₹60 pan-India shipping policy, dispatch tracking, address guidelines, and RTO rules for ACOM online orders.",
};

export default function ShippingPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-6 pb-8">
      <header className="space-y-3 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-6 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Delivery Policy
          </p>
          <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-zinc-300 ring-1 ring-white/[0.08]">
            Last updated: December 2026
          </span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Shipping &amp; Delivery Policy
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
          Transparent shipping charges and honest delivery expectations for all direct online
          orders across India.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#13161B] p-4 ring-1 ring-white/[0.05]">
          <Truck className="h-4 w-4 text-amber-400" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F8F9FA]">
            Flat ₹60 Per Order
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            One shipping fee even when ordering multiple items together.
          </p>
        </div>
        <div className="rounded-2xl bg-[#13161B] p-4 ring-1 ring-white/[0.05]">
          <CheckCircle2 className="h-4 w-4 text-amber-400" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F8F9FA]">
            Tracked Couriers
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Tracking details are shared on WhatsApp after dispatch.
          </p>
        </div>
        <div className="rounded-2xl bg-[#13161B] p-4 ring-1 ring-white/[0.05]">
          <MapPinOff className="h-4 w-4 text-amber-400" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F8F9FA]">
            Online-Only Delivery
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Direct doorstep delivery only — no offline store pickup.
          </p>
        </div>
      </div>

      <div className="space-y-7 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">1. Shipping Charges</h2>
          <p>
            All direct orders carry a <strong className="text-amber-400">flat ₹60 standard shipping
            charge per order</strong> across serviceable Indian PIN codes. The exact shipping fee
            and total payable amount are displayed on your checkout receipt before confirming your
            order — with zero hidden handling fees.
          </p>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">2. Dispatch &amp; Delivery Timelines</h2>
          <p>
            Delivery time depends on your <strong className="text-[#F8F9FA]">PIN code, city or
            remote location, weather conditions, public holidays, and courier availability</strong>{" "}
            (through tracked pan-India courier partners). Because transit speed varies by route, we
            do not promise a fixed number of delivery days. Once your order is dispatched, tracking
            details are sent to your WhatsApp number.
          </p>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">3. Address Accuracy &amp; Failed Attempts</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Enter your complete <strong className="text-[#F8F9FA]">house/flat number, street,
              landmark, active 10-digit mobile number, and 6-digit PIN code</strong>.
            </li>
            <li>
              Please answer courier delivery calls/OTPs promptly. Orders delayed or returned to
              origin (RTO) due to incorrect address, unreachable phone, or locked premises are not
              eligible for free re-shipping.
            </li>
            <li>
              If an order is refused after confirmation and returned to origin, re-dispatch requires
              prepayment including applicable courier charges.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-400" />
            <h2 className="text-lg font-bold text-[#F8F9FA]">4. Inspect Parcel &amp; Record Unboxing</h2>
          </div>
          <p>
            Before accepting delivery, check the outer packaging seal. If the parcel appears badly
            crushed or tampered with, mention it to the delivery executive and{" "}
            <strong className="text-[#F8F9FA]">record a continuous, unedited unboxing video</strong>{" "}
            before opening it. Read our{" "}
            <Link href="/return-policy" className="font-semibold text-amber-400 hover:underline">
              24-Hour Return &amp; Replacement Policy
            </Link>
            .
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-zinc-200 ring-1 ring-white/[0.1] transition hover:text-amber-300"
            >
              Need Tracking Help? Contact Support →
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
