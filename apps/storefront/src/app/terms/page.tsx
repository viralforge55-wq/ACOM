import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms, Shipping & Returns",
  description: "Shipping, Cash on Delivery, replacement, and terms for ACOM orders.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-8 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04]">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          Policies &amp; Trust
        </p>
        <h1 className="text-3xl font-bold text-[#F8F9FA]">Terms, Shipping &amp; Returns</h1>
      </header>

      <div className="space-y-6 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">Shipping &amp; Delivery</h2>
          <p>
            Direct orders include flat ₹60 standard pan-India shipping per order via Shadowfax. Exact dispatch and
            delivery times depend on your PIN code, location, weather, and courier availability;
            tracking details are shared on WhatsApp once shipped.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">Cash on Delivery (COD)</h2>
          <p>
            COD orders are confirmed via WhatsApp before dispatch to prevent fake bookings and
            delivery delays. Please keep the exact order amount ready at delivery.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">
            Damaged / Defective Replacement Policy
          </h2>
          <p>
            Please record a short continuous unboxing video while opening your parcel. If an item
            arrives damaged, defective, or incorrect, contact us on WhatsApp within 48 hours of
            delivery with the video and Order ID for a replacement or refund review.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#F8F9FA]">Affiliate Listings</h2>
          <p>
            For Amazon.in affiliate listings, Amazon is the seller of record and handles billing,
            delivery, warranties, and returns directly. Prices shown are indicative and may change
            on the merchant site.
          </p>
        </section>
      </div>
    </article>
  );
}
