"use client";

import React, { useEffect, useRef } from "react";

interface WorkspaceWallpaper3DProps {
  wallpaperId: string;
}

export function WorkspaceWallpaper3D({
  wallpaperId,
}: WorkspaceWallpaper3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const is3D = wallpaperId.startsWith("bg-3d-");

  useEffect(() => {
    if (!is3D) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Generate lightweight 3D particles tailored to the equipped 3D theme
    const count = wallpaperId === "bg-3d-aurora" ? 18 : 38;
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.4 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.45,
      vy:
        wallpaperId === "bg-3d-petals"
          ? 0.45 + Math.random() * 0.65
          : (Math.random() - 0.5) * 0.35,
      r:
        wallpaperId === "bg-3d-aurora"
          ? 120 + Math.random() * 140
          : 5 + Math.random() * 12,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      phase: i * 0.7,
    }));

    let raf = 0;
    let tick = 0;

    const render = () => {
      if (document.hidden) {
        raf = window.requestAnimationFrame(render);
        return;
      }
      tick += 0.012;
      ctx.clearRect(0, 0, w, h);

      if (wallpaperId === "bg-3d-aurora") {
        const colors = [
          "rgba(96, 165, 250, 0.22)",
          "rgba(192, 132, 252, 0.22)",
          "rgba(244, 114, 182, 0.2)",
          "rgba(52, 211, 153, 0.16)",
        ];
        nodes.forEach((n, idx) => {
          n.x += Math.sin(tick + n.phase) * 0.65;
          n.y += Math.cos(tick * 0.8 + n.phase) * 0.45;
          const grad = ctx.createRadialGradient(n.x, n.y, 10, n.x, n.y, n.r);
          grad.addColorStop(0, colors[idx % colors.length]);
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (wallpaperId === "bg-3d-bubbles") {
        // Draw soft molecular bond lines between nearby spheres
        ctx.strokeStyle = "rgba(59, 130, 246, 0.14)";
        ctx.lineWidth = 1.2;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            if (dx * dx + dy * dy < 15000) {
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }
        nodes.forEach((n, idx) => {
          n.x += n.vx * n.z;
          n.y += n.vy * n.z;
          if (n.x < -30) n.x = w + 30;
          if (n.x > w + 30) n.x = -30;
          if (n.y < -30) n.y = h + 30;
          if (n.y > h + 30) n.y = -30;

          const rad = n.r * n.z * 1.4;
          const g = ctx.createRadialGradient(
            n.x - rad * 0.3,
            n.y - rad * 0.3,
            1,
            n.x,
            n.y,
            rad
          );
          g.addColorStop(0, "rgba(255,255,255,0.9)");
          g.addColorStop(
            0.45,
            idx % 2 === 0
              ? "rgba(96, 165, 250, 0.38)"
              : "rgba(167, 139, 250, 0.36)"
          );
          g.addColorStop(1, "rgba(59, 130, 246, 0.05)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (wallpaperId === "bg-3d-petals") {
        nodes.forEach((n, idx) => {
          n.y += n.vy * n.z;
          n.x += Math.sin(tick + n.phase) * 0.55;
          n.rot += n.vRot;
          if (n.y > h + 20) {
            n.y = -20;
            n.x = Math.random() * w;
          }
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(n.rot);
          ctx.fillStyle =
            idx % 3 === 0
              ? "rgba(244, 114, 182, 0.42)"
              : idx % 3 === 1
              ? "rgba(192, 132, 252, 0.38)"
              : "rgba(251, 191, 36, 0.35)";
          ctx.beginPath();
          ctx.ellipse(0, 0, n.r * 0.9, n.r * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      } else if (wallpaperId === "bg-3d-cosmos") {
        nodes.forEach((n, idx) => {
          n.x += n.vx * 0.7;
          n.y += n.vy * 0.7;
          if (n.x < 0) n.x = w;
          if (n.x > w) n.x = 0;
          if (n.y < 0) n.y = h;
          if (n.y > h) n.y = 0;
          const pulse = 0.65 + 0.35 * Math.sin(tick * 2 + n.phase);
          ctx.fillStyle =
            idx % 2 === 0
              ? `rgba(99, 102, 241, ${0.42 * pulse})`
              : `rgba(236, 72, 153, ${0.38 * pulse})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 0.55 * n.z, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(raf);
    };
  }, [is3D, wallpaperId]);

  if (!is3D) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-0"
    />
  );
}
