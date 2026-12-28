"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import { useBloomistry } from "@/lib/store";

export default function PracticePage() {
  const { recordQuizAttempt, quizAttempts } = useBloomistry();
  const [mode, setMode] = useState<"standard" | "olympic">("standard");
  const [gradeFilter, setGradeFilter] = useState<number | "all">("all");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);

  const questions = useMemo(() => {
    if (gradeFilter === "all") return QUIZ_QUESTIONS;
    const filtered = QUIZ_QUESTIONS.filter((q) => q.grade === gradeFilter);
    return filtered.length > 0 ? filtered : QUIZ_QUESTIONS;
  }, [gradeFilter]);

  const currentQ = questions[currentIdx] || questions[0];

  useEffect(() => {
    if (mode !== "olympic" || finished) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, finished]);

  const resetQuiz = (nextMode = mode, nextGrade = gradeFilter) => {
    setMode(nextMode);
    setGradeFilter(nextGrade);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setEarnedPoints(0);
    setFinished(false);
    setSecondsLeft(180);
  };

  const handleChoose = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
      setEarnedPoints((p) => p + currentQ.points);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
      recordQuizAttempt({
        title:
          mode === "olympic"
            ? "Đề Online Tốc Độ (3 phút)"
            : `Đề Online Hóa học (${gradeFilter === "all" ? "Tổng hợp" : `Lớp ${gradeFilter}`})`,
        score,
        total: questions.length,
        pointsEarned: earnedPoints,
      });
    }
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? "0" : ""}${rem}`;
  };

  return (
    <div className="min-h-screen bg-[#F6F6F2] text-[#201F1B] font-notebook-body pt-24 pb-28 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Chunky Scrapbook Header Card */}
        <div
          className="relative rounded-[28px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-7 shadow-[0_4px_0_rgba(32,31,27,0.08)] space-y-5"
          style={{
            backgroundImage:
              "radial-gradient(rgba(180,165,140,0.16) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <span className="hidden sm:block absolute -top-2.5 left-8 w-16 h-4 rounded-sm bg-[#FCD34D] opacity-90 -rotate-2" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-[13px] font-extrabold">
                <span>⚡</span>
                <span>Lớp Hóa Thầy Huy • Luyện Đề Online</span>
              </span>
              <h1 className="font-notebook-display text-[26px] sm:text-[34px] font-extrabold leading-tight tracking-tight text-[#1B234A]">
                Luyện Đề Online Trực Tiếp
              </h1>
              <p className="text-[14.5px] sm:text-[15px] font-bold text-[#5C574D]">
                Làm câu hỏi trắc nghiệm nhanh, xem lời giải chi tiết từng câu và thử sức chế độ bấm giờ 3 phút!
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => resetQuiz("standard", gradeFilter)}
                className={`px-4 py-3 rounded-2xl border-2 text-[14px] font-extrabold transition-all active:translate-y-0.5 cursor-pointer ${
                  mode === "standard"
                    ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]"
                    : "bg-white border-[#D8D0C0] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
                }`}
              >
                Luyện tự do
              </button>
              <button
                type="button"
                onClick={() => resetQuiz("olympic", "all")}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl border-2 text-[14px] font-extrabold transition-all active:translate-y-0.5 cursor-pointer ${
                  mode === "olympic"
                    ? "bg-[#EA580C] border-[#EA580C] text-white shadow-[0_3px_0_#9A3412]"
                    : "bg-white border-[#D8D0C0] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
                }`}
              >
                <Trophy className="w-4 h-4" />
                <span>Bấm giờ 3p</span>
              </button>
            </div>
          </div>

          {/* Grade filter pills */}
          {mode === "standard" && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => resetQuiz("standard", "all")}
                className={`px-4 py-2 rounded-2xl border-2 text-[13.5px] font-extrabold shrink-0 cursor-pointer transition-all ${
                  gradeFilter === "all"
                    ? "bg-[#1B234A] border-[#1B234A] text-white"
                    : "bg-white border-[#E4DCCB] text-[#3B3831]"
                }`}
              >
                Tất cả khối
              </button>
              {[10, 11, 12].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => resetQuiz("standard", g)}
                  className={`px-4 py-2 rounded-2xl border-2 text-[13.5px] font-extrabold shrink-0 cursor-pointer transition-all ${
                    gradeFilter === g
                      ? "bg-[#1B234A] border-[#1B234A] text-white"
                      : "bg-white border-[#E4DCCB] text-[#3B3831]"
                  }`}
                >
                  Hóa Lớp {g}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Quiz Card */}
        {!finished ? (
          <div className="rounded-[28px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-8 shadow-[0_5px_0_rgba(32,31,27,0.08)] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[13px] font-extrabold">
                  Câu {currentIdx + 1} / {questions.length}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-[12.5px] font-extrabold">
                  {currentQ.topic}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {mode === "olympic" && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-100 text-rose-700 font-mono text-[14px] font-extrabold">
                    <Clock className="w-4 h-4" />
                    {formatTime(secondsLeft)}
                  </span>
                )}
                <span className="px-3 py-1 rounded-xl bg-[#FEF3C7] text-[#B45309] text-[13px] font-extrabold">
                  +{currentQ.points} điểm
                </span>
              </div>
            </div>

            {/* Chunky Progress Bar */}
            <div className="h-3 rounded-full bg-[#ECE7DA] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
                style={{
                  width: `${((currentIdx + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="font-notebook-display text-[19px] sm:text-[23px] font-extrabold text-[#1B234A] leading-snug">
              {currentQ.prompt}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQ.options.map((opt, idx) => {
                const chosen = selectedOpt === idx;
                const right = idx === currentQ.correctIndex;
                let cls =
                  "bg-[#FAF8F2] border-[#E4DCCB] text-[#201F1B] hover:border-[#2563EB]";
                if (selectedOpt !== null) {
                  if (right) {
                    cls =
                      "bg-emerald-500/15 border-emerald-500 text-emerald-700";
                  } else if (chosen) {
                    cls = "bg-rose-500/15 border-rose-500 text-rose-700";
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChoose(idx)}
                    className={`p-4 rounded-2xl border-2 text-left text-[15.5px] font-bold flex items-center justify-between gap-2 transition-all active:translate-y-0.5 cursor-pointer shadow-[0_3px_0_rgba(32,31,27,0.05)] ${cls}`}
                  >
                    <span>
                      <strong className="mr-1.5">
                        {String.fromCharCode(65 + idx)}.
                      </strong>
                      {opt}
                    </span>
                    {selectedOpt !== null && right && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    )}
                    {selectedOpt !== null && chosen && !right && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="space-y-4 pt-1">
                <div className="p-4 rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] text-[15px] font-semibold text-[#1E3A8A] leading-relaxed">
                  <strong>💡 Giải thích chi tiết: </strong>
                  {currentQ.explanation}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-[15px] shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>
                      {currentIdx + 1 < questions.length
                        ? "Câu tiếp theo"
                        : "Xem kết quả"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-[28px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-8 sm:p-10 text-center shadow-[0_5px_0_rgba(32,31,27,0.08)] space-y-5">
            <Award className="w-14 h-14 text-[#F59E0B] mx-auto" />
            <h2 className="font-notebook-display text-3xl font-extrabold text-[#1B234A]">
              Hoàn thành Đề Online!
            </h2>
            <p className="text-[16px] font-bold text-[#5C574D]">
              Em trả lời đúng{" "}
              <strong className="text-[#2563EB]">
                {score}/{questions.length}
              </strong>{" "}
              câu hỏi và nhận{" "}
              <strong className="text-[#059669]">+{earnedPoints} điểm</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => resetQuiz(mode, gradeFilter)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#2563EB] text-white font-extrabold text-[15px] shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại đề</span>
              </button>
              <Link
                href="/app?tab=exam"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white border-2 border-[#D8D0C0] text-[#1B234A] font-extrabold text-[15px] shadow-[0_3px_0_rgba(32,31,27,0.08)]"
              >
                <span>Vào kho Đề THPTQG 3 Phần →</span>
              </Link>
            </div>
          </div>
        )}

        {/* Recent Attempts History Card */}
        <div className="rounded-[26px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-6 shadow-[0_4px_0_rgba(32,31,27,0.07)] space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-notebook-display text-lg font-extrabold text-[#1B234A]">
              📋 Lịch sử làm Đề Online gần đây
            </h3>
            <Link
              href="/app?tab=exam"
              className="text-[13.5px] font-extrabold text-[#2563EB] hover:underline"
            >
              Xem đề 3 phần →
            </Link>
          </div>
          {quizAttempts.length === 0 ? (
            <p className="text-[14.5px] font-semibold text-[#5C574D]">
              Chưa có lượt làm bài nào. Hãy chọn đáp án ở trên để bắt đầu nhé!
            </p>
          ) : (
            <ul className="space-y-2.5">
              {quizAttempts.slice(0, 4).map((a) => (
                <li
                  key={a.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F2] border-2 border-[#E8E1D3]"
                >
                  <div>
                    <div className="text-[15px] font-extrabold text-[#1B234A]">
                      {a.title}
                    </div>
                    <div className="text-[12.5px] font-bold text-[#5C574D]">
                      {a.date}
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-[#DBEAFE] text-[#1D4ED8] text-[14px] font-extrabold">
                    {a.score}/{a.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
