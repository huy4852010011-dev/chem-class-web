"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  GraduationCap,
  MoreHorizontal,
  Pencil,
  Target,
  Trophy,
} from "lucide-react";
import {
  CHEMISTRY_ROADMAP_STAGES,
  RoadmapChapter,
  RoadmapLessonKind,
} from "@/data/chemistry-roadmap";
import type { WorkspaceTab } from "./NotebookSidebar";
import { VictoryCelebration } from "./VictoryCelebration";
import {
  LessonQuizResult,
  loadLearningState,
  PROGRESS_EVENT_NAME,
  toggleLessonCompleted,
  updateLearningState,
} from "@/lib/learning-progress";

interface RoadmapTabProps {
  dark: boolean;
  gradeGoal: 10 | 11 | 12;
  onNavigateTab: (tab: WorkspaceTab) => void;
  onGainXp: (amount: number, taskId?: string) => void;
}

const LESSON_ICON: Record<RoadmapLessonKind, string> = {
  typing: "/images/mobile-nav/typing.png",
  knowledge: "/images/mobile-nav/theory.png",
  iupac: "/images/mobile-nav/iupac.png",
  exam: "/images/mobile-nav/exam.png",
};

const PACE_OPTIONS = [15, 30, 45, 60] as const;

export function RoadmapTab({
  dark,
  gradeGoal,
  onNavigateTab,
}: RoadmapTabProps) {
  const router = useRouter();
  const fallbackStageId =
    gradeGoal === 10 ? "l10" : gradeGoal === 11 ? "l11" : "l12";

  const [activeStageId, setActiveStageId] = useState<string>(fallbackStageId);
  const [selectedChapterByStage, setSelectedChapterByStage] = useState<
    Record<string, number>
  >({ l10: 1, l11: 1, l12: 1, "8plus": 1, "9plus": 1 });
  const [dailyMinutes, setDailyMinutes] = useState<number>(45);
  const [editingPace, setEditingPace] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebratedStages, setCelebratedStages] = useState<string[]>([]);
  const [doneLessonIds, setDoneLessonIds] = useState<string[]>([]);
  const [quizResults, setQuizResults] = useState<
    Record<string, LessonQuizResult>
  >({});

  // Load persisted state on mount and stay synced with lesson/dashboard updates
  useEffect(() => {
    const syncFromStore = () => {
      const s = loadLearningState();
      setDoneLessonIds(s.doneLessonIds);
      setQuizResults(s.quizResults);
      setActiveStageId(s.activeStageId || fallbackStageId);
      setSelectedChapterByStage(s.selectedChapterByStage);
      setDailyMinutes(s.dailyMinutes);
      setCelebratedStages(s.celebratedStages);
    };

    syncFromStore();
    window.addEventListener(PROGRESS_EVENT_NAME, syncFromStore);
    window.addEventListener("storage", syncFromStore);
    return () => {
      window.removeEventListener(PROGRESS_EVENT_NAME, syncFromStore);
      window.removeEventListener("storage", syncFromStore);
    };
  }, [fallbackStageId]);

  const selectedChapterNum = selectedChapterByStage[activeStageId] || 1;

  const handleSelectStage = (stageId: string) => {
    setActiveStageId(stageId);
    updateLearningState((prev) => ({
      ...prev,
      activeStageId: stageId,
    }));
  };

  const handleSelectChapter = (chapterNum: number) => {
    setSelectedChapterByStage((prev) => ({
      ...prev,
      [activeStageId]: chapterNum,
    }));
    updateLearningState((prev) => ({
      ...prev,
      selectedChapterByStage: {
        ...prev.selectedChapterByStage,
        [activeStageId]: chapterNum,
      },
    }));
  };

  const handleChangePace = (minutes: number) => {
    setDailyMinutes(minutes);
    setEditingPace(false);
    updateLearningState((prev) => ({
      ...prev,
      dailyMinutes: minutes,
    }));
  };

  const stage = useMemo(
    () =>
      CHEMISTRY_ROADMAP_STAGES.find((s) => s.id === activeStageId) ||
      CHEMISTRY_ROADMAP_STAGES[2],
    [activeStageId]
  );

  const selectedChapter: RoadmapChapter = useMemo(
    () =>
      stage.chapters.find((c) => c.num === selectedChapterNum) ||
      stage.chapters[0],
    [stage, selectedChapterNum]
  );

  const stageStats = useMemo(() => {
    let totalLessons = 0;
    let completedLessons = 0;
    let completedChapters = 0;

    for (const ch of stage.chapters) {
      totalLessons += ch.totalLessons;
      const doneInCh = ch.lessons.filter((l) =>
        doneLessonIds.includes(l.id)
      ).length;
      completedLessons += doneInCh;
      if (ch.lessons.length > 0 && doneInCh >= ch.lessons.length) {
        completedChapters += 1;
      }
    }

    const percent =
      totalLessons > 0
        ? Math.min(100, Math.round((completedLessons / totalLessons) * 100))
        : 0;

    return {
      totalLessons,
      completedLessons,
      completedChapters,
      remainingChapters: stage.chapters.length - completedChapters,
      percent,
    };
  }, [stage, doneLessonIds]);

  const estimatedMonths = useMemo(() => {
    if (dailyMinutes >= 60) return 3;
    if (dailyMinutes >= 45) return 4;
    if (dailyMinutes >= 30) return 6;
    return 9;
  }, [dailyMinutes]);

  const toggleLessonDone = (lessonId: string) => {
    const { state: nextState, isNowDone } = toggleLessonCompleted(lessonId, 20);
    setDoneLessonIds(nextState.doneLessonIds);

    if (isNowDone) {
      const stageAllLessons = stage.chapters.flatMap((c) => c.lessons);
      const nextDoneInStage = stageAllLessons.filter((l) =>
        nextState.doneLessonIds.includes(l.id)
      ).length;
      if (
        stageAllLessons.length > 0 &&
        nextDoneInStage / stageAllLessons.length >= 0.8 &&
        !celebratedStages.includes(stage.id)
      ) {
        const nextCelebrated = [...celebratedStages, stage.id];
        setCelebratedStages(nextCelebrated);
        updateLearningState((prev) => ({
          ...prev,
          celebratedStages: nextCelebrated,
        }));
        setShowCelebration(true);
      }
    }
  };

  const getChapterDoneCount = (ch: RoadmapChapter) =>
    ch.lessons.filter((l) => doneLessonIds.includes(l.id)).length;

  const row1 = stage.chapters.slice(0, 5);
  const row2 = [...stage.chapters.slice(5, 10)].reverse(); // 10, 9, 8, 7, 6
  const row3 = stage.chapters.slice(10, 12);

  const primaryText = dark ? "text-[#F4F1EA]" : "text-[#1E1D19]";
  const secondaryText = dark ? "text-[#CFC9BC]" : "text-[#3B3831]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  const renderChapterNode = (ch: RoadmapChapter) => {
    const doneCount = getChapterDoneCount(ch);
    const isSelected = ch.num === selectedChapter.num;
    const isComplete = ch.lessons.length > 0 && doneCount >= ch.lessons.length;
    const useBlueOrb = isSelected || isComplete;

    return (
      <div
        key={ch.num}
        className="relative z-10 flex flex-col items-center text-center group"
      >
        {/* Floating "Học tiếp ->" black pill on the active chapter */}
        {isSelected && (
          <motion.button
            type="button"
            initial={{ y: 4, opacity: 0 }}
            animate={{ y: [0, -4, 0], opacity: 1 }}
            transition={{
              y: { duration: 2.1, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.25 },
            }}
            onClick={() => {
              const nextLesson =
                ch.lessons.find((l) => !doneLessonIds.includes(l.id)) ||
                ch.lessons[0];
              if (nextLesson) router.push(`/app/lesson/${nextLesson.id}`);
            }}
            className="absolute -top-11 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#1C1E26] text-white text-xs font-extrabold shadow-[0_6px_14px_rgba(28,30,38,0.28)] whitespace-nowrap cursor-pointer hover:bg-[#2F3342] transition-colors z-20"
          >
            <span>Học tiếp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        )}

        {/* User's Custom Glossy Circle Medallion PNG */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => handleSelectChapter(ch.num)}
          aria-label={`Chọn Chương ${ch.num}: ${ch.title}`}
          className="relative w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] flex items-center justify-center cursor-pointer select-none"
        >
          <img
            src={
              useBlueOrb
                ? "/images/roadmap/orb-blue.png?v=2"
                : "/images/roadmap/orb-gray.png?v=2"
            }
            alt=""
            className={`w-full h-full object-contain pointer-events-none transition-all duration-200 ${
              isSelected
                ? "drop-shadow-[0_10px_18px_rgba(74,144,210,0.42)] scale-[1.04]"
                : "drop-shadow-[0_6px_10px_rgba(32,31,27,0.12)] group-hover:drop-shadow-[0_10px_14px_rgba(74,144,210,0.28)]"
            }`}
          />

          {/* Centered Chapter Number or Checkmark */}
          <span
            className={`absolute inset-0 flex items-center justify-center font-notebook-display text-2xl sm:text-[26px] font-extrabold pointer-events-none ${
              useBlueOrb ? "text-[#164A7A]" : "text-[#353C46]"
            }`}
          >
            {isComplete ? <Check className="w-7 h-7 stroke-[3]" /> : ch.num}
          </span>
        </motion.button>

        {/* Chapter Title & Lesson Count (explicit light/dark colors — no OS leak!) */}
        <button
          type="button"
          onClick={() => handleSelectChapter(ch.num)}
          className="mt-1.5 px-1 cursor-pointer max-w-[165px]"
        >
          <div
            className={`text-[13px] sm:text-[14px] font-extrabold leading-snug line-clamp-3 ${
              isSelected ? primaryText : secondaryText
            }`}
          >
            {ch.title}
          </div>
          <div
            className={`text-[12px] font-bold mt-1 ${
              doneCount > 0
                ? dark
                  ? "text-sky-400"
                  : "text-[#2B6CB0]"
                : mutedText
            }`}
          >
            {doneCount > 0
              ? `${doneCount}/${ch.totalLessons} bài`
              : `${ch.totalLessons} bài`}
          </div>
        </button>
      </div>
    );
  };

  const chDoneCount = getChapterDoneCount(selectedChapter);
  const chTotalDisplay = selectedChapter.totalLessons;
  const chRatio =
    selectedChapter.lessons.length > 0
      ? chDoneCount / selectedChapter.lessons.length
      : 0;
  const nextLessonIdx = selectedChapter.lessons.findIndex(
    (l) => !doneLessonIds.includes(l.id)
  );

  return (
    <div className="space-y-6 pb-8">
      {/* ================================================================= */}
      {/* 1. TOP PROGRESS SUMMARY CARD (User's Custom Dotted Paper Artwork) */}
      {/* ================================================================= */}
      <div
        className={`relative rounded-[22px] overflow-hidden transition-colors ${
          dark
            ? "bg-[#2A2722] border-2 border-[#423D35] text-[#F4F1EA] shadow-[0_7px_0_#1A1815]"
            : "text-[#201F1B] shadow-[0_12px_26px_-12px_rgba(53,116,179,0.24)]"
        }`}
        style={
          dark
            ? undefined
            : {
                backgroundImage: "url('/images/roadmap/summary-bg.jpg')",
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
              }
        }
      >
        <div className="px-4 sm:px-10 pt-8 pb-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
          {/* LEFT: 5 Large Glossy Stage Medallions */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="relative flex items-center justify-between pt-6 pb-1">
              {/* Dotted horizontal connector line */}
              <div
                aria-hidden="true"
                className={`absolute left-8 right-8 top-[58px] border-t-2 border-dotted ${
                  dark ? "border-[#4A5A6D]" : "border-[#9DC0E1]"
                }`}
              />

              {CHEMISTRY_ROADMAP_STAGES.map((st) => {
                const isActive = st.id === activeStageId;
                const isTarget = Boolean(st.targetBadge);
                const useBlueOrb = isActive || isTarget;

                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectStage(st.id)}
                    className="relative z-10 flex flex-col items-center cursor-pointer group"
                  >
                    {/* Purple Target Ribbon Flag on 8+ */}
                    {isTarget && (
                      <div className="absolute -top-7 left-1/2 -translate-x-1/4 flex items-start pointer-events-none">
                        <span className="w-[2px] h-7 bg-[#6E56CF] block" />
                        <span className="px-2.5 py-0.5 bg-[#6E56CF] text-white text-[10.5px] font-extrabold rounded-r-sm whitespace-nowrap shadow-xs">
                          {st.targetBadge}
                        </span>
                      </div>
                    )}

                    {/* User's Custom Glossy Orb PNG */}
                    <span className="relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] flex items-center justify-center transition-transform duration-200 group-hover:scale-108">
                      <img
                        src={
                          useBlueOrb
                            ? "/images/roadmap/orb-blue.png?v=2"
                            : "/images/roadmap/orb-gray.png?v=2"
                        }
                        alt=""
                        className={`w-full h-full object-contain pointer-events-none ${
                          isActive
                            ? "drop-shadow-[0_8px_14px_rgba(53,116,179,0.42)] scale-[1.06]"
                            : "drop-shadow-[0_4px_8px_rgba(32,31,27,0.12)]"
                        }`}
                      />
                      <span
                        className={`absolute inset-0 flex items-center justify-center font-notebook-display text-sm sm:text-base font-extrabold pointer-events-none ${
                          useBlueOrb ? "text-[#164A7A]" : "text-[#353C46]"
                        }`}
                      >
                        {st.code}
                      </span>
                    </span>

                    <span
                      className={`mt-1 text-[11.5px] sm:text-xs font-extrabold ${
                        isActive
                          ? dark
                            ? "text-sky-400"
                            : "text-[#1E5C9A]"
                          : isTarget
                          ? dark
                            ? "text-violet-300"
                            : "text-[#5D45B8]"
                          : mutedText
                      }`}
                    >
                      {isActive ? "Đang học" : isTarget ? "Đích" : st.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Handwritten estimate note */}
            <div
              className={`flex items-center gap-2 text-base sm:text-lg font-hand pl-1 ${secondaryText}`}
            >
              <svg
                viewBox="0 0 32 16"
                className="w-6 h-4 shrink-0 text-[#3574B3]"
                fill="none"
              >
                <path
                  d="M2 13 C 9 4, 19 4, 29 7 M 24 3 L 29.5 7.2 L 23.5 11"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                Dự kiến khoảng{" "}
                <strong className={`font-notebook-body font-extrabold ${primaryText}`}>
                  {estimatedMonths} tháng
                </strong>{" "}
                để đạt mục tiêu THPTQG 8.5+
              </span>
            </div>
          </div>

          {/* CENTER: % Progress + 2 Stat Boxes */}
          <div
            className={`lg:col-span-4 lg:border-x lg:border-dashed lg:px-7 space-y-3.5 ${
              dark ? "lg:border-[#3E3A33]" : "lg:border-[#D9D2C2]"
            }`}
          >
            <div className="flex items-baseline gap-2.5">
              <span
                className={`font-notebook-display text-4xl sm:text-[42px] font-extrabold ${primaryText}`}
              >
                {stageStats.percent}%
              </span>
              <span className={`text-sm font-bold ${mutedText}`}>
                chặng {stage.shortLabel}
              </span>
            </div>

            {/* Progress bar with 80% threshold */}
            <div className="space-y-1.5">
              <div
                className={`relative h-3 rounded-full overflow-visible ${
                  dark ? "bg-[#3A3730]" : "bg-[#E6E1D5]"
                }`}
              >
                <div
                  className="h-full rounded-full bg-[#3574B3] transition-all duration-500"
                  style={{ width: `${Math.max(4, stageStats.percent)}%` }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -bottom-1.5 left-[80%] border-l-2 border-dashed border-[#6E56CF]"
                />
              </div>
              <div
                className={`flex justify-end items-center gap-1 text-xs font-extrabold ${
                  dark ? "text-violet-300" : "text-[#5D45B8]"
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Kiểm tra lên cấp • 80%</span>
              </div>
            </div>

            {/* 2 Mini Stat Cards */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div
                className={`rounded-2xl border p-3.5 ${
                  dark
                    ? "bg-[#23211D] border-[#3E3A33]"
                    : "bg-[#FAF8F2]/90 border-[#E4DEC9]"
                }`}
              >
                <div className={`text-base font-extrabold ${primaryText}`}>
                  {stageStats.completedLessons}
                  <span className={`font-semibold text-xs ${mutedText}`}>
                    /{stageStats.totalLessons}
                  </span>
                </div>
                <div className={`text-xs font-semibold mt-0.5 ${mutedText}`}>
                  bài đã học
                </div>
              </div>
              <div
                className={`rounded-2xl border p-3.5 ${
                  dark
                    ? "bg-[#23211D] border-[#3E3A33]"
                    : "bg-[#FAF8F2]/90 border-[#E4DEC9]"
                }`}
              >
                <div className={`text-base font-extrabold ${primaryText}`}>
                  {stage.totalFormulasLearned + stageStats.completedLessons * 3}
                </div>
                <div className={`text-xs font-semibold mt-0.5 ${mutedText}`}>
                  phương trình đã nhớ
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Daily Pace Control & Level-Up Exam Button */}
          <div className="lg:col-span-3 space-y-3">
            <div
              className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-2 ${
                dark
                  ? "bg-[#2B3440] border-[#3E4C5E]"
                  : "bg-[#EBF4FC] border-[#CFE3F6]"
              }`}
            >
              <div className={`flex items-center gap-2 text-sm ${primaryText}`}>
                <Target className="w-4 h-4 text-[#3574B3] shrink-0" />
                <span>
                  <strong className="font-extrabold">{dailyMinutes} phút</strong>{" "}
                  mỗi ngày
                </span>
              </div>
              <button
                type="button"
                onClick={() => setEditingPace((v) => !v)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer transition-colors ${
                  dark
                    ? "bg-[#23211D] border-[#3E3A33] text-white hover:bg-[#343029]"
                    : "bg-white border-[#D6E4F0] text-[#201F1B] hover:bg-[#F6F9FC] shadow-2xs"
                }`}
              >
                <Pencil className="w-3 h-3" />
                <span>Sửa</span>
              </button>
            </div>

            {editingPace && (
              <div className="flex items-center justify-between gap-1.5">
                {PACE_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleChangePace(m)}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                      dailyMinutes === m
                        ? "bg-[#3574B3] text-white border-[#3574B3]"
                        : dark
                        ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC]"
                        : "bg-white border-[#E4DEC9] text-[#4E4A42] hover:bg-[#F5F2E9]"
                    }`}
                  >
                    {m}p
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => onNavigateTab("exam")}
              className={`w-full rounded-2xl border py-3.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-extrabold cursor-pointer transition-all hover:-translate-y-0.5 ${
                dark
                  ? "bg-[#343029] border-[#4A453D] text-[#F4F1EA] hover:bg-[#3F3A32]"
                  : "bg-[#F3F1EC] border-[#DFD8C6] text-[#201F1B] hover:bg-[#EAE6DC]"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Kiểm tra lên cấp</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2A. MOBILE SPIRAL VERTICAL CHAPTER ROAD (Matches 3 Mobile Refs)   */}
      {/* ================================================================= */}
      <div
        className={`lg:hidden relative rounded-[26px] border-2 overflow-visible shadow-sm ${
          dark
            ? "bg-[#2A2722] border-[#423D35] text-[#F4F1EA]"
            : "bg-[#FAF8F2] border-[#E4DEC9] text-[#201F1B]"
        }`}
        style={
          dark
            ? undefined
            : {
                backgroundImage:
                  "radial-gradient(rgba(160,150,130,0.22) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }
        }
      >
        {/* Top-left Washi Tape */}
        <span className="absolute -top-2.5 left-9 w-16 h-4 rounded-xs bg-[#E3D9C1]/85 pointer-events-none" />

        {/* Left Spiral Notebook Wire Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 top-8 bottom-8 flex flex-col justify-between z-20"
        >
          {Array.from({ length: 16 }).map((_, idx) => (
            <div key={idx} className="flex items-center">
              <span className="w-5 h-2 rounded-full border-2 border-[#A8A29E] bg-gradient-to-r from-[#E7E5E4] via-white to-[#A8A29E] shadow-2xs" />
            </div>
          ))}
        </div>

        <div className="pl-6 pr-3.5 pt-6 pb-8" style={{ perspective: "700px" }}>
          {/* Mobile Stage Header */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <h2 className="font-notebook-display text-[1.7rem] font-extrabold tracking-tight">
              {stage.name}
            </h2>
            <span className="text-sm font-extrabold">
              <strong className="text-emerald-700 dark:text-emerald-400">
                {stageStats.completedChapters}
              </strong>
              <span className={mutedText}>/{stage.chapters.length} xong</span>
            </span>
          </div>

          {/* Vertical Blue Dashed Road Spine connecting all 12 chapters */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[26px] top-7 bottom-14 w-3.5 rounded-full bg-gradient-to-b from-[#92C2F3] via-[#C2DCF8] to-[#DCEBFA] flex justify-center py-2"
            >
              <span className="w-0.5 h-full border-l-2 border-dashed border-white/90" />
            </div>

            <div className="space-y-5 relative z-10">
              {stage.chapters.map((ch) => {
                const doneCount = getChapterDoneCount(ch);
                const isSelected = ch.num === selectedChapter.num;
                const isComplete =
                  ch.lessons.length > 0 && doneCount >= ch.lessons.length;
                const useBlueOrb = isSelected || isComplete;
                const chNextIdx = ch.lessons.findIndex(
                  (l) => !doneLessonIds.includes(l.id)
                );
                const chNextLesson =
                  ch.lessons[chNextIdx >= 0 ? chNextIdx : 0];

                return (
                  <div key={`mob-ch-${ch.num}`} className="space-y-3">
                    {/* Chapter Row */}
                    <div className="flex items-center gap-3.5">
                      <motion.button
                        type="button"
                        onClick={() => handleSelectChapter(ch.num)}
                        whileTap={{ scale: 0.88, rotateY: 18, rotateX: 10 }}
                        transition={{ type: "spring", stiffness: 380, damping: 16 }}
                        aria-label={`Chọn Chương ${ch.num}: ${ch.title}`}
                        className="relative w-16 h-16 shrink-0 flex items-center justify-center cursor-pointer"
                      >
                        <img
                          src={
                            useBlueOrb
                              ? "/images/roadmap/orb-blue.png?v=2"
                              : "/images/roadmap/orb-gray.png?v=2"
                          }
                          alt=""
                          className="w-full h-full object-contain drop-shadow-md"
                        />
                        <span
                          className={`absolute inset-0 flex items-center justify-center font-notebook-display text-lg font-extrabold ${
                            useBlueOrb ? "text-white" : "text-[#2E3440]"
                          }`}
                        >
                          {ch.num}
                        </span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={() => handleSelectChapter(ch.num)}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <div className="text-[17px] font-extrabold leading-snug">
                          {ch.title}
                        </div>
                        <div
                          className={`text-[13.5px] font-bold mt-0.5 ${
                            useBlueOrb
                              ? "text-[#2B6CB0] dark:text-sky-400"
                              : mutedText
                          }`}
                        >
                          {doneCount > 0 || isSelected
                            ? `${doneCount}/${ch.lessons.length} bài`
                            : `${ch.lessons.length} bài`}
                        </div>
                      </button>

                      {isSelected && chNextLesson && (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92, rotateX: 12 }}
                          onClick={() =>
                            router.push(`/app/lesson/${chNextLesson.id}`)
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1C1E26] text-white text-sm font-extrabold shadow-lg shrink-0 cursor-pointer"
                        >
                          <span>Học tiếp</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      )}
                    </div>

                    {/* Inline Expanded Lesson List Card (Enlarged Text & Borderless 3D Icons) */}
                    {isSelected && (
                      <div
                        className={`ml-6 rounded-[24px] border-2 p-4 shadow-sm ${
                          dark
                            ? "bg-[#23211D] border-[#3E3A33]"
                            : "bg-white/96 border-[#E6E0D3]"
                        }`}
                      >
                        <div className="relative space-y-3.5">
                          {/* Vertical Dotted Lesson Line */}
                          <div
                            aria-hidden="true"
                            className="absolute left-[25px] top-5 bottom-5 border-l-2 border-dotted border-[#A8C8EC] dark:border-slate-700"
                          />

                          {ch.lessons.map((lesson, idx) => {
                            const isDone = doneLessonIds.includes(lesson.id);
                            const isNext = idx === chNextIdx;

                            return (
                              <div
                                key={`mob-ls-${lesson.id}`}
                                className="relative z-10 flex items-center gap-3.5"
                              >
                                <Link
                                  href={`/app/lesson/${lesson.id}`}
                                  className="relative shrink-0"
                                >
                                  <motion.div
                                    whileTap={{ scale: 0.88, rotateY: 16 }}
                                    transition={{ type: "spring", stiffness: 380, damping: 16 }}
                                    className={`w-[52px] h-[52px] rounded-full border-[2.5px] flex items-center justify-center bg-white dark:bg-[#2B2823] shadow-xs ${
                                      isDone
                                        ? "border-emerald-500"
                                        : isNext
                                        ? "border-[#2B6CB0] ring-4 ring-[#2B6CB0]/20"
                                        : "border-[#D6CFC0] dark:border-[#4A453D]"
                                    }`}
                                  >
                                    <img
                                      src={LESSON_ICON[lesson.kind]}
                                      alt=""
                                      className="w-9 h-9 object-contain drop-shadow-2xs"
                                    />
                                  </motion.div>
                                  {isDone && (
                                    <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white">
                                      <Check className="w-3 h-3 stroke-[3]" />
                                    </span>
                                  )}
                                </Link>

                                <Link
                                  href={`/app/lesson/${lesson.id}`}
                                  className="flex-1 min-w-0 py-0.5"
                                >
                                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                                    <span className={mutedText}>
                                      {lesson.kindLabel}
                                    </span>
                                    {isDone && (
                                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
                                        ✓ Đã xong
                                      </span>
                                    )}
                                    {!isDone && isNext && (
                                      <span className="text-[#2B6CB0] dark:text-sky-400 font-extrabold">
                                        Bài tiếp theo
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[15.5px] font-extrabold leading-snug mt-0.5">
                                    {lesson.title}
                                  </div>
                                </Link>

                                <button
                                  type="button"
                                  onClick={() => toggleLessonDone(lesson.id)}
                                  title={
                                    isDone
                                      ? "Bỏ đánh dấu hoàn thành"
                                      : "Đánh dấu đã học xong"
                                  }
                                  className={`p-2 rounded-xl shrink-0 cursor-pointer ${
                                    dark
                                      ? "text-[#A9A396] hover:bg-[#343029]"
                                      : "text-[#8A8478] hover:bg-[#F3EFE6]"
                                  }`}
                                >
                                  <MoreHorizontal className="w-5 h-5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Mobile Finish Crown Medallion at the bottom of the road */}
              <div className="flex items-center gap-3.5 pt-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9, rotateY: 16 }}
                  onClick={() => setShowCelebration(true)}
                  className="relative w-16 h-16 shrink-0 flex items-center justify-center cursor-pointer"
                >
                  <img
                    src="/images/roadmap/finish-base.png"
                    alt="Đích chặng"
                    className="w-full h-full object-contain"
                  />
                  <motion.img
                    src="/images/roadmap/finish-crown.png"
                    alt=""
                    animate={{ y: [0, -6, 0], rotate: [-5, 5, -5] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -top-3 w-10 h-10 object-contain drop-shadow-md"
                  />
                </motion.button>
                <div>
                  <div className="text-[16px] font-extrabold text-[#6D28D9]">
                    Đích hoàn thành {stage.shortLabel}
                  </div>
                  <div className={`text-[13px] font-semibold ${mutedText}`}>
                    Chạm vào vương miện để xem lễ ăn mừng 🏆
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2B. DESKTOP OPEN SPIRAL NOTEBOOK (User's Custom Spiral Artwork)   */}
      {/* ================================================================= */}
      <div
        className={`hidden lg:block relative rounded-[24px] overflow-hidden transition-colors ${
          dark
            ? "bg-[#2A2722] border-2 border-[#423D35] text-[#F4F1EA] shadow-[0_8px_0_#191714]"
            : "text-[#201F1B] shadow-[0_16px_32px_-14px_rgba(53,116,179,0.26)]"
        }`}
        style={
          dark
            ? undefined
            : {
                backgroundImage: "url('/images/roadmap/notebook-bg.jpg')",
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
              }
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-[72.8%_3.7%_23.5%] items-stretch min-h-[650px]">
          {/* ------------------------------------------------------------- */}
          {/* LEFT PAGE: WINDING S-CURVE ROADMAP                            */}
          {/* ------------------------------------------------------------- */}
          <div className="px-7 sm:px-11 pt-9 pb-8 flex flex-col">
            {/* Left Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-11">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/sidebar/nav-4.png"
                  alt=""
                  className="w-10 h-10 object-contain"
                />
                <h2
                  className={`font-notebook-display text-2xl sm:text-[30px] font-extrabold tracking-tight ${primaryText}`}
                >
                  {stage.name}
                </h2>
              </div>

              <div className="flex items-center gap-5 text-sm font-extrabold">
                <span className={secondaryText}>
                  <span
                    className={
                      dark ? "text-emerald-400" : "text-emerald-600"
                    }
                  >
                    {stageStats.completedChapters}
                  </span>
                  /{stage.chapters.length} chương xong
                </span>
                <span className={mutedText}>
                  <strong className={primaryText}>
                    {stageStats.remainingChapters}
                  </strong>{" "}
                  chương còn lại
                </span>
              </div>
            </div>

            {/* S-Curve Winding Road Container */}
            <div className="relative pt-4 pb-2 flex-1">
              {/* Background Pastel Blue Winding Road SVG */}
              <svg
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full"
              >
                <path
                  d="M 100 62 L 900 62 C 985 62, 985 268, 900 268 L 100 268 C 15 268, 15 474, 100 474 L 510 474"
                  fill="none"
                  stroke={dark ? "#2E3A47" : "#D6E8FA"}
                  strokeWidth="28"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 100 62 L 900 62 C 985 62, 985 268, 900 268 L 100 268 C 15 268, 15 474, 100 474 L 510 474"
                  fill="none"
                  stroke={dark ? "#354454" : "#E6F1FC"}
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 100 62 L 900 62 C 985 62, 985 268, 900 268 L 100 268 C 15 268, 15 474, 100 474 L 510 474"
                  fill="none"
                  stroke={dark ? "#546B82" : "#FFFFFF"}
                  strokeWidth="3.5"
                  strokeDasharray="11 11"
                  strokeLinecap="round"
                />
              </svg>

              {/* Row 1: Chapters 1 -> 5 */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-9 mb-14">
                {row1.map(renderChapterNode)}
              </div>

              {/* Row 2: Chapters 10 <- 9 <- 8 <- 7 <- 6 */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-9 mb-14">
                {row2.map(renderChapterNode)}
              </div>

              {/* Row 3: Chapter 11 -> Chapter 12 -> Kiểm tra lên cấp */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-9">
                {row3.map(renderChapterNode)}

                {/* Final Node: User's Custom Finish Medallion + Continuously Animated Golden Crown */}
                <div className="relative z-10 flex flex-col items-center text-center group">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.09, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowCelebration(true)}
                    aria-label="Kiểm tra lên cấp — Chúc mừng về đích"
                    className="relative w-[92px] h-[92px] sm:w-[106px] sm:h-[106px] flex items-center justify-center cursor-pointer select-none"
                  >
                    {/* Base Purple Dashed Medallion with Flag & Pink Podium */}
                    <img
                      src="/images/roadmap/finish-base.png"
                      alt=""
                      className="w-full h-full object-contain pointer-events-none drop-shadow-[0_8px_16px_rgba(110,86,207,0.24)]"
                    />

                    {/* Continuously Floating & Shimmering Golden Crown */}
                    <div className="pointer-events-none absolute inset-x-0 top-[20%] flex justify-center">
                      <motion.img
                        src="/images/roadmap/finish-crown.png"
                        alt="Vương miện về đích"
                        animate={{
                          y: [0, -7, 0],
                          rotate: [-5, 5, -5],
                          scale: [1, 1.07, 1],
                        }}
                        transition={{
                          duration: 2.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-[46%] h-auto object-contain drop-shadow-[0_6px_12px_rgba(245,158,11,0.5)]"
                      />
                    </div>
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => setShowCelebration(true)}
                    className="mt-1 px-1 cursor-pointer"
                  >
                    <div
                      className={`text-[13px] sm:text-[14px] font-extrabold leading-snug ${primaryText}`}
                    >
                      Kiểm tra lên cấp
                    </div>
                    <div
                      className={`text-[12px] font-bold mt-0.5 ${
                        dark ? "text-violet-300" : "text-[#6E56CF]"
                      }`}
                    >
                      Nên làm khi đạt 80%
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* CENTER: CLEAR SPACER OVER USER'S SPIRAL RINGS (Light Mode)    */}
          {/* ------------------------------------------------------------- */}
          <div
            aria-hidden="true"
            className={`hidden xl:flex flex-col items-center justify-evenly py-6 relative select-none ${
              dark
                ? "bg-gradient-to-r from-[#23211D] via-[#1C1A16] to-[#23211D]"
                : "bg-transparent"
            }`}
          >
            {dark &&
              Array.from({ length: 22 }).map((_, idx) => (
                <div
                  key={idx}
                  className="relative w-full flex items-center justify-between px-1.5"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#151310] shadow-inner" />
                  <span className="absolute left-2 right-2 h-[4px] rounded-full bg-gradient-to-b from-[#7E796E] to-[#4A463E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#151310] shadow-inner" />
                </div>
              ))}
          </div>

          {/* ------------------------------------------------------------- */}
          {/* RIGHT PAGE: SELECTED CHAPTER LESSON TIMELINE                  */}
          {/* ------------------------------------------------------------- */}
          <div
            className={`px-5 sm:px-6 xl:pl-3.5 xl:pr-6 pt-8 pb-7 border-t-2 xl:border-t-0 flex flex-col ${
              dark ? "border-[#3E3A33]" : "border-[#D6E4F0]"
            }`}
          >
            {/* Chapter Header (Enlarged & Crisp) */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 ${
                    dark
                      ? "bg-[#2C3B4D] border-[#3F536B] text-sky-200"
                      : "bg-[#D5E7F8]/95 border-[#B7D6F3] text-[#1A4B7C] shadow-xs"
                  }`}
                >
                  <span className="text-[10.5px] font-extrabold uppercase tracking-wide opacity-85">
                    Chương
                  </span>
                  <span className="font-notebook-display text-2xl font-extrabold leading-none">
                    {selectedChapter.num}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3
                    className={`font-notebook-display text-lg sm:text-[20px] font-extrabold leading-snug line-clamp-2 ${primaryText}`}
                  >
                    {selectedChapter.title}
                  </h3>
                  <p className={`text-[13px] font-bold mt-0.5 ${mutedText}`}>
                    {nextLessonIdx === -1
                      ? "Hoàn thành ✓"
                      : `Đang học bài ${nextLessonIdx + 1}`}
                  </p>
                </div>
              </div>

              {/* Circular Progress Donut */}
              <div className="relative w-[52px] h-[52px] shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke={dark ? "#3B372F" : "#E8E4DA"}
                    strokeWidth="4.5"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="#3574B3"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray={`${chRatio * 125.6} 125.6`}
                  />
                </svg>
                <span className={`absolute text-xs font-extrabold ${primaryText}`}>
                  {chDoneCount}/{chTotalDisplay}
                </span>
              </div>
            </div>

            <hr
              className={`my-5 border-t border-dashed ${
                dark ? "border-[#3E3A33]" : "border-[#D8D2C3]"
              }`}
            />

            {/* Vertical Timeline of Lessons (Larger Medallions & Typography) */}
            <div className="relative space-y-4 xl:max-h-[600px] xl:overflow-y-auto pr-1">
              {/* Vertical connector line centered on 58px medallions */}
              <div
                aria-hidden="true"
                className={`absolute left-[31px] top-8 bottom-8 border-l-2 border-dashed ${
                  dark ? "border-[#464138]" : "border-[#C9DAEC]"
                }`}
              />

              {selectedChapter.lessons.map((lesson, idx) => {
                const isDone = doneLessonIds.includes(lesson.id);
                const isNext = idx === nextLessonIdx;

                return (
                  <div
                    key={lesson.id}
                    className={`relative z-10 flex items-center justify-between gap-2.5 p-2.5 -mx-1 rounded-2xl transition-colors ${
                      isNext
                        ? dark
                          ? "bg-[#2C3540]/75"
                          : "bg-[#E7F2FD]/95 shadow-2xs"
                        : dark
                        ? "hover:bg-[#332F29]"
                        : "hover:bg-[#F3EFE4]/85"
                    }`}
                  >
                    <Link
                      href={`/app/lesson/${lesson.id}`}
                      className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer group"
                    >
                      {/* Enlarged Circular Icon Medallion (58px + 44px lush icon!) */}
                      <div className="relative shrink-0">
                        <div
                          className={`w-[58px] h-[58px] rounded-full flex items-center justify-center p-1 transition-transform duration-200 group-hover:scale-108 ${
                            isDone
                              ? dark
                                ? "bg-[#23211D] ring-[2.5px] ring-emerald-500"
                                : "bg-white ring-[2.5px] ring-emerald-500 shadow-sm"
                              : isNext
                              ? dark
                                ? "bg-[#3574B3]/30 ring-[3px] ring-[#3574B3]"
                                : "bg-[#E3F0FC] ring-[3px] ring-[#3574B3] shadow-md"
                              : dark
                              ? "bg-[#23211D] border-2 border-[#464138]"
                              : "bg-white border-2 border-[#E1DCD0] shadow-xs"
                          }`}
                        >
                          <img
                            src={LESSON_ICON[lesson.kind]}
                            alt={lesson.kindLabel}
                            className="w-[44px] h-[44px] rounded-full object-contain drop-shadow-[0_2px_4px_rgba(32,31,27,0.12)]"
                          />
                        </div>

                        {isDone && (
                          <span
                            className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ${
                              dark ? "ring-[#2A2722]" : "ring-[#FDFCF9]"
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3.5]" />
                          </span>
                        )}
                      </div>

                      {/* Enlarged Text Content */}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                          <span className={mutedText}>{lesson.kindLabel}</span>
                          {isDone && (
                            <span
                              className={
                                dark
                                  ? "text-emerald-400 font-extrabold"
                                  : "text-emerald-600 font-extrabold"
                              }
                            >
                              ✓ Xong
                            </span>
                          )}
                          {quizResults[lesson.id] && (
                            <span
                              className={
                                dark
                                  ? "px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-extrabold text-[10px]"
                                  : "px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 font-extrabold text-[10px]"
                              }
                            >
                              {quizResults[lesson.id].score}/{quizResults[lesson.id].total}đ
                            </span>
                          )}
                          {isNext && (
                            <span
                              className={
                                dark
                                  ? "text-sky-400 font-extrabold"
                                  : "text-[#2B6CB0] font-extrabold"
                              }
                            >
                              Tiếp theo
                            </span>
                          )}
                        </div>
                        <div
                          className={`text-[14.5px] sm:text-[15px] font-extrabold leading-snug mt-0.5 line-clamp-2 group-hover:text-[#3574B3] transition-colors ${primaryText}`}
                        >
                          {lesson.title}
                        </div>
                      </div>
                    </Link>

                    {/* Quick Toggle Done Button (...) */}
                    <button
                      type="button"
                      onClick={() => toggleLessonDone(lesson.id)}
                      title={
                        isDone
                          ? "Bỏ đánh dấu đã học"
                          : "Đánh dấu đã học xong (+20 XP)"
                      }
                      aria-label={
                        isDone ? "Bỏ đánh dấu đã học" : "Đánh dấu đã học xong"
                      }
                      className={`p-2 rounded-xl cursor-pointer transition-colors shrink-0 ${
                        dark
                          ? "text-[#9A9488] hover:bg-[#3D3931] hover:text-white"
                          : "text-[#7A756B] hover:bg-[#E7E2D4] hover:text-[#201F1B]"
                      }`}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Full-Screen Victory Fireworks & Golden Crown Celebration */}
      <VictoryCelebration
        open={showCelebration}
        stageName={stage.name}
        percent={stageStats.percent}
        onClose={() => setShowCelebration(false)}
        onStartExam={() => onNavigateTab("exam")}
      />
    </div>
  );
}
