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
            className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-surface transition-shadow duration-300 hover:shadow-md"
          >
            <div>
              <div className="relative overflow-hidden rounded-2xl bg-pedestal p-6">
                <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
                  COD Available
                </span>

                {p.videoUrl ? (
                  <a
                    href={p.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-medium text-white hover:bg-ink"
                  >
                    ▶ Watch Demo
                  </a>
                ) : (
                  <a
                    href={`https://wa.me/${waNum}?text=${encodeURIComponent(`Hi ACOM! Please share the real demo video for: ${p.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-[10px] font-medium text-ink transition hover:bg-accent hover:text-white"
                  >
                    ▶ Request Video
                  </a>
                )}

                <div className="flex aspect-square items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full rounded-xl object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="space-y-1.5 px-2 pt-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  {p.category} · {p.subtitle}
                </p>
                <h3 className="font-serif text-lg font-medium leading-snug text-ink">{p.title}</h3>
                <p className="text-xs leading-relaxed text-muted">{p.shortDesc}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between px-2 pb-2 pt-3">
              <div>
                <p className="text-xl font-semibold tabular-nums text-ink">₹{p.priceInr}</p>
                <p className="text-[11px] text-muted">Free shipping included</p>
              </div>
              <Link
                href={`/order?product=${encodeURIComponent(p.slug)}`}
                className="rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-accent-hover"
              >
                Order Now
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
