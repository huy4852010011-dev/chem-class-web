"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import { useBloomistry } from "@/lib/store";

export default function PracticePage() {
  const { recordQuizAttempt, user, quizAttempts } = useBloomistry();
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
            ? "Thử thách Olympic Hóa học"
            : `Luyện tập Hóa học (${gradeFilter === "all" ? "Tổng hợp" : `Lớp ${gradeFilter}`})`,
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
    <div className="min-h-screen bg-[#0E0B13] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <span className="text-xs tracking-[0.28em] uppercase text-[#B49AE8]">
              Luyện tập & Đấu trường Olympic
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#F5EFE2]">
              Let curiosity become knowledge.
            </h1>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => resetQuiz("standard", gradeFilter)}
              className={`px-4 py-2 rounded-full text-xs cursor-pointer ${
                mode === "standard"
                  ? "bg-[#B49AE8] text-[#09070D] font-semibold"
                  : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15"
              }`}
            >
              Luyện tập tự do
            </button>
            <button
              type="button"
              onClick={() => resetQuiz("olympic", "all")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs cursor-pointer ${
                mode === "olympic"
                  ? "bg-gradient-to-r from-[#D8466E] to-[#F0A060] text-[#09070D] font-semibold"
                  : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15"
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Olympic Hóa học (Tính giờ)</span>
            </button>
          </div>
        </div>

        {/* Grade filter in standard mode */}
        {mode === "standard" && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => resetQuiz("standard", "all")}
              className={`px-3.5 py-1.5 rounded-full text-xs cursor-pointer ${
                gradeFilter === "all"
                  ? "bg-[#4E2860] text-[#FFC48C]"
                  : "bg-[#15101D] text-[#B8AEC9]"
              }`}
            >
              Tất cả khối
            </button>
            {[8, 9, 10, 11, 12].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => resetQuiz("standard", g)}
                className={`px-3.5 py-1.5 rounded-full text-xs cursor-pointer ${
                  gradeFilter === g
                    ? "bg-[#4E2860] text-[#FFC48C]"
                    : "bg-[#15101D] text-[#B8AEC9]"
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>
        )}

        {/* Active Quiz Card */}
        {!finished ? (
          <div className="floral-card rounded-3xl p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#B8AEC9]">
              <span>
                Câu {currentIdx + 1} / {questions.length} •{" "}
                <span className="text-[#DCC8FF]">{currentQ.topic}</span>
              </span>
              <div className="flex items-center gap-4">
                {mode === "olympic" && (
                  <span className="inline-flex items-center gap-1.5 text-[#FF9FC5] font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {formatTime(secondsLeft)}
                  </span>
                )}
                <span className="text-[#FFC48C]">+{currentQ.points} điểm</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 rounded-full bg-[#09070D] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#B49AE8] via-[#FF9FC5] to-[#FFC48C] transition-all duration-500"
                style={{
                  width: `${((currentIdx + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#F5EFE2] leading-snug">
              {currentQ.prompt}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQ.options.map((opt, idx) => {
                const chosen = selectedOpt === idx;
                const right = idx === currentQ.correctIndex;
                let cls =
                  "bg-[#0E0B13] border-[#DCC8FF]/18 text-[#F5EFE2] hover:border-[#B49AE8]";
                if (selectedOpt !== null) {
                  if (right) {
                    cls =
                      "bg-emerald-500/15 border-emerald-400/60 text-emerald-200";
                  } else if (chosen) {
                    cls = "bg-[#D8466E]/20 border-[#D8466E] text-[#FF9FC5]";
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChoose(idx)}
                    className={`p-4 rounded-2xl border text-left text-sm sm:text-base flex items-center justify-between transition-all cursor-pointer ${cls}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && right && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {selectedOpt !== null && chosen && !right && (
                      <XCircle className="w-5 h-5 text-[#FF9FC5] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#1C1526] border border-[#B49AE8]/30 text-sm text-[#F5EFE2]/90 leading-relaxed">
                  <strong className="text-[#FFC48C]">Giải thích chi tiết: </strong>
                  {currentQ.explanation}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-full bg-[#B49AE8] text-[#09070D] font-semibold text-sm hover:brightness-110 cursor-pointer"
                  >
                    {currentIdx + 1 < questions.length
                      ? "Câu tiếp theo"
                      : "Xem kết quả"}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="floral-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
            <Award className="w-12 h-12 text-[#FFC48C] mx-auto" />
            <h2 className="font-editorial text-4xl text-[#F5EFE2]">
              Hoàn thành Thử thách!
            </h2>
            <p className="text-[#B8AEC9]">
              Bạn trả lời đúng{" "}
              <strong className="text-[#FFC48C]">
                {score}/{questions.length}
              </strong>{" "}
              câu hỏi và tích lũy thêm{" "}
              <strong className="text-[#DCC8FF]">+{earnedPoints} điểm</strong>.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => resetQuiz(mode, gradeFilter)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B49AE8] text-[#09070D] font-semibold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại</span>
              </button>
            </div>
          </div>
        )}

        {/* Recent Attempts & Honest Leaderboard Notice */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="floral-card rounded-2xl p-6 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#DCC8FF]">
              Lịch sử luyện tập của bạn
            </h3>
            {quizAttempts.length === 0 ? (
              <p className="text-sm text-[#B8AEC9]">Chưa có lượt làm bài nào.</p>
            ) : (
              <ul className="space-y-2.5 text-sm">
                {quizAttempts.slice(0, 4).map((a) => (
                  <li
                    key={a.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/10"
                  >
                    <div>
                      <div className="text-[#F5EFE2]">{a.title}</div>
                      <div className="text-xs text-[#B8AEC9]">{a.date}</div>
                    </div>
                    <span className="text-[#FFC48C] font-medium">
                      {a.score}/{a.total}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="floral-card rounded-2xl p-6 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#FFC48C] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Bảng xếp hạng Olympic
            </h3>
            <p className="text-sm text-[#B8AEC9] leading-relaxed">
              Bảng xếp hạng thời gian thực sẽ tự động kích hoạt khi kết nối cơ
              sở dữ liệu Supabase nhiều người dùng. Bloomistry không hiển thị
              kết quả học sinh giả lập.
            </p>
            {user && (
              <div className="p-3 rounded-xl bg-[#4E2860]/30 border border-[#B49AE8]/25 text-xs text-[#DCC8FF]">
                Điểm tích lũy hiện tại của {user.name}:{" "}
                <strong className="text-[#FFC48C]">{user.points} điểm</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
