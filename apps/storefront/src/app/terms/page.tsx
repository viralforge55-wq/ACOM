import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for browsing and placing direct online orders on ACOM, including pricing, order cancellations, COD confirmation, and warranty rules.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-6 pb-8">
      <header className="space-y-3 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-6 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Legal &amp; Store Policies
          </p>
          <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-zinc-300 ring-1 ring-white/[0.08]">
            Last updated: December 2026
          </span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
          ACOM operates strictly as an online-only store serving customers across India. By
          accessing this website or placing an order, you agree to these terms and our linked{" "}
          <Link href="/shipping-policy" className="font-semibold text-amber-400 hover:underline">
            Shipping Policy
          </Link>{" "}
          and{" "}
          <Link href="/return-policy" className="font-semibold text-amber-400 hover:underline">
            Return &amp; Refund Policy
          </Link>
          .
        </p>
      </header>

      <div className="space-y-7 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-amber-400" />
            <h2 className="text-lg font-bold text-[#F8F9FA]">1. Online-Only Operation &amp; Eligibility</h2>
          </div>
          <p>
            ACOM does not operate an offline retail store or walk-in counter. All orders, product
            inquiries, tracking updates, and support requests are handled digitally through this
            website and our official support channel. You must be at least 18 years old (or using
            the site under parental supervision) and provide accurate, verifiable contact details
            when placing an order.
          </p>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">2. Orders, COD &amp; Cancellations</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-[#F8F9FA]">Order Acceptance:</strong> Submitting an order
              request generates an Order ID (e.g., ACOM-…). Orders are confirmed once verified by
              our team before dispatch.
            </li>
            <li>
              <strong className="text-[#F8F9FA]">Cash on Delivery (COD):</strong> COD orders require
              confirmation on WhatsApp prior to dispatch to prevent fake bookings and courier
              delays. Please keep the exact invoice amount ready at delivery.
            </li>
            <li>
              <strong className="text-[#F8F9FA]">Prepaid Online Orders:</strong> When online payment
              options are enabled at checkout, orders are confirmed after server-side payment
              verification. ACOM never stores card numbers, CVV, or UPI PINs.
            </li>
            <li>
              <strong className="text-[#F8F9FA]">Cancellations:</strong> You may cancel an order{" "}
              <strong className="text-[#F8F9FA]">before dispatch</strong> by contacting support with
              your Order ID. Once handed over to the courier, orders cannot be cancelled mid-transit.
            </li>
            <li>
              <strong className="text-[#F8F9FA]">Misuse Prevention:</strong> ACOM reserves the right
              to cancel duplicate, suspicious, or unverified orders and restrict COD access for
              repeated unconfirmed bookings or parcel refusals.
            </li>
          </ul>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">3. Pricing, Availability &amp; Product Details</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              All direct selling prices are displayed in Indian Rupees (INR). Final payable totals
              (product subtotal + flat ₹60 shipping per order) are calculated server-side and shown
              on the checkout receipt before you place your order.
            </li>
            <li>
              Inventory is updated periodically. If an ordered item becomes unavailable after
              booking, we will notify you promptly to choose an alternative or cancel for a refund
              (where prepaid).
            </li>
            <li>
              Minor variations in box design, shade, or packaging accessories may occur across
              supplier batches without affecting the product&rsquo;s core function.
            </li>
          </ul>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">4. Shipping, Returns &amp; Warranty</h2>
          <p>
            Shipping rules and delivery timelines are governed by our{" "}
            <Link href="/shipping-policy" className="font-semibold text-amber-400 hover:underline">
              Shipping &amp; Delivery Policy
            </Link>
            . Damage, defect, missing-part, or wrong-item claims are accepted{" "}
            <strong className="text-[#F8F9FA]">strictly within 24 hours of delivery</strong> with an{" "}
            <strong className="text-[#F8F9FA]">unedited, continuous unboxing video</strong> — see
            our{" "}
            <Link href="/return-policy" className="font-semibold text-amber-400 hover:underline">
              Return &amp; Replacement Policy
            </Link>
            . Direct utility products include Dead-on-Arrival (DOA) coverage solely under that
            policy; additional brand warranty applies only where explicitly stated on the product
            page.
          </p>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <h2 className="text-lg font-bold text-[#F8F9FA]">5. User Accounts &amp; Data Privacy</h2>
          </div>
          <p>
            You can browse and check out as a guest without creating an account. Signed-in accounts
            allow you to view your personal order history protected by access controls. Please
            review our{" "}
            <Link href="/privacy-policy" className="font-semibold text-amber-400 hover:underline">
              Privacy Policy
            </Link>{" "}
            for full details on how data is handled.
          </p>
        </section>

        <section className="space-y-2 border-b border-white/[0.08] pb-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">6. External Affiliate Listings</h2>
          <p>
            Select listings link out to external marketplaces (such as Amazon.in). Those merchants
            are the seller of record and exclusively control pricing, GST invoices, shipping,
            warranties, returns, and refunds. See our{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-amber-400 hover:underline"
            >
              Affiliate Disclosure
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#F8F9FA]">7. Governing Law &amp; Updates</h2>
          <p>
            These terms are governed by the laws of India. Any dispute shall first be addressed
            amicably through our{" "}
            <Link href="/contact" className="font-semibold text-amber-400 hover:underline">
              Support Page
            </Link>{" "}
            before formal proceedings under applicable Indian jurisdiction. Policies may be updated
            periodically; the terms published at the time of your order apply.
          </p>
        </section>
      </div>
    </article>
  );
}
