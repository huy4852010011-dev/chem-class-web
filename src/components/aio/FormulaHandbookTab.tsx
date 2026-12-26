"use client";

import React, { useEffect, useMemo, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { BookMarked, Check, Lightbulb, Search, Sparkles } from "lucide-react";
import { CHEMISTRY_FORMULA_GROUPS } from "@/data/chemistry-formulas";

interface FormulaHandbookTabProps {
  dark: boolean;
  gradeGoal: 10 | 11 | 12;
  onGainXp: (xp: number) => void;
}

const MASTERED_FORMULAS_KEY = "bloomistry_mastered_formulas_v1";

function KatexFormula({ latex }: { latex: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <div
      className="overflow-x-auto py-1 text-[1.22rem] sm:text-[1.38rem] leading-relaxed [&_.katex-display]:my-0 [&_.katex]:text-inherit"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function FormulaHandbookTab({
  dark,
  gradeGoal,
  onGainXp,
}: FormulaHandbookTabProps) {
  const [selectedGrade, setSelectedGrade] = useState<10 | 11 | 12>(gradeGoal);
  const [query, setQuery] = useState("");
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  useEffect(() => {
    setSelectedGrade(gradeGoal);
  }, [gradeGoal]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MASTERED_FORMULAS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setMasteredIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(MASTERED_FORMULAS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) onGainXp(5);
      return next;
    });
  };

  const gradeGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEMISTRY_FORMULA_GROUPS.filter((g) => g.grade === selectedGrade)
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter(
              (it) =>
                it.name.toLowerCase().includes(q) ||
                it.formula.toLowerCase().includes(q) ||
                it.variables.toLowerCase().includes(q) ||
                g.topic.toLowerCase().includes(q)
            )
          : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [selectedGrade, query]);

  const allItemsInGrade = useMemo(
    () =>
      CHEMISTRY_FORMULA_GROUPS.filter((g) => g.grade === selectedGrade).flatMap(
        (g) => g.items
      ),
    [selectedGrade]
  );

  const masteredInGrade = allItemsInGrade.filter((it) =>
    masteredIds.includes(it.id)
  ).length;

  const cardBg = dark
    ? "bg-[#2A2722]/95 border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#FDFCF9]/95 border-[#E4DEC9] text-[#201F1B]";
  const mutedText = dark ? "text-[#B6B0A4]" : "text-[#5C584F]";

  return (
    <div className="space-y-7 pb-12">
      {/* Header Notebook Card */}
      <div
        className={`rounded-[26px] border-2 p-6 sm:p-8 space-y-5 shadow-xs ${cardBg}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
              <BookMarked className="w-4 h-4" />
              <span>Sổ Tay Công Thức Hóa Học • Chuẩn GDPT 2018</span>
            </span>
            <h1 className="font-notebook-display text-2xl sm:text-[2rem] font-extrabold tracking-tight">
              Tổng hợp Công thức chuẩn Sách Giáo Khoa
            </h1>
            <p className={`text-sm sm:text-[15px] font-semibold ${mutedText}`}>
              Trình bày phân số, chỉ số & ký hiệu Toán – Hóa chuẩn đẹp, cỡ chữ lớn dễ đọc. Bấm tích <strong>Đã thuộc</strong> để theo dõi tiến độ ôn tập (+5 XP).
            </p>
          </div>

          <div
            className={`rounded-2xl border px-5 py-3.5 text-center shrink-0 ${
              dark
                ? "bg-[#23211D] border-[#3E3A33]"
                : "bg-[#EFF6FF] border-[#BFDBFE]"
            }`}
          >
            <div className="font-notebook-display text-3xl font-extrabold text-[#2563EB] leading-none">
              {masteredInGrade}/{allItemsInGrade.length}
            </div>
            <div className={`text-xs font-bold mt-1 ${mutedText}`}>
              Đã thuộc Lớp {selectedGrade}
            </div>
          </div>
        </div>

        {/* Grade Tabs + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            {([10, 11, 12] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGrade(g)}
                className={`px-5 py-2.5 rounded-full text-sm font-extrabold transition-all cursor-pointer ${
                  selectedGrade === g
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : dark
                    ? "bg-[#23211D] border border-[#3E3A33] text-[#CFC9BC] hover:bg-[#343029]"
                    : "bg-white border border-[#DCE7F5] text-[#475569] hover:bg-[#EFF6FF]"
                }`}
              >
                Hóa Lớp {g}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm công thức (VD: pH, Faraday, Ester)..."
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:border-[#2563EB] ${
                dark
                  ? "bg-[#23211D] border-[#3E3A33] text-white"
                  : "bg-white border-[#DCE7F5] text-[#0F172A]"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Formula Groups */}
      {gradeGroups.length === 0 ? (
        <div
          className={`rounded-2xl border-2 p-8 text-center text-base font-bold ${cardBg}`}
        >
          Không tìm thấy công thức phù hợp với từ khóa &quot;{query}&quot;.
        </div>
      ) : (
        <div className="space-y-7">
          {gradeGroups.map((group) => (
            <section key={group.id} className="space-y-3.5">
              <div className="flex items-center gap-3 px-1">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold ${group.badgeBg} ${group.badgeText}`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Lớp {group.grade}</span>
                </span>
                <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold">
                  {group.topic}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {group.items.map((item) => {
                  const isMastered = masteredIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-[24px] border-2 p-5 sm:p-6 flex flex-col justify-between gap-3.5 transition-all ${
                        isMastered
                          ? dark
                            ? "bg-emerald-950/25 border-emerald-700/60"
                            : "bg-[#F4FDF7] border-[#A7F3D0]"
                          : dark
                          ? "bg-[#2A2722]/95 border-[#3E3A33]"
                          : `bg-[#FDFCF9]/95 ${group.borderCls} shadow-[0_5px_0_rgba(32,31,27,0.04)]`
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-notebook-display text-base sm:text-[18px] font-extrabold leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleMastered(item.id)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold shrink-0 cursor-pointer transition-colors ${
                              isMastered
                                ? "bg-emerald-600 text-white"
                                : dark
                                ? "bg-[#23211D] text-[#A9A396] hover:text-white"
                                : "bg-white border border-[#E2DACB] text-[#6B675E] hover:border-emerald-400 hover:text-emerald-700"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>{isMastered ? "Đã thuộc" : "Đánh dấu"}</span>
                          </button>
                        </div>

                        {/* Authentic KaTeX Textbook Display Box */}
                        <div
                          className={`rounded-2xl px-4 py-3.5 border text-center ${
                            dark
                              ? "bg-[#201E1A] border-[#3E3A33] text-[#F4F1EA]"
                              : "bg-white border-[#DCE7F5] text-[#173566] shadow-2xs"
                          }`}
                        >
                          <KatexFormula latex={item.latex} />
                        </div>

                        {/* Larger Clear Variable Legend */}
                        <p
                          className={`text-[13.5px] sm:text-sm font-semibold leading-relaxed ${mutedText}`}
                        >
                          {item.variables}
                        </p>

                        {/* Quick Memory Tip */}
                        {item.tip && (
                          <div
                            className={`rounded-xl px-3.5 py-2.5 flex items-start gap-2 text-[13px] font-bold ${
                              dark
                                ? "bg-amber-500/15 text-amber-200"
                                : "bg-[#FFF8EB] border border-[#FDE68A] text-[#92400E]"
                            }`}
                          >
                            <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                            <span>{item.tip}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
