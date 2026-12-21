"use client";

import Link from "next/link";
import { useState } from "react";
import type { DropshipLaunchProduct } from "@/lib/dropship_catalog";

type TrendingShowcaseProps = {
  products: ReadonlyArray<DropshipLaunchProduct>;
};

export function TrendingShowcase({ products }: TrendingShowcaseProps) {
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const [activeCat, setActiveCat] = useState("All");

  const filtered =
    activeCat === "All" ? products : products.filter((p) => p.category === activeCat);

  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");

  return (
    <section id="trending" aria-label="Trending direct-order gadgets" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Direct Order · Free Pan-India Delivery
          </p>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
            Trending Gadgets
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {categories.map((cat) => {
            const active = cat === activeCat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-accent text-white"
                    : "border border-line bg-surface text-muted hover:border-ink/30 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <article
            key={p.slug}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-3 shadow-sm transition-all duration-300 hover:border-ink/30 hover:shadow-md"
          >
            <div>
              <div className="relative overflow-hidden rounded-xl bg-white p-4">
                <span className="absolute left-3 top-3 z-10 rounded-full bg-pedestal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
                  COD · Free Ship
                </span>

                <a
                  href={
                    p.videoUrl ||
                    `https://wa.me/${waNum}?text=${encodeURIComponent(`Hi ACOM! Please share the real demo video for: ${p.title}`)}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-medium text-white transition hover:bg-accent"
                >
                  {p.videoUrl ? "▶ Demo" : "▶ Video"}
                </a>

                <Link href={`/shop/${p.slug}`} className="flex aspect-square items-center justify-center pt-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              </div>

              <div className="space-y-1.5 px-2 pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                  {p.category} · {p.subtitle}
                </p>
                <h3 className="font-serif text-lg font-medium leading-snug text-ink">
                  <Link href={`/shop/${p.slug}`} className="hover:text-accent">
                    {p.title}
                  </Link>
                </h3>
                <p className="text-xs leading-relaxed text-muted">{p.shortDesc}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-line px-2 pb-1 pt-3.5">
              <div>
                <p className="text-xl font-semibold tabular-nums text-ink">₹{p.priceInr}</p>
                <p className="text-[11px] text-muted">Free delivery</p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/shop/${p.slug}`}
                  className="rounded-full border border-line px-3.5 py-2 text-xs font-medium text-ink transition hover:border-ink/40"
                >
                  Details
                </Link>
                <Link
                  href={`/order?product=${encodeURIComponent(p.slug)}`}
                  className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-hover"
                >
                  Order
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
