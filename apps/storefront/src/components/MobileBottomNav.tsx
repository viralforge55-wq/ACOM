"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { useCart } from "@/components/CartContext";

/**
 * Native app-style sticky bottom navigation bar for mobile (< md).
 * Respects safe-area-inset-bottom and keeps thumb-friendly 48px+ touch targets.
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { user } = useAuth();

  const isHome = pathname === "/";
  const isShop = pathname?.startsWith("/shop/");
  const isBag = pathname === "/order";
  const isAccount = pathname === "/login" || pathname === "/account";

  const itemCls = (active: boolean) =>
    `relative flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold transition ${
      active ? "text-amber-400" : "text-zinc-400 active:text-white"
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#0B0D10]/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex h-16 max-w-md items-stretch justify-around px-2">
        <Link href="/" className={itemCls(isHome)}>
          {isHome && (
            <span className="absolute top-0 h-[2px] w-8 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
          )}
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link href="/#catalog" className={itemCls(isShop)}>
          {isShop && (
            <span className="absolute top-0 h-[2px] w-8 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
          )}
          <LayoutGrid className="h-5 w-5" />
          <span>Shop</span>
        </Link>

        <Link href="/order" className={itemCls(isBag)}>
          {isBag && (
            <span className="absolute top-0 h-[2px] w-8 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
          )}
          <span className="relative">
            <ShoppingBag className="h-5 w-5" />
            {totalCount > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-extrabold leading-none text-[#0B0D10] shadow-[0_0_8px_rgba(245,158,11,0.5)]">
                {totalCount}
              </span>
            )}
          </span>
          <span>Bag</span>
        </Link>

        <Link href={user ? "/account" : "/login"} className={itemCls(isAccount)}>
          {isAccount && (
            <span className="absolute top-0 h-[2px] w-8 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
          )}
          <User className="h-5 w-5" />
          <span>{user ? "Account" : "Sign In"}</span>
        </Link>
      </div>
    </nav>
  );
}
