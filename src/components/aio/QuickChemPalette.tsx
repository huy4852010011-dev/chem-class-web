"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, X, Sparkles, Volume2 } from "lucide-react";
import { ELEMENTS } from "@/data/elements";
import { PRECIPITATE_NOTES } from "@/data/aio-chemistry";

interface QuickChemPaletteProps {
  open: boolean;
  onClose: () => void;
  dark: boolean;
  onJumpTab: (tab: "journey" | "knowledge" | "typing" | "iupac" | "exam" | "mistakes") => void;
}

export function QuickChemPalette({
  open,
  onClose,
  dark,
  onJumpTab,
}: QuickChemPaletteProps) {
  const [q, setQ] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const matchedElements = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return ELEMENTS.slice(0, 4);
    return ELEMENTS.filter(
      (el) =>
        el.symbol.toLowerCase().includes(term) ||
        el.nameEn.toLowerCase().includes(term) ||
        el.nameVi.toLowerCase().includes(term)
    ).slice(0, 5);
  }, [q]);

  const matchedPrecip = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return PRECIPITATE_NOTES.slice(0, 3);
    return PRECIPITATE_NOTES.filter(
      (p) =>
        p.formula.toLowerCase().includes(term) ||
        p.nameIupac.toLowerCase().includes(term) ||
        p.colorName.toLowerCase().includes(term)
    ).slice(0, 4);
  }, [q]);

  if (!open) return null;

  const speak = (word: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word);
      u.lang = "en-US";
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden ${
          dark
            ? "bg-[#2B2823] border-[#3E3A33] text-[#F4F1EA]"
            : "bg-[#FAF9F5] border-[#E5DFD2] text-[#201F1B]"
        }`}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200/20">
          <Search className="w-4 h-4 text-[#6B675E]" />
          <input
            autoFocus
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tra nhanh nguyên tố (Fe, Copper), kết tủa (BaSO4) hoặc chuyển mục..."
            className="flex-1 bg-transparent text-sm font-semibold focus:outline-none placeholder:text-[#8E897E]"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-black/10 cursor-pointer"
            aria-label="Đóng tra cứu nhanh"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 max-h-[420px] overflow-y-auto space-y-5">
          {/* Quick Jump Tabs */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E897E] mb-2">
              Chuyển nhanh phân khu
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["journey", "Hành trình"],
                  ["typing", "Gõ phương trình"],
                  ["knowledge", "Sơ đồ & Lý thuyết"],
                  ["iupac", "Tra IUPAC"],
                  ["exam", "Đề THPTQG 2025+"],
                  ["mistakes", "Flashcard & Lỗi sai"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onJumpTab(id);
                    onClose();
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    dark
                      ? "bg-[#38342D] text-[#F4F1EA] hover:bg-[#49433A]"
                      : "bg-white border border-[#E5DFD2] text-[#201F1B] hover:bg-[#EFECE3]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Elements Quick Lookup */}
          {matchedElements.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E897E] mb-2">
                Tra nhanh Nguyên tố (Bấm để nghe IUPAC)
              </div>
              <div className="space-y-1.5">
                {matchedElements.map((el) => (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => speak(el.nameEn)}
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left cursor-pointer ${
                      dark
                        ? "bg-[#23211D] border-[#3E3A33] hover:border-[#6B6458]"
                        : "bg-white border-[#EAE4D7] hover:border-[#C7BFA9]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#D9EDFF] text-[#2B6CB0] font-extrabold text-sm flex items-center justify-center">
                        {el.symbol}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold">
                          {el.nameEn} • {el.nameVi} (Z={el.number})
                        </div>
                        <div className="text-[11px] text-[#8E897E]">
                          {el.electronConfig} • {el.atomicMass} amu
                        </div>
                      </div>
                    </div>
                    <Volume2 className="w-4 h-4 text-[#3B82C4]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Precipitates Quick Lookup */}
          {matchedPrecip.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E897E] mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Màu Kết tủa &amp; Nhận biết
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedPrecip.map((p) => (
                  <div
                    key={p.formula}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${
                      dark
                        ? "bg-[#23211D] border-[#3E3A33]"
                        : "bg-white border-[#EAE4D7]"
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-md border border-slate-300 shrink-0"
                      style={{ backgroundColor: p.colorHex }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">
                        {p.formula} — {p.colorName}
                      </div>
                      <div className="text-[10px] text-[#8E897E] truncate">
                        {p.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
