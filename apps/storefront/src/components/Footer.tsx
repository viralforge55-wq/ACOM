import Link from "next/link";

export function Footer() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  return (
    <footer className="mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-accent px-6 py-10 text-white sm:flex sm:items-center sm:justify-between sm:px-12 sm:py-12">
          <div className="max-w-lg space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
              Smart Finds · India
            </p>
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">
              Get real demos &amp; new gadget drops on WhatsApp.
            </h2>
            <p className="text-sm text-white/80">
              Ask for live product videos, COD availability, or order tracking anytime.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-0">
            <a
              href={`https://wa.me/${waNum}?text=${encodeURIComponent("Hi ACOM! Please share latest trending gadgets & demo videos.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-xs font-semibold text-accent transition hover:bg-pedestal"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/order"
              className="rounded-full border border-white/30 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md space-y-2">
              <p className="font-serif text-lg font-semibold text-ink">ACOM</p>
              <p className="text-xs leading-relaxed text-muted">
                Curated home, wellness, car, and kitchen gadgets priced transparently for Indian
                homes. Direct orders include Cash on Delivery; affiliate links redirect to Amazon.in.
              </p>
            </div>

            <nav
              aria-label="Legal and company"
              className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted"
            >
              <Link href="/order" className="hover:text-ink">
                Direct Order
              </Link>
              <Link href="/affiliate-disclosure" className="hover:text-ink">
                Affiliate Disclosure
              </Link>
              <Link href="/privacy-policy" className="hover:text-ink">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-ink">
                Terms
              </Link>
              <Link href="/about" className="hover:text-ink">
                About
              </Link>
            </nav>
          </div>

          <p className="mt-8 border-t border-line pt-6 text-xs text-muted">
            © {new Date().getFullYear()} PROJECT ACOM. All direct orders confirmed before dispatch.
          </p>
        </div>
      </div>
    </footer>
  );
}
