"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { useCart } from "@/components/CartContext";

export function Header() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { user } = useAuth();
  const [scrollP, setScrollP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollP(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkCls = (active: boolean) =>
    active ? "text-amber-400 font-semibold" : "text-zinc-400 transition hover:text-white";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0B0D10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-extrabold tracking-[0.14em] text-white no-underline"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B]" />
          ACOM
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-xs font-medium sm:flex">
          <Link href="/#catalog" className={linkCls(pathname === "/")}>
            Catalog
          </Link>
          <Link href="/#how-it-works" className="text-zinc-400 transition hover:text-white">
            How It Works
          </Link>
          <Link href="/about" className={linkCls(pathname === "/about")}>
            About
          </Link>
          <Link href="/terms" className={linkCls(pathname === "/terms")}>
            Policies
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={user ? "/account" : "/login"}
            className={`hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition sm:inline-flex ${
              pathname === "/login" || pathname === "/account"
                ? "bg-white/[0.1] text-amber-300"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <User className="h-3.5 w-3.5" />
            <span>{user ? "Account" : "Sign In"}</span>
          </Link>

          <Link
            href="/order"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              pathname === "/order"
                ? "border-amber-400 bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                : "border-amber-500/80 text-amber-400 hover:bg-amber-500 hover:text-black hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{totalCount > 0 ? `Bag (${totalCount})` : "Bag"}</span>
          </Link>
        </div>
      </div>

      {/* Moving Amber Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-[1.5px] bg-gradient-to-r from-amber-500/30 via-amber-400 to-amber-200 shadow-[0_0_10px_#F59E0B]"
        style={{ width: `${Math.max(4, scrollP * 100)}%` }}
      />
    </header>
  );
}
