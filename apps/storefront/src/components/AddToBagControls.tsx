"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";

type Props = {
  slug: string;
  priceInr: number;
};

export function AddToBagControls({ slug, priceInr }: Props) {
  const router = useRouter();
  const { addItem, totalCount } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(slug, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(slug, 1);
    router.push("/order");
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleBuyNow}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3.5 text-sm font-semibold text-[#0B0D10] shadow-[0_10px_30px_rgba(245,158,11,0.35)] transition hover:bg-amber-400"
      >
        Buy Now — ₹{priceInr.toLocaleString("en-IN")} <ArrowRight className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={handleAdd}
        className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition ${
          added
            ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/60"
            : "bg-white/[0.06] text-zinc-100 ring-1 ring-white/[0.1] hover:bg-white/[0.1] hover:text-amber-300"
        }`}
      >
        {added ? (
          <>
            <Check className="h-3.5 w-3.5" /> Added to Bag ({totalCount})
          </>
        ) : (
          <>
            <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
          </>
        )}
      </button>
    </div>
  );
}
