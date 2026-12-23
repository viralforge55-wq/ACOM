"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { useCart } from "@/components/CartContext";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, configured, signOut } = useAuth();
  const { totalCount } = useCart();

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
              ? "Access your profile and saved shopping preferences."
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
    </div>
  );
}
