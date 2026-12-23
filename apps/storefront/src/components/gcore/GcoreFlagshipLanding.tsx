"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowRight,
  Car,
  ChevronRight,
  Flame,
  HeartPulse,
  MessageCircle,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import type { DropshipLaunchProduct } from "@/lib/dropship_catalog";
import { AcomGlobeCanvas } from "./AcomGlobeCanvas";
import { GcoreHeroCircuit } from "./GcoreHeroCircuit";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  products: ReadonlyArray<DropshipLaunchProduct>;
};

const USE_CASES = [
  {
    icon: Car,
    title: "Auto & Dashboard",
    desc: "Cordless suction clears crumbs, pet fur, and AC vents in 60 seconds.",
  },
  {
    icon: HeartPulse,
    title: "Work From Home",
    desc: "Compact EMS neck relief between long desk sessions and calls.",
  },
  {
    icon: Sparkles,
    title: "Kitchen & Bath",
    desc: "High-torque motorized scrubber cuts tile stains without elbow strain.",
  },
  {
    icon: Zap,
    title: "Pet Grooming",
    desc: "Fine anti-static steam mist detangles fur with zero flying hair.",
  },
  {
    icon: Flame,
    title: "Business Travel",
    desc: "Foldable 2-in-1 steamer refreshes shirts right inside hotel rooms.",
  },
  {
    icon: Truck,
    title: "Shadowfax COD",
    desc: "Pay ₹0 in advance. Track every order and pay only on delivery.",
  },
];

const FAQS = [
  {
    q: "Do I pay anything in advance for Cash on Delivery?",
    a: "No. You pay ₹0 online and pay the exact invoice amount only when Shadowfax delivers your parcel.",
  },
  {
    q: "Can I verify the real product before dispatch?",
    a: "Yes. Every product has a dedicated WhatsApp desk (+91 94940 26218) where we share unedited demo clips before shipping.",
  },
  {
    q: "How fast is delivery across India?",
    a: "Orders are confirmed on WhatsApp and dispatched within 24–48 hours. Metro delivery averages 3–5 business days; other PIN codes 5–7 days.",
  },
  {
    q: "What if an item arrives damaged or defective?",
    a: "Share a quick unboxing video on WhatsApp within 48 hours of delivery for a free replacement.",
  },
];

export function GcoreFlagshipLanding({ products }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState(products[2]?.slug ?? products[0]?.slug ?? "");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const activeProduct = products.find((p) => p.slug === selectedSlug) ?? products[0];
  const carVac = products[2] ?? products[0];
  const neckMassager = products[0];
  const petBrush = products[1] ?? products[0];
  const scrubber = products[3] ?? products[0];
  const steamIron = products[4] ?? products[0];

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / max)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance stagger (settled cleanly on mount)
        gsap.from(".hero-stagger", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        // Hero scroll-linked parallax separation
        gsap.to(".hero-parallax", {
          y: -70,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        gsap.to(".hero-beam", {
          x: 65,
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        // Continuous subtle float on hero glass nodes
        gsap.to(".gcore-float", {
          y: "-=8",
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          stagger: 0.28,
          ease: "sine.inOut",
        });

        // Staggered scroll reveals for section blocks & cards
        gsap.utils.toArray<HTMLElement>(".reveal-block").forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Desktop: gentle pinned globe stage with scroll-driven scale & bloom
        mm.add("(min-width: 1024px)", () => {
          gsap.fromTo(
            ".globe-scrub",
            { scale: 0.8, y: 28, opacity: 0.72 },
            {
              scale: 1.08,
              y: -14,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#network",
                start: "top 8%",
                end: "+=420",
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
              },
            },
          );
        });

        // Mobile / tablet: unpinned smooth scale
        mm.add("(max-width: 1023px)", () => {
          gsap.fromTo(
            ".globe-scrub",
            { scale: 0.88, opacity: 0.75 },
            {
              scale: 1.02,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#network",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    // Magnetic amber border glow on dark bento cards
    const handleMouse = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>(".amber-spot").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", handleMouse);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen w-full overflow-x-clip bg-[#030304] text-white">
      {/* Top Scroll-Linked Amber Laser Line */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[120] h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-amber-200 shadow-[0_0_12px_#F59E0B]"
        style={{ width: `${progress * 100}%` }}
      />

      {/* Slim Top Announcement Bar */}
      <div className="relative z-40 border-b border-white/[0.07] bg-[#030304] text-[11px] text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <span>
            <strong className="text-amber-400">DIRECT COD:</strong> 5 Verified Smart Gadgets · Free
            Pan-India Shadowfax Delivery
          </span>
          <span className="hidden sm:inline">WhatsApp Desk · +91 94940 26218</span>
        </div>
      </div>

      {/* Floating Capsule Sticky Navbar (collapses on scroll like Gcore) */}
      <div className="fixed inset-x-0 top-3 z-[100] flex justify-center px-4">
        <nav
          className={`flex w-full items-center justify-between gap-3 rounded-full border transition-all duration-300 ${
            scrolled
              ? "max-w-3xl border-amber-500/30 bg-[#0D0F13]/85 px-4 py-2 shadow-[0_14px_45px_rgba(0,0,0,0.7),0_0_24px_rgba(245,158,11,0.12)] backdrop-blur-xl"
              : "mt-8 max-w-6xl border-transparent bg-transparent px-4 py-2.5"
          }`}
        >
          <a href="#hero" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 text-xs font-black text-black shadow-[0_0_14px_rgba(245,158,11,0.5)]">
              A
            </span>
            <span className="text-sm font-bold tracking-[0.18em] text-white">ACOM</span>
          </a>

          <div className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#intro" className="transition hover:text-white">
              Overview
            </a>
            <a href="#bento" className="transition hover:text-white">
              Collection
            </a>
            <a href="#network" className="transition hover:text-white">
              Delivery
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/order"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                scrolled
                  ? "bg-white text-black hover:bg-amber-400"
                  : "bg-amber-500 text-black shadow-[0_0_22px_rgba(245,158,11,0.45)] hover:bg-amber-400"
              }`}
            >
              Order COD
            </Link>
          </div>
        </nav>
      </div>

      {/* 01 & 02: HERO + CIRCUIT CONNECTIONS */}
      <GcoreHeroCircuit />

      {/* 03: HIGH-CONTRAST LIGHT INTRODUCTION SPLIT (Dark → White Transition) */}
      <section
        id="intro"
        className="relative bg-[#F7F6F3] py-24 text-[#111318] sm:py-32"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="reveal-block space-y-5 lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600">
              Curated Utility Standard
            </p>
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
              Fewer gadgets. Verified before every dispatch.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
              Instead of bloated marketplace listings, ACOM curates five high-utility essentials
              with transparent specs, unedited demo clips, and zero-advance Cash on Delivery.
            </p>
            <div className="flex flex-wrap gap-6 border-t border-zinc-200 pt-6 text-xs">
              <div>
                <p className="text-2xl font-bold text-[#111318]">₹0</p>
                <p className="text-zinc-500">Advance required</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111318]">4–7d</p>
                <p className="text-zinc-500">Pan-India delivery</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111318]">100%</p>
                <p className="text-zinc-500">Quality checked</p>
              </div>
            </div>
          </div>

          <div className="reveal-block relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[32px] opacity-60 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 60% 40%, rgba(245,158,11,0.38), transparent 68%)",
              }}
            />
            <div className="relative overflow-hidden rounded-[28px] border border-zinc-200 bg-white p-8 shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={carVac.imageUrl}
                alt={carVac.title}
                className="mx-auto h-72 w-full object-contain"
              />
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
                <div>
                  <p className="text-xs font-semibold text-zinc-900">{carVac.title}</p>
                  <p className="text-[11px] text-zinc-500">{carVac.subtitle}</p>
                </div>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700">
                  ₹{carVac.priceInr} COD
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04: DARK ASYMMETRIC BENTO GRID (60/40 → 33/33/33) */}
      <section id="bento" className="relative bg-[#050507] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="reveal-block mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
              Active Drop Catalog
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Unleash everyday efficiency
            </h2>
            <p className="mt-4 text-sm text-zinc-400 sm:text-base">
              Five verified drops engineered for daily comfort, cleaning, cars, and travel.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* Row 1: 60 / 40 */}
            <Link
              href={`/shop/${carVac.slug}`}
              className="amber-spot reveal-block group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0D0F13] p-7 transition hover:border-amber-500/50 md:col-span-7"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                {carVac.category}
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{carVac.title}</h3>
              <p className="mt-2 max-w-md text-xs text-zinc-400 sm:text-sm">{carVac.shortDesc}</p>
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-2xl font-bold text-amber-400">₹{carVac.priceInr}</span>
                  <p className="mt-1 flex items-center gap-1 text-xs text-zinc-300 group-hover:text-amber-300">
                    Inspect specs <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={carVac.imageUrl}
                  alt={carVac.title}
                  className="h-36 w-36 rounded-2xl bg-white p-2 object-contain transition-transform duration-500 group-hover:scale-105 sm:h-44 sm:w-44"
                />
              </div>
            </Link>

            <Link
              href={`/shop/${neckMassager.slug}`}
              className="amber-spot reveal-block group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0D0F13] p-7 transition hover:border-amber-500/50 md:col-span-5"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                {neckMassager.category}
              </span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {neckMassager.title.split("—")[0]}
              </h3>
              <p className="mt-2 text-xs text-zinc-400">{neckMassager.subtitle}</p>
              <div className="mt-6 flex items-end justify-between gap-3">
                <span className="text-2xl font-bold text-amber-400">₹{neckMassager.priceInr}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={neckMassager.imageUrl}
                  alt={neckMassager.title}
                  className="h-32 w-32 rounded-2xl bg-white p-2 object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* Row 2: 33 / 33 / 33 */}
            {[scrubber, petBrush, steamIron].map((p) => (
              <Link
                key={p.slug}
                href={`/shop/${p.slug}`}
                className="amber-spot reveal-block group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0D0F13] p-6 transition hover:border-amber-500/50 md:col-span-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                    {p.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-zinc-400">{p.subtitle}</p>
                </div>
                <div className="mt-6 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-xl font-bold text-amber-400">₹{p.priceInr}</span>
                    <p className="mt-0.5 text-[11px] text-zinc-500 group-hover:text-zinc-300">
                      COD Ready →
                    </p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-24 w-24 rounded-xl bg-white p-1.5 object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 05: LARGE 3D ROTATING DOTTED GLOBE SECTION (Scroll-linked scale) */}
      <section
        id="network"
        className="relative overflow-hidden bg-[#030304] py-24 text-center text-white sm:py-32"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="reveal-block">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
              Pan-India Fulfillment Network
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Dispatched fast. Tracked to every PIN code.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400">
              Direct Shadowfax pickup and COD remittance connecting Hyderabad, Mumbai, Delhi,
              Bengaluru, Kolkata, and 18,000+ Indian PIN codes.
            </p>
          </div>
          <div className="globe-scrub mx-auto mt-8 max-w-3xl">
            <AcomGlobeCanvas />
          </div>
        </div>
      </section>

      {/* 06 & 07: LIGHT-MODE INTERACTIVE EXPERIENCE & USE CASES */}
      <section id="experience" className="relative bg-[#FFFFFF] py-24 text-[#111318] sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="reveal-block mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600">
              Experience It Now
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Discover your everyday upgrade
            </h2>
          </div>

          {/* Interactive Product Playground Card (Gcore white glow box) */}
          <div className="reveal-block mx-auto max-w-4xl rounded-[28px] border border-amber-500/30 bg-[#FAF9F7] p-6 shadow-[0_24px_70px_rgba(245,158,11,0.12)] sm:p-10">
            <div className="flex flex-wrap justify-center gap-2">
              {products.map((p) => {
                const active = p.slug === activeProduct.slug;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-amber-500 bg-amber-500 text-black shadow-[0_6px_20px_rgba(245,158,11,0.3)]"
                        : "border-zinc-200 bg-white text-zinc-700 hover:border-amber-400"
                    }`}
                  >
                    {p.category}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
              <div className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-white p-6 sm:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProduct.imageUrl}
                  alt={activeProduct.title}
                  className="h-52 w-full object-contain"
                />
              </div>
              <div className="space-y-4 sm:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  {activeProduct.bestFor} · {activeProduct.powerSpec}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-[#111318]">
                  {activeProduct.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">{activeProduct.shortDesc}</p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="text-3xl font-bold text-[#111318]">
                    ₹{activeProduct.priceInr}
                  </span>
                  <Link
                    href="/order"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-500 hover:text-black"
                  >
                    Order COD <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/shop/${activeProduct.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-5 py-2.5 text-xs font-semibold text-zinc-700 transition hover:border-amber-500"
                  >
                    <Play className="h-3 w-3" /> Demo &amp; Specs
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3x2 Use Cases Grid */}
          <div className="mt-20">
            <h3 className="reveal-block mb-10 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
              A flexible solution for every room
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {USE_CASES.map((u) => {
                const Icon = u.icon;
                return (
                  <div
                    key={u.title}
                    className="reveal-block rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6 transition hover:border-amber-500/60"
                  >
                    <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="text-base font-semibold text-[#111318]">{u.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{u.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 08: DARK 3-COLUMN HIGHLIGHTED DEALS (Gcore Pricing Section) */}
      <section className="bg-[#050507] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="reveal-block mb-14 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
              Transparent COD Pricing
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Pick your utility drop
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { p: petBrush, badge: "Starter Pick", featured: false },
              { p: carVac, badge: "Most Popular", featured: true },
              { p: steamIron, badge: "Travel Flagship", featured: false },
            ].map(({ p, badge, featured }) => (
              <div
                key={p.slug}
                className={`reveal-block flex flex-col justify-between rounded-3xl border p-8 ${
                  featured
                    ? "border-amber-500/70 bg-gradient-to-b from-amber-500/[0.12] to-[#0D0F13] shadow-[0_0_50px_rgba(245,158,11,0.14)]"
                    : "border-white/[0.08] bg-[#0D0F13]"
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                    {badge}
                  </span>
                  <div className="mt-3 text-4xl font-bold tracking-tight">₹{p.priceInr}</div>
                  <p className="mt-1 text-sm text-zinc-300">{p.title}</p>
                  <ul className="mt-6 space-y-2.5 text-xs text-zinc-400">
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> {p.powerSpec}
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> Zero-advance Cash on Delivery
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> Free Pan-India Shipping
                    </li>
                  </ul>
                </div>
                <Link
                  href="/order"
                  className={`mt-8 block w-full rounded-full py-3 text-center text-xs font-semibold transition ${
                    featured
                      ? "bg-amber-500 text-black shadow-[0_0_24px_rgba(245,158,11,0.4)] hover:bg-amber-400"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-amber-500/60"
                  }`}
                >
                  Order Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09: DARK FAQ ACCORDION */}
      <section id="faq" className="bg-[#030304] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="reveal-block mb-12 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
              FAQ
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions before you order
            </h2>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-white sm:text-base"
                  >
                    <span>{item.q}</span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-amber-400 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10: MASSIVE AMBER GLOW CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#030304] py-24 text-center text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-140px] mx-auto h-[380px] max-w-4xl rounded-full opacity-80 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(245,158,11,0.34) 0%, rgba(234,88,12,0.12) 45%, transparent 72%)",
          }}
        />
        <div className="reveal-block relative z-10 mx-auto max-w-2xl px-4">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Want to see a live demo first?
          </h2>
          <p className="mt-4 text-sm text-zinc-400 sm:text-base">
            Message our WhatsApp desk for unedited clips, bulk inquiries, or instant COD order
            confirmation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/919494026218?text=Hi%20ACOM%2C%20please%20share%20demo%20videos%20for%20your%20COD%20gadgets."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-semibold text-black shadow-[0_0_32px_rgba(245,158,11,0.45)] transition hover:bg-amber-400"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white hover:border-amber-500/50"
            >
              Back to Live Store <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11: WARM-EDGE MULTI-COLUMN FOOTER */}
      <footer className="relative border-t border-amber-500/25 bg-[#030304] pb-20 pt-14 text-zinc-400 sm:pb-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-black">
                A
              </span>
              <span className="text-sm font-bold tracking-[0.18em] text-white">ACOM</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed">
              Curated utility essentials shipped across India with Cash on Delivery.
            </p>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-semibold text-white">Collection</p>
            {products.slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                href={`/shop/${p.slug}`}
                className="block transition hover:text-amber-400"
              >
                {p.category}
              </Link>
            ))}
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-semibold text-white">Store</p>
            <Link href="/order" className="block transition hover:text-amber-400">
              Order COD
            </Link>
            <Link href="/about" className="block transition hover:text-amber-400">
              About ACOM
            </Link>
            <Link href="/" className="block transition hover:text-amber-400">
              Affiliate Index
            </Link>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-semibold text-white">Policies</p>
            <Link href="/privacy-policy" className="block transition hover:text-amber-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="block transition hover:text-amber-400">
              Terms of Service
            </Link>
            <Link href="/affiliate-disclosure" className="block transition hover:text-amber-400">
              Affiliate Disclosure
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-white/[0.08] px-4 pt-6 text-[11px] sm:px-6">
          <span>© 2026 ACOM · India</span>
          <span>Gcore-Style Recreation · Obsidian + Moving Amber</span>
        </div>
      </footer>
    </div>
  );
}
