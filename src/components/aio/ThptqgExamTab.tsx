"use client";

import React, { useState } from "react";
import { CheckCircle2, FileCheck2, RotateCcw, XCircle } from "lucide-react";
import {
  EXAM_PART_1,
  EXAM_PART_2,
  EXAM_PART_3,
} from "@/data/aio-chemistry";

interface ThptqgExamTabProps {
  dark: boolean;
  onGainXp: (xp: number, taskId?: string) => void;
  onRecordMistake: (item: {
    topic: string;
    prompt: string;
    correct: string;
    explanation: string;
  }) => void;
}

export function ThptqgExamTab({
  dark,
  onGainXp,
  onRecordMistake,
}: ThptqgExamTabProps) {
  const [p1Ans, setP1Ans] = useState<Record<string, number>>({});
  const [p2Ans, setP2Ans] = useState<Record<string, boolean>>({});
  const [p3Ans, setP3Ans] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const cardBg = dark
    ? "bg-[#2B2823] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-white border-[#E5DFD2] text-[#201F1B] shadow-[0_3px_0_rgba(32,31,27,0.05)]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);

    let correctItems = 0;

    // Check Part 1
    EXAM_PART_1.forEach((q) => {
      if (p1Ans[q.id] === q.correctIndex) {
        correctItems++;
      } else {
        onRecordMistake({
          topic: q.topic,
          prompt: q.prompt,
          correct: q.options[q.correctIndex],
          explanation: q.explanation,
        });
      }
    });

    // Check Part 2 (each statement)
    EXAM_PART_2.forEach((q) => {
      q.statements.forEach((st) => {
        const key = `${q.id}-${st.label}`;
        if (p2Ans[key] === st.isTrue) {
          correctItems++;
        } else {
          onRecordMistake({
            topic: q.topic,
            prompt: `${q.stem} (${st.label}) ${st.text}`,
            correct: st.isTrue ? "Đúng" : "Sai",
            explanation: st.reason,
          });
        }
      });
    });

    // Check Part 3
    EXAM_PART_3.forEach((q) => {
      const got = (p3Ans[q.id] || "").trim().replace(",", ".");
      if (got === q.correctValue) {
        correctItems++;
      } else {
        onRecordMistake({
          topic: q.topic,
          prompt: q.prompt,
          correct: `${q.correctValue}${q.unit ? ` ${q.unit}` : ""}`,
          explanation: q.explanation,
        });
      }
    });

    onGainXp(Math.max(20, correctItems * 10), "dt-4");
  };

  const resetExam = () => {
    setP1Ans({});
    setP2Ans({});
    setP3Ans({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
            Cấu trúc mới của Bộ GD&amp;ĐT (2025+)
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
            Luyện Đề THPT Quốc Gia 3 Phần
          </h1>
          <p className={`text-sm mt-1 ${mutedText}`}>
            Đầy đủ 3 định dạng: Nhiều lựa chọn (Phần I), Đúng/Sai 4 ý (Phần II) và Trả lời ngắn (Phần III).
          </p>
        </div>
        {submitted && (
          <button
            type="button"
            onClick={resetExam}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Làm lại đề</span>
          </button>
        )}
      </div>

      {/* PART I: 4-Option Multiple Choice */}
      <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/20">
          <h2 className="font-extrabold text-base">
            PHẦN I. Trắc nghiệm nhiều phương án lựa chọn
          </h2>
          <span className="text-xs font-bold text-indigo-500">
            {EXAM_PART_1.length} câu
          </span>
        </div>

        <div className="space-y-5">
          {EXAM_PART_1.map((q, qi) => {
            const chosen = p1Ans[q.id];
            return (
              <div key={q.id} className="space-y-3">
                <p className="text-sm font-bold leading-relaxed">
                  Câu {qi + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isRight = oi === q.correctIndex;
                    let cls = dark
                      ? "bg-slate-950 border-slate-800 text-slate-200 hover:border-indigo-500"
                      : "bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400";
                    if (submitted) {
                      if (isRight) {
                        cls =
                          "bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300";
                      } else if (isPicked) {
                        cls =
                          "bg-rose-500/15 border-rose-500 text-rose-600 dark:text-rose-300";
                      }
                    } else if (isPicked) {
                      cls =
                        "bg-indigo-600 border-indigo-600 text-white shadow-xs";
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setP1Ans((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${cls}`}
                      >
                        <span>
                          <strong>{String.fromCharCode(65 + oi)}. </strong>
                          {opt}
                        </span>
                        {submitted && isRight && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                        {submitted && isPicked && !isRight && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className={`text-xs p-3 rounded-xl ${dark ? "bg-slate-950 text-slate-300" : "bg-indigo-50/70 text-slate-700"}`}>
                    <strong className="text-indigo-500">Lời giải: </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PART II: True / False 4 Statements */}
      <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/20">
          <h2 className="font-extrabold text-base">
            PHẦN II. Trắc nghiệm Đúng / Sai (4 ý a, b, c, d)
          </h2>
          <span className="text-xs font-bold text-amber-500">
            Chuẩn cấu trúc 2025+
          </span>
        </div>

        {EXAM_PART_2.map((q, qi) => (
          <div key={q.id} className="space-y-4">
            <p className="text-sm font-bold leading-relaxed">
              Câu {qi + 1}. {q.stem}
            </p>
            <div className="space-y-2.5">
              {q.statements.map((st) => {
                const key = `${q.id}-${st.label}`;
                const picked = p2Ans[key];
                const ok = submitted ? picked === st.isTrue : null;
                return (
                  <div
                    key={st.label}
                    className={`p-3.5 rounded-xl border space-y-2 ${
                      dark
                        ? "bg-slate-950/70 border-slate-800"
                        : "bg-slate-50/80 border-slate-200/80"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs sm:text-sm">
                        <strong className="text-indigo-500">{st.label}) </strong>
                        {st.text}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {[true, false].map((val) => {
                          const selected = picked === val;
                          return (
                            <button
                              key={String(val)}
                              type="button"
                              disabled={submitted}
                              onClick={() =>
                                setP2Ans((prev) => ({ ...prev, [key]: val }))
                              }
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                                selected
                                  ? "bg-indigo-600 border-indigo-600 text-white"
                                  : dark
                                  ? "bg-slate-900 border-slate-700 text-slate-300"
                                  : "bg-white border-slate-200 text-slate-600"
                              }`}
                            >
                              {val ? "Đúng" : "Sai"}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {submitted && (
                      <div
                        className={`text-xs font-medium ${
                          ok ? "text-emerald-500" : "text-rose-500"
                        }`}
                      >
                        {ok ? "✓ Chính xác — " : `✗ Đáp án đúng là ${st.isTrue ? "Đúng" : "Sai"} — `}
                        {st.reason}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* PART III: Short Answer */}
      <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/20">
          <h2 className="font-extrabold text-base">
            PHẦN III. Trắc nghiệm Trả lời ngắn (Điền đáp số)
          </h2>
          <span className="text-xs font-bold text-emerald-500">
            {EXAM_PART_3.length} câu
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXAM_PART_3.map((q, qi) => {
            const val = p3Ans[q.id] || "";
            const ok =
              submitted && val.trim().replace(",", ".") === q.correctValue;
            return (
              <div
                key={q.id}
                className={`p-4 rounded-xl border space-y-3 ${
                  dark
                    ? "bg-slate-950/70 border-slate-800"
                    : "bg-slate-50/80 border-slate-200/80"
                }`}
              >
                <p className="text-xs sm:text-sm font-bold leading-relaxed">
                  Câu {qi + 1}. {q.prompt}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    disabled={submitted}
                    value={val}
                    onChange={(e) =>
                      setP3Ans((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Nhập đáp số..."
                    className={`w-36 px-3.5 py-2 rounded-xl border text-sm font-mono font-bold focus:outline-none focus:border-indigo-500 ${
                      dark
                        ? "bg-slate-900 border-slate-700 text-white"
                        : "bg-white border-slate-300 text-slate-900"
                    }`}
                  />
                  {q.unit && (
                    <span className={`text-xs ${mutedText}`}>{q.unit}</span>
                  )}
                </div>
                {submitted && (
                  <div
                    className={`text-xs leading-relaxed ${
                      ok ? "text-emerald-500" : "text-rose-500"
                    }`}
                  >
                    <strong>
                      {ok
                        ? "✓ Chính xác! "
                        : `✗ Đáp số đúng: ${q.correctValue}. `}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit Bar */}
      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-lg hover:bg-indigo-700 transition-all cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Nộp bài &amp; Chấm điểm 3 phần</span>
          </button>
        </div>
      )}
    </div>
  );
}
