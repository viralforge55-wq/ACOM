import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { AddToBagControls } from "@/components/AddToBagControls";
import { CornerDemoPreview } from "@/components/CornerDemoPreview";
import { ProductDetailsTabs } from "@/components/ProductDetailsTabs";
import { ProductVRViewer } from "@/components/ProductVRViewer";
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
  const askUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
    `Hi ACOM! I have a question about: ${product.title} (₹${product.priceInr})`,
  )}`;

  const guarantees = [
    { title: "Secure Checkout", sub: "Prepaid online", icon: ShieldCheck },
    { title: "Tracked Shipping", sub: "Flat ₹60 per order", icon: Truck },
    { title: "24-Hr Claim", sub: "Unboxing video proof", icon: RefreshCw },
    { title: "Quality Checked", sub: "Before dispatch", icon: CheckCircle2 },
  ];

  return (
    <article className="space-y-8 pb-24 sm:space-y-10 sm:pb-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="truncate text-xs text-zinc-400">
        <Link href="/" className="transition hover:text-amber-400">
          Home
        </Link>{" "}
        <span aria-hidden="true" className="mx-1.5 text-zinc-600">
          /
        </span>{" "}
        <Link href="/#catalog" className="transition hover:text-amber-400">
          {product.category}
        </Link>{" "}
        <span aria-hidden="true" className="mx-1.5 text-zinc-600">
          /
        </span>{" "}
        <span className="text-[#F8F9FA]">{product.title}</span>
      </nav>

      {/* Clean, Short Split Hero (Balanced Height, Fast Scroll) */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <ProductVRViewer
            imageUrl={product.imageUrl}
            explodedImageUrl={product.explodedImageUrl}
            hotspots={product.explodedHotspots}
            title={product.title}
          />
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]">
              <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-amber-300">
                {product.category}
              </span>
              <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-zinc-200">
                {product.powerSpec}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300">
                In Stock
              </span>
            </div>

            <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#F8F9FA] sm:text-4xl">
              {product.title}
            </h1>
            <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">{product.shortDesc}</p>
          </div>

          <div className="space-y-4 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-5 shadow-[0_20px_48px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.05] sm:rounded-3xl sm:p-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-3.5">
              <div>
                <p className="text-2xl font-bold tabular-nums text-amber-400 sm:text-3xl">
                  ₹{product.priceInr.toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-300 sm:text-xs">
                  Flat ₹60 delivery per order · Zero hidden charges
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold text-amber-300 sm:text-[11px]">
                ₹60 Shipping
              </span>
            </div>

            <div className="space-y-2.5">
              <AddToBagControls slug={product.slug} priceInr={product.priceInr} />
              <a
                href={askUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center text-xs font-medium text-zinc-400 underline underline-offset-4 transition hover:text-amber-300"
              >
                Ask a Question on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              {guarantees.map((g) => {
                const Icon = g.icon;
                return (
                  <div
                    key={g.title}
                    className="flex items-start gap-2 rounded-xl bg-[#0B0D10]/70 p-2.5 ring-1 ring-white/[0.04] sm:p-3"
                  >
                    <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400 sm:h-4 sm:w-4" />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-[#F8F9FA] sm:text-xs">
                        {g.title}
                      </p>
                      <p className="truncate text-[10px] text-zinc-400 sm:text-[11px]">{g.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-zinc-400">
            <strong className="text-zinc-200">Best for:</strong> {product.bestFor} ·{" "}
            <strong className="text-zinc-200">Delivery:</strong> Varies by PIN code &amp; courier
          </p>
        </div>
      </div>

      {/* Collapsible More Details (Why Buy · How to Use · Specs & Box) */}
      <ProductDetailsTabs product={product} />

      {/* Visual Real-World Use Gallery */}
      <section className="space-y-4">
        <div className="space-y-0.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400 sm:text-[11px]">
            Real-World Use Cases
          </p>
          <h2 className="text-lg font-bold text-[#F8F9FA] sm:text-2xl">
            See Where &amp; How It&rsquo;s Used
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {product.useGallery.map((item) => (
            <div
              key={item.caption}
              className="group overflow-hidden rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] shadow-[0_18px_45px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.04] transition hover:-translate-y-1 hover:ring-amber-500/30"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#0F1217]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={`${product.title} — ${item.caption}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141A]/75 via-transparent to-transparent"
                />
              </div>
              <div className="space-y-1 p-3 sm:space-y-1.5 sm:p-4">
                <h3 className="text-xs font-semibold text-[#F8F9FA] sm:text-sm">{item.caption}</h3>
                <p className="text-[11px] leading-relaxed text-zinc-300 sm:text-xs">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-lg font-bold text-[#F8F9FA] sm:text-2xl">More From ACOM</h2>
          <Link href="/#catalog" className="text-xs font-semibold text-amber-400 hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/shop/${item.slug}`}
              className="group flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-3 shadow-[0_14px_34px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] transition hover:-translate-y-1 hover:ring-amber-500/35 sm:p-4"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0F1217]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/40 via-transparent to-transparent"
                />
              </div>
              <div className="mt-3 space-y-0.5 sm:space-y-1">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400 sm:text-[10px]">
                  {item.category}
                </p>
                <p className="line-clamp-2 text-xs font-semibold text-[#F8F9FA] sm:text-sm">
                  {item.title}
                </p>
                <p className="text-sm font-bold tabular-nums text-amber-400 sm:text-base">
                  ₹{item.priceInr.toLocaleString("en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Only renders when a real product .mp4 videoUrl exists */}
      <CornerDemoPreview title={product.title} videoUrl={product.videoUrl} />

      {/* Sticky Mobile Action Bar — sits cleanly ABOVE MobileBottomNav */}
      <div className="fixed inset-x-0 bottom-16 z-40 flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B0D10]/95 px-4 py-2.5 backdrop-blur-xl sm:hidden">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-zinc-300">+ ₹60 Delivery</p>
          <p className="text-lg font-bold tabular-nums text-amber-400">₹{product.priceInr}</p>
        </div>
        <Link
          href={`/order?product=${encodeURIComponent(product.slug)}`}
          className="rounded-full bg-amber-500 px-6 py-2.5 text-xs font-semibold text-[#0B0D10]"
        >
          Buy Now
        </Link>
      </div>
    </article>
  );
}
