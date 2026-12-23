import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How ACOM earns affiliate commissions and keeps product listings transparent.",
};

export default function AffiliateDisclosurePage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-8 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04]">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          Compliance
        </p>
        <h1 className="text-3xl font-bold text-[#F8F9FA]">Affiliate Disclosure</h1>
      </header>

      <div className="space-y-5 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <p className="text-[#F8F9FA]">
          ACOM participates in affiliate marketing programs with external marketplaces and merchant
          networks. When you click a &ldquo;View Deal&rdquo; link on ACOM and complete a qualifying
          purchase on the merchant&rsquo;s website, ACOM may earn an affiliate commission at no
          additional cost to you.
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">How outbound links work</h2>
          <p>
            Clicking &ldquo;View Deal&rdquo; records an anonymous click event (with no personal
            contact information) and redirects your browser through our same-origin redirector (
            <code className="font-mono text-xs text-amber-400">/go/…</code>) to the merchant&rsquo;s
            product page with the partner tracking parameter attached.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">Pricing and availability</h2>
          <p>
            Display prices shown on ACOM affiliate pages are indicative only. Final selling prices,
            taxes, shipping charges, warranty terms, and returns are determined exclusively by the
            external merchant at checkout.
          </p>
        </section>
      </div>
    </article>
  );
}
