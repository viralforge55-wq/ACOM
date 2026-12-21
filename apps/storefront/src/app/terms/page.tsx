import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms, Shipping & Returns",
  description: "Shipping, Cash on Delivery, replacement, and terms for ACOM orders.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 rounded-3xl bg-pedestal p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
          Policies &amp; Trust
        </p>
        <h1 className="font-serif text-3xl font-medium text-ink">
          Terms, Shipping &amp; Returns
        </h1>
      </header>

      <div className="space-y-6 rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted sm:p-8">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">Shipping &amp; Delivery</h2>
          <p>
            Direct orders include free standard pan-India shipping. Dispatch typically takes 24–48
            hours after WhatsApp confirmation, with estimated delivery in 3–5 business days for
            major cities and 5–7 business days for other PIN codes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">Cash on Delivery (COD)</h2>
          <p>
            COD orders are confirmed via WhatsApp before dispatch to prevent fake bookings and
            delivery delays. Please keep the exact order amount ready at delivery.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">
            Damaged / Defective Replacement Policy
          </h2>
          <p>
            Please record a short continuous unboxing video while opening your parcel. If an item
            arrives damaged, defective, or incorrect, contact us on WhatsApp within 48 hours of
            delivery with the video and Order ID for a replacement or refund review.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-ink">Affiliate Listings</h2>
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
