"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type Mode = "signin" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const { user, configured } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (user) router.replace("/account");
  }, [user, router]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase keys are not configured yet. Add them in Vercel / .env.local to enable live sign-in.");
      return;
    }

    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) {
          setError(err.message);
          return;
        }
        router.push("/account");
      } else {
        const { data, error: err } = await supabase.auth.signUp({ email, password });
        if (err) {
          setError(err.message);
          return;
        }
        if (data.session) {
          router.push("/account");
        } else {
          setNotice("Check your email inbox to confirm your account, then sign in.");
        }
      }
    } finally {
      setBusy(false);
    }
  }

  async function onMagicLink() {
    setError("");
    setNotice("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase keys are not configured yet.");
      return;
    }
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    setBusy(true);
    try {
      const { error: err } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: `${window.location.origin}/account` },
      });
      if (err) setError(err.message);
      else setNotice("Magic sign-in link sent! Check your email inbox.");
    } finally {
      setBusy(false);
    }
  }

  const lineInput =
    "w-full border-0 border-b border-white/[0.16] bg-transparent px-0 py-3 text-sm text-[#F8F9FA] placeholder:text-zinc-500 transition focus:border-amber-400 focus:outline-none";

  return (
    <div className="mx-auto max-w-md space-y-8 py-4 sm:py-8">
      <header className="space-y-2 border-b border-white/[0.08] pb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
          ACOM Account
        </p>
        <h1 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-[#F8F9FA]">
          {mode === "signin" ? "Sign In" : "Create Account"}
        </h1>
        <p className="text-xs leading-relaxed text-zinc-400">
          Sign in with your email to manage your account and track orders.
        </p>
      </header>

      {!configured && (
        <div className="rounded-2xl bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200 ring-1 ring-amber-500/30">
          <strong>Setup needed:</strong> Connect your Supabase project by adding{" "}
          <code className="font-mono text-amber-300">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code className="font-mono text-amber-300">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
          <code className="font-mono">.env.local</code> and Vercel Environment Variables.
        </div>
      )}

      {/* Mode Switch Tabs */}
      <div className="flex gap-2 border-b border-white/[0.08] pb-3 text-xs font-semibold">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setError("");
            setNotice("");
          }}
          className={`rounded-full px-4 py-1.5 transition ${
            mode === "signin"
              ? "bg-amber-500 text-[#0B0D10]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
            setNotice("");
          }}
          className={`rounded-full px-4 py-1.5 transition ${
            mode === "signup"
              ? "bg-amber-500 text-[#0B0D10]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Create Account
        </button>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {error && (
          <p
            role="alert"
            className="border-l-2 border-red-400 bg-red-950/40 px-4 py-3 text-xs text-red-200"
          >
            {error}
          </p>
        )}
        {notice && (
          <p className="border-l-2 border-amber-400 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            {notice}
          </p>
        )}

        <div className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className={lineInput}
            autoComplete="email"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min. 6 characters)"
            className={lineInput}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-none bg-amber-500 px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0D10] shadow-[0_12px_32px_rgba(245,158,11,0.3)] transition hover:bg-amber-400 disabled:opacity-50"
        >
          {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
        </button>

        {mode === "signin" && (
          <button
            type="button"
            disabled={busy}
            onClick={onMagicLink}
            className="flex w-full items-center justify-center gap-2 rounded-none bg-white/[0.05] px-6 py-3.5 text-xs font-semibold text-zinc-200 ring-1 ring-white/[0.1] transition hover:bg-white/[0.09] hover:text-amber-300 disabled:opacity-50"
          >
            <Mail className="h-3.5 w-3.5" /> Send Email Magic Link
          </button>
        )}
      </form>

      <div className="flex items-center justify-between pt-2 text-[11px] text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3 w-3 text-amber-400" /> Secured by Supabase Auth
        </span>
        <Link href="/order" className="text-amber-400 hover:underline">
          Continue as Guest →
        </Link>
      </div>
    </div>
  );
}
