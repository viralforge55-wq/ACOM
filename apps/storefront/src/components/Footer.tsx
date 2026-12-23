import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  return (
    <footer className="mt-12 border-t border-white/[0.06] bg-[#090B0E] pb-20 md:mt-16 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Direct Support Banner (honest, no fake demo video promises) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#171510] to-[#13161B] p-6 ring-1 ring-amber-500/20 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <h2 className="text-base font-semibold text-[#F8F9FA]">
                Questions about a product or order?
              </h2>
              <p className="mt-1 text-xs text-zinc-300">
                Reach us directly on WhatsApp (+91 94940 26218) for specs, availability, or tracking.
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

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-5 border-t border-white/[0.06] pt-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-bold tracking-[0.14em] text-[#F8F9FA]">ACOM</span>
            <span className="ml-3">
              © {new Date().getFullYear()} · Everyday Utility Store, India
            </span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/order" className="transition hover:text-amber-400">
              Shop Now
            </Link>
            <Link href="/about" className="transition hover:text-amber-400">
              About
            </Link>
            <Link href="/privacy-policy" className="transition hover:text-amber-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-amber-400">
              Terms &amp; Returns
            </Link>
            <Link href="/affiliate-disclosure" className="transition hover:text-amber-400">
              Affiliate Disclosure
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
