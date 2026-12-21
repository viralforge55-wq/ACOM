import Link from "next/link";
import { CatalogFilters } from "@/components/CatalogFilters";
import { ProductCard } from "@/components/ProductCard";
import { TrendingShowcase } from "@/components/TrendingShowcase";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";
import { fetchCatalog, fetchCategories } from "@/lib/server/catalog_repository";
import type { CatalogSort } from "@/types/catalog";

export const dynamic = "force-dynamic";

const ALLOWED_SORTS = new Set<CatalogSort>(["newest", "popular", "price_asc", "price_desc"]);

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

const TRUST_ITEMS = [
  { label: "Cash on Delivery", sub: "Pay at doorstep", icon: "₹" },
  { label: "Free Delivery", sub: "All across India", icon: "→" },
  { label: "Quality Checked", sub: "Before dispatch", icon: "✓" },
  { label: "WhatsApp Support", sub: "Real demos & tracking", icon: "◎" },
];

const FAQS = [
  {
    q: "How do I place a Cash on Delivery (COD) order?",
    a: "Pick your product, click Order Now, fill in your address and mobile number — no account or login needed. Confirm once on WhatsApp and we dispatch your parcel.",
  },
  {
    q: "Can I see a real product demo video before ordering?",
    a: "Yes. Tap 'Request Video' on any product card to get an unedited real-life demo clip on WhatsApp before your order ships.",
  },
  {
    q: "How long does delivery take?",
    a: "Most metro cities receive orders in 3–5 business days; other Indian PIN codes in 5–7 business days with tracking shared on WhatsApp.",
  },
  {
    q: "What if a product arrives damaged or defective?",
    a: "Record a quick unboxing video when opening the parcel and message us on WhatsApp within 48 hours for a replacement or resolution.",
  },
];

export default async function HomePage({ searchParams }: HomePageProps) {
  const sp = await searchParams;
  const pageParsed = Number.parseInt(firstParam(sp.page) || "1", 10);
  const page = Number.isFinite(pageParsed) && pageParsed >= 1 ? pageParsed : 1;
  const q = firstParam(sp.q).trim().slice(0, 120);
  const category = firstParam(sp.category).trim().toLowerCase() || undefined;
  const sortRaw = (firstParam(sp.sort).trim().toLowerCase() || "newest") as CatalogSort;
  const sort: CatalogSort = ALLOWED_SORTS.has(sortRaw) ? sortRaw : "newest";

  const [catalogRes, categoriesRes] = await Promise.all([
    fetchCatalog({
      page,
      page_size: 12,
      category,
      sales_type: "AFFILIATE",
      sort,
      q: q || undefined,
    }),
    fetchCategories(),
  ]);

  const categories = categoriesRes.envelope.ok ? categoriesRes.envelope.data.categories : [];
  const items = catalogRes.envelope.ok ? catalogRes.envelope.data.items : [];
  const meta = catalogRes.envelope.ok ? catalogRes.envelope.meta : null;

  const heroProducts = DROPSHIP_LAUNCH_CATALOG.slice(0, 3);
  const compareProducts = [
    DROPSHIP_LAUNCH_CATALOG[0],
    DROPSHIP_LAUNCH_CATALOG[2],
    DROPSHIP_LAUNCH_CATALOG[3],
  ];

  function pageHref(targetPage: number): string {
    const qs = new URLSearchParams();
    qs.set("page", String(targetPage));
    if (q) qs.set("q", q);
    if (sort !== "newest") qs.set("sort", sort);
    if (category) qs.set("category", category);
    return `/?${qs.toString()}`;
  }

  return (
    <div className="space-y-16">
      {/* Split-Tone Premium Hero Banner (SmartNest × Vaso) */}
      <section className="overflow-hidden rounded-3xl bg-pedestal">
        <div className="grid grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Smart Home · Wellness · Utility
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Everyday Smart Gadgets, Fair Prices.
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Curated utility essentials tested for real daily use — delivered across India with
              Cash on Delivery and transparent pricing.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#trending"
                className="rounded-full bg-accent px-7 py-3 text-xs font-semibold text-white transition hover:bg-accent-hover"
              >
                Shop Trending
              </a>
              <Link
                href="/order"
                className="rounded-full border border-line bg-surface px-6 py-3 text-xs font-semibold text-ink transition hover:border-ink/40"
              >
                Quick Order Form
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
              {TRUST_ITEMS.map((t) => (
                <div key={t.label} className="space-y-1">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-xs font-semibold text-accent">
                    {t.icon}
                  </span>
                  <p className="text-xs font-semibold text-ink">{t.label}</p>
                  <p className="text-[11px] text-muted">{t.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <Link
              href={`/shop/${heroProducts[2].slug}`}
              className="col-span-2 flex aspect-[16/9] items-center justify-center rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroProducts[2].imageUrl}
                alt={heroProducts[2].title}
                className="h-full w-full object-contain"
              />
            </Link>
            {heroProducts.slice(0, 2).map((p) => (
              <Link
                key={p.slug}
                href={`/shop/${p.slug}`}
                className="group flex flex-col items-center rounded-2xl border border-line bg-white p-4 text-center shadow-sm transition hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  className="h-28 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="mt-2 text-[11px] font-semibold text-ink">₹{p.priceInr}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Direct-Order Dropship Showcase with Category Pills & Video Buttons */}
      <TrendingShowcase products={DROPSHIP_LAUNCH_CATALOG} />

      {/* 3-Product Quick Compare Matrix (SmartNest style) */}
      <section aria-label="Compare bestsellers" className="space-y-5">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Side-by-Side
          </p>
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            Compare &amp; Choose Best
          </h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-pedestal/60 text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-semibold">Feature</th>
                {compareProducts.map((p) => (
                  <th key={p.slug} className="px-5 py-3.5 font-semibold text-ink">
                    {p.title.split("—")[0].trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="px-5 py-3.5 text-muted">Best For</td>
                {compareProducts.map((p) => (
                  <td key={p.slug} className="px-5 py-3.5 font-medium text-ink">
                    {p.bestFor}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-5 py-3.5 text-muted">Power</td>
                {compareProducts.map((p) => (
                  <td key={p.slug} className="px-5 py-3.5 text-ink">
                    {p.powerSpec}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-5 py-3.5 text-muted">COD + Free Shipping</td>
                {compareProducts.map((p) => (
                  <td key={p.slug} className="px-5 py-3.5 font-semibold text-accent">
                    ✓ Included
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-5 py-3.5 text-muted">Price</td>
                {compareProducts.map((p) => (
                  <td key={p.slug} className="px-5 py-3.5 text-base font-semibold tabular-nums text-ink">
                    ₹{p.priceInr}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Verified Amazon Affiliate Deals Section */}
      <section id="affiliate" aria-label="Amazon India Deals" className="space-y-6 border-t border-line pt-12">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Verified Affiliate Picks · Amazon.in
          </p>
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            Kitchen Essentials
          </h2>
        </div>

        <CatalogFilters
          categories={categories}
          activeCategory={category}
          query={q}
          sort={sort}
          basePath="/"
        />

        {!catalogRes.envelope.ok ? (
          <div
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            Unable to load the live catalog right now. Please refresh in a moment.
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface px-6 py-12 text-center">
            <p className="font-serif text-lg text-ink">No matching published products</p>
            <p className="mt-1 text-sm text-muted">
              {q
                ? `No published listings matched "${q}".`
                : "There are currently no published listings in this view."}
            </p>
            {q || category ? (
              <Link
                href="/"
                className="mt-4 inline-block text-xs font-medium text-accent underline underline-offset-2"
              >
                Clear filters
              </Link>
            ) : null}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-xs text-muted">
              <p>
                Showing <span className="font-medium text-ink">{items.length}</span> of{" "}
                <span className="font-medium text-ink">{meta?.total ?? items.length}</span> verified{" "}
                {(meta?.total ?? items.length) === 1 ? "deal" : "deals"}
              </p>
              <p>Page {meta?.page ?? page}</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>

            {meta && (meta.page > 1 || meta.has_next) ? (
              <nav
                aria-label="Pagination"
                className="flex items-center justify-between border-t border-line pt-6 text-sm"
              >
                {meta.page > 1 ? (
                  <Link
                    href={pageHref(meta.page - 1)}
                    className="rounded-full border border-line bg-surface px-5 py-2 text-ink hover:border-ink/40"
                  >
                    ← Previous
                  </Link>
                ) : (
                  <span />
                )}

                {meta.has_next ? (
                  <Link
                    href={pageHref(meta.page + 1)}
                    className="rounded-full border border-line bg-surface px-5 py-2 text-ink hover:border-ink/40"
                  >
                    Next →
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </>
        )}
      </section>

      {/* Editorial FAQ Accordion (Vaso style) */}
      <section aria-label="Frequently Asked Questions" className="mx-auto max-w-3xl space-y-5">
        <div className="space-y-1 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Questions
          </p>
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            Before You Order
          </h2>
        </div>
        <div className="divide-y divide-line rounded-2xl border border-line bg-surface px-6">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                <span>{f.q}</span>
                <span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
