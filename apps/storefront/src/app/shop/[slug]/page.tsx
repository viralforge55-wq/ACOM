import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";

type ShopProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return DROPSHIP_LAUNCH_CATALOG.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ShopProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = DROPSHIP_LAUNCH_CATALOG.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.title} — ₹${product.priceInr}`,
    description: product.shortDesc,
  };
}

export default async function ShopProductPage({ params }: ShopProductPageProps) {
  const { slug } = await params;
  const product = DROPSHIP_LAUNCH_CATALOG.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = DROPSHIP_LAUNCH_CATALOG.filter((p) => p.slug !== product.slug).slice(0, 3);
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  const videoReqUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
    `Hi ACOM! Please share a real demo video for: ${product.title} (₹${product.priceInr})`,
  )}`;

  const guarantees = [
    { title: "Cash on Delivery", sub: "Pay when parcel arrives", icon: "₹" },
    { title: "Free Shipping", sub: "Pan-India standard delivery", icon: "→" },
    { title: "48-Hr Replacement", sub: "With quick unboxing video", icon: "↺" },
    { title: "Quality Checked", sub: "Inspected before dispatch", icon: "✓" },
  ];

  const steps = [
    { step: "Order Today", desc: "No login needed — pick COD or UPI in 30 seconds." },
    { step: "WhatsApp Confirm", desc: "We verify your address & dispatch within 24–48 hrs." },
    { step: "Delivered (3–6 Days)", desc: "Track live updates & pay cash at your doorstep." },
  ];

  return (
    <article className="space-y-14 pb-20 sm:pb-0">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>{" "}
        <span aria-hidden="true">/</span>{" "}
        <Link href="/#trending" className="hover:text-ink">
          {product.category}
        </Link>{" "}
        <span aria-hidden="true">/</span> <span className="text-ink">{product.title}</span>
      </nav>

      {/* Main PDP Split Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Framed Gallery + Real Demo Video Card */}
        <div className="space-y-4 lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-sm">
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full rounded-xl object-contain"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-pedestal px-5 py-4">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-ink">See It Work in Real Life</p>
              <p className="text-[11px] text-muted">
                {product.videoUrl
                  ? "Watch the real product demonstration clip."
                  : "Request an unedited demo clip on WhatsApp before ordering."}
              </p>
            </div>
            <a
              href={product.videoUrl || videoReqUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent"
            >
              {product.videoUrl ? "▶ Watch Demo" : "▶ Request Video"}
            </a>
          </div>
        </div>

        {/* Right: Title, Price, Guarantees, Primary CTAs */}
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
              <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">
                {product.category}
              </span>
              <span className="rounded-full border border-line bg-surface px-3 py-1 text-muted">
                {product.powerSpec}
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                In Stock
              </span>
            </div>

            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
              {product.title}
            </h1>
            <p className="text-sm leading-relaxed text-muted">{product.shortDesc}</p>
          </div>

          {/* Pricing & Primary Action Card */}
          <div className="space-y-5 rounded-3xl border border-line bg-surface p-6 shadow-sm">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-3xl font-semibold tabular-nums text-ink">₹{product.priceInr}</p>
                <p className="mt-0.5 text-xs text-muted">
                  Inclusive of free pan-India shipping · Zero hidden charges
                </p>
              </div>
              <span className="rounded-full bg-pedestal px-3 py-1 text-[11px] font-semibold text-ink">
                COD Ready
              </span>
            </div>

            <div className="space-y-3">
              <Link
                href={`/order?product=${encodeURIComponent(product.slug)}`}
                className="block w-full rounded-full bg-accent px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Order Now — Cash on Delivery (₹{product.priceInr})
              </Link>
              <a
                href={videoReqUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-full border border-line bg-surface px-6 py-3 text-center text-xs font-semibold text-ink transition hover:border-ink/40"
              >
                Ask a Question on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {guarantees.map((g) => (
                <div key={g.title} className="flex items-start gap-2.5 rounded-xl bg-pedestal p-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-semibold text-accent">
                    {g.icon}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">{g.title}</p>
                    <p className="text-[11px] text-muted">{g.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications Table */}
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="border-b border-line bg-pedestal/60 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted">
              Key Specifications
            </div>
            <dl className="divide-y divide-line text-sm">
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Category</dt>
                <dd className="font-medium text-ink">{product.category}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Highlight</dt>
                <dd className="font-medium text-ink">{product.subtitle}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Power Type</dt>
                <dd className="font-medium text-ink">{product.powerSpec}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Best For</dt>
                <dd className="font-medium text-ink">{product.bestFor}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-medium text-accent">Free (3–6 Business Days)</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Payment</dt>
                <dd className="font-medium text-ink">COD or UPI / Card</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* How Ordering Works */}
      <section className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
        <div className="mb-6 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Simple &amp; Safe
          </p>
          <h2 className="font-serif text-2xl font-medium text-ink">How Your Order Arrives</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {steps.map((s, idx) => (
            <div key={s.step} className="space-y-2 rounded-2xl bg-pedestal p-5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
                {idx + 1}
              </span>
              <h3 className="font-serif text-lg font-medium text-ink">{s.step}</h3>
              <p className="text-xs leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-2xl font-medium text-ink">You May Also Like</h2>
          <Link href="/#trending" className="text-xs font-semibold text-accent underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/shop/${item.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 transition hover:shadow-md"
            >
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                  {item.category}
                </p>
                <p className="font-serif text-base font-medium text-ink">{item.title}</p>
                <p className="text-sm font-semibold tabular-nums text-accent">₹{item.priceInr}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur sm:hidden">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-muted">Free Delivery · COD</p>
          <p className="text-lg font-semibold tabular-nums text-ink">₹{product.priceInr}</p>
        </div>
        <Link
          href={`/order?product=${encodeURIComponent(product.slug)}`}
          className="rounded-full bg-accent px-6 py-2.5 text-xs font-semibold text-white"
        >
          Order Now
        </Link>
      </div>
    </article>
  );
}
