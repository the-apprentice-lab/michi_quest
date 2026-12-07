"use client";
import { useEffect, useRef } from "react";
import { useApp } from "@/lib/store";

type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; va: number; c: string };
const COLORS = ["#ff9fd0", "#ff6fb7", "#c8a8ff", "#9fe3ff"];

export default function Sakura() {
  const { sakura } = useApp();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!sakura) return;
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const resize = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const ps: P[] = Array.from({ length: 26 }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 4 + Math.random() * 6,
      vx: -0.2 - Math.random() * 0.5, vy: 0.3 + Math.random() * 0.7, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.03,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx + Math.sin(p.y / 70) * 0.3; p.y += p.vy; p.a += p.va;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = 0.5; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, [sakura]);
  return sakura ? <canvas ref={ref} className="sakura" aria-hidden="true" /> : null;
}
