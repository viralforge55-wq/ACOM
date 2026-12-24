import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertCircle,
  CheckCircle2,
  ListChecks,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { AddToBagControls } from "@/components/AddToBagControls";
import { CornerDemoPreview } from "@/components/CornerDemoPreview";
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
    { title: "Secure Checkout", sub: "Options at checkout", icon: ShieldCheck },
    { title: "Tracked Shipping", sub: "Flat ₹60 per order", icon: Truck },
    { title: "24-Hr Claim", sub: "Unboxing video proof", icon: RefreshCw },
    { title: "Quality Checked", sub: "Before dispatch", icon: CheckCircle2 },
  ];

  return (
    <article className="space-y-12 pb-24 sm:space-y-14 sm:pb-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-zinc-300">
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

      {/* Main Split PDP */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Real Exploded 3D Teardown Viewer + Box Contents */}
        <div className="space-y-5 lg:col-span-6">
          <ProductVRViewer
            imageUrl={product.imageUrl}
            explodedImageUrl={product.explodedImageUrl}
            hotspots={product.explodedHotspots}
            title={product.title}
          />

          <div className="space-y-3 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.38)] ring-1 ring-white/[0.04]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-400">
              <PackageCheck className="h-4 w-4" /> Inside the Box
            </div>
            <ul className="space-y-2 text-xs text-zinc-200">
              {product.inTheBox.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Title, Price, Action & Specs */}
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
              <span className="rounded-full bg-amber-500/15 px-3 py-1 text-amber-300">
                {product.category}
              </span>
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-zinc-200">
                {product.powerSpec}
              </span>
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-zinc-100">
                In Stock
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#F8F9FA] sm:text-4xl">
              {product.title}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-300">{product.shortDesc}</p>
          </div>

          {/* Plain-English Value Proposition: What Is It & Why You Need It */}
          <div className="space-y-4 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-5 ring-1 ring-amber-500/20">
            <div className="space-y-1.5">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                <Sparkles className="h-3.5 w-3.5" /> What It Does &amp; Why It Helps
              </p>
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                {product.problemSolved}
              </p>
            </div>
            <ul className="space-y-2 border-t border-white/[0.06] pt-3.5">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.whoIsItFor.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium text-zinc-300 ring-1 ring-white/[0.08]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-5 rounded-3xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04]">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
              <div>
                <p className="text-3xl font-bold tabular-nums text-amber-400">
                  ₹{product.priceInr.toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 text-xs text-zinc-300">
                  Flat ₹60 delivery per order · Zero hidden charges
                </p>
              </div>
              <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
                ₹60 Shipping
              </span>
            </div>

            <div className="space-y-3">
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

            <div className="grid grid-cols-2 gap-3 pt-1">
              {guarantees.map((g) => {
                const Icon = g.icon;
                return (
                  <div
                    key={g.title}
                    className="flex items-start gap-2.5 rounded-xl bg-[#0B0D10]/70 p-3 ring-1 ring-white/[0.04]"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold text-[#F8F9FA]">{g.title}</p>
                      <p className="text-[11px] text-zinc-300">{g.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Specs Table (no fixed delivery timeline) */}
          <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] shadow-[0_16px_38px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04]">
            <div className="border-b border-white/[0.06] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              Key Specifications
            </div>
            <dl className="divide-y divide-white/[0.05] text-sm">
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Category</dt>
                <dd className="font-medium text-[#F8F9FA]">{product.category}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Highlight</dt>
                <dd className="font-medium text-[#F8F9FA]">{product.subtitle}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Power Type</dt>
                <dd className="font-medium text-[#F8F9FA]">{product.powerSpec}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Best For</dt>
                <dd className="font-medium text-[#F8F9FA]">{product.bestFor}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Dimensions</dt>
                <dd className="font-medium text-[#F8F9FA]">{product.dimensions}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Weight</dt>
                <dd className="font-medium text-[#F8F9FA]">{product.weight}</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Delivery</dt>
                <dd className="text-right font-medium text-amber-400">
                  Depends on location &amp; courier
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-zinc-300">Payment</dt>
                <dd className="font-medium text-[#F8F9FA]">Options shown at checkout</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Why Switch? Manual Way vs With This Product */}
      <section className="space-y-5 rounded-3xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.42)] ring-1 ring-white/[0.04] sm:p-8">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Why Buy This?
          </p>
          <h2 className="text-2xl font-bold text-[#F8F9FA]">
            Manual Way vs. With This Product
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-2xl bg-[#0F1217] p-5 ring-1 ring-white/[0.06]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Without It (Manual / Usual Way)
            </p>
            <p className="text-sm leading-relaxed text-zinc-300">
              {product.whySwitch.manualWay}
            </p>
          </div>
          <div className="space-y-2 rounded-2xl bg-amber-500/[0.08] p-5 ring-1 ring-amber-500/30">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              With This Product
            </p>
            <p className="text-sm leading-relaxed text-[#F8F9FA]">
              {product.whySwitch.withProduct}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-4 text-xs sm:grid-cols-2">
          <div className="flex items-center gap-2 text-zinc-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              <strong className="text-[#F8F9FA]">Time / Effort Saved:</strong>{" "}
              {product.whySwitch.savesLabel}
            </span>
          </div>
          <div className="flex items-center gap-2 text-zinc-200">
            <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              <strong className="text-[#F8F9FA]">Where It Helps:</strong>{" "}
              {product.whySwitch.whereItHelps}
            </span>
          </div>
        </div>
      </section>

      {/* How to Use in 3 Simple Steps + Honest Tip */}
      <section className="space-y-5 rounded-3xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.42)] ring-1 ring-white/[0.04] sm:p-8">
        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            <ListChecks className="h-3.5 w-3.5" /> Simple Setup
          </p>
          <h2 className="text-2xl font-bold text-[#F8F9FA]">How to Use (3 Easy Steps)</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {product.howToUse.map((step, idx) => (
            <div
              key={step}
              className="space-y-2 rounded-2xl bg-[#0B0D10]/70 p-4 ring-1 ring-white/[0.05]"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-amber-400 ring-1 ring-amber-500/30">
                0{idx + 1}
              </span>
              <p className="text-xs leading-relaxed text-zinc-200">{step}</p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/[0.07] p-3.5 text-xs leading-relaxed text-zinc-200 ring-1 ring-amber-500/20">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            <strong className="text-amber-300">Good to Know:</strong> {product.careNote}
          </p>
        </div>
      </section>

      {/* Visual Real-World Use Gallery (Real Supplier In-Use Photos) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Real-World Use Cases
          </p>
          <h2 className="text-2xl font-bold text-[#F8F9FA]">See Where &amp; How It&rsquo;s Used</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141A]/70 via-transparent to-transparent"
                />
              </div>
              <div className="space-y-1.5 p-5">
                <h3 className="text-sm font-semibold text-[#F8F9FA]">{item.caption}</h3>
                <p className="text-xs leading-relaxed text-zinc-300">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-[#F8F9FA]">More From ACOM</h2>
          <Link href="/#catalog" className="text-xs font-semibold text-amber-400 hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/shop/${item.slug}`}
              className="group flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.04] transition hover:-translate-y-1 hover:ring-amber-500/35"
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
              <div className="mt-4 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                  {item.category}
                </p>
                <p className="text-sm font-semibold text-[#F8F9FA]">{item.title}</p>
                <p className="text-base font-bold tabular-nums text-amber-400">
                  ₹{item.priceInr.toLocaleString("en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Subtle Corner Visual Demo Preview (cycles real photos; auto-plays <video> if videoUrl is set) */}
      <CornerDemoPreview
        title={product.title}
        slides={product.useGallery}
        videoUrl={product.videoUrl}
      />

      {/* Sticky Mobile Action Bar — sits cleanly ABOVE MobileBottomNav (zero overlap!) */}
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
