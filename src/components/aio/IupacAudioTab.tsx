"use client";

import React, { useState } from "react";
import { Volume2, Search } from "lucide-react";
import { ACTIVITY_SERIES } from "@/data/aio-chemistry";
import { ELEMENTS } from "@/data/elements";
import { FullPeriodicTable } from "./FullPeriodicTable";

interface IupacAudioTabProps {
  dark: boolean;
  onGainXp: (xp: number, taskId?: string) => void;
}

export function IupacAudioTab({ dark, onGainXp }: IupacAudioTabProps) {
  const [subView, setSubView] = useState<"table" | "activity">("table");
  const [selectedMetal, setSelectedMetal] = useState(ACTIVITY_SERIES[0]);
  const [query, setQuery] = useState("");
  const [listenedCount, setListenedCount] = useState(0);

  const speakIupac = (englishWord: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(englishWord);
    utter.lang = "en-US";
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);

    const next = listenedCount + 1;
    setListenedCount(next);
    if (next === 3) {
      onGainXp(25, "dt-3");
    }
  };

  const filteredElements = ELEMENTS.filter((el) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      el.symbol.toLowerCase().includes(q) ||
      el.nameEn.toLowerCase().includes(q) ||
      el.nameVi.toLowerCase().includes(q)
    );
  });

  const cardBg = dark
    ? "bg-[#2B2823] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-white border-[#E5DFD2] text-[#201F1B] shadow-[0_3px_0_rgba(32,31,27,0.05)]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  return (
    <div className="space-y-5">
      {/* Sub-view switcher: Full 118 Periodic Table (default) vs Activity Series */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 font-notebook-body">
        <button
          type="button"
          onClick={() => setSubView("table")}
          className={`px-4 py-2.5 rounded-2xl border-2 text-[14px] font-extrabold cursor-pointer transition-all active:translate-y-0.5 truncate ${
            subView === "table"
              ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]"
              : dark
              ? "bg-[#111A2E] border-[#243659] text-[#CBD5E1]"
              : "bg-[#FFFDF8] border-[#E4DCCB] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
          }`}
        >
          <span className="sm:hidden">⚛️ Bảng Tuần Hoàn</span>
          <span className="hidden sm:inline">⚛️ Bảng Tuần Hoàn 118 Nguyên Tố</span>
        </button>
        <button
          type="button"
          onClick={() => setSubView("activity")}
          className={`px-4 py-2.5 rounded-2xl border-2 text-[14px] font-extrabold cursor-pointer transition-all active:translate-y-0.5 truncate ${
            subView === "activity"
              ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]"
              : dark
              ? "bg-[#111A2E] border-[#243659] text-[#CBD5E1]"
              : "bg-[#FFFDF8] border-[#E4DCCB] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
          }`}
        >
          <span className="sm:hidden">🔊 Dãy Hoạt Động</span>
          <span className="hidden sm:inline">🔊 Dãy Hoạt Động Kim Loại &amp; Phát âm</span>
        </button>
      </div>

      {subView === "table" ? (
        <FullPeriodicTable dark={dark} onGainXp={(amt) => onGainXp(amt)} />
      ) : (
        <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
          Chuẩn danh pháp quốc tế GDPT 2018 • Tương tự IPA Chart
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
          Dãy Hoạt Động &amp; Phát âm Nguyên tố IUPAC
        </h1>
        <p className={`text-sm mt-1 ${mutedText}`}>
          Bấm vào từng kim loại hoặc nguyên tố để nghe phát âm tiếng Anh chuẩn IUPAC và xem tính chất hóa học.
        </p>
      </div>

      {/* Interactive Metal Activity Series */}
      <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold">
            Dãy hoạt động hóa học (Tính khử giảm dần →)
          </h2>
          <span className={`text-xs ${mutedText}`}>
            Nghe 3 nguyên tố để nhận +25 XP ({Math.min(listenedCount, 3)}/3)
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {ACTIVITY_SERIES.map((m) => {
            const active = selectedMetal.symbol === m.symbol;
            const isH = m.symbol === "H";
            return (
              <button
                key={m.symbol}
                type="button"
                onClick={() => {
                  setSelectedMetal(m);
                  speakIupac(m.nameIupac.replace(" (Mốc)", ""));
                }}
                className={`px-3.5 py-2.5 rounded-xl border font-bold text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm scale-105"
                    : isH
                    ? "bg-amber-500/15 border-amber-400 text-amber-600 dark:text-amber-300"
                    : dark
                    ? "bg-slate-950 border-slate-800 text-slate-200 hover:border-indigo-500"
                    : "bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400"
                }`}
              >
                <span>{m.symbol}</span>
                <Volume2 className="w-3.5 h-3.5 opacity-75" />
              </button>
            );
          })}
        </div>

        {/* Selected Metal Details */}
        <div
          className={`p-5 rounded-2xl border grid grid-cols-1 md:grid-cols-12 gap-4 items-center ${
            dark
              ? "bg-slate-950/70 border-slate-800"
              : "bg-indigo-50/50 border-indigo-100"
          }`}
        >
          <div className="md:col-span-4 flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                speakIupac(selectedMetal.nameIupac.replace(" (Mốc)", ""))
              }
              className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex flex-col items-center justify-center shadow-md hover:bg-indigo-700 cursor-pointer shrink-0"
              aria-label="Nghe phát âm"
            >
              <span className="font-extrabold text-xl leading-none">
                {selectedMetal.symbol}
              </span>
              <Volume2 className="w-3.5 h-3.5 mt-1" />
            </button>
            <div>
              <div className="font-extrabold text-lg">
                {selectedMetal.nameIupac}
              </div>
              <div className="text-xs font-mono text-indigo-500">
                {selectedMetal.pronunciationHint} • Ion: {selectedMetal.ion}
              </div>
            </div>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className={`p-3 rounded-xl border ${cardBg}`}>
              <span className={`block font-semibold ${mutedText}`}>
                Với nước (H₂O)
              </span>
              <span className="font-bold mt-1 block">
                {selectedMetal.reactsWithWater}
              </span>
            </div>
            <div className={`p-3 rounded-xl border ${cardBg}`}>
              <span className={`block font-semibold ${mutedText}`}>
                Với Acid
              </span>
              <span className="font-bold mt-1 block">
                {selectedMetal.reactsWithAcid}
              </span>
            </div>
            <div className={`p-3 rounded-xl border ${cardBg}`}>
              <span className={`block font-semibold ${mutedText}`}>
                Lưu ý thi THPTQG
              </span>
              <span className="font-bold mt-1 block">
                {selectedMetal.reductionNote}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive IUPAC Periodic Quick Grid */}
      <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-extrabold">
            Bảng nguyên tố phát âm chuẩn IUPAC ({filteredElements.length})
          </h2>
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm Fe, Oxygen, Copper..."
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs focus:outline-none focus:border-indigo-500 ${
                dark
                  ? "bg-slate-950 border-slate-800 text-slate-100"
                  : "bg-slate-50 border-slate-200 text-slate-900"
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
          {filteredElements.slice(0, 24).map((el) => (
            <button
              key={el.number}
              type="button"
              onClick={() => speakIupac(el.nameEn)}
              className={`p-3 rounded-xl border text-left transition-all hover:-translate-y-0.5 cursor-pointer group ${
                dark
                  ? "bg-slate-950/70 border-slate-800 hover:border-indigo-500"
                  : "bg-slate-50/70 border-slate-200/80 hover:border-indigo-400"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Z={el.number}</span>
                <Volume2 className="w-3 h-3 text-indigo-500 opacity-60 group-hover:opacity-100" />
              </div>
              <div className="font-extrabold text-xl text-indigo-500 mt-0.5">
                {el.symbol}
              </div>
              <div className="text-xs font-bold truncate">{el.nameEn}</div>
              <div className="text-[10px] text-slate-400 truncate">
                {el.electronConfig}
              </div>
            </button>
          ))}
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
