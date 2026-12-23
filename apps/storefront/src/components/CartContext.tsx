"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";

export type CartEntry = {
  slug: string;
  quantity: number;
};

type CartContextValue = {
  items: CartEntry[];
  totalCount: number;
  hydrated: boolean;
  addItem: (slug: string, qty?: number) => void;
  setItemQty: (slug: string, qty: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "acom_cart_v1";
const VALID_SLUGS = new Set(DROPSHIP_LAUNCH_CATALOG.map((p) => p.slug));

const CartContext = createContext<CartContextValue | null>(null);

function sanitize(raw: unknown): CartEntry[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, number>();
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as { slug?: unknown; quantity?: unknown };
    const slug = String(obj.slug ?? "").trim().toLowerCase();
    if (!VALID_SLUGS.has(slug)) continue;
    const qty = Math.max(1, Math.min(5, Math.floor(Number(obj.quantity) || 1)));
    merged.set(slug, Math.min(5, (merged.get(slug) ?? 0) + qty));
  }
  return Array.from(merged.entries()).map(([slug, quantity]) => ({ slug, quantity }));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(sanitize(JSON.parse(saved)));
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  const addItem = useCallback((slug: string, qty = 1) => {
    const clean = slug.trim().toLowerCase();
    if (!VALID_SLUGS.has(clean)) return;
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.slug === clean);
      if (idx === -1) return [...prev, { slug: clean, quantity: Math.max(1, Math.min(5, qty)) }];
      const next = [...prev];
      next[idx] = { ...next[idx], quantity: Math.min(5, next[idx].quantity + qty) };
      return next;
    });
  }, []);

  const setItemQty = useCallback((slug: string, qty: number) => {
    const clean = slug.trim().toLowerCase();
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.slug !== clean));
      return;
    }
    const clamped = Math.max(1, Math.min(5, Math.floor(qty)));
    setItems((prev) => prev.map((i) => (i.slug === clean ? { ...i, quantity: clamped } : i)));
  }, []);

  const removeItem = useCallback((slug: string) => {
    const clean = slug.trim().toLowerCase();
    setItems((prev) => prev.filter((i) => i.slug !== clean));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({ items, totalCount, hydrated, addItem, setItemQty, removeItem, clearCart }),
    [items, totalCount, hydrated, addItem, setItemQty, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
