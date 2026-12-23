import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  return (
    <footer className="mt-12 border-t border-white/[0.06] bg-[#090B0E] pb-20 md:mt-16 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Direct Online Support Banner */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#171510] to-[#13161B] p-6 ring-1 ring-amber-500/20 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <h2 className="text-base font-semibold text-[#F8F9FA]">
                Need help with a product or order?
              </h2>
              <p className="mt-1 text-xs text-zinc-300">
                100% online store · Reach us on WhatsApp (+91 94940 26218) for specs, tracking, or
                24-hour delivery claims.
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${waNum}?text=${encodeURIComponent(
              "Hi ACOM! I have a question about one of your products.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-500 px-6 py-2.5 text-xs font-semibold text-[#0B0D10] shadow-[0_0_24px_rgba(245,158,11,0.3)] transition hover:bg-amber-400"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Categorized Bottom Navigation (no offline address, policies kept out of top nav) */}
        <div className="grid grid-cols-2 gap-8 border-t border-white/[0.06] pt-8 text-xs sm:grid-cols-4">
          <div className="col-span-2 space-y-2.5 sm:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-extrabold tracking-[0.14em] text-[#F8F9FA]"
            >
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B]" />
              ACOM
            </Link>
            <p className="max-w-xs leading-relaxed text-zinc-400">
              Online-only everyday utility store serving pan-India with flat ₹60 tracked shipping
              and transparent checkout pricing.
            </p>
          </div>

          <nav aria-label="Shop links" className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F8F9FA]">
              Shop
            </p>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link href="/#catalog" className="transition hover:text-amber-400">
                  All Gadgets
                </Link>
              </li>
              <li>
                <Link href="/order" className="transition hover:text-amber-400">
                  Checkout &amp; Bag
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition hover:text-amber-400">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-amber-400">
                  About ACOM
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Policies" className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F8F9FA]">
              Policies
            </p>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link href="/terms" className="transition hover:text-amber-400">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="transition hover:text-amber-400">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="transition hover:text-amber-400">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-amber-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="transition hover:text-amber-400">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Support links" className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F8F9FA]">
              Support
            </p>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link href="/contact" className="transition hover:text-amber-400">
                  Contact &amp; Help Center
                </Link>
              </li>
              <li>
                <Link href="/return-policy#checklist" className="transition hover:text-amber-400">
                  24-Hr Video Claim Guide
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${waNum}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-amber-400"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-zinc-500">
          <span>© {new Date().getFullYear()} ACOM · Online Store, India</span>
          <span>No offline retail store · Digital support only</span>
        </div>
      </div>
    </footer>
  );
}
