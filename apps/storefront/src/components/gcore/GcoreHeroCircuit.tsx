"use client";

import Link from "next/link";
import { Car, Flame, HeartPulse, ShieldCheck, Sparkles, Truck, Zap } from "lucide-react";

const LEFT_NODES = [
  { icon: Car, label: "Car Vacuum", sub: "₹899", href: "/shop/portable-mini-car-vacuum-cleaner", top: "16%", left: "4%" },
  { icon: HeartPulse, label: "Neck Massager", sub: "₹799", href: "/shop/electric-neck-pulse-massager-3in1", top: "50%", left: "0%" },
  { icon: Sparkles, label: "Spin Scrubber", sub: "₹999", href: "/shop/5-in-1-electric-spin-scrubber", top: "82%", left: "8%" },
];

const RIGHT_NODES = [
  { icon: Zap, label: "Pet Brush", sub: "₹599", href: "/shop/steam-pet-grooming-brush-3in1", top: "16%", right: "4%" },
  { icon: Flame, label: "Steam Iron", sub: "₹1,199", href: "/shop/portable-2in1-steam-iron-garment-steamer", top: "50%", right: "0%" },
  { icon: Truck, label: "Shadowfax COD", sub: "Free Ship", href: "/order", top: "82%", right: "8%" },
];

/**
 * Refined Gcore-reference Hero:
 * Full-viewport pitch-black #020203 canvas, multi-layer diagonal volumetric amber/orange
 * beam flare, tight high-impact centered headline, dual pill CTAs, oversized glowing
 * ACOM hub processor, and multi-channel animated PCB circuit traces.
 */
export function GcoreHeroCircuit() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[96vh] flex-col justify-center overflow-hidden bg-[#020203] pb-16 pt-28 text-white sm:pb-20 sm:pt-32"
    >
      {/* Multi-layered Gcore Diagonal Volumetric Orange/Amber Light Beam */}
      <div
        aria-hidden="true"
        className="hero-beam pointer-events-none absolute -right-48 -top-44 h-[760px] w-[1080px] -rotate-[24deg] rounded-full opacity-95 blur-[64px]"
        style={{
          background:
            "radial-gradient(ellipse at 52% 45%, rgba(251,146,60,0.42) 0%, rgba(245,158,11,0.22) 32%, rgba(234,88,12,0.08) 54%, rgba(2,2,3,0) 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-beam pointer-events-none absolute -right-24 top-10 h-[150px] w-[760px] -rotate-[29deg] opacity-90 blur-[26px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(245,158,11,0) 0%, rgba(253,186,116,0.62) 48%, rgba(249,115,22,0.42) 70%, rgba(245,158,11,0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-55 blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,158,11,0.28) 0%, rgba(234,88,12,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.48) 0.75px, transparent 0.75px)",
          backgroundSize: "30px 30px",
          maskImage: "radial-gradient(ellipse at 50% 48%, black 32%, transparent 80%)",
        }}
      />

      <div className="hero-parallax relative z-10 mx-auto w-full max-w-6xl px-4 text-center sm:px-6">
        <div className="hero-stagger mb-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium tracking-wide text-zinc-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_12px_#F59E0B]" />
          <span className="text-amber-300">Direct COD Release</span>
          <span className="text-zinc-600">·</span>
          <span>5 Verified Smart Gadgets</span>
        </div>

        <h1 className="hero-stagger mx-auto max-w-4xl text-[42px] font-medium leading-[1.0] tracking-[-0.042em] text-white sm:text-[66px] lg:text-[82px]">
          Smart Utility{" "}
          <span className="bg-gradient-to-b from-white via-zinc-100 to-amber-300/90 bg-clip-text text-transparent">
            at the Doorstep
          </span>
        </h1>

        <p className="hero-stagger mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-[17px]">
          Boost daily convenience across home, car, and travel with quality-checked essentials,
          unedited demo clips, and zero-advance Cash on Delivery.
        </p>

        <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#bento"
            className="rounded-full bg-gradient-to-b from-amber-400 to-orange-500 px-8 py-3.5 text-sm font-semibold text-black shadow-[0_0_38px_rgba(245,158,11,0.5)] transition duration-200 hover:scale-[1.02] hover:shadow-[0_0_52px_rgba(245,158,11,0.72)]"
          >
            Explore 5 Drops
          </a>
          <Link
            href="/order"
            className="rounded-full border border-white/15 bg-white/[0.04] px-8 py-3.5 text-sm font-medium text-white backdrop-blur-md transition duration-200 hover:border-amber-500/60 hover:bg-white/[0.07]"
          >
            Order Cash on Delivery
          </Link>
        </div>

        {/* Enlarged Central Processor Hub + Multi-Channel PCB Circuit Traces */}
        <div className="hero-stagger relative mx-auto mt-14 h-[250px] max-w-5xl sm:mt-16 sm:h-[320px]">
          <svg
            viewBox="0 0 1000 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Base circuit bus traces */}
            <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.25" fill="none">
              <path d="M 155 54 L 340 54 L 420 144 L 500 144" />
              <path d="M 165 62 L 336 62 L 414 150 L 500 150" opacity="0.45" />
              <path d="M 120 160 L 500 160" />
              <path d="M 185 262 L 340 262 L 420 176 L 500 176" />
              <path d="M 845 54 L 660 54 L 580 144 L 500 144" />
              <path d="M 835 62 L 664 62 L 586 150 L 500 150" opacity="0.45" />
              <path d="M 880 160 L 500 160" />
              <path d="M 815 262 L 660 262 L 580 176 L 500 176" />
              {/* Vertical drop power bus */}
              <path d="M 476 218 L 476 318" />
              <path d="M 492 218 L 492 320" />
              <path d="M 508 218 L 508 320" />
              <path d="M 524 218 L 524 318" />
            </g>

            {/* Glowing animated amber signal pulses */}
            <g
              stroke="#F97316"
              strokeWidth="2.1"
              fill="none"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 8px #F59E0B)" }}
            >
              <path className="gcore-pulse" d="M 155 54 L 340 54 L 420 144 L 500 144" />
              <path className="gcore-pulse-delay" d="M 120 160 L 500 160" />
              <path className="gcore-pulse" d="M 185 262 L 340 262 L 420 176 L 500 176" />
              <path className="gcore-pulse-delay" d="M 845 54 L 660 54 L 580 144 L 500 144" />
              <path className="gcore-pulse" d="M 880 160 L 500 160" />
              <path className="gcore-pulse-delay" d="M 815 262 L 660 262 L 580 176 L 500 176" />
              <path className="gcore-pulse" d="M 492 218 L 492 320" />
              <path className="gcore-pulse-delay" d="M 508 218 L 508 320" />
            </g>
          </svg>

          {/* Center Glowing ACOM Core Hub */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-amber-400/70 bg-gradient-to-b from-[#1D1B18] via-[#0F0F12] to-[#070709] shadow-[0_0_95px_rgba(245,158,11,0.38),0_0_26px_rgba(249,115,22,0.32),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_0_30px_rgba(245,158,11,0.18)] sm:h-32 sm:w-32">
              <div className="flex flex-col items-center">
                <ShieldCheck className="mb-1.5 h-6 w-6 text-amber-400" />
                <span className="text-base font-bold tracking-[0.2em] text-white">ACOM</span>
                <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-amber-300/90">
                  COD HUB
                </span>
              </div>
            </div>
          </div>

          {/* Left Floating Glass Nodes */}
          {LEFT_NODES.map((node) => {
            const Icon = node.icon;
            return (
              <Link
                key={node.label}
                href={node.href}
                style={{ top: node.top, left: node.left }}
                className="gcore-float group absolute z-10 hidden -translate-y-1/2 items-center gap-3 rounded-2xl border border-white/12 bg-[#0C0E12]/92 px-4 py-3 text-left shadow-[0_14px_38px_rgba(0,0,0,0.55)] backdrop-blur-xl transition duration-200 hover:border-amber-400/70 hover:shadow-[0_0_30px_rgba(245,158,11,0.24)] sm:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold leading-tight text-white">{node.label}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-amber-400">{node.sub}</p>
                </div>
              </Link>
            );
          })}

          {/* Right Floating Glass Nodes */}
          {RIGHT_NODES.map((node) => {
            const Icon = node.icon;
            return (
              <Link
                key={node.label}
                href={node.href}
                style={{ top: node.top, right: node.right }}
                className="gcore-float group absolute z-10 hidden -translate-y-1/2 items-center gap-3 rounded-2xl border border-white/12 bg-[#0C0E12]/92 px-4 py-3 text-left shadow-[0_14px_38px_rgba(0,0,0,0.55)] backdrop-blur-xl transition duration-200 hover:border-amber-400/70 hover:shadow-[0_0_30px_rgba(245,158,11,0.24)] sm:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold leading-tight text-white">{node.label}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-amber-400">{node.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom fade into light intro transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020203] to-transparent"
      />
    </section>
  );
}
