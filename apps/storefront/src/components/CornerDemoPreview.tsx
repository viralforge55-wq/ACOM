"use client";

import { useEffect, useState } from "react";
import { Pause, Play, X } from "lucide-react";
import type { ProductUseGalleryItem } from "@/lib/dropship_catalog";

type Props = {
  title: string;
  slides: ReadonlyArray<ProductUseGalleryItem>;
  videoUrl?: string;
};

/**
 * Subtle desktop corner visual preview ("Oh, that's what it's for!"):
 * - Plays a real muted looping <video> automatically whenever `videoUrl` is provided.
 * - Otherwise auto-cycles the verified real supplier in-use photos with short captions.
 * - Dismissible and hidden on small screens so it never overlaps the mobile Buy bar.
 */
export function CornerDemoPreview({ title, slides, videoUrl }: Props) {
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (videoUrl || paused || dismissed || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [videoUrl, paused, dismissed, slides.length]);

  if (dismissed || (!videoUrl && slides.length === 0)) return null;

  const active = slides[index % slides.length];

  return (
    <aside
      aria-label="Quick visual demo"
      className="fixed bottom-5 right-5 z-40 hidden w-48 overflow-hidden rounded-2xl bg-[#11141A]/95 shadow-[0_20px_50px_rgba(0,0,0,0.75)] ring-1 ring-amber-500/35 backdrop-blur-xl lg:block"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0D10]">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={active.imageUrl}
            alt={`${title} — ${active.caption}`}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-transparent to-[#0B0D10]/40"
        />

        <span className="absolute left-2 top-2 rounded-full bg-[#0B0D10]/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-500/30">
          {videoUrl ? "Demo" : `Step ${index + 1}/${slides.length}`}
        </span>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close preview"
          className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#0B0D10]/80 text-zinc-300 transition hover:bg-amber-500 hover:text-[#0B0D10]"
        >
          <X className="h-3 w-3" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold text-[#F8F9FA]">
            {videoUrl ? "Product in action" : active.caption}
          </p>
          {!videoUrl && slides.length > 1 && (
            <div className="mt-1 flex gap-1">
              {slides.map((s, idx) => (
                <button
                  key={s.caption}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show ${s.caption}`}
                  className={`h-1 rounded-full transition-all ${
                    idx === index ? "w-4 bg-amber-400" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {!videoUrl && slides.length > 1 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play preview" : "Pause preview"}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-amber-300 transition hover:bg-amber-500 hover:text-[#0B0D10]"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
        )}
      </div>
    </aside>
  );
}
