"use client";

import { CartProvider } from "@/components/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";

/**
 * Unified Model 1 Obsidian shell with persistent CartProvider and native mobile bottom nav.
 * Adds bottom clearance on mobile so content/buttons never overlap the sticky nav bar.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-10">
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
    </CartProvider>
  );
}
