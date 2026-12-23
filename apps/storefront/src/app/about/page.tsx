import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About ACOM",
  description: "How ACOM curates practical everyday gadgets with transparent pricing and COD.",
};

export default function AboutPage() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  return (
    <article className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-3 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-8 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04] sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          About ACOM
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Honest gadgets. Fair prices. Real support.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
          ACOM is an India-first smart utility store built in Hyderabad. We curate practical home,
          wellness, pet care, car, and travel gadgets that solve daily problems — without inflated
          showroom markups.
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
            desc: "Every order is confirmed on WhatsApp and quality checked before shipping out.",
          },
          {
            title: "Direct Support",
            desc: "WhatsApp support for product specs, stock updates, tracking, and 48-hour damage claims.",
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
          <strong className="text-[#F8F9FA]">Direct Store Orders (COD / UPI):</strong> Orders placed on
          our homepage or{" "}
          <Link href="/order" className="text-amber-400 underline underline-offset-2">
            /order
          </Link>{" "}
          page ship directly via Shadowfax with zero-advance Cash on Delivery.
        </p>
        <p>
          <strong className="text-[#F8F9FA]">Amazon Affiliate Picks:</strong> Select kitchen listings
          may link out to Amazon.in via disclosed affiliate links (see our{" "}
          <Link
            href="/affiliate-disclosure"
            className="text-amber-400 underline underline-offset-2"
          >
            Affiliate Disclosure
          </Link>
          ).
        </p>
        <div className="pt-2">
          <a
            href={`https://wa.me/${waNum}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-amber-500 px-6 py-2.5 text-xs font-semibold text-[#0B0D10] transition hover:bg-amber-400"
          >
            Contact Support on WhatsApp
          </a>
        </div>
      </section>
    </article>
  );
}
