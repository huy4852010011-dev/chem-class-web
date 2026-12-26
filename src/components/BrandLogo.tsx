import React from "react";

export function BrandLogo({
  size = "md",
  darkText = false,
}: {
  size?: "sm" | "md";
  darkText?: boolean;
}) {
  const boxSize = size === "sm" ? "h-8 w-8 rounded-xl" : "h-9 w-9 rounded-xl";
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} bg-white shadow-sm ring-1 ring-black/5 flex items-center justify-center relative shrink-0`}
      >
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
          <path
            d="M15 7h10v3l-1.5 1.2v6.6l7 11.4c1.2 1.9-.2 4.3-2.4 4.3H11.9c-2.2 0-3.6-2.4-2.4-4.3l7-11.4v-6.6L15 10V7z"
            fill="#1b63dc"
          />
          <path
            d="M13.3 24.5l-2.6 4.2c-.6 1 .1 2.3 1.3 2.3h16c1.2 0 1.9-1.3 1.3-2.3l-2.6-4.2H13.3z"
            fill="#38bdf8"
          />
          <circle cx="18" cy="27.5" r="1.4" fill="#ffffff" />
          <circle cx="22.5" cy="26.5" r="1.1" fill="#fff4cc" />
          <circle cx="21" cy="19.5" r="1.3" fill="#fff4cc" />
        </svg>
      </div>
      <span
        className={`font-extrabold tracking-tight uppercase ${
          size === "sm" ? "text-xs sm:text-sm" : "text-sm sm:text-[15px]"
        } ${darkText ? "text-[#10243f]" : "text-white"}`}
      >
        CHEM&apos;S CLASS
      </span>
    </div>
  );
}
