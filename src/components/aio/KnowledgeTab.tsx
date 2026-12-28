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

  const notebookCard = dark
    ? "bg-[#111A2E] border-2 border-[#243659] text-[#F1F5F9] shadow-[0_4px_0_rgba(0,0,0,0.35)]"
    : "bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[#201F1B] shadow-[0_4px_0_rgba(32,31,27,0.08)]";
  const mutedText = dark ? "text-[#94A3B8]" : "text-[#5C574D]";

  return (
    <div className="space-y-6 font-notebook-body">
      {/* Chunky Scrapbook Header Card */}
      <div
        className={`relative rounded-[28px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${notebookCard}`}
        style={
          dark
            ? undefined
            : {
                backgroundImage:
                  "radial-gradient(rgba(180,165,140,0.16) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }
        }
      >
        <span className="hidden sm:block absolute -top-2.5 left-8 w-14 h-4 rounded-sm bg-[#93C5FD] opacity-90 -rotate-2" />

        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[12.5px] font-extrabold">
            <span>🧠</span>
            <span>Sổ tay tổng hợp Hóa học 10 – 11 – 12</span>
          </span>
          <h1 className="font-notebook-display text-[24px] sm:text-[32px] font-extrabold tracking-tight leading-tight">
            Sơ đồ tư duy &amp; Kiến thức trọng tâm
          </h1>
          <p className={`text-[14.5px] sm:text-[15px] font-bold ${mutedText}`}>
            Hệ thống hóa toàn bộ chương trình GDPT 2018 dễ nhớ, dễ tra cứu.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSubView("mindmap")}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border-2 text-[14px] font-extrabold transition-all active:translate-y-0.5 cursor-pointer ${
              subView === "mindmap"
                ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]"
                : dark
                ? "bg-[#182540] border-[#2E426E] text-[#CBD5E1]"
                : "bg-white border-[#D8D0C0] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Sơ đồ tư duy</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("precipitate")}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border-2 text-[14px] font-extrabold transition-all active:translate-y-0.5 cursor-pointer ${
              subView === "precipitate"
                ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]"
                : dark
                ? "bg-[#182540] border-[#2E426E] text-[#CBD5E1]"
                : "bg-white border-[#D8D0C0] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Màu kết tủa</span>
          </button>
        </div>
      </div>

      {subView === "mindmap" ? (
        <MindmapTreeView dark={dark} onGainXp={(amt) => onGainXp(amt, "dt-1")} />
      ) : (
        /* Precipitate Color Table */
        <div className={`rounded-[26px] p-5 sm:p-6 space-y-5 ${notebookCard}`}>
          <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold">
            🎨 Bảng màu Kết tủa &amp; Thuốc thử nhận biết kinh điển
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRECIPITATE_NOTES.map((p) => (
              <div
                key={p.formula}
                className={`p-4 rounded-2xl border-2 flex items-start gap-3.5 shadow-[0_3px_0_rgba(32,31,27,0.05)] ${
                  dark
                    ? "bg-[#16223B] border-[#243659]"
                    : "bg-[#FAF8F2] border-[#E4DCCB]"
                }`}
              >
                <span
                  className="w-11 h-11 rounded-2xl border-2 border-black/15 shrink-0 shadow-inner mt-0.5"
                  style={{ backgroundColor: p.colorHex }}
                />
                <div className="space-y-1 min-w-0">
                  <div className="font-notebook-display font-extrabold text-base sm:text-lg leading-tight">
                    {p.formula}
                  </div>
                  <div className="text-[13px] font-extrabold text-[#2563EB] dark:text-sky-300">
                    {p.nameIupac}
                  </div>
                  <div className="text-[14px] font-extrabold">{p.colorName}</div>
                  <div className={`text-[13.5px] font-semibold leading-snug ${mutedText}`}>
                    {p.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
