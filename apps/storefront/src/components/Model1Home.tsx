"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Plus, Truck } from "lucide-react";
import { useCart } from "@/components/CartContext";
import type { DropshipLaunchProduct } from "@/lib/dropship_catalog";

type Props = {
  products: ReadonlyArray<DropshipLaunchProduct>;
};

const FAQS = [
  {
    q: "What payment options are available?",
    a: "Choose your preferred payment method directly at checkout with zero hidden charges.",
  },
  {
    q: "How do I know if a product fits my daily use?",
    a: "Every product page includes an exploded parts view, real-use scenarios, what is inside the box, and exact power specs.",
  },
  {
    q: "How long does delivery take?",
    a: "Delivery time depends on your PIN code, location, and courier availability. Tracking details are shared once your order is dispatched.",
  },
  {
    q: "What if an item arrives damaged?",
    a: "Claims are accepted strictly within 24 hours of delivery with an unedited, continuous unboxing video sent on WhatsApp. No proof, no return.",
  },
];

/**
 * Model 1 Obsidian Flagship Homepage — soft layered depth, zero thick borders,
 * high-contrast Inter typography, and single moving Amber (#F59E0B) scroll rail.
 */
export function Model1Home({ products }: Props) {
  const { addItem } = useCart();
  const [scrollP, setScrollP] = useState(0);
  const [activeCard, setActiveCard] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const quickAdd = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(slug, 1);
    setJustAdded(slug);
    window.setTimeout(() => setJustAdded(null), 1200);
  };

  const neckMassager = products[0];
  const petBrush = products[1] ?? products[0];
  const carVac = products[2] ?? products[0];
  const scrubber = products[3] ?? products[0];
  const steamIron = products[4] ?? products[0];

  const row1 = [carVac, neckMassager];
  const row2 = [scrubber, petBrush, steamIron];

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollP(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onMove = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>(".m1-card").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="relative pb-6 pt-2">
      {/* Subtle Ambient Page Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 -z-10 h-[520px] w-[960px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(ellipse at center, rgba(245,158,11,0.28), transparent 68%)",
        }}
      />

      {/* Left Vertical Amber Scroll Thread */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 hidden w-[2px] rounded-full bg-white/[0.06] lg:block"
        style={{ top: "48px" }}
      >
        <div
          className="w-full rounded-full bg-gradient-to-b from-amber-500/20 via-amber-400 to-amber-500 shadow-[0_0_14px_rgba(245,158,11,0.85)] transition-all duration-150"
          style={{ height: `${Math.max(18, scrollP * 100)}%` }}
        />
      </div>

      {/* Split Hero Section */}
      <section className="grid grid-cols-1 items-center gap-10 pb-16 lg:grid-cols-12 lg:pb-20 lg:pl-8">
        <div className="space-y-6 lg:col-span-6">
          <h1 className="text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F8F9FA] sm:text-5xl lg:text-[56px]">
            Everyday Utility.
            <br />
            Engineered to Last.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            5 curated smart gadgets built for everyday homes, cars, and travel.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-semibold text-[#0B0D10] shadow-[0_10px_30px_rgba(245,158,11,0.38)] transition hover:bg-amber-400 hover:shadow-[0_12px_40px_rgba(245,158,11,0.52)]"
            >
              Shop Collection <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/order"
              className="rounded-full bg-white/[0.06] px-6 py-3 text-sm font-medium text-zinc-100 ring-1 ring-white/[0.08] backdrop-blur-md transition hover:bg-white/[0.1] hover:text-amber-300"
            >
              Order Now
            </Link>
          </div>
          <p className="pt-2 text-xs font-medium text-zinc-300/90">
            Shipping Charges Apply at Checkout <span className="mx-1.5 text-zinc-600">·</span> 24-Hr Video-Proof Claim{" "}
            <span className="mx-1.5 text-zinc-600">·</span> Quality Checked
          </p>
        </div>

        {/* Right Layered Product Showcase Stage (zero harsh borders) */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#181C24]/90 via-[#12151B]/95 to-[#0C0E13] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.05] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full opacity-40 blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(245,158,11,0.42), transparent 70%)",
              }}
            />
            <div className="relative grid grid-cols-2 items-center gap-5">
              <Link
                href={`/shop/${carVac.slug}`}
                className="group relative flex aspect-square overflow-hidden rounded-2xl bg-[#0F1217] shadow-[0_14px_34px_rgba(0,0,0,0.55)] ring-1 ring-white/[0.06] transition duration-300 hover:-translate-y-1 hover:ring-amber-500/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={carVac.imageUrl}
                  alt={carVac.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0B0D10]/50 via-transparent to-transparent"
                />
              </Link>
              <Link
                href={`/shop/${neckMassager.slug}`}
                className="group relative flex aspect-square overflow-hidden rounded-2xl bg-[#0F1217] shadow-[0_14px_34px_rgba(0,0,0,0.55)] ring-1 ring-white/[0.06] transition duration-300 hover:-translate-y-1 hover:ring-amber-500/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={neckMassager.imageUrl}
                  alt={neckMassager.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0B0D10]/50 via-transparent to-transparent"
                />
              </Link>
            </div>
            <div className="relative mt-5 flex items-center justify-between text-xs text-zinc-300">
              <span>Featured Collection</span>
              <span className="font-semibold text-amber-400">In Stock · Pan-India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Compact 2-Column Mobile / 2+3 Desktop Bento Grid */}
      <section id="catalog" className="space-y-4 lg:pl-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {row1.map((p, idx) => {
            const isActive = activeCard === idx;
            return (
              <Link
                key={p.slug}
                href={`/shop/${p.slug}`}
                onMouseEnter={() => setActiveCard(idx)}
                className={`m1-card amber-spot relative flex flex-col-reverse justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#171B23] via-[#13161C] to-[#0F1217] p-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1 sm:min-h-[196px] sm:flex-row sm:items-center sm:gap-5 sm:p-6 ${
                  isActive
                    ? "ring-1 ring-amber-500/45 shadow-[0_22px_50px_rgba(0,0,0,0.55),0_0_28px_rgba(245,158,11,0.12)]"
                    : "ring-1 ring-white/[0.04] hover:ring-amber-500/30"
                }`}
              >
                <div className="relative z-10 flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-[#F8F9FA] sm:text-lg">
                      {p.title
                        .split("—")[0]
                        .replace("3-in-1 Wireless Portable ", "")
                        .replace("Portable ", "")}
                    </h2>
                    <p className="mt-0.5 hidden text-xs text-zinc-300 sm:block">{p.subtitle}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-8 sm:justify-start sm:gap-3">
                    <p className="text-base font-bold tabular-nums text-amber-400 sm:text-2xl">
                      ₹{p.priceInr}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => quickAdd(e, p.slug)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition sm:px-3 sm:text-[11px] ${
                        justAdded === p.slug
                          ? "bg-amber-500 text-[#0B0D10]"
                          : "bg-white/[0.08] text-zinc-100 ring-1 ring-white/[0.1] hover:bg-amber-500 hover:text-[#0B0D10]"
                      }`}
                    >
                      {justAdded === p.slug ? "✓" : "+ Add"}
                    </button>
                  </div>
                </div>
                <div className="relative z-10 aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-[#0F1217] shadow-[0_10px_28px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.06] sm:h-36 sm:w-36 sm:rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/35 via-transparent to-transparent"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {row2.map((p, idx) => {
            const cardIndex = idx + 2;
            const isActive = activeCard === cardIndex;
            return (
              <Link
                key={p.slug}
                href={`/shop/${p.slug}`}
                onMouseEnter={() => setActiveCard(cardIndex)}
                className={`m1-card amber-spot relative flex flex-col-reverse justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#171B23] via-[#13161C] to-[#0F1217] p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.42)] transition duration-300 hover:-translate-y-1 sm:min-h-[184px] sm:flex-row sm:items-center sm:gap-4 sm:p-5 ${
                  isActive
                    ? "ring-1 ring-amber-500/45 shadow-[0_20px_46px_rgba(0,0,0,0.52),0_0_24px_rgba(245,158,11,0.12)]"
                    : "ring-1 ring-white/[0.04] hover:ring-amber-500/30"
                }`}
              >
                <div className="relative z-10 flex flex-1 flex-col justify-between">
                  <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-[#F8F9FA] sm:text-base">
                    {p.title
                      .split("(")[0]
                      .replace("Rechargeable ", "")
                      .replace("Portable ", "")
                      .replace(" & Garment Steamer", "")}
                  </h3>
                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-8 sm:justify-start sm:gap-2.5">
                    <p className="text-sm font-bold tabular-nums text-amber-400 sm:text-xl">
                      ₹{p.priceInr.toLocaleString("en-IN")}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => quickAdd(e, p.slug)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                        justAdded === p.slug
                          ? "bg-amber-500 text-[#0B0D10]"
                          : "bg-white/[0.08] text-zinc-100 ring-1 ring-white/[0.1] hover:bg-amber-500 hover:text-[#0B0D10]"
                      }`}
                    >
                      {justAdded === p.slug ? "✓" : "+ Add"}
                    </button>
                  </div>
                </div>
                <div className="relative z-10 aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-[#0F1217] shadow-[0_8px_22px_rgba(0,0,0,0.42)] ring-1 ring-white/[0.06] sm:h-24 sm:w-24">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/35 via-transparent to-transparent"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How It Works (3 Layered Cards) */}
      <section id="how-it-works" className="mt-24 space-y-6 lg:pl-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            How It Works
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#F8F9FA] sm:text-3xl">
            Clear specs. Honest fulfillment.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              num: "01",
              icon: CheckCircle2,
              title: "Inspect Before You Buy",
              desc: "Explore the exploded hardware view, real-world uses, and exact box contents on every page.",
            },
            {
              num: "02",
              icon: MessageCircle,
              title: "Order Confirmation",
              desc: "Confirm your Order ID on WhatsApp so we ship to the exact address with no delays.",
            },
            {
              num: "03",
              icon: Truck,
              title: "Tracked Dispatch",
              desc: "Delivery timelines vary by location and courier availability. Tracking is shared once shipped.",
            },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 shadow-[0_14px_34px_rgba(0,0,0,0.38)] ring-1 ring-white/[0.04]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.16em] text-amber-400">
                    STEP {s.num}
                  </span>
                  <Icon className="h-4 w-4 text-amber-400" />
                </div>
                <h3 className="text-base font-semibold text-[#F8F9FA]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Compact FAQ Accordion */}
      <section className="mt-24 max-w-3xl space-y-5 lg:pl-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Questions
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#F8F9FA]">
            Before you order
          </h2>
        </div>
        <div className="divide-y divide-white/[0.06] rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] px-6 shadow-[0_14px_34px_rgba(0,0,0,0.38)] ring-1 ring-white/[0.04]">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-[#F8F9FA]"
                >
                  <span>{item.q}</span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-amber-400 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">{item.a}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
