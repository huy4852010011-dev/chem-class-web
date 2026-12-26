"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  HelpCircle,
  Keyboard,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { EQUATION_MISSIONS } from "@/data/equation-missions";

interface EquationTypingTabProps {
  dark: boolean;
  onGainXp: (xp: number, taskId?: string) => void;
  onRecordMistake: (item: {
    topic: string;
    prompt: string;
    correct: string;
    explanation: string;
  }) => void;
}

const EQ_MISSIONS_STORAGE = "bloomistry_eq_missions_done_v1";

function normalizeEquation(str: string): string {
  return str
    .replace(/→|⇌|=>|=/g, "->")
    .replace(/↑|↓/g, "")
    .replace(/\s+/g, "")
    .toLowerCase();
}

const QUICK_CHIPS = [" -> ", " + ", "H2O", "NaOH", "HCl", "H2SO4", "O2", "H2", "CO2"];

export function EquationTypingTab({
  dark,
  onGainXp,
  onRecordMistake,
}: EquationTypingTabProps) {
  const [grade, setGrade] = useState<10 | 11 | 12>(10);
  const gradeMissions = useMemo(
    () => EQUATION_MISSIONS.filter((m) => m.grade === grade),
    [grade]
  );

  const [selectedMissionId, setSelectedMissionId] = useState<string>(
    gradeMissions[0]?.id || EQUATION_MISSIONS[0].id
  );
  const [eqIdx, setEqIdx] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [missionJustDone, setMissionJustDone] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(EQ_MISSIONS_STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCompletedMissions(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (
      gradeMissions.length > 0 &&
      !gradeMissions.some((m) => m.id === selectedMissionId)
    ) {
      setSelectedMissionId(gradeMissions[0].id);
      setEqIdx(0);
      setInput("");
      setStatus("idle");
      setShowHint(false);
      setMissionJustDone(false);
    }
  }, [gradeMissions, selectedMissionId]);

  const mission =
    gradeMissions.find((m) => m.id === selectedMissionId) || gradeMissions[0];
  const currentEq = mission.equations[eqIdx] || mission.equations[0];

  const selectMission = (id: string) => {
    setSelectedMissionId(id);
    setEqIdx(0);
    setInput("");
    setStatus("idle");
    setShowHint(false);
    setMissionJustDone(false);
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (normalizeEquation(input) === normalizeEquation(currentEq.answer)) {
      setStatus("correct");
      const isLast = eqIdx >= mission.equations.length - 1;
      if (isLast) {
        setMissionJustDone(true);
        if (!completedMissions.includes(mission.id)) {
          const nextDone = [...completedMissions, mission.id];
          setCompletedMissions(nextDone);
          try {
            localStorage.setItem(EQ_MISSIONS_STORAGE, JSON.stringify(nextDone));
          } catch {
            // ignore
          }
          onGainXp(mission.xpReward, mission.id);
        }
      }
    } else {
      setStatus("wrong");
      onRecordMistake({
        topic: `${mission.chapterTitle} (${mission.lessonTitle})`,
        prompt: currentEq.promptVi,
        correct: currentEq.displayAnswer,
        explanation: currentEq.explanation,
      });
    }
  };

  const handleNextEq = () => {
    if (eqIdx < mission.equations.length - 1) {
      setEqIdx((i) => i + 1);
      setInput("");
      setStatus("idle");
      setShowHint(false);
    } else {
      // Jump to next mission in grade if available
      const curMIdx = gradeMissions.findIndex((m) => m.id === mission.id);
      const nextM = gradeMissions[(curMIdx + 1) % gradeMissions.length];
      if (nextM) selectMission(nextM.id);
    }
  };

  const doneInGrade = gradeMissions.filter((m) =>
    completedMissions.includes(m.id)
  ).length;

  const cardBg = dark
    ? "bg-[#2A2722]/95 border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#FDFCF9]/95 border-[#E4DEC9] text-[#201F1B]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#64748B]";

  return (
    <div className="space-y-6 pb-10">
      {/* Header Banner */}
      <div
        className={`rounded-[26px] border-2 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${cardBg}`}
      >
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
            <Keyboard className="w-4 h-4" />
            <span>Nhiệm vụ Gõ Phương Trình theo Khối – Chương – Bài</span>
          </span>
          <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold">
            Luyện Phản Xạ Cân Bằng Phương Trình
          </h1>
          <p className={`text-xs sm:text-sm font-semibold ${mutedText}`}>
            Chọn khối lớp và nhiệm vụ bài học để gõ phương trình chuẩn hệ số — hoàn thành mỗi nhiệm vụ nhận ngay <strong>+25–30 XP & Kim cương 💎</strong>!
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {([10, 11, 12] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(g)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                grade === g
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : dark
                  ? "bg-[#23211D] border border-[#3E3A33] text-[#CFC9BC]"
                  : "bg-white border border-[#DCE7F5] text-[#475569] hover:bg-[#EFF6FF]"
              }`}
            >
              Lớp {g}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Layout: Left Mission List + Right Typing Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Grade Chapters & Lesson Missions */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${mutedText}`}>
              Nhiệm vụ Hóa Lớp {grade}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
              {doneInGrade}/{gradeMissions.length} xong
            </span>
          </div>

          <div className="space-y-2.5">
            {gradeMissions.map((m) => {
              const isSelected = m.id === mission.id;
              const isDone = completedMissions.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => selectMission(m.id)}
                  className={`w-full text-left rounded-2xl border-2 p-4 transition-all cursor-pointer ${
                    isSelected
                      ? dark
                        ? "bg-[#312D27] border-[#60A5FA]"
                        : "bg-white border-[#2563EB] shadow-[0_6px_18px_-8px_rgba(37,99,235,0.28)]"
                      : dark
                      ? "bg-[#2A2722] border-[#3E3A33] hover:bg-[#322E28]"
                      : "bg-[#FDFCF9] border-[#E4DEC9] hover:border-[#93C5FD]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-extrabold text-[#2563EB]">
                      {m.chapterTitle}
                    </span>
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold shrink-0">
                        +{m.xpReward} XP
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-extrabold leading-snug">
                    {m.lessonTitle}
                  </div>
                  <div className={`text-[11px] font-semibold mt-1 ${mutedText}`}>
                    {m.equations.length} phương trình •{" "}
                    {isDone ? "Đã hoàn thành nhiệm vụ ✓" : "Chưa hoàn thành"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Equation Typing Mission Arena */}
        <div
          className={`lg:col-span-8 rounded-[26px] border-2 p-6 sm:p-7 space-y-5 ${
            dark
              ? "bg-[#2A2722]/95 border-[#3E3A33] text-[#F4F1EA]"
              : "bg-white border-[#D6E4F0] text-[#0F172A] shadow-[0_6px_0_#D6E4F0]"
          }`}
        >
          {/* Mission Top Header & Step Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-[#DCE7F5]">
            <div>
              <div className="text-xs font-extrabold text-[#2563EB]">
                {mission.chapterTitle}
              </div>
              <h2 className="font-notebook-display text-xl font-extrabold mt-0.5">
                {mission.lessonTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              {mission.equations.map((eq, idx) => (
                <button
                  key={eq.id}
                  type="button"
                  onClick={() => {
                    setEqIdx(idx);
                    setInput("");
                    setStatus("idle");
                    setShowHint(false);
                  }}
                  className={`w-8 h-8 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                    idx === eqIdx
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : idx < eqIdx
                      ? "bg-emerald-500 text-white"
                      : dark
                      ? "bg-[#23211D] text-[#A9A396]"
                      : "bg-[#EFF6FF] text-[#1D4ED8]"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Card */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
              dark
                ? "bg-[#23211D] border-[#3E3A33]"
                : "bg-[#F4F9FF] border-[#CFE3F8]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#1D4ED8]">
              <span>
                Phương trình {eqIdx + 1}/{mission.equations.length}
              </span>
              {currentEq.condition && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  Điều kiện: {currentEq.condition}
                </span>
              )}
            </div>
            <p className="text-base sm:text-lg font-extrabold leading-snug">
              {currentEq.promptVi}
            </p>
          </div>

          {/* Input Form + Quick Symbol Helper Chips */}
          <form onSubmit={handleCheck} className="space-y-3.5">
            <div className="space-y-2">
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Gõ phương trình cân bằng, VD: Fe + CuSO4 -> FeSO4 + Cu"
                className={`w-full px-4 py-3.5 rounded-2xl border-2 font-mono text-sm sm:text-base font-bold focus:outline-none transition-colors ${
                  status === "correct"
                    ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                    : status === "wrong"
                    ? "bg-rose-50 border-rose-400 text-rose-900"
                    : dark
                    ? "bg-[#23211D] border-[#3E3A33] text-white focus:border-[#60A5FA]"
                    : "bg-[#FAF8F2] border-[#CBD5E1] text-[#0F172A] focus:border-[#2563EB]"
                }`}
              />

              {/* Quick Insert Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`text-[11px] font-bold mr-1 ${mutedText}`}>
                  Chèn nhanh:
                </span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setInput((prev) => prev + chip)}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-extrabold cursor-pointer transition-colors ${
                      dark
                        ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC] hover:bg-[#343029]"
                        : "bg-white border-[#DCE7F5] text-[#1D4ED8] hover:bg-[#EFF6FF]"
                    }`}
                  >
                    {chip.trim()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${
                    dark
                      ? "bg-[#23211D] border-[#3E3A33] text-amber-300"
                      : "bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100"
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showHint ? "Ẩn gợi ý" : "Xem gợi ý"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setInput("");
                    setStatus("idle");
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${mutedText}`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Xóa</span>
                </button>
              </div>

              {status !== "correct" ? (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#2563EB] text-white text-sm font-extrabold hover:bg-[#1D4ED8] shadow-sm cursor-pointer"
                >
                  <Flame className="w-4 h-4" />
                  <span>Kiểm tra phương trình</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextEq}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-emerald-600 text-white text-sm font-extrabold hover:bg-emerald-700 shadow-sm cursor-pointer"
                >
                  <span>
                    {eqIdx < mission.equations.length - 1
                      ? "Phương trình tiếp theo"
                      : "Sang nhiệm vụ tiếp theo"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>

          {/* Hint Box */}
          {showHint && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm font-semibold text-amber-900">
              💡 <strong>Gợi ý:</strong> {currentEq.hint}
            </div>
          )}

          {/* Feedback Box */}
          {status === "correct" && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 space-y-1.5 text-emerald-900">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Chính xác tuyệt đối! {currentEq.displayAnswer}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {currentEq.explanation}
              </p>
              {missionJustDone && (
                <div className="pt-2 mt-2 border-t border-emerald-200 flex items-center gap-2 text-xs font-extrabold text-emerald-800">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>
                    🎉 Chúc mừng hoàn thành {mission.lessonTitle}! Em đã nhận thưởng +{mission.xpReward} XP & Kim cương 💎!
                  </span>
                </div>
              )}
            </div>
          )}

          {status === "wrong" && (
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 space-y-1.5 text-rose-900">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <XCircle className="w-5 h-5 text-rose-600" />
                <span>Chưa khớp hệ số hoặc công thức rồi!</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Đáp án chuẩn: <strong>{currentEq.displayAnswer}</strong> —{" "}
                {currentEq.explanation}
              </p>
              <div className="text-[11px] font-bold text-rose-700 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Đã tự động lưu vào Nhật ký Lỗi sai để em ôn lại!</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
