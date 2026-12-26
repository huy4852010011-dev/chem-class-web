import React from "react";

export function SkyBackdrop({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#1658cc] via-[#2674eb] to-[#6cb6ff]" />
      <div className="absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-[#fff4cc]/25 blur-3xl" />
      <div className="absolute top-12 right-[12%] h-20 w-20 rounded-full bg-[#fff8dc]/85 shadow-[0_0_50px_18px_rgba(255,244,204,0.45)]" />

      <svg
        className="absolute left-[6%] top-[18%] h-28 w-28 text-white/12 animate-cloud-slow"
        viewBox="0 0 120 120"
        fill="none"
      >
        <polygon
          points="60,12 102,36 102,84 60,108 18,84 18,36"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="2" />
      </svg>

      <svg
        className="absolute right-[26%] top-[12%] h-20 w-20 text-white/12 animate-cloud-slower"
        viewBox="0 0 100 100"
        fill="none"
      >
        <circle cx="50" cy="50" r="10" fill="currentColor" />
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="15"
          stroke="currentColor"
          strokeWidth="2"
          transform="rotate(30 50 50)"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="15"
          stroke="currentColor"
          strokeWidth="2"
          transform="rotate(-30 50 50)"
        />
      </svg>

      <svg
        className="absolute left-[-4%] top-[10%] w-64 text-white/20 animate-cloud-slow"
        viewBox="0 0 240 90"
        fill="currentColor"
      >
        <path d="M35 75h170c16 0 28-11 28-26 0-14-10-25-24-26-4-14-18-23-35-23-15 0-28 7-34 19-5-4-12-6-19-6-15 0-28 11-31 26-2-.4-4-.6-6-.6-16 0-29 12-29 27 0 5 1 9 4 12.6z" />
      </svg>

      <svg
        className="absolute right-[2%] top-[28%] w-72 text-white/18 animate-cloud-slower"
        viewBox="0 0 240 90"
        fill="currentColor"
      >
        <path d="M35 75h170c16 0 28-11 28-26 0-14-10-25-24-26-4-14-18-23-35-23-15 0-28 7-34 19-5-4-12-6-19-6-15 0-28 11-31 26-2-.4-4-.6-6-.6-16 0-29 12-29 27 0 5 1 9 4 12.6z" />
      </svg>

      <span className="absolute left-[22%] top-[14%] h-2 w-2 rounded-full bg-[#fff4cc]/80" />
      <span className="absolute left-[48%] top-[9%] h-1.5 w-1.5 rounded-full bg-white/75" />
      <span className="absolute left-[72%] top-[22%] h-2 w-2 rounded-full bg-[#fff4cc]/70" />
      <span className="absolute left-[34%] top-[36%] h-1.5 w-1.5 rounded-full bg-white/60" />

      {!compact && (
        <svg
          className="absolute bottom-0 left-0 w-full h-44 sm:h-52"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 155 C260 90, 520 190, 820 130 C1080 78, 1280 120, 1440 95 L1440 240 L0 240 Z"
            fill="#d9eeff"
            fillOpacity="0.65"
          />
          <path
            d="M0 185 C320 130, 620 215, 960 160 C1180 125, 1340 155, 1440 145 L1440 240 L0 240 Z"
            fill="#f6fbff"
          />
        </svg>
      )}
    </div>
  );
}
