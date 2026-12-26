"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedFlame3DProps {
  lit: boolean;
  size?: "sm" | "md";
}

export function AnimatedFlame3D({ lit, size = "md" }: AnimatedFlame3DProps) {
  const boxCls = size === "sm" ? "w-7 h-7" : "w-14 h-14";

  return (
    <div
      className={`relative ${boxCls} flex items-center justify-center select-none`}
      style={{ perspective: "260px" }}
    >
      {/* Warm 3D Radial Glow Aura when Lit */}
      {lit && (
        <motion.span
          aria-hidden="true"
          animate={{
            scale: [0.92, 1.18, 0.96, 1.14, 0.92],
            opacity: [0.5, 0.85, 0.6, 0.8, 0.5],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 rounded-full blur-md"
          style={{
            background:
              "radial-gradient(circle, rgba(255,196,61,0.75) 0%, rgba(255,94,58,0.45) 55%, transparent 78%)",
          }}
        />
      )}

      {/* Rising Glowing Embers / Sparks when Lit */}
      {lit && size === "md" && (
        <>
          {[
            { left: "28%", delay: 0, dur: 1.5, color: "#FDE047" },
            { left: "54%", delay: 0.45, dur: 1.7, color: "#FB923C" },
            { left: "70%", delay: 0.9, dur: 1.4, color: "#FACC15" },
          ].map((sp, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              style={{ left: sp.left, backgroundColor: sp.color }}
              animate={{
                y: [10, -22],
                x: [0, i % 2 === 0 ? -5 : 5, 0],
                opacity: [0, 1, 0],
                scale: [0.4, 1.1, 0.2],
              }}
              transition={{
                duration: sp.dur,
                delay: sp.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute top-3 w-1.5 h-1.5 rounded-full shadow-[0_0_6px_#F59E0B]"
            />
          ))}
        </>
      )}

      {/* 3D Layered Flame SVG */}
      <motion.svg
        viewBox="0 0 64 64"
        className="w-full h-full relative z-10 overflow-visible"
        animate={
          lit
            ? {
                rotateY: [-14, 14, -10, 12, -14],
                rotateZ: [-3, 3.5, -2.5, 2.5, -3],
                scaleY: [1, 1.09, 0.96, 1.06, 1],
                scaleX: [1, 0.95, 1.04, 0.97, 1],
                y: [0, -2.5, 0.5, -1.8, 0],
              }
            : {
                scale: [1, 1.03, 1],
              }
        }
        transition={{
          duration: lit ? 1.45 : 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "50% 85%" }}
      >
        <defs>
          {/* Active Blazing 3D Gradients */}
          <linearGradient id="flameOuterLit" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFE169" />
            <stop offset="38%" stopColor="#FF7A2F" />
            <stop offset="82%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#9F1239" />
          </linearGradient>
          <linearGradient id="flameMidLit" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="flameCoreLit" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#FEF9C3" />
            <stop offset="100%" stopColor="#FACC15" />
          </linearGradient>

          {/* Dormant Gray 3D Gradients */}
          <linearGradient id="flameOuterGray" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="flameInnerGray" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>

        {/* Ground reflection shadow */}
        <ellipse
          cx="32"
          cy="58"
          rx="14"
          ry="3.2"
          fill={lit ? "rgba(234, 88, 12, 0.28)" : "rgba(100, 116, 139, 0.2)"}
        />

        {/* Outer 3D Flame Body */}
        <path
          d="M32 6 C35 16, 48 22, 48 36 C48 47.5, 41 55, 32 55 C23 55, 16 47.5, 16 36 C16 27, 22 22, 24 17 C24.5 21, 27 22.5, 28 20 C29 14, 30 9.5, 32 6 Z"
          fill={lit ? "url(#flameOuterLit)" : "url(#flameOuterGray)"}
          stroke={lit ? "#C2410C" : "#64748B"}
          strokeWidth="1.2"
        />

        {/* Middle Flickering Layer */}
        <motion.path
          d="M32 19 C35.5 26, 42.5 30, 42.5 39.5 C42.5 47.5, 38 52.5, 32 52.5 C26 52.5, 21.5 47.5, 21.5 39.5 C21.5 32, 26.5 27, 32 19 Z"
          fill={lit ? "url(#flameMidLit)" : "url(#flameInnerGray)"}
          animate={
            lit
              ? { scaleY: [1, 1.12, 0.94, 1.08, 1], x: [0, 0.8, -0.8, 0] }
              : undefined
          }
          transition={{ duration: 0.95, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "32px 52px" }}
        />

        {/* Bright Glossy 3D Core */}
        <motion.path
          d="M32 31 C34.5 36, 37.5 39, 37.5 44 C37.5 48.2, 35 51, 32 51 C29 51, 26.5 48.2, 26.5 44 C26.5 39, 29.5 36, 32 31 Z"
          fill={lit ? "url(#flameCoreLit)" : "#F8FAFC"}
          opacity={lit ? 0.96 : 0.7}
          animate={lit ? { scale: [0.95, 1.1, 0.95] } : undefined}
          transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "32px 48px" }}
        />

        {/* Specular 3D Gloss Highlight */}
        <ellipse
          cx="25.5"
          cy="35"
          rx="2"
          ry="4.5"
          transform="rotate(-14 25.5 35)"
          fill="rgba(255,255,255,0.45)"
        />
      </motion.svg>
    </div>
  );
}
