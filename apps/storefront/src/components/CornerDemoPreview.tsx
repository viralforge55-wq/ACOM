"use client";

import { useState } from "react";
import { X } from "lucide-react";

type Props = {
  title: string;
  videoUrl?: string;
};

/**
 * Corner floating video player:
 * Renders ONLY when an actual product demo `videoUrl` (.mp4) is configured.
 * Never shows an image slideshow pretending to be a video.
 */
export function CornerDemoPreview({ title, videoUrl }: Props) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !videoUrl) return null;

  return (
    <aside
      aria-label="Product demo video"
      className="fixed bottom-5 right-5 z-40 hidden w-52 overflow-hidden rounded-2xl bg-[#11141A]/95 shadow-[0_20px_50px_rgba(0,0,0,0.75)] ring-1 ring-amber-500/35 backdrop-blur-xl lg:block"
    >
      <div className="relative aspect-[9/16] max-h-72 w-full overflow-hidden bg-[#0B0D10]">
        <video
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          controls
          aria-label={`${title} demo video`}
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-[#0B0D10]/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-500/30">
          Demo Video
        </span>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close video preview"
          className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#0B0D10]/80 text-zinc-300 transition hover:bg-amber-500 hover:text-[#0B0D10]"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </aside>
  );
}
