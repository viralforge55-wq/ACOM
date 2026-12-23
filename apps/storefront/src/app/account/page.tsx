"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { LogOut, Package, RefreshCw, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { useCart } from "@/components/CartContext";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type OrderItem = {
  slug?: string;
  title: string;
  unitPriceInr?: number;
  quantity: number;
  lineTotalInr?: number;
};

type AccountOrder = {
  order_id: string;
  status: string;
  payment_method: "COD" | "PREPAID_RAZORPAY";
  items: OrderItem[];
  subtotal_inr: number;
  shipping_inr: number;
  total_inr: number;
  city: string;
  pincode: string;
  created_at: string;
};

function getStatusClass(status: string): string {
  const s = status.toLowerCase();
  if (s === "paid" || s === "delivered") {
    return "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30";
  }
  if (s === "cancelled") {
    return "bg-red-500/15 text-red-300 ring-1 ring-red-500/30";
  }
  return "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30";
}

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, configured, signOut } = useAuth();
  const { totalCount } = useCart();

  const [orders, setOrders] = useState<AccountOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const fetchOrders = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !user) return;
    setOrdersLoading(true);
    setOrdersError("");
    const { data, error } = await supabase
      .from("orders")
      .select(
        "order_id,status,payment_method,items,subtotal_inr,shipping_inr,total_inr,city,pincode,created_at",
      )
      .order("created_at", { ascending: false });

    if (error) {
      setOrdersError("Order history is syncing — please check back shortly.");
      setOrders([]);
    } else {
      setOrders((data as AccountOrder[]) ?? []);
    }
    setOrdersLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      void fetchOrders();
    } else {
      setOrders([]);
      setOrdersError("");
    }
  }, [user, fetchOrders]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center text-sm text-zinc-400">
        Loading account…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg space-y-6 rounded-3xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-8 text-center ring-1 ring-white/[0.04]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
          <User className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[#F8F9FA]">Sign in to ACOM</h1>
          <p className="text-xs leading-relaxed text-zinc-400">
            {configured
              ? "Access your profile, saved orders, and order history."
              : "Supabase Auth keys are pending setup. You can still browse and place guest orders anytime."}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="rounded-full bg-amber-500 px-6 py-2.5 text-xs font-semibold text-[#0B0D10] hover:bg-amber-400"
          >
            Go to Sign In
          </Link>
          <Link
            href="/order"
            className="rounded-full bg-white/[0.06] px-6 py-2.5 text-xs font-semibold text-zinc-200 ring-1 ring-white/[0.1] hover:text-amber-300"
          >
            Open Bag ({totalCount})
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            Signed In
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#F8F9FA]">
            My Account
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-5 py-2 text-xs font-semibold text-zinc-200 ring-1 ring-white/[0.1] transition hover:bg-red-500/20 hover:text-red-200"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 ring-1 ring-white/[0.04]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Profile</p>
          <p className="break-all text-base font-semibold text-[#F8F9FA]">{user.email}</p>
          <p className="text-xs text-zinc-400">
            Member since{" "}
            {user.created_at
              ? new Date(user.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "—"}
          </p>
        </div>

        <Link
          href="/order"
          className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-6 ring-1 ring-white/[0.04] transition hover:ring-amber-500/35"
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              Shopping Bag
            </p>
            <ShoppingBag className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-3 text-2xl font-bold text-[#F8F9FA]">
            {totalCount} item{totalCount === 1 ? "" : "s"}
          </p>
          <span className="mt-2 text-xs font-medium text-amber-400">Open Checkout →</span>
        </Link>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-amber-400" />
            <h2 className="text-lg font-bold tracking-tight text-[#F8F9FA]">Order History</h2>
          </div>
          <button
            type="button"
            onClick={() => void fetchOrders()}
            disabled={ordersLoading}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold text-zinc-300 ring-1 ring-white/[0.08] transition hover:text-amber-300 disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 ${ordersLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {ordersLoading && orders.length === 0 ? (
          <div className="rounded-2xl bg-[#13161B] p-8 text-center text-xs text-zinc-400 ring-1 ring-white/[0.04]">
            Loading your orders…
          </div>
        ) : ordersError ? (
          <div className="rounded-2xl bg-[#13161B] p-6 text-center text-xs text-zinc-400 ring-1 ring-white/[0.04]">
            {ordersError}
          </div>
        ) : orders.length === 0 ? (
          <div className="space-y-4 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-8 text-center ring-1 ring-white/[0.04]">
            <p className="text-sm font-semibold text-[#F8F9FA]">No orders yet</p>
            <p className="text-xs text-zinc-400">
              Any order placed while signed in will automatically show up here.
            </p>
            <Link
              href="/#catalog"
              className="inline-block rounded-full bg-amber-500 px-5 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-amber-400"
            >
              Explore Gadgets
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <article
                key={order.order_id}
                className="space-y-4 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-5 ring-1 ring-white/[0.04]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/[0.06] pb-3">
                  <div>
                    <p className="font-mono text-xs font-bold tracking-wide text-amber-400">
                      {order.order_id}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      {new Date(order.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}{" "}
                      · {order.city} - {order.pincode}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getStatusClass(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {(Array.isArray(order.items) ? order.items : []).map((it, idx) => (
                    <li
                      key={`${order.order_id}-${it.slug ?? idx}`}
                      className="flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="text-zinc-200">
                        {it.title} <span className="text-zinc-500">× {it.quantity}</span>
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums text-zinc-300">
                        ₹
                        {(
                          it.lineTotalInr ??
                          (it.unitPriceInr ? it.unitPriceInr * it.quantity : 0)
                        ).toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-xs">
                  <span className="text-zinc-400">
                    {order.payment_method === "COD" ? "Cash on Delivery" : "UPI / Card"} · Delivery{" "}
                    {order.shipping_inr === 0 ? "Free" : `₹${order.shipping_inr}`}
                  </span>
                  <span className="text-sm font-bold tabular-nums text-[#F8F9FA]">
                    Total: ₹{order.total_inr.toLocaleString("en-IN")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
