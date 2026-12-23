import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, MessageCircle, Package, ShieldCheck, Truck, Video } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Reach ACOM online support via WhatsApp for order tracking, product questions, pre-dispatch cancellations, and 24-hour unboxing-video claims.",
};

const QUICK_TOPICS = [
  {
    title: "Track or View Orders",
    desc: "Signed in? Check your past orders, status, and receipt breakdown.",
    href: "/account",
    cta: "Open My Account →",
    icon: Package,
  },
  {
    title: "Shipping & Charges",
    desc: "Flat ₹60 standard pan-India shipping per order via tracked couriers.",
    href: "/shipping-policy",
    cta: "Shipping Policy →",
    icon: Truck,
  },
  {
    title: "24-Hr Damage Claim",
    desc: "Mandatory continuous unboxing video within 24 hours of delivery.",
    href: "/return-policy#checklist",
    cta: "Claim Checklist →",
    icon: Video,
  },
  {
    title: "Terms & Cancellations",
    desc: "Cancel before dispatch, prepaid order rules, and buyer protection terms.",
    href: "/terms",
    cta: "Terms & Conditions →",
    icon: ShieldCheck,
  },
];

export default function ContactPage() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919494026218").replace(/\D/g, "");
  const supportUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
    "Hi ACOM Support! I need help with:\nOrder ID (if any): \nQuestion: ",
  )}`;
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim();

  return (
    <article className="mx-auto max-w-4xl space-y-6 pb-8">
      <header className="space-y-3 rounded-3xl bg-gradient-to-br from-[#181C24] via-[#12151B] to-[#0D1015] p-6 shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-white/[0.04] sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          Online-Only Support
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Contact &amp; Help Center
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
          ACOM is a 100% online store serving across India (no offline retail counter or walk-in
          address). Reach us directly below for product questions, order confirmation, tracking, or
          24-hour delivery claims.
        </p>
      </header>

      {/* Primary Direct Support Cards */}
      <div className={`grid grid-cols-1 gap-4 ${supportEmail ? "sm:grid-cols-2" : ""}`}>
        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-br from-[#171510] to-[#13161B] p-6 ring-1 ring-amber-500/25">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400">
              <MessageCircle className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">WhatsApp Support</span>
            </div>
            <h2 className="text-xl font-bold text-[#F8F9FA]">Fastest Way to Reach Us</h2>
            <p className="text-xs leading-relaxed text-zinc-300">
              Share your Order ID for tracking updates, pre-dispatch cancellations, product specs,
              or 24-hour unboxing-video claims.
            </p>
            <p className="pt-1 font-mono text-xs text-amber-300">+91 94940 26218</p>
          </div>
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center rounded-full bg-amber-500 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0D10] shadow-[0_10px_24px_rgba(245,158,11,0.3)] transition hover:bg-amber-400"
          >
            Start WhatsApp Chat →
          </a>
        </div>

        {supportEmail && (
          <div className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 ring-1 ring-white/[0.06]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-400">
                <HelpCircle className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Email Support</span>
              </div>
              <h2 className="text-xl font-bold text-[#F8F9FA]">Written Inquiries</h2>
              <p className="text-xs leading-relaxed text-zinc-300">
                For order receipts, business inquiries, or detailed support tickets, email us with
                your Order ID.
              </p>
              <p className="pt-1 break-all font-mono text-xs text-zinc-200">{supportEmail}</p>
            </div>
            <a
              href={`mailto:${supportEmail}`}
              className="inline-flex w-fit items-center rounded-full bg-white/[0.07] px-6 py-2.5 text-xs font-semibold text-zinc-100 ring-1 ring-white/[0.12] transition hover:text-amber-300"
            >
              Send Email →
            </a>
          </div>
        )}
      </div>

      {/* Quick Self-Service Help Directory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-amber-400" />
          <h2 className="text-lg font-bold text-[#F8F9FA]">Quick Help Directory</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {QUICK_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link
                key={topic.href}
                href={topic.href}
                className="flex flex-col justify-between gap-3 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-5 ring-1 ring-white/[0.04] transition hover:ring-amber-500/35"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Icon className="h-4 w-4" />
                    <h3 className="text-sm font-semibold text-[#F8F9FA]">{topic.title}</h3>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">{topic.desc}</p>
                </div>
                <span className="text-xs font-semibold text-amber-400">{topic.cta}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </article>
  );
}
