"use client";

import React, { useState } from "react";

interface BurstParticle {
  id: number;
  symbol: string;
  tx: string;
  ty: string;
  color: string;
}

const SYMBOLS = ["✨", "⭐", "H₂O", "🧪", "⚛️", "💛"];
const COLORS = ["#fff4cc", "#fde047", "#f472b6", "#38bdf8", "#a78bfa", "#34d399"];

export function ChemistryMascots({
  onCheer,
  compact = false,
}: {
  onCheer?: () => void;
  compact?: boolean;
}) {
  const [jumping, setJumping] = useState(false);
  const [particles, setParticles] = useState<BurstParticle[]>([]);

  const handleClick = () => {
    setJumping(true);
    onCheer?.();

    const now = Date.now();
    const nextParticles: BurstParticle[] = Array.from({ length: 10 }).map((_, idx) => {
      const angle = (Math.PI * (idx + 1)) / 11;
      const distance = 58 + (idx % 3) * 24;
      const tx = `${Math.round(Math.cos(angle) * distance * (idx % 2 === 0 ? 1 : -1))}px`;
      const ty = `${-Math.round(Math.sin(angle) * distance + 20)}px`;
      return {
        id: now + idx,
        symbol: SYMBOLS[idx % SYMBOLS.length],
        tx,
        ty,
        color: COLORS[idx % COLORS.length],
      };
    });

    setParticles(nextParticles);

    setTimeout(() => setJumping(false), 680);
    setTimeout(() => setParticles([]), 900);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="3 bạn mascot Hóa học: Bình Cầu Tím, Nguyên Tử Xanh và Ống Nghiệm Vàng — Nhấn vào để cổ vũ"
      className={`group relative inline-flex items-end justify-center gap-2 sm:gap-4 focus:outline-none cursor-pointer select-none ${
        compact ? "scale-85 sm:scale-90" : ""
      }`}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          style={
            {
              "--tx": p.tx,
              "--ty": p.ty,
              color: p.color,
            } as React.CSSProperties
          }
          className="animate-sparkle-burst pointer-events-none absolute left-1/2 top-1/3 z-20 text-sm sm:text-base font-extrabold drop-shadow"
        >
          {p.symbol}
        </span>
      ))}

      {/* Mascot 1: Bình Cầu Tím */}
      <div
        className={`relative transition-transform duration-300 group-hover:-translate-y-1.5 ${
          jumping ? "animate-mascot-jump" : ""
        }`}
      >
        <svg
          className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_12px_18px_rgba(16,36,63,0.18)]"
          viewBox="0 0 120 120"
          fill="none"
        >
          <circle cx="56" cy="14" r="4" fill="#e9d5ff" className="animate-bubble" />
          <circle cx="67" cy="20" r="3" fill="#fff4cc" className="animate-bubble" />
          <rect x="46" y="22" width="28" height="10" rx="5" fill="#ffffff" stroke="#c084fc" strokeWidth="3" />
          <path
            d="M49 31h22v17l22 36c4.2 6.8-.7 16-8.7 16H35.7c-8 0-12.9-9.2-8.7-16l22-36V31z"
            fill="#faf5ff"
            stroke="#c084fc"
            strokeWidth="3.5"
          />
          <path
            d="M36 69l-7.5 13c-3 5 .6 13 6.5 13h50c5.9 0 9.5-8 6.5-13L84 69H36z"
            fill="#a855f7"
          />
          <ellipse cx="60" cy="69" rx="24" ry="5" fill="#c084fc" />
          {jumping ? (
            <>
              <path d="M46 77c2-3 6-3 8 0" stroke="#10243f" strokeWidth="3" strokeLinecap="round" />
              <path d="M66 77c2-3 6-3 8 0" stroke="#10243f" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="50" cy="77" r="3.4" fill="#10243f" />
              <circle cx="70" cy="77" r="3.4" fill="#10243f" />
              <circle cx="51" cy="75.8" r="1.1" fill="#ffffff" />
              <circle cx="71" cy="75.8" r="1.1" fill="#ffffff" />
            </>
          )}
          <circle cx="42" cy="82" r="3.5" fill="#f472b6" fillOpacity="0.65" />
          <circle cx="78" cy="82" r="3.5" fill="#f472b6" fillOpacity="0.65" />
          <path
            d="M55 83c2.5 3.2 7.5 3.2 10 0"
            stroke="#10243f"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Mascot 2: Nguyên Tử Xanh */}
      <div
        style={{ animationDelay: "70ms" }}
        className={`relative -mx-2 z-10 transition-transform duration-300 group-hover:-translate-y-2 ${
          jumping ? "animate-mascot-jump" : ""
        }`}
      >
        <svg
          className="h-28 w-28 sm:h-32 sm:w-32 drop-shadow-[0_14px_22px_rgba(16,36,63,0.2)]"
          viewBox="0 0 130 130"
          fill="none"
        >
          <ellipse
            cx="65"
            cy="68"
            rx="54"
            ry="20"
            stroke="#93c5fd"
            strokeWidth="3.5"
            transform="rotate(-24 65 68)"
          />
          <ellipse
            cx="65"
            cy="68"
            rx="54"
            ry="20"
            stroke="#fff4cc"
            strokeWidth="3.5"
            transform="rotate(24 65 68)"
          />
          <circle cx="20" cy="52" r="6" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
          <circle cx="110" cy="84" r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
          <circle cx="65" cy="68" r="33" fill="#256fe5" stroke="#ffffff" strokeWidth="4" />
          <circle cx="53" cy="53" r="8" fill="#60a5fa" fillOpacity="0.55" />
          <rect x="40" y="42" width="50" height="11" rx="5.5" fill="#10243f" />
          <circle cx="54" cy="47.5" r="7" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="76" cy="47.5" r="7" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
          {jumping ? (
            <>
              <path d="M50 70c2.5-3.5 6.5-3.5 9 0" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M71 70c2.5-3.5 6.5-3.5 9 0" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="54" cy="70" r="3.8" fill="#10243f" />
              <circle cx="76" cy="70" r="3.8" fill="#10243f" />
              <circle cx="55.2" cy="68.6" r="1.3" fill="#ffffff" />
              <circle cx="77.2" cy="68.6" r="1.3" fill="#ffffff" />
            </>
          )}
          <circle cx="46" cy="76" r="4" fill="#fb7185" fillOpacity="0.7" />
          <circle cx="84" cy="76" r="4" fill="#fb7185" fillOpacity="0.7" />
          <path
            d="M58 78c3.5 4.2 10.5 4.2 14 0"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Mascot 3: Ống Nghiệm Vàng */}
      <div
        style={{ animationDelay: "130ms" }}
        className={`relative transition-transform duration-300 group-hover:-translate-y-1.5 ${
          jumping ? "animate-mascot-jump" : ""
        }`}
      >
        <svg
          className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_12px_18px_rgba(16,36,63,0.18)]"
          viewBox="0 0 120 120"
          fill="none"
        >
          <circle cx="62" cy="14" r="3.5" fill="#fde047" className="animate-bubble" />
          <rect x="34" y="24" width="52" height="10" rx="5" fill="#ffffff" stroke="#fbbf24" strokeWidth="3" />
          <path
            d="M40 34h40v46c0 11-9 20-20 20s-20-9-20-20V34z"
            fill="#fffbeb"
            stroke="#fbbf24"
            strokeWidth="3.5"
          />
          <path
            d="M42 58h36v22c0 10-8 18-18 18s-18-8-18-18V58z"
            fill="#f59e0b"
          />
          <ellipse cx="60" cy="58" rx="18" ry="4.5" fill="#fcd34d" />
          {jumping ? (
            <>
              <path d="M48 73c2-3 5-3 7 0" stroke="#10243f" strokeWidth="3" strokeLinecap="round" />
              <path d="M65 73c2-3 5-3 7 0" stroke="#10243f" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="51" cy="73" r="3.3" fill="#10243f" />
              <circle cx="69" cy="73" r="3.3" fill="#10243f" />
              <circle cx="52" cy="71.8" r="1.1" fill="#ffffff" />
              <circle cx="70" cy="71.8" r="1.1" fill="#ffffff" />
            </>
          )}
          <circle cx="45" cy="78" r="3.2" fill="#fb7185" fillOpacity="0.65" />
          <circle cx="75" cy="78" r="3.2" fill="#fb7185" fillOpacity="0.65" />
          <path
            d="M55 80c2.5 3 7.5 3 10 0"
            stroke="#10243f"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </button>
  );
}
