"use client";

import { useEffect, useState } from "react";

export type ReceiptLine = {
  title: string;
  unitPriceInr: number;
  quantity: number;
};

type Props = {
  items: ReadonlyArray<ReceiptLine>;
  shippingInr: number;
  platformFeeInr?: number;
  paymentMethod: "COD" | "PREPAID_RAZORPAY";
  orderId?: string;
  customerName?: string;
};

/**
 * Handheld POS Thermal Printer Receipt Slip supporting multiple products.
 * Smoothly feeds downward from a dark matte printer slot whenever items,
 * quantities, payment mode, or order confirmation updates.
 */
export function ThermalReceipt({
  items,
  shippingInr,
  platformFeeInr = 0,
  paymentMethod,
  orderId,
  customerName,
}: Props) {
  const subtotal = items.reduce((sum, it) => sum + it.unitPriceInr * it.quantity, 0);
  const total = subtotal + shippingInr + platformFeeInr;
  const slipKey = `${items.map((i) => `${i.title}:${i.quantity}`).join("|")}-${shippingInr}-${paymentMethod}-${orderId ?? "draft"}`;

  const [printing, setPrinting] = useState(true);

  useEffect(() => {
    setPrinting(true);
    const id = window.setTimeout(() => setPrinting(false), 680);
    return () => window.clearTimeout(id);
  }, [slipKey]);

  const barcodeBars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 2, 1, 2];

  return (
    <div className="mx-auto w-full max-w-sm">
      {/* Handheld POS Printer Slot Lip */}
      <div className="relative z-20 rounded-2xl bg-gradient-to-b from-[#232730] via-[#171A21] to-[#0D0F14] px-4 py-3 shadow-[0_12px_28px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.08]">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
          <span>POS Invoice Printer</span>
          <span className="inline-flex items-center gap-1.5 text-amber-400">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B] ${
                printing ? "animate-ping" : ""
              }`}
            />
            {printing ? "Printing…" : "Ready"}
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full rounded-full bg-[#040507] shadow-[inset_0_2px_6px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.04]" />
      </div>

      {/* Feeding Paper Container */}
      <div className="-mt-2 overflow-hidden px-3 pb-4">
        <div
          key={slipKey}
          className="thermal-slip relative bg-[#F5F2EA] px-5 pb-6 pt-5 font-mono text-[11.5px] leading-relaxed text-[#1B1A17] shadow-[0_22px_40px_rgba(0,0,0,0.58)]"
        >
          {/* Receipt Header */}
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#0D0D0C]">ACOM STORE</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#5E5A52]">
              {orderId ? "Confirmed Order Receipt" : "Checkout Estimate Slip"}
            </p>
            {orderId ? (
              <p className="mt-1 text-[10px] font-bold text-[#0D0D0C]">ID: {orderId}</p>
            ) : null}
            {customerName ? (
              <p className="text-[10px] text-[#5E5A52]">Customer: {customerName}</p>
            ) : null}
          </div>

          <div className="my-3 border-t border-dashed border-[#B7B0A1]" />

          {/* Multi-Item Lines */}
          <div className="space-y-2">
            <div className="flex justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#5E5A52]">
              <span>Item ({items.reduce((s, i) => s + i.quantity, 0)})</span>
              <span>Amt</span>
            </div>
            {items.map((it) => {
              const short = it.title.length > 26 ? `${it.title.slice(0, 25).trim()}…` : it.title;
              return (
                <div key={it.title} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-[#141311]">{short}</p>
                    <p className="text-[10px] text-[#5E5A52]">
                      {it.quantity} × ₹{it.unitPriceInr.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <span className="shrink-0 font-bold tabular-nums text-[#141311]">
                    ₹{(it.unitPriceInr * it.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="my-3 border-t border-dashed border-[#B7B0A1]" />

          {/* Charges Breakdown */}
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-[#4E4A43]">Subtotal</span>
              <span className="font-semibold tabular-nums">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4E4A43]">Delivery Charges</span>
              <span className="font-semibold tabular-nums">
                {shippingInr === 0 ? "₹0 (FREE)" : `₹${shippingInr.toLocaleString("en-IN")}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4E4A43]">Platform / Handling</span>
              <span className="font-semibold tabular-nums">
                ₹{platformFeeInr.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4E4A43]">Payment Mode</span>
              <span className="font-bold uppercase">
                {paymentMethod === "COD" ? "COD" : "UPI / Card"}
              </span>
            </div>
          </div>

          <div className="my-3 border-t-2 border-dashed border-[#1B1A17]/70" />

          {/* Grand Total */}
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0C]">
              Total Payable
            </span>
            <span className="text-lg font-extrabold tabular-nums text-[#0D0D0C]">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>

          <p className="mt-2 text-[9.5px] text-[#5E5A52]">
            {paymentMethod === "COD"
              ? "* Pay exact total when parcel is delivered."
              : "* Paid online securely via Razorpay."}
          </p>

          {/* Subtle Receipt Barcode */}
          <div className="mt-4 flex flex-col items-center">
            <div aria-hidden="true" className="flex h-7 items-stretch gap-[2px]">
              {barcodeBars.map((w, idx) => (
                <span
                  key={idx}
                  className={idx % 2 === 0 ? "bg-[#1B1A17]" : "bg-transparent"}
                  style={{ width: `${w}px` }}
                />
              ))}
            </div>
            <span className="mt-1 text-[9px] tracking-[0.22em] text-[#5E5A52]">
              {orderId || "ACOM-POS-INVOICE"}
            </span>
          </div>

          {/* Serrated Sawtooth Torn Bottom Edge */}
          <div
            aria-hidden="true"
            className="thermal-edge pointer-events-none absolute inset-x-0 -bottom-[10px] h-[10px]"
          />
        </div>
      </div>
    </div>
  );
}
