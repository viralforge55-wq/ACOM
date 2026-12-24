"use client";

import { useEffect, useRef, useState } from "react";
import { Layers, Move3D, Pause, Play, RotateCw } from "lucide-react";
import type { ExplodedHotspot } from "@/lib/dropship_catalog";

type Props = {
  imageUrl: string;
  explodedImageUrl: string;
  hotspots: ReadonlyArray<ExplodedHotspot>;
  title: string;
};

/**
 * Interactive 3D & Exploded Hardware Teardown Viewer:
 * Smoothly crossfades/morphs between the real product photo and its matching
 * studio-lit exploded internal parts render on #0B0D10, with dynamic component
 * labels, Auto-Animate playback, drag-to-tilt 3D perspective, and moving rim light.
 */
export function ProductVRViewer({ imageUrl, explodedImageUrl, hotspots, title }: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(0);
  const [explode, setExplode] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [autoSpin, setAutoSpin] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [light, setLight] = useState({ x: 55, y: 38 });

  // Smooth Assembled <-> Exploded playback animation
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let dir = explode >= 98 ? -1 : 1;
    let cur = explode;
    const tick = () => {
      cur += dir * 1.15;
      if (cur >= 100) {
        cur = 100;
        dir = -1;
      } else if (cur <= 0) {
        cur = 0;
        dir = 1;
      }
      setExplode(Math.round(cur));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [playing]); // eslint-disable-line react-hooks/exhaustive-deps

  // Smooth 3D Auto-Orbit
  useEffect(() => {
    if (!autoSpin) return;
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.02;
      setRy(Math.sin(t) * 18);
      setRx(4 + Math.cos(t * 0.7) * 6);
      setLight({ x: 50 + Math.sin(t) * 28, y: 36 + Math.cos(t * 0.8) * 16 });
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [autoSpin]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoSpin(false);
    draggingRef.current = true;
    startRef.current = { x: e.clientX, y: e.clientY, rx, ry };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      setLight({
        x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
        y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)),
      });
    }

    if (!draggingRef.current) {
      if (autoSpin || !rect) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setRy(nx * 16);
      setRx(-ny * 12);
      return;
    }

    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    setRy(Math.max(-36, Math.min(36, startRef.current.ry + dx * 0.25)));
    setRx(Math.max(-24, Math.min(24, startRef.current.rx - dy * 0.22)));
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  const resetView = () => {
    setAutoSpin(false);
    setPlaying(false);
    setRx(0);
    setRy(0);
    setExplode(0);
  };

  const t = explode / 100;

  return (
    <div className="space-y-4">
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ perspective: "1200px" }}
        className="group relative flex aspect-square w-full cursor-grab select-none items-center justify-center overflow-hidden rounded-3xl bg-[#0B0D10] shadow-[0_28px_70px_rgba(0,0,0,0.68)] ring-1 ring-white/[0.06] active:cursor-grabbing touch-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background: `radial-gradient(circle at ${light.x}% ${light.y}%, rgba(245,158,11,0.14) 0%, transparent 62%)`,
          }}
        />

        <div className="pointer-events-none absolute left-4 top-4 z-30 flex items-center gap-2 rounded-full bg-[#0B0D10]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-500/35 backdrop-blur-md">
          <Move3D className="h-3 w-3" />
          {explode > 50 ? `Exploded View · ${explode}%` : explode === 0 ? "Product View" : `Assembled · ${explode}%`}
        </div>

        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${(
              1 +
              0.03 * t
            ).toFixed(3)})`,
            transition: draggingRef.current ? "none" : "transform 0.25s ease-out",
          }}
          className="relative h-full w-full"
        >
          {/* Assembled Product Photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={title}
            draggable={false}
            style={{
              opacity: Math.max(0, 1 - t * 1.15),
              transform: `scale(${1 + t * 0.14})`,
              transition: "opacity 0.2s linear, transform 0.25s ease-out",
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Exploded Hardware Teardown Render */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={explodedImageUrl}
            alt={`${title} exploded internal parts view`}
            draggable={false}
            style={{
              opacity: Math.min(1, t * 1.15),
              transform: `scale(${(0.88 + t * 0.14).toFixed(3)})`,
              transition: "opacity 0.2s linear, transform 0.25s ease-out",
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dynamic Per-Product Hardware Component Labels */}
          {showPins && explode >= 70 && (
            <div className="pointer-events-none absolute inset-0 z-20">
              {hotspots.map((pin) => (
                <div
                  key={pin.label}
                  style={{ left: pin.x, top: pin.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#F59E0B] ring-2 ring-amber-500/40" />
                  <span className="mt-1 block whitespace-nowrap rounded-full bg-[#0B0D10]/85 px-2 py-0.5 text-[9px] font-medium text-zinc-200 ring-1 ring-white/15 backdrop-blur">
                    {pin.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="pointer-events-none absolute inset-x-0 bottom-3.5 z-30 text-center text-[10px] tracking-wide text-zinc-300/90">
          {explode === 0
            ? "Click Explode Parts or drag slider below to inspect inside"
            : "Drag to tilt · Scrub slider to inspect internal parts"}
        </p>
      </div>

      {/* Control Deck */}
      <div className="space-y-3 rounded-2xl bg-gradient-to-b from-[#171B23] to-[#11141A] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.42)] ring-1 ring-white/[0.04]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setExplode((v) => (v > 50 ? 0 : 100));
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                explode > 50
                  ? "bg-amber-500 text-[#0B0D10] shadow-[0_0_18px_rgba(245,158,11,0.35)]"
                  : "bg-white/[0.06] text-zinc-200 ring-1 ring-white/[0.08] hover:text-amber-300"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {explode > 50 ? "Assembled View" : "Explode Parts"}
            </button>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                playing
                  ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/50"
                  : "bg-white/[0.06] text-zinc-200 ring-1 ring-white/[0.08] hover:text-amber-300"
              }`}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Animate"}
            </button>

            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                autoSpin
                  ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/50"
                  : "bg-white/[0.06] text-zinc-200 ring-1 ring-white/[0.08] hover:text-amber-300"
              }`}
            >
              <RotateCw className={`h-3.5 w-3.5 ${autoSpin ? "animate-spin" : ""}`} />
              Orbit
            </button>

            <button
              type="button"
              onClick={() => setShowPins((s) => !s)}
              className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-zinc-300 ring-1 ring-white/[0.08] hover:text-amber-300"
            >
              {showPins ? "Hide Labels" : "Show Labels"}
            </button>
          </div>
          <button
            type="button"
            onClick={resetView}
            className="text-[11px] font-medium text-zinc-400 transition hover:text-amber-300"
          >
            Reset
          </button>
        </div>

        <label className="flex items-center gap-3 text-[11px] text-zinc-300">
          <span className="shrink-0 font-medium">Explode</span>
          <input
            type="range"
            min={0}
            max={100}
            value={explode}
            onChange={(e) => {
              setPlaying(false);
              setExplode(Number(e.target.value));
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-amber-500"
          />
          <span className="w-9 text-right font-semibold tabular-nums text-amber-400">
            {explode}%
          </span>
        </label>
      </div>
    </div>
  );
}
