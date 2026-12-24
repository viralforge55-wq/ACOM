"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ListChecks,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import type { DropshipLaunchProduct } from "@/lib/dropship_catalog";

type TabId = "why" | "how" | "specs";

export function ProductDetailsTabs({ product }: { product: DropshipLaunchProduct }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<TabId>("why");

  const tabs: Array<{ id: TabId; label: string }> = [
    { id: "why", label: "Why Buy" },
    { id: "how", label: "How to Use" },
    { id: "specs", label: "Specs & Box" },
  ];

  return (
    <section className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] shadow-[0_14px_34px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.06]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.02]"
      >
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
            More Details
          </p>
          <p className="mt-0.5 truncate text-sm font-semibold text-[#F8F9FA]">
            Why Buy · How to Use · Specs &amp; Inside the Box
          </p>
        </div>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-amber-300 ring-1 ring-white/[0.08]">
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {open && (
        <div className="space-y-5 border-t border-white/[0.06] px-5 pb-5 pt-4">
          {/* Tab Switcher */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  tab === item.id
                    ? "bg-amber-500 text-[#0B0D10]"
                    : "bg-white/[0.06] text-zinc-300 ring-1 ring-white/[0.08] hover:text-amber-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === "why" && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
                  <Sparkles className="h-3.5 w-3.5" /> What It Does &amp; Why It Helps
                </p>
                <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                  {product.problemSolved}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5 rounded-xl bg-[#0F1217] p-4 ring-1 ring-white/[0.06]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Without It (Manual Way)
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {product.whySwitch.manualWay}
                  </p>
                </div>
                <div className="space-y-1.5 rounded-xl bg-amber-500/[0.08] p-4 ring-1 ring-amber-500/25">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    With This Product
                  </p>
                  <p className="text-xs leading-relaxed text-[#F8F9FA]">
                    {product.whySwitch.withProduct}
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-200">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                {product.whoIsItFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium text-zinc-300 ring-1 ring-white/[0.08]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-2 text-xs text-zinc-300 sm:grid-cols-2">
                <p>
                  <strong className="text-[#F8F9FA]">Time / Effort Saved:</strong>{" "}
                  {product.whySwitch.savesLabel}
                </p>
                <p>
                  <strong className="text-[#F8F9FA]">Where It Helps:</strong>{" "}
                  {product.whySwitch.whereItHelps}
                </p>
              </div>
            </div>
          )}

          {tab === "how" && (
            <div className="space-y-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
                <ListChecks className="h-3.5 w-3.5" /> 3 Easy Steps
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {product.howToUse.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-xl bg-[#0B0D10]/70 p-3.5 ring-1 ring-white/[0.05] sm:flex-col sm:gap-2"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-[11px] font-bold text-amber-400 ring-1 ring-amber-500/30">
                      0{idx + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-zinc-200">{step}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/[0.07] p-3 text-xs leading-relaxed text-zinc-200 ring-1 ring-amber-500/20">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <p>
                  <strong className="text-amber-300">Good to Know:</strong> {product.careNote}
                </p>
              </div>
            </div>
          )}

          {tab === "specs" && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="overflow-hidden rounded-xl bg-[#0B0D10]/60 ring-1 ring-white/[0.05]">
                <dl className="grid grid-cols-2 divide-x divide-y divide-white/[0.05] text-xs">
                  <div className="px-3.5 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Category</dt>
                    <dd className="mt-0.5 font-medium text-[#F8F9FA]">{product.category}</dd>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Highlight</dt>
                    <dd className="mt-0.5 font-medium text-[#F8F9FA]">{product.subtitle}</dd>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Power</dt>
                    <dd className="mt-0.5 font-medium text-[#F8F9FA]">{product.powerSpec}</dd>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Best For</dt>
                    <dd className="mt-0.5 font-medium text-[#F8F9FA]">{product.bestFor}</dd>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Dimensions</dt>
                    <dd className="mt-0.5 font-medium text-[#F8F9FA]">{product.dimensions}</dd>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Weight</dt>
                    <dd className="mt-0.5 font-medium text-[#F8F9FA]">{product.weight}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-2.5 rounded-xl bg-[#0B0D10]/60 p-4 ring-1 ring-white/[0.05]">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
                  <PackageCheck className="h-4 w-4" /> Inside the Box
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-200">
                  {product.inTheBox.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
