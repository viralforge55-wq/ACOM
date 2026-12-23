import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock, Video, XCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Return & Replacement Policy",
  description:
    "Strict 24-hour unboxing-video return and replacement policy for damaged, defective, missing, or incorrect items on ACOM.",
};

export default function ReturnPolicyPage() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  const claimUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
    "Hi ACOM! Raising a 24-hour delivery claim.\nOrder ID: \nIssue: \n(Attaching continuous unboxing video + outer label photo)",
  )}`;

  return (
    <article className="mx-auto max-w-4xl space-y-6 pb-8">
      <header className="space-y-3 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-6 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Strict Proof Policy
          </p>
          <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-zinc-300 ring-1 ring-white/[0.08]">
            Last updated: December 2026
          </span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Return, Replacement &amp; Refund Policy
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
          To keep prices fair and prevent transit fraud, claims are accepted strictly within{" "}
          <strong className="text-amber-400">24 hours of delivery</strong> with a{" "}
          <strong className="text-amber-400">continuous, unedited unboxing video</strong>.
        </p>
      </header>

      {/* Highlight Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#13161B] p-4 ring-1 ring-amber-500/30">
          <Clock className="h-4 w-4 text-amber-400" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F8F9FA]">
            24-Hour Window
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Measured from the courier&rsquo;s official delivery timestamp.
          </p>
        </div>
        <div className="rounded-2xl bg-[#13161B] p-4 ring-1 ring-amber-500/30">
          <Video className="h-4 w-4 text-amber-400" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F8F9FA]">
            Video Proof Mandatory
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            One continuous take from sealed label to full inspection.
          </p>
        </div>
        <div className="rounded-2xl bg-[#13161B] p-4 ring-1 ring-white/[0.05]">
          <XCircle className="h-4 w-4 text-amber-400" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F8F9FA]">
            No Instant Returns
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            No open-box rejections or change-of-mind returns allowed.
          </p>
        </div>
      </div>

      <div className="space-y-7 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 text-sm leading-relaxed text-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] sm:p-8">
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.08] p-4 text-xs leading-relaxed text-amber-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            <strong className="uppercase tracking-wider text-amber-300">No Proof, No Return:</strong>{" "}
            We cannot accept claims raised without a continuous unboxing video, with edited/paused
            clips, or after 24 hours from delivery. Photos alone are not sufficient proof.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <section className="space-y-2.5 rounded-xl bg-[#0F1217] p-5 ring-1 ring-emerald-500/25">
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Eligible Claims
            </h2>
            <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-zinc-300">
              <li>Item arrives physically damaged, dead-on-arrival (DOA), missing parts, or wrong model.</li>
              <li>Reported within <strong>24 hours of delivery</strong> on WhatsApp.</li>
              <li>Supported by an <strong>unedited single-take unboxing video</strong> starting before breaking the seal.</li>
              <li>Video clearly shows shipping label, outer parcel condition, opening, and the issue.</li>
              <li>Original box, cables, manuals, and accessories kept intact.</li>
            </ul>
          </section>

          <section className="space-y-2.5 rounded-xl bg-[#0F1217] p-5 ring-1 ring-red-500/25">
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-300">
              <XCircle className="h-4 w-4" /> Not Eligible
            </h2>
            <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-zinc-300">
              <li>No unboxing video, or video started <strong>after</strong> opening the parcel.</li>
              <li>Cut, paused, fast-forwarded, cropped, or edited video clips.</li>
              <li>Claims raised <strong>after 24 hours</strong> from the delivery timestamp.</li>
              <li>Instant open-box rejection, &ldquo;changed my mind&rdquo;, or dislike returns.</li>
              <li>Used products, water/drop damage after delivery, or missing accessories/packaging.</li>
            </ul>
          </section>
        </div>

        <section className="space-y-2 border-t border-white/[0.08] pt-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">Replacement &amp; Refund Resolution</h2>
          <p>
            Once our team verifies your unboxing video against dispatch records, approved claims are
            resolved with a <strong className="text-[#F8F9FA]">free replacement</strong>. If the
            exact product is out of stock, we offer an alternative product or refund to the original
            payment method (or UPI/bank transfer for Cash on Delivery orders) after verification.
            Shipping charges (₹60) are non-refundable unless we dispatched the wrong or defective
            item.
          </p>
        </section>

        <section id="checklist" className="scroll-mt-24 space-y-3 border-t border-white/[0.08] pt-6">
          <h2 className="text-lg font-bold text-[#F8F9FA]">What to Send on WhatsApp (Checklist)</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-xs text-zinc-300">
            <li>Your <strong className="text-[#F8F9FA]">Order ID</strong> (e.g., ACOM-…).</li>
            <li>Clear photo of the <strong className="text-[#F8F9FA]">outer shipping label</strong>.</li>
            <li>The <strong className="text-[#F8F9FA]">unedited, continuous unboxing video</strong>.</li>
            <li>Short description of the damage, defect, missing item, or wrong product.</li>
          </ol>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={claimUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-amber-500 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0D10] shadow-[0_10px_24px_rgba(245,158,11,0.3)] transition hover:bg-amber-400"
            >
              Submit 24-Hr Claim on WhatsApp →
            </a>
            <Link
              href="/terms"
              className="inline-flex items-center rounded-full bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-zinc-200 ring-1 ring-white/[0.1] transition hover:text-amber-300"
            >
              Read Terms &amp; Conditions
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
