"use client";

import { useEffect, useRef } from "react";

type GlobeProps = {
  className?: string;
};

/**
 * Upgraded Gcore-fidelity 3D Dotted Halftone Globe:
 * - 1,900 Fibonacci-sphere surface points with realistic cluster weighting
 * - Directional sunlight terminator shading + crisp latitude/longitude rings
 * - Multi-layered orange/amber atmospheric limb corona
 * - Animated glowing data packets traveling along curved great-circle arcs from Hyderabad
 * - Subtle pulsing beacon rings on major Indian fulfillment hubs
 */
export function AcomGlobeCanvas({ className = "" }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 760;
    let height = 500;
    let rafId = 0;
    let angle = -1.05; // Start oriented toward India arcs
    let pointerX = 0;
    let pointerY = 0;
    let pulsePhase = 0;

    // Precompute high-density Fibonacci sphere surface dots
    const DOT_COUNT = 1900;
    const dots: Array<{ x: number; y: number; z: number; highlight: boolean }> = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOT_COUNT; i++) {
      const y = 1 - (i / (DOT_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const wave =
        Math.sin(x * 3.1 + 0.6) * Math.cos(y * 2.9) +
        Math.sin(z * 2.6 - y * 2.4) * 0.62 +
        Math.cos((x + z) * 2.2) * 0.25;
      if (wave > -0.45 || i % 5 === 0) {
        dots.push({ x, y, z, highlight: wave > 0.78 });
      }
    }

    // Major Indian delivery hubs (Hyderabad center)
    const hubs = [
      { lat: 0.31, lon: 1.37, label: "HYD" },
      { lat: 0.34, lon: 1.27, label: "BOM" },
      { lat: 0.49, lon: 1.35, label: "DEL" },
      { lat: 0.22, lon: 1.36, label: "BLR" },
      { lat: 0.39, lon: 1.54, label: "CCU" },
      { lat: 0.23, lon: 1.4, label: "MAA" },
    ];

    const hubVec = (lat: number, lon: number) => ({
      x: Math.cos(lat) * Math.sin(lon),
      y: Math.sin(lat),
      z: Math.cos(lat) * Math.cos(lon),
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width || 760);
      height = Math.max(280, rect.height || 500);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.34;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.22;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const project = (
      p: { x: number; y: number; z: number },
      ry: number,
      rx: number,
      radius: number,
      cx: number,
      cy: number,
    ) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const perspective = 3.0 / (3.0 - z2 * 0.9);
      return {
        sx: cx + x1 * radius * perspective,
        sy: cy - y2 * radius * perspective,
        z: z2,
      };
    };

    const drawRing = (
      latRad: number,
      ry: number,
      rx: number,
      radius: number,
      cx: number,
      cy: number,
    ) => {
      ctx.beginPath();
      const segs = 72;
      let started = false;
      for (let i = 0; i <= segs; i++) {
        const lon = (i / segs) * Math.PI * 2;
        const p = hubVec(latRad, lon);
        const pt = project(p, ry, rx, radius, cx, cy);
        if (pt.z < -0.05) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(pt.sx, pt.sy);
          started = true;
        } else {
          ctx.lineTo(pt.sx, pt.sy);
        }
      }
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      angle += 0.0028;
      pulsePhase = (pulsePhase + 0.014) % 1;

      const cx = width / 2;
      const cy = height / 2 + 18;
      const ry = angle + pointerX;
      const rx = 0.24 + pointerY;
      const radius = Math.min(width, height) * 0.42;

      // Deep multi-layer atmospheric orange corona
      const outerCorona = ctx.createRadialGradient(
        cx + radius * 0.14,
        cy - radius * 0.18,
        radius * 0.65,
        cx,
        cy,
        radius * 1.48,
      );
      outerCorona.addColorStop(0, "rgba(251, 146, 60, 0.34)");
      outerCorona.addColorStop(0.35, "rgba(245, 158, 11, 0.14)");
      outerCorona.addColorStop(0.68, "rgba(234, 88, 12, 0.04)");
      outerCorona.addColorStop(1, "rgba(2, 2, 3, 0)");
      ctx.fillStyle = outerCorona;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Spherical body with dramatic terminator lighting
      const bodyGrad = ctx.createRadialGradient(
        cx + radius * 0.36,
        cy - radius * 0.36,
        radius * 0.06,
        cx - radius * 0.15,
        cy + radius * 0.18,
        radius * 1.05,
      );
      bodyGrad.addColorStop(0, "rgba(74, 38, 12, 0.92)");
      bodyGrad.addColorStop(0.42, "rgba(22, 16, 12, 0.97)");
      bodyGrad.addColorStop(0.84, "rgba(5, 5, 7, 0.99)");
      bodyGrad.addColorStop(1, "rgba(249, 115, 22, 0.5)");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle wireframe latitude rings for unmistakable 3D sphere depth
      ctx.strokeStyle = "rgba(245, 158, 11, 0.09)";
      ctx.lineWidth = 0.85;
      [-0.55, -0.2, 0.15, 0.5].forEach((lat) => drawRing(lat, ry, rx, radius, cx, cy));

      // Dotted halftone surface with directional lighting
      for (const dot of dots) {
        const pt = project(dot, ry, rx, radius, cx, cy);
        if (pt.z < -0.18) continue;
        const depth = Math.max(0, (pt.z + 0.18) / 1.18);
        // Sun direction from top-right
        const lit = Math.max(0.18, (dot.x * 0.55 + dot.y * 0.45 + dot.z * 0.4 + 0.7) * 0.68);
        const size = (0.75 + depth * (dot.highlight ? 1.6 : 1.05)) * (0.85 + lit * 0.25);

        ctx.fillStyle = dot.highlight
          ? `rgba(253, 186, 116, ${Math.min(0.95, (0.28 + depth * 0.65) * lit)})`
          : `rgba(255, 255, 255, ${Math.min(0.46, (0.08 + depth * 0.26) * lit)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Curved glowing arcs + animated traveling amber packets
      const origin = hubVec(hubs[0].lat, hubs[0].lon);
      const p0 = project(origin, ry, rx, radius, cx, cy);

      for (let i = 1; i < hubs.length; i++) {
        const dest = hubVec(hubs[i].lat, hubs[i].lon);
        const mid = {
          x: (origin.x + dest.x) * 0.64,
          y: (origin.y + dest.y) * 0.64 + 0.09,
          z: (origin.z + dest.z) * 0.64,
        };
        const pm = project(mid, ry, rx, radius, cx, cy);
        const p1 = project(dest, ry, rx, radius, cx, cy);
        if (p0.z < -0.05 && p1.z < -0.05) continue;

        ctx.strokeStyle = "rgba(251, 146, 60, 0.58)";
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.quadraticCurveTo(pm.sx, pm.sy, p1.sx, p1.sy);
        ctx.stroke();

        // Animated light packet traveling along the Bezier curve
        const t = (pulsePhase + i * 0.17) % 1;
        const inv = 1 - t;
        const px = inv * inv * p0.sx + 2 * inv * t * pm.sx + t * t * p1.sx;
        const py = inv * inv * p0.sy + 2 * inv * t * pm.sy + t * t * p1.sy;

        ctx.fillStyle = "#FEF3C7";
        ctx.shadowColor = "#F97316";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Pulsing radar ring at destination hub
        if (p1.z > -0.08) {
          const ringR = 3 + ((pulsePhase + i * 0.12) % 1) * 9;
          const ringA = 1 - ((pulsePhase + i * 0.12) % 1);
          ctx.strokeStyle = `rgba(251, 191, 36, ${ringA * 0.7})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p1.sx, p1.sy, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "#FBBF24";
          ctx.beginPath();
          ctx.arc(p1.sx, p1.sy, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Origin hub glow (Hyderabad)
      if (p0.z > -0.08) {
        ctx.fillStyle = "#FFFFFF";
        ctx.shadowColor = "#F59E0B";
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(p0.sx, p0.sy, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Crisp illuminated upper-right planetary limb
      const limbGrad = ctx.createLinearGradient(cx - radius, cy + radius, cx + radius, cy - radius);
      limbGrad.addColorStop(0, "rgba(245, 158, 11, 0.12)");
      limbGrad.addColorStop(0.55, "rgba(245, 158, 11, 0.35)");
      limbGrad.addColorStop(1, "rgba(253, 186, 116, 0.85)");
      ctx.strokeStyle = limbGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D India delivery network globe"
      className={`h-[360px] w-full sm:h-[490px] ${className}`}
    />
  );
}
