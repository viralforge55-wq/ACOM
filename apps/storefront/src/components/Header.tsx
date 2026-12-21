import Link from "next/link";

export function Header() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  return (
    <div className="sticky top-0 z-40">
      <div className="bg-accent px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white">
        Free Pan-India Delivery · Cash on Delivery Available · Quality Checked Before Dispatch
      </div>
      <header className="border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="flex items-baseline gap-2.5 text-ink no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="font-serif text-2xl font-semibold tracking-tight">ACOM</span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:inline">
              Smart Store
            </span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-5 text-sm text-muted sm:gap-7">
            <Link href="/#trending" className="hidden transition-colors hover:text-ink sm:inline">
              Trending
            </Link>
            <Link href="/#affiliate" className="hidden transition-colors hover:text-ink sm:inline">
              Amazon Deals
            </Link>
            <Link href="/order" className="font-medium text-ink transition-colors hover:text-accent">
              Order
            </Link>
            <Link href="/about" className="hidden transition-colors hover:text-ink md:inline">
              About
            </Link>
          </nav>

          <a
            href={`https://wa.me/${waNum}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
          >
            WhatsApp Support
          </a>
        </div>
      </header>
    </div>
  );
}
