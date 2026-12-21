import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About ACOM",
  description: "How ACOM curates practical everyday gadgets with transparent pricing and COD.",
};

export default function AboutPage() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-3 rounded-3xl bg-pedestal p-8 sm:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          About Us
        </p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Honest gadgets. Fair prices. Real support.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          ACOM is an India-first smart utility store built in Hyderabad. We curate practical home,
          wellness, pet care, car, and kitchen gadgets that solve real daily problems — without
          inflated showroom markups.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { title: "Transparent Pricing", desc: "Free pan-India delivery included on direct COD orders — zero surprise checkout fees." },
          { title: "Verified Before Dispatch", desc: "Every order is confirmed on WhatsApp and quality checked before shipping out." },
          { title: "Real Human Support", desc: "Direct WhatsApp help for demo videos, tracking updates, and 48-hour damage claims." },
        ].map((card) => (
          <div key={card.title} className="space-y-2 rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-serif text-lg font-medium text-ink">{card.title}</h2>
            <p className="text-xs leading-relaxed text-muted">{card.desc}</p>
          </div>
        ))}
      </div>

      <section className="space-y-3 rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
        <h2 className="font-serif text-xl font-medium text-ink">How We Operate</h2>
        <p>
          <strong className="text-ink">Direct Store Orders (COD / UPI):</strong> Orders placed on
          our Trending Gadgets section or <Link href="/order" className="text-accent underline">/order</Link>{" "}
          page are fulfilled directly with Cash on Delivery and standard tracking updates.
        </p>
        <p>
          <strong className="text-ink">Amazon Affiliate Picks:</strong> Kitchen Essentials listings
          are curated editorial recommendations that link out to Amazon.in via disclosed affiliate
          links (see our{" "}
          <Link href="/affiliate-disclosure" className="text-accent underline">
            Affiliate Disclosure
          </Link>
          ).
        </p>
        <div className="pt-2">
          <a
            href={`https://wa.me/${waNum}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover"
          >
            Contact Support on WhatsApp
          </a>
        </div>
      </section>
    </article>
  );
}
