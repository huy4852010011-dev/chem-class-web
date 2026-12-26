"use client";

import React from "react";
import { getShopItemById } from "@/data/rewards-shop";

interface StudentAvatarWithRingProps {
  avatarUrl?: string;
  frameId?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const SIZE_MAP = {
  sm: { box: "w-10 h-10", pad: "p-[2.5px]", badge: "text-[10px]", orbit: "-inset-1" },
  md: { box: "w-12 h-12", pad: "p-[3px]", badge: "text-xs", orbit: "-inset-1.5" },
  lg: { box: "w-20 h-20", pad: "p-[4px]", badge: "text-sm", orbit: "-inset-2" },
  xl: { box: "w-24 h-24 sm:w-28 sm:h-28", pad: "p-[4.5px]", badge: "text-base", orbit: "-inset-2.5" },
};

export function StudentAvatarWithRing({
  avatarUrl = "/images/sidebar/avatar.png",
  frameId = "frame-classic",
  alt = "Ảnh đại diện học sinh",
  size = "md",
}: StudentAvatarWithRingProps) {
  const item = getShopItemById(frameId);
  const effect = item?.frameEffect || "classic";
  const cfg = SIZE_MAP[size];

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${cfg.box}`}>
      {/* Outer Ambient Glow Halo for Premium Rings */}
      {effect !== "classic" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1 rounded-full blur-[6px] opacity-55 ${
            effect === "phoenix"
              ? "bg-gradient-to-tr from-red-500 via-orange-400 to-yellow-300 animate-pulse"
              : effect === "galaxy"
              ? "bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-cyan-400 animate-pulse"
              : effect === "cyber"
              ? "bg-gradient-to-tr from-cyan-400 via-violet-500 to-pink-500 animate-pulse"
              : effect === "royal"
              ? "bg-gradient-to-tr from-amber-300 via-yellow-400 to-orange-400"
              : effect === "crystal"
              ? "bg-gradient-to-tr from-sky-300 via-cyan-200 to-blue-500"
              : effect === "atomic"
              ? "bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-500"
              : effect === "sakura"
              ? "bg-gradient-to-tr from-pink-400 via-rose-300 to-pink-200"
              : effect === "ocean"
              ? "bg-gradient-to-tr from-cyan-400 via-blue-500 to-sky-300"
              : "bg-gradient-to-tr from-pink-500 via-violet-500 to-amber-400"
          }`}
        />
      )}

      {/* Spinning Metallic / Conic Gradient Ring */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full ${
          item?.frameRingClass || "p-[2px] bg-[#D8D0C0]"
        } ${item?.frameSpin ? "animate-[spin_5s_linear_infinite]" : ""}`}
      />

      {/* Atomic Dual Electron Orbits (Exclusive Chemistry Ring!) */}
      {effect === "atomic" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className={`pointer-events-none absolute ${cfg.orbit} w-[calc(100%+16px)] h-[calc(100%+16px)] animate-[spin_7s_linear_infinite]`}
        >
          <ellipse
            cx="60"
            cy="60"
            rx="54"
            ry="22"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeOpacity="0.85"
            transform="rotate(32 60 60)"
          />
          <ellipse
            cx="60"
            cy="60"
            rx="54"
            ry="22"
            fill="none"
            stroke="#A855F7"
            strokeWidth="2.2"
            strokeOpacity="0.85"
            transform="rotate(-32 60 60)"
          />
          <circle cx="105" cy="87" r="4.5" fill="#38BDF8" />
          <circle cx="15" cy="87" r="4.5" fill="#C084FC" />
        </svg>
      )}

      {/* Galaxy Orbiting Stars Ring */}
      {effect === "galaxy" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-fuchsia-300/80 animate-[spin_10s_linear_infinite_reverse]"
        />
      )}

      {/* Cyber Double Dashed Neon Ring */}
      {effect === "cyber" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border-2 border-dotted border-cyan-300/90 animate-[spin_8s_linear_infinite_reverse]"
        />
      )}

      {/* Inner Crisp Avatar Cutout */}
      <div className={`relative w-full h-full rounded-full ${cfg.pad}`}>
        <div className="w-full h-full rounded-full overflow-hidden bg-white ring-2 ring-white/95">
          <img
            src={avatarUrl || "/images/sidebar/avatar.png"}
            alt={alt}
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* Top/Corner Floating Luxury Emblems */}
      {effect === "royal" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 ${cfg.badge} drop-shadow-[0_2px_4px_rgba(245,158,11,0.6)] animate-bounce`}
        >
          👑
        </span>
      )}
      {effect === "sakura" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-1 -right-1 ${cfg.badge} drop-shadow-sm`}
        >
          🌸
        </span>
      )}
      {effect === "phoenix" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-1.5 -right-1 ${cfg.badge} drop-shadow-sm animate-pulse`}
        >
          🔥
        </span>
      )}
      {effect === "crystal" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-1 -right-1 ${cfg.badge} drop-shadow-sm`}
        >
          💎
        </span>
      )}
      {effect === "galaxy" && (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-1.5 -left-1 ${cfg.badge} drop-shadow-sm animate-pulse`}
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-1 -right-1 ${cfg.badge} drop-shadow-sm`}
          >
            🪐
          </span>
        </>
      )}
      {effect === "cyber" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1 -right-1 ${cfg.badge} drop-shadow-sm`}
        >
          ⚡
        </span>
      )}
    </div>
  );
}
