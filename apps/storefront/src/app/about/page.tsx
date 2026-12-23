import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About ACOM",
  description:
    "How ACOM curates practical everyday gadgets as an online-only utility store with transparent flat ₹60 shipping and strict quality checks.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-8">
      <header className="space-y-3 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-8 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04] sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          About ACOM
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Honest gadgets. Fair prices. Real support.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
          ACOM is an India-first, 100% online smart utility store. We curate practical home,
          wellness, pet care, car, and travel gadgets that solve daily problems — without inflated
          showroom markups or offline overhead.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          {
            title: "Transparent Pricing",
            desc: "Flat ₹60 delivery charge per order shown clearly on the checkout receipt — zero surprise fees.",
          },
          {
            title: "Verified Before Dispatch",
            desc: "Every order is confirmed via WhatsApp and quality checked before shipping out.",
          },
          {
            title: "Direct Online Support",
            desc: "Digital support for product specs, stock updates, tracking, and 24-hour unboxing-video claims.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="space-y-2 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 shadow-[0_14px_34px_rgba(0,0,0,0.38)] ring-1 ring-white/[0.04]"
          >
            <h2 className="text-base font-semibold text-[#F8F9FA]">{card.title}</h2>
            <p className="text-xs leading-relaxed text-zinc-300">{card.desc}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <h2 className="text-xl font-semibold text-[#F8F9FA]">How We Operate</h2>
        <p>
          <strong className="text-[#F8F9FA]">Direct Online Orders:</strong> Orders placed through
          our storefront or{" "}
          <Link href="/order" className="text-amber-400 underline underline-offset-2">
            checkout
          </Link>{" "}
          ship across serviceable Indian PIN codes via tracked couriers. There is no physical
          walk-in store. Read our{" "}
          <Link href="/shipping-policy" className="text-amber-400 underline underline-offset-2">
            Shipping Policy
          </Link>{" "}
          and{" "}
          <Link href="/return-policy" className="text-amber-400 underline underline-offset-2">
            24-Hour Return Policy
          </Link>
          .
        </p>
        <p>
          <strong className="text-[#F8F9FA]">Affiliate Picks:</strong> Select external listings link
          out to Amazon.in via disclosed affiliate links (see our{" "}
          <Link
            href="/affiliate-disclosure"
            className="text-amber-400 underline underline-offset-2"
          >
            Affiliate Disclosure
          </Link>
          ).
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-amber-500 px-6 py-2.5 text-xs font-semibold text-[#0B0D10] transition hover:bg-amber-400"
          >
            Visit Help Center
          </Link>
          <Link
            href="/#catalog"
            className="inline-block rounded-full bg-white/[0.06] px-6 py-2.5 text-xs font-semibold text-zinc-200 ring-1 ring-white/[0.1] transition hover:text-amber-300"
          >
            Browse Gadgets
          </Link>
        </div>
      </section>
    </article>
  );
}
