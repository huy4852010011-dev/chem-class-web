"use client";

import React, { useEffect, useRef } from "react";

interface SnowMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  opacity: number;
  phase: number;
  kind: "snow" | "petal" | "bubble";
  rot: number;
  vRot: number;
  color: string;
}

const PETAL_COLORS = ["#FFD6E0", "#FFE5EC", "#FFF0D6", "#E5D9FF", "#FFFFFF"];

export function DreamyHeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const total = isMobile ? 48 : 95;

    const particles: SnowMote[] = Array.from({ length: total }, (_, i) => {
      const roll = i / total;
      const kind: SnowMote["kind"] =
        roll < 0.65 ? "snow" : roll < 0.88 ? "petal" : "bubble";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r:
          kind === "snow"
            ? 1.6 + Math.random() * 3.2
            : kind === "petal"
            ? 4.5 + Math.random() * 5.5
            : 5 + Math.random() * 11,
        vx: (Math.random() - 0.5) * 0.45,
        vy:
          kind === "bubble"
            ? -(0.28 + Math.random() * 0.45)
            : 0.35 + Math.random() * 0.75,
        opacity:
          kind === "snow"
            ? 0.45 + Math.random() * 0.5
            : kind === "petal"
            ? 0.55 + Math.random() * 0.35
            : 0.28 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        kind,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      };
    });

    const pointer = { x: -999, y: -999, active: false };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    let rafId = 0;
    let t = 0;
    let visible = true;
    const onVis = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!visible) return;
      t += 0.016;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Organic breeze sway
        const wind = Math.sin(t * 0.9 + p.phase) * 0.48;
        p.x += p.vx + wind;
        p.y += p.vy;
        p.rot += p.vRot;

        // Gentle pointer breeze repulsion
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            const f = (1 - dist / 110) * 1.6;
            p.x += (dx / dist) * f;
            p.y += (dy / dist) * f;
          }
        }

        // Wrap around
        if (p.kind === "bubble") {
          if (p.y < -24) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
        } else {
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.opacity;

        if (p.kind === "snow") {
          // Soft glowing snow / light mote
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r * 2.2);
          grad.addColorStop(0, "rgba(255, 255, 255, 1)");
          grad.addColorStop(0.45, "rgba(255, 250, 240, 0.7)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "petal") {
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.54, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Iridescent pastel bubble
          ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
          ctx.beginPath();
          ctx.arc(-p.r * 0.32, -p.r * 0.32, p.r * 0.22, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[2] w-full h-full"
    />
  );
}
