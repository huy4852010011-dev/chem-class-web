"use client";

import React, { useState } from "react";
import { BookOpen, Palette } from "lucide-react";
import { PRECIPITATE_NOTES } from "@/data/aio-chemistry";
import { MindmapTreeView } from "./MindmapTreeView";

interface KnowledgeTabProps {
  dark: boolean;
  onGainXp: (xp: number, taskId?: string) => void;
}

export function KnowledgeTab({ dark, onGainXp }: KnowledgeTabProps) {
  const [subView, setSubView] = useState<"mindmap" | "precipitate">("mindmap");

  const cardBg = dark
    ? "bg-[#2B2823] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-white border-[#E5DFD2] text-[#201F1B] shadow-[0_3px_0_rgba(32,31,27,0.05)]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sơ đồ tư duy &amp; Sổ tay Kiến thức
          </h1>
          <p className={`text-sm mt-1 ${mutedText}`}>
            Hệ thống hóa toàn bộ trọng tâm Hóa 10 – 11 – 12 theo chương trình GDPT 2018.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubView("mindmap")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              subView === "mindmap"
                ? "bg-indigo-600 text-white shadow-sm"
                : dark
                ? "bg-slate-800 text-slate-300"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Sơ đồ tư duy</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("precipitate")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              subView === "precipitate"
                ? "bg-indigo-600 text-white shadow-sm"
                : dark
                ? "bg-slate-800 text-slate-300"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Bảng màu kết tủa</span>
          </button>
        </div>
      </div>

      {subView === "mindmap" ? (
        <MindmapTreeView dark={dark} onGainXp={(amt) => onGainXp(amt, "dt-1")} />
      ) : (
        /* Precipitate Color Table */
        <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
          <h2 className="text-lg font-extrabold">
            Bảng màu Kết tủa &amp; Thuốc thử nhận biết kinh điển
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PRECIPITATE_NOTES.map((p) => (
              <div
                key={p.formula}
                className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                  dark
                    ? "bg-slate-950/60 border-slate-800"
                    : "bg-slate-50/70 border-slate-200/70"
                }`}
              >
                <span
                  className="w-9 h-9 rounded-xl border border-slate-300/60 shrink-0 shadow-inner mt-0.5"
                  style={{ backgroundColor: p.colorHex }}
                />
                <div className="space-y-0.5">
                  <div className="font-extrabold text-sm">{p.formula}</div>
                  <div className="text-[11px] font-semibold text-indigo-500">
                    {p.nameIupac}
                  </div>
                  <div className="text-xs font-bold">{p.colorName}</div>
                  <div className={`text-[11px] ${mutedText}`}>{p.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
