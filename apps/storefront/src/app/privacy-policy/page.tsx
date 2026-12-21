import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ACOM handles customer order details and anonymous browsing data.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 rounded-3xl bg-pedestal p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
          Policies &amp; Trust
        </p>
        <h1 className="font-serif text-3xl font-medium text-ink">Privacy Policy</h1>
      </header>

      <div className="space-y-6 rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted sm:p-8">
        <p className="text-ink">
          ACOM follows strict data minimization. You can browse our entire catalog without creating
          an account.
        </p>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">Direct COD / Prepaid Orders</h2>
          <p>
            When you place a direct order, we collect only your name, delivery address, mobile
            number (for delivery &amp; WhatsApp confirmation), and optional email address solely to
            fulfill and support your shipment. We never sell or rent customer details to third
            parties, and we never store card numbers, CVV, or UPI PINs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">Affiliate Click Analytics</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Random anonymous session identifier (not a device fingerprint).</li>
            <li>Product clicked, timestamp, coarse browser family, and allowlisted referral source.</li>
            <li>We do not store IP addresses or personal contact info in affiliate click logs.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">External Merchants</h2>
          <p>
            When clicking an Amazon.in affiliate link, Amazon&rsquo;s own privacy policy governs
            your visit and purchase.
          </p>
        </section>
      </div>
    </article>
  );
}
