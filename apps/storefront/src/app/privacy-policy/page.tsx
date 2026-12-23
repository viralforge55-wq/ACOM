import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ACOM handles customer order details and anonymous browsing data.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-8 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04]">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          Policies &amp; Trust
        </p>
        <h1 className="text-3xl font-bold text-[#F8F9FA]">Privacy Policy</h1>
      </header>

      <div className="space-y-6 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <p className="text-[#F8F9FA]">
          ACOM follows strict data minimization. You can browse our entire catalog without creating
          an account.
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">Direct Orders &amp; Account History</h2>
          <p>
            When you place a direct order, we collect only your name, delivery address, mobile
            number (for delivery &amp; WhatsApp confirmation), and optional email address solely to
            fulfill and support your shipment. Orders are logged for fulfillment coordination
            (including Google Sheets and WhatsApp updates) and, when signed in, stored securely in
            your Supabase account protected by Row Level Security so only you can view your order
            history. We never sell or rent customer details to third parties, and we never store
            card numbers, CVV, or UPI PINs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">Affiliate Click Analytics</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Random anonymous session identifier (not a device fingerprint).</li>
            <li>Product clicked, timestamp, coarse browser family, and allowlisted referral source.</li>
            <li>We do not store IP addresses or personal contact info in affiliate click logs.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">External Merchants</h2>
          <p>
            When clicking an Amazon.in affiliate link, Amazon&rsquo;s own privacy policy governs
            your visit and purchase.
          </p>
        </section>
      </div>
    </article>
  );
}
