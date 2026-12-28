"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  Flame,
  Gift,
  Pencil,
  Trophy,
} from "lucide-react";
import {
  ANNOUNCEMENTS_EVENT,
  ClassAnnouncement,
  loadAllLessonLinks,
  loadAnnouncements,
} from "@/lib/teacher-ops";
import { CHEMISTRY_ROADMAP_STAGES } from "@/data/chemistry-roadmap";
import { getLessonDetailById } from "@/data/lesson-details";
import {
  completeDailyMission,
  getCurrentWeekDates,
  getTodayDailyMissions,
  getTodayIsoDate,
  loadLearningState,
  PROGRESS_EVENT_NAME,
} from "@/lib/learning-progress";
import { AnimatedFlame3D } from "./AnimatedFlame3D";

type WorkspaceTab =
  | "journey"
  | "roadmap"
  | "formula"
  | "knowledge"
  | "iupac"
  | "exam";

interface AioJourneyDashboardProps {
  dark: boolean;
  userName: string;
  gradeGoal: 10 | 11 | 12;
  setGradeGoal: (g: 10 | 11 | 12) => void;
  xp: number;
  streak: number;
  doneTaskIds: string[];
  onNavigateTab: (tab: WorkspaceTab) => void;
  onCheckIn: () => void;
  checkedInToday: boolean;
}

const WEEK_DAYS = [
  { label: "T2", done: false },
  { label: "T3", done: true },
  { label: "T4", done: true },
  { label: "T5", done: true },
  { label: "T6", isToday: true },
  { label: "T7", done: false },
  { label: "CN", done: false },
];

const SEVEN_LAYERED_CARDS: {
  id: string;
  label: string;
  baseImg: string;
  overImg?: string;
  isFourLayerLoTrinh?: boolean;
  overlayOffsetClass?: string;
  hoverRotate: number;
  artHoverRotate: number;
  targetTab?: WorkspaceTab;
  href?: string;
}[] = [
  {
    id: "cong-thuc",
    label: "Công thức — Đầy đủ định luật",
    baseImg: "/images/cards/deck/card-1.png?v=2",
    overImg: "/images/cards/deck/over-1.png?v=2",
    hoverRotate: -1.2,
    artHoverRotate: 5,
    targetTab: "formula",
  },
  {
    id: "bang-tuan-hoan",
    label: "Bảng tuần hoàn — 118 nguyên tố",
    baseImg: "/images/cards/deck/card-2.png?v=2",
    overImg: "/images/cards/deck/over-2.png?v=2",
    hoverRotate: 1.1,
    artHoverRotate: -4,
    targetTab: "iupac",
  },
  {
    id: "lo-trinh",
    label: "Lộ trình — 70 trạm học",
    baseImg: "/images/cards/deck/card-4.png?v=4",
    overImg: "/images/cards/deck/over-4.png?v=4",
    hoverRotate: 1,
    artHoverRotate: 4,
    targetTab: "roadmap",
  },
  {
    id: "ly-thuyet",
    label: "Lý thuyết — Tóm tắt 12 lớp",
    baseImg: "/images/cards/deck/card-6.png?v=3",
    overImg: "/images/cards/deck/over-6.png?v=3",
    overlayOffsetClass: "top-[2%] h-full",
    hoverRotate: 1.2,
    artHoverRotate: 4,
    targetTab: "knowledge",
  },
  {
    id: "de-thi",
    label: "Đề thi — 25.000 câu hỏi",
    baseImg: "/images/cards/deck/card-7.png?v=3",
    overImg: "/images/cards/deck/over-7.png?v=3",
    overlayOffsetClass: "top-[2%] h-full",
    hoverRotate: -1,
    artHoverRotate: -6,
    targetTab: "exam",
  },
];

const JOURNEY_STOPS: {
  id: string;
  stepNum: number;
  missionId: "daily-meet" | "daily-theory" | "daily-ex-1" | "daily-ex-2";
  tag: string;
  subtitle: string;
  xpBonus: number;
  stationImg: string;
  posClass: string;
}[] = [
  {
    id: "s1",
    stepNum: 1,
    missionId: "daily-meet",
    tag: "Vào lớp / Bài giảng",
    subtitle: "Nghe thầy giảng (~15p)",
    xpBonus: 10,
    stationImg: "/images/journey/station-1.png",
    posClass: "left-[27%] top-[40%] w-[23%]",
  },
  {
    id: "s2",
    stepNum: 2,
    missionId: "daily-theory",
    tag: "Đọc lý thuyết",
    subtitle: "Trọng tâm & ví dụ (~10p)",
    xpBonus: 10,
    stationImg: "/images/journey/station-2.png",
    posClass: "left-[42%] top-[74%] w-[23%]",
  },
  {
    id: "s3",
    stepNum: 3,
    missionId: "daily-ex-1",
    tag: "Trắc nghiệm & Đ/S",
    subtitle: "Luyện Phần I–II (~10p)",
    xpBonus: 15,
    stationImg: "/images/journey/station-3.png",
    posClass: "left-[59%] top-[36%] w-[23%]",
  },
  {
    id: "s4",
    stepNum: 4,
    missionId: "daily-ex-2",
    tag: "Chốt bài & Về đích",
    subtitle: "Trả lời ngắn & mở bài tiếp (~10p)",
    xpBonus: 15,
    stationImg: "/images/journey/station-4.png",
    posClass: "left-[76.5%] top-[75%] w-[23%]",
  },
];

const DEMO_PODIUM = [
  { rank: 2, name: "Minh Thư (Mẫu)", xp: 10093, streak: 25, emoji: "🧪" },
  { rank: 1, name: "Hoàng Gia Bảo (Mẫu)", xp: 10487, streak: 24, emoji: "⚛️" },
  { rank: 3, name: "Nguyễn Phúc (Mẫu)", xp: 9485, streak: 25, emoji: "✨" },
];

const DEMO_FEED = [
  { handle: "@phuonghung89", action: "Học xong bài", topic: "Luyện đề THPTQG", time: "3 phút", emoji: "🐱" },
  { handle: "@tiendunghaeli", action: "Học xong bài", topic: "Sơ đồ Ester", time: "5 phút", emoji: "🧪" },
  { handle: "@thanhphuongbzk", action: "Hoàn thành", topic: "Đề THPTQG 2025+", time: "8 phút", emoji: "🦉" },
  { handle: "@maine8xg", action: "Học xong bài", topic: "Phát âm IUPAC", time: "12 phút", emoji: "⚛️" },
  { handle: "@huongdangtc9", action: "Học xong bài", topic: "Bảng tuần hoàn IUPAC", time: "15 phút", emoji: "🌸" },
];

export function AioJourneyDashboard({
  dark,
  userName,
  gradeGoal,
  setGradeGoal,
  xp,
  streak,
  onNavigateTab,
  onCheckIn,
  checkedInToday,
}: AioJourneyDashboardProps) {
  const router = useRouter();
  const [rankPeriod, setRankPeriod] = useState<"month" | "all">("month");
  const [friended, setFriended] = useState<string[]>([]);
  const [announcements, setAnnouncements] = useState<ClassAnnouncement[]>([]);
  const [todayMissions, setTodayMissions] = useState<string[]>([]);
  const [doneLessonIds, setDoneLessonIds] = useState<string[]>([]);
  const [checkInDates, setCheckInDates] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      setAnnouncements(loadAnnouncements());
      const st = loadLearningState();
      setTodayMissions(getTodayDailyMissions(st));
      setDoneLessonIds(st.doneLessonIds);
      setCheckInDates(st.checkInDates || []);
    };
    sync();
    window.addEventListener(ANNOUNCEMENTS_EVENT, sync);
    window.addEventListener(PROGRESS_EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ANNOUNCEMENTS_EVENT, sync);
      window.removeEventListener(PROGRESS_EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Automatically compute real Roadmap context for the student's assigned grade
  const roadmapContext = useMemo(() => {
    const stageId = gradeGoal === 10 ? "l10" : gradeGoal === 11 ? "l11" : "l12";
    const stage =
      CHEMISTRY_ROADMAP_STAGES.find((s) => s.id === stageId) ||
      CHEMISTRY_ROADMAP_STAGES[0];

    const flatLessons = stage.chapters.flatMap((ch) =>
      ch.lessons.map((ls, idx) => ({
        lesson: ls,
        chapterNum: ch.num,
        chapterTitle: ch.title,
        lessonIndexInChapter: idx + 1,
        chapterTotalLessons: ch.lessons.length,
      }))
    );

    const gradeTotalCount = flatLessons.length;
    const gradeDoneCount = flatLessons.filter((item) =>
      doneLessonIds.includes(item.lesson.id)
    ).length;
    const gradePercent =
      gradeTotalCount > 0
        ? Math.round((gradeDoneCount / gradeTotalCount) * 100)
        : 0;

    const currentIdx = flatLessons.findIndex(
      (item) => !doneLessonIds.includes(item.lesson.id)
    );
    const activeItem =
      currentIdx >= 0 ? flatLessons[currentIdx] : flatLessons[flatLessons.length - 1];
    const nextItem =
      currentIdx >= 0 && currentIdx + 1 < flatLessons.length
        ? flatLessons[currentIdx + 1]
        : null;

    const chapterStatuses = stage.chapters.map((ch) => {
      const done = ch.lessons.filter((l) => doneLessonIds.includes(l.id)).length;
      const total = ch.lessons.length;
      return {
        num: ch.num,
        title: ch.title,
        done,
        total,
        isComplete: total > 0 && done >= total,
        isCurrent: ch.num === activeItem.chapterNum,
      };
    });

    const activeChapter = chapterStatuses.find((c) => c.isCurrent);

    return {
      todayLesson: activeItem,
      nextLesson: nextItem,
      gradeDoneCount,
      gradeTotalCount,
      gradePercent,
      chapterStatuses,
      activeChapterDone: activeChapter?.done ?? 0,
      activeChapterTotal: activeChapter?.total ?? activeItem.chapterTotalLessons,
      allGradeDone: currentIdx === -1,
    };
  }, [gradeGoal, doneLessonIds]);

  const todayLesson = roadmapContext.todayLesson;

  const handleRunDailyStop = (
    missionId: "daily-meet" | "daily-theory" | "daily-ex-1" | "daily-ex-2",
    xpBonus: number
  ) => {
    const { state } = completeDailyMission(missionId, xpBonus);
    setTodayMissions(getTodayDailyMissions(state));

    const lid = todayLesson.lesson.id;
    if (missionId === "daily-meet") {
      const customLinks = loadAllLessonLinks()[lid];
      const detail = getLessonDetailById(lid);
      const meetUrl = customLinks?.meetLink || detail.meetLink;
      window.open(meetUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (missionId === "daily-theory") {
      router.push(`/app/lesson/${lid}#sec-content`);
      return;
    }
    if (missionId === "daily-ex-1") {
      router.push(`/app/lesson/${lid}/exercise#part-1`);
      return;
    }
    router.push(`/app/lesson/${lid}/exercise#part-3`);
  };

  const visibleAnnouncements = announcements
    .filter((a) => a.gradeScope === "all" || a.gradeScope === gradeGoal)
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
    .slice(0, 2);

  // Dynamic Vietnamese calendar date
  const now = new Date();
  const monthNum = now.getMonth() + 1;
  const dayNum = now.getDate();
  const weekdayNames = [
    "Chủ Nhật",
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy",
  ];
  const weekdayStr = weekdayNames[now.getDay()];
  const todayIndex = now.getDay() === 0 ? 6 : now.getDay() - 1; // 0=T2 .. 6=CN

  const doneCount = todayMissions.length;
  const minutesDone = Math.min(45, doneCount * 11);

  // Determine first incomplete stop for the black "Học tiếp →" pill
  const activeStopIdx = JOURNEY_STOPS.findIndex(
    (s) => !todayMissions.includes(s.missionId)
  );

  const paperBg = dark
    ? "bg-slate-900 border-slate-800 text-slate-100"
    : "bg-[#FBF9F4] border-[#E6DFD1] text-[#1E1E1E]";

  return (
    <div className="space-y-8">
      {/* 1. Greeting & Original 3D Flame + Mini Calendar + 7-Day Check-in Strip (All Screen Sizes) */}
      <div className="space-y-3.5 relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-notebook-display text-2xl sm:text-[2rem] font-extrabold tracking-tight">
            Chào {userName}, học tiếp nhé.
          </h1>
          <div className="flex items-center gap-1.5">
            {([10, 11, 12] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeGoal(g)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  gradeGoal === g
                    ? "bg-[#201F1B] text-white dark:bg-[#E8D5B7] dark:text-[#201F1B]"
                    : dark
                    ? "bg-[#2E2B26] text-[#C8C2B6]"
                    : "bg-[#ECE8DE] text-[#555]"
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>
        </div>

        {/* Upgraded 3D Flame & Real 7-Day Check-in Bar */}
        <div
          className={`relative rounded-[24px] border-2 p-4 sm:px-6 sm:py-4 transition-all flex flex-wrap items-center justify-between gap-4 ${
            checkedInToday
              ? dark
                ? "bg-gradient-to-r from-[#2D251E] via-[#2B2823] to-[#2B241E] border-[#F97316]/45 shadow-[0_6px_24px_-8px_rgba(249,115,22,0.28)]"
                : "bg-gradient-to-r from-[#FFF9F2] via-white to-[#FFF7ED] border-[#FDBA74] shadow-[0_6px_20px_-8px_rgba(249,115,22,0.22)]"
              : dark
              ? "bg-[#2B2823] border-[#3E3A33]"
              : "bg-white border-[#E5DFD2] shadow-[0_3px_0_rgba(32,31,27,0.05)]"
          }`}
        >
          {/* Peeking Chemistry Flask Mascot on top-right */}
          <img
            src="/images/logo-flask.png"
            alt=""
            className="pointer-events-none hidden sm:block absolute -top-9 right-6 w-12 h-12 object-contain drop-shadow-sm"
          />

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            {/* Upgraded Mini Flip Calendar */}
            <div
              className={`relative w-[58px] rounded-2xl overflow-hidden border text-center shrink-0 shadow-xs ${
                dark ? "border-[#4A453D]" : "border-[#E5DFD2]"
              }`}
            >
              <div className="bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white text-[9.5px] font-extrabold py-1 tracking-wide">
                Tháng {monthNum}
              </div>
              <div className={dark ? "bg-[#23211D] py-1" : "bg-white py-1"}>
                <div
                  className={`font-notebook-display text-lg font-extrabold leading-none ${
                    dark ? "text-[#F4F1EA]" : "text-[#1E1D19]"
                  }`}
                >
                  {dayNum}
                </div>
                <div
                  className={`text-[9px] font-bold mt-0.5 ${
                    dark ? "text-[#A9A396]" : "text-[#6B675E]"
                  }`}
                >
                  {weekdayStr}
                </div>
              </div>
            </div>

            {/* 3D Animated Flame + Real Streak Status */}
            <div
              className={`flex items-center gap-2.5 sm:pr-5 sm:border-r ${
                dark ? "border-[#3E3A33]" : "border-[#EAE4D7]"
              }`}
            >
              <AnimatedFlame3D lit={checkedInToday} size="md" />
              <div>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`font-notebook-display text-2xl font-extrabold leading-none ${
                      checkedInToday
                        ? "text-[#EA580C]"
                        : dark
                        ? "text-[#A9A396]"
                        : "text-[#64748B]"
                    }`}
                  >
                    {streak}
                  </span>
                  <span
                    className={`text-xs font-extrabold ${
                      dark ? "text-[#CFC9BC]" : "text-[#475569]"
                    }`}
                  >
                    ngày liên tiếp
                  </span>
                </div>
                <div
                  className={`text-[11px] font-bold mt-0.5 ${
                    checkedInToday
                      ? "text-[#EA580C]"
                      : dark
                      ? "text-[#9A9488]"
                      : "text-[#78716C]"
                  }`}
                >
                  {checkedInToday
                    ? "Ngọn lửa đang cháy rực!"
                    : "Làm bài hoặc bấm Điểm danh để thắp lửa"}
                </div>
              </div>
            </div>

            {/* Real 7-Day Monday -> Sunday Check-in Dots (visible on both mobile & desktop!) */}
            <div className="flex items-center justify-between sm:justify-start gap-1 sm:gap-2 w-full sm:w-auto pt-1 sm:pt-0">
              {getCurrentWeekDates().map((d) => {
                const todayIso = getTodayIsoDate();
                const isToday = d.iso === todayIso;
                const isPast = d.iso < todayIso;
                const isDone = checkInDates.includes(d.iso);
                return (
                  <div
                    key={d.iso}
                    title={`${d.label} (${d.dayNum}/${monthNum}) — ${
                      isDone
                        ? "Đã học / Điểm danh ✓"
                        : isToday
                        ? "Hôm nay (chưa điểm danh)"
                        : isPast
                        ? "Không học ngày này"
                        : "Chưa tới"
                    }`}
                    className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-2xl transition-colors ${
                      isToday
                        ? checkedInToday
                          ? "bg-orange-100/90 ring-1 ring-orange-300"
                          : dark
                          ? "bg-[#343029] ring-1 ring-[#575046]"
                          : "bg-[#F4F1EA] ring-1 ring-[#D9D2C3]"
                        : ""
                    }`}
                  >
                    <span
                      className={`text-[10.5px] font-extrabold ${
                        isToday
                          ? checkedInToday
                            ? "text-[#C2410C]"
                            : dark
                            ? "text-[#F4F1EA]"
                            : "text-[#1E1D19]"
                          : dark
                          ? "text-[#A9A396]"
                          : "text-[#6B675E]"
                      }`}
                    >
                      {d.label}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] transition-all ${
                        isDone
                          ? "bg-gradient-to-br from-[#F97316] to-[#EF4444] text-white shadow-[0_3px_10px_rgba(249,115,22,0.4)]"
                          : isToday
                          ? "border-2 border-dashed border-[#94A3B8] text-[#94A3B8]"
                          : isPast
                          ? dark
                            ? "bg-[#23211D] border border-[#3E3A33] text-[#57534E]"
                            : "bg-[#F5F3EE] border border-[#E2DDD2] text-[#A8A29E]"
                          : dark
                          ? "border border-dashed border-[#4A453D]"
                          : "border border-dashed border-[#D6CFC0]"
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : isPast ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Manual Check-in Button (or Lit Auto-Status Badge) */}
          <button
            type="button"
            disabled={checkedInToday}
            onClick={onCheckIn}
            className={`w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 font-extrabold text-sm transition-all ${
              checkedInToday
                ? "bg-gradient-to-r from-[#FFF7ED] to-[#FEF3C7] border-[#FB923C] text-[#C2410C] shadow-xs cursor-default"
                : "bg-white border-[#CBD5E1] text-[#334155] hover:border-[#F97316] hover:text-[#EA580C] hover:bg-[#FFF7ED] shadow-xs cursor-pointer hover:-translate-y-0.5"
            }`}
          >
            <AnimatedFlame3D lit={checkedInToday} size="sm" />
            <span>
              {checkedInToday ? "Đã điểm danh hôm nay ✓" : "Điểm danh thủ công"}
            </span>
          </button>
        </div>
      </div>

      {/* Live Teacher Announcements & Weekly Schedule */}
      {visibleAnnouncements.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className={`rounded-2xl border p-4 flex items-start gap-3 transition-colors ${
                dark
                  ? "bg-[#2B2823] border-[#3E3A33]"
                  : "bg-[#F4F9FF] border-[#CFE3F8]"
              }`}
            >
              <span className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Bell className="w-4 h-4" />
              </span>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs sm:text-[13px] font-extrabold">
                    {ann.title}
                  </span>
                  {ann.scheduleTime && (
                    <span className="px-2 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[10px] font-extrabold">
                      {ann.scheduleTime}
                    </span>
                  )}
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    dark ? "text-[#B6B0A4]" : "text-[#4E5A6C]"
                  }`}
                >
                  {ann.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. "Hôm nay học gì?" — 7 Pastel Washi-Tape Cards */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold">
            Hôm nay học gì?
          </h2>
          <span className="font-hand text-base sm:text-lg text-[#6B675E] dark:text-[#A9A396]">
            — Mỗi ngày một chút, đều đặn là được.
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3.5 items-stretch">
          {SEVEN_LAYERED_CARDS.map((card, cardIdx) => {
            const cardVisual = (
              <motion.div
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.97 }}
                variants={{
                  rest: { y: 0, rotate: 0 },
                  hover: { y: -8, rotate: card.hoverRotate },
                }}
                transition={{ type: "spring", stiffness: 320, damping: 19 }}
                className="relative w-full aspect-[10/14.2] rounded-[20px] overflow-visible select-none drop-shadow-[0_4px_10px_rgba(32,31,27,0.08)] hover:drop-shadow-[0_14px_22px_rgba(32,31,27,0.16)] transition-[filter] duration-300"
              >
                {/* Base Card PNG (uniform height across all 7 cards) */}
                <img
                  src={card.baseImg}
                  alt={card.label}
                  className="w-full h-full object-fill block pointer-events-none"
                />

                {/* Animated Overlay Layers */}
                {card.isFourLayerLoTrinh ? (
                  <>
                    <motion.img
                      src={card.overImg || "/images/cards/deck/over-4.png?v=3"}
                      alt=""
                      variants={{
                        rest: { y: 0, scale: 1 },
                        hover: { y: -3, scale: 1.03 },
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="pointer-events-none absolute inset-0 w-full h-full object-fill"
                    />
                    <motion.img
                      src="/images/cards/lo-trinh/atom.png"
                      alt=""
                      variants={{
                        rest: { y: 0, rotate: 0, scale: 1 },
                        hover: { y: -11, rotate: 15, scale: 1.08 },
                      }}
                      transition={{ type: "spring", stiffness: 240, damping: 14 }}
                      className="pointer-events-none absolute top-[18%] left-0 w-full h-full object-fill"
                    />
                    <motion.img
                      src="/images/cards/lo-trinh/trophy.png"
                      alt=""
                      variants={{
                        rest: { y: 0, rotate: 0, scale: 1 },
                        hover: { y: -14, rotate: -6, scale: 1.1 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 13,
                        delay: 0.04,
                      }}
                      className="pointer-events-none absolute top-[22%] left-0 w-full h-full object-fill"
                    />
                  </>
                ) : card.overImg ? (
                  <motion.div
                    variants={{
                      rest: { y: 0, rotate: 0, scale: 1 },
                      hover: {
                        y: -10,
                        rotate: card.artHoverRotate,
                        scale: 1.06,
                      },
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 14 }}
                    className={`pointer-events-none absolute left-0 w-full ${card.overlayOffsetClass || "top-0 h-full"}`}
                  >
                    {/* Subtle continuous breathing motion on the artwork layer */}
                    <motion.img
                      src={card.overImg}
                      alt=""
                      animate={{ y: [0, -3.5, 0] }}
                      transition={{
                        duration: 3.2 + (cardIdx % 3) * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`w-full h-full drop-shadow-[0_4px_8px_rgba(32,31,27,0.12)] ${
                        card.id === "thi-nghiem"
                          ? "object-contain object-bottom"
                          : "object-fill"
                      }`}
                    />
                  </motion.div>
                ) : null}
              </motion.div>
            );

            if (card.href) {
              return (
                <Link
                  key={card.id}
                  href={card.href}
                  aria-label={card.label}
                  className="block focus:outline-none"
                >
                  {cardVisual}
                </Link>
              );
            }

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => card.targetTab && onNavigateTab(card.targetTab)}
                aria-label={card.label}
                className="block w-full text-left cursor-pointer focus:outline-none"
              >
                {cardVisual}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. "Hành trình hôm nay." Horizontal Timeline Card */}
      <div
        className={`relative rounded-3xl border-2 p-4 sm:p-8 shadow-sm ${
          dark
            ? "bg-slate-900 border-slate-800"
            : "bg-[#FBF9F4] border-[#C9E0F7]"
        }`}
      >
        {/* Top Blue Washi Tape */}
        <span className="absolute -top-2.5 left-10 w-16 h-4 rounded-xs bg-[#A7CDF5] opacity-80" />

        {/* Logical Roadmap-Synced Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <img
                src="/images/icons/benzene-ring.png"
                alt=""
                className="w-9 h-9 object-contain shrink-0"
              />
              <h2 className="font-notebook-display text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none">
                Hành trình hôm nay.
              </h2>
              <span className="px-3 py-1 rounded-full bg-[#DCEEFF] text-[#1D4ED8] text-[12.5px] font-extrabold">
                Lớp {gradeGoal} • Chương {todayLesson.chapterNum} ({roadmapContext.activeChapterDone}/{roadmapContext.activeChapterTotal} bài)
              </span>
            </div>

            <div className="space-y-1 pl-1">
              <div className="text-[16px] sm:text-lg font-extrabold leading-snug">
                📖 Bài {todayLesson.lessonIndexInChapter}: {todayLesson.lesson.title}
              </div>
              <div className="text-[13px] sm:text-[13.5px] font-bold opacity-75 flex flex-wrap items-center gap-2">
                <span>Chương {todayLesson.chapterNum}: {todayLesson.chapterTitle}</span>
                {roadmapContext.nextLesson && (
                  <>
                    <span>•</span>
                    <span className="text-[#2563EB] dark:text-sky-300">
                      Tiếp theo: {roadmapContext.nextLesson.lesson.title}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action CTA + 0/4 bước Circular Badge */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => router.push(`/app/lesson/${todayLesson.lesson.id}`)}
              className="px-4 py-2.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-extrabold shadow-[0_3px_0_#1E40AF] active:translate-y-0.5 transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Vào bài học</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div
              className={`w-14 h-14 rounded-full border-2 border-[#3B82C4] flex flex-col items-center justify-center leading-none shadow-xs ${
                dark ? "bg-[#111A2E] text-white" : "bg-white text-[#1E1E1E]"
              }`}
            >
              <span className="text-sm font-extrabold">{doneCount}/4</span>
              <span className="text-[10px] font-bold opacity-70 mt-0.5">bước</span>
            </div>
          </div>
        </div>

        {/* Interactive Illustrated Adventure Map (Desktop & Tablet) */}
        <div className="hidden sm:block relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#C9E0F7] dark:border-slate-700 shadow-inner select-none">
          {/* Winding Adventure Road & Landscape Background */}
          <img
            src="/images/journey/map-bg.jpg"
            alt="Bản đồ Hành trình Hóa học hôm nay"
            className="w-full h-full object-cover block"
          />

          {/* Start Badge near Wooden Archway */}
          <div className="hidden sm:flex absolute left-[11.5%] top-[69%] -translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-white/92 border border-[#D4C5A9] text-[10px] font-extrabold text-[#5C4932] shadow-xs">
            🚩 Xuất phát
          </div>

          {/* 4 Interactive Daily Micro-Mission Stations */}
          {JOURNEY_STOPS.map((stop, idx) => {
            const isDone = todayMissions.includes(stop.missionId);
            const isActive = idx === activeStopIdx;
            return (
              <motion.button
                key={stop.id}
                type="button"
                onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                whileHover={{ scale: 1.08, y: -7 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none group ${stop.posClass} ${
                  isActive ? "z-20" : "z-10"
                }`}
                aria-label={`Trạm ${stop.stepNum}: ${stop.tag} - ${stop.subtitle}`}
              >
                {/* Bouncing "Học tiếp →" pill above the active station */}
                {isActive && (
                  <motion.span
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1E1E1E] text-white text-[10px] sm:text-xs font-extrabold shadow-lg mb-0.5"
                  >
                    <span>Làm ngay</span>
                    <ArrowRight className="w-3 h-3" />
                  </motion.span>
                )}

                <img
                  src={stop.stationImg}
                  alt={stop.tag}
                  className="w-full h-auto object-contain drop-shadow-[0_10px_14px_rgba(32,31,27,0.22)]"
                />

                {/* Compact Station Pill Label */}
                <span className="inline-flex items-center gap-1 -mt-2 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#E5DFD2] shadow-md text-[9px] sm:text-[11px] font-extrabold text-[#1E1E1E] whitespace-nowrap">
                  <span
                    className={`w-4 h-4 rounded-full text-[9px] flex items-center justify-center text-white shrink-0 ${
                      isDone ? "bg-emerald-500" : "bg-[#3B82C4]"
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    ) : (
                      stop.stepNum
                    )}
                  </span>
                  <span>{stop.tag}</span>
                </span>
              </motion.button>
            );
          })}

          {/* Summit Finish Trophy Diorama on Top-Right Mountain Peak */}
          <motion.div
            whileHover={{ scale: 1.09, y: -8 }}
            transition={{ type: "spring", stiffness: 280, damping: 16 }}
            className="absolute left-[87.5%] top-[34%] w-[21%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-default"
          >
            <motion.img
              src="/images/journey/station-finish.png"
              alt="Đích — Xong hôm nay"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(235,175,40,0.35)]"
            />
            <span className="-mt-2 px-2.5 py-0.5 rounded-full bg-[#FFF4D6]/95 border border-[#F2CE74] shadow-sm text-[9px] sm:text-[11px] font-extrabold text-[#8A5300] whitespace-nowrap">
              {doneCount >= 4 ? "🏆 Hoàn thành hôm nay!" : "🏆 Đích • Xong hôm nay"}
            </span>
          </motion.div>
        </div>

        {/* Mobile Vertical Dashed-Road Timeline — Enlarged Logos, Text & 3D Tap Motion */}
        <div className="sm:hidden relative pl-0.5 py-2" style={{ perspective: "700px" }}>
          {/* Vertical Blue Dashed Road Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[27px] top-5 bottom-10 w-3.5 rounded-full bg-gradient-to-b from-[#92C2F3] via-[#BBD9F8] to-[#D6E8FB] flex justify-center py-2"
          >
            <span className="w-0.5 h-full border-l-2 border-dashed border-white/90" />
          </div>

          <div className="space-y-5 relative z-10">
            {/* Start Node */}
            <div className="flex items-center gap-4 pl-3.5">
              <span className="w-7 h-7 rounded-full bg-white border-[3.5px] border-[#5B9CE2] shadow-sm shrink-0" />
              <span className="text-[15px] font-extrabold text-[#5C574D] dark:text-[#CFC9BC]">
                🚩 Xuất phát
              </span>
            </div>

            {/* 4 Vertical Micro-Mission Stops */}
            {JOURNEY_STOPS.map((stop, idx) => {
              const isDone = todayMissions.includes(stop.missionId);
              const isActive = idx === activeStopIdx;
              const ringStyle = isDone
                ? "bg-emerald-100 border-emerald-500 text-emerald-700"
                : isActive
                ? "bg-white border-[#3B82C4] ring-4 ring-[#3B82C4]/25 text-[#1D4ED8]"
                : idx === 1
                ? "bg-[#EFE6FA] border-[#B99AE6] text-[#6D28D9]"
                : idx === 2
                ? "bg-[#EFE6FA] border-[#B99AE6] text-[#6D28D9]"
                : "bg-[#FDE9DA] border-[#F0A574] text-[#C2410C]";

              return (
                <div
                  key={`mob-road-${stop.id}`}
                  className="flex items-start gap-4"
                >
                  <motion.button
                    type="button"
                    onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                    whileTap={{ scale: 0.88, rotateY: 18, rotateX: 10 }}
                    transition={{ type: "spring", stiffness: 380, damping: 16 }}
                    className={`w-16 h-16 rounded-full border-[3px] flex items-center justify-center shrink-0 shadow-md cursor-pointer ${ringStyle}`}
                  >
                    {isDone ? (
                      <Check className="w-7 h-7 stroke-[3]" />
                    ) : (
                      <img
                        src={stop.stationImg}
                        alt={stop.tag}
                        className="w-12 h-12 object-contain drop-shadow-xs"
                      />
                    )}
                  </motion.button>

                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="text-xs font-extrabold text-[#6B675E] dark:text-[#A9A396]">
                      Trạm {stop.stepNum} • +{stop.xpBonus} XP
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                      className="text-left text-[17.5px] font-extrabold leading-snug hover:text-[#2563EB] cursor-pointer mt-0.5"
                    >
                      {stop.tag}
                    </button>
                    <div className="text-[13.5px] font-semibold text-[#6B675E] dark:text-[#A9A396] mt-0.5">
                      {stop.subtitle}
                    </div>

                    {isActive && (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92, rotateX: 12 }}
                        onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                        className="mt-3 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1C1B18] text-white text-sm font-extrabold shadow-lg cursor-pointer"
                      >
                        <span>Học tiếp</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Finish Node */}
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-[#DCF0FC] border-[3px] border-[#6FAEE8] flex items-center justify-center shrink-0 shadow-md"
              >
                <span className="text-3xl">{doneCount >= 4 ? "🏆" : "🎁"}</span>
              </motion.div>
              <div>
                <div className="text-xs font-extrabold text-[#2B6CB0] dark:text-sky-400">
                  Đích hôm nay
                </div>
                <div className="text-[17.5px] font-extrabold">
                  {doneCount >= 4 ? "Hoàn thành hôm nay!" : "Xong hôm nay"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Divided Micro-Mission Quick Cards (Tablet & Desktop) */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-4">
          {JOURNEY_STOPS.map((stop, idx) => {
            const isDone = todayMissions.includes(stop.missionId);
            const isActive = idx === activeStopIdx;
            return (
              <button
                key={`card-${stop.id}`}
                type="button"
                onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                className={`text-left rounded-2xl border px-3.5 py-2.5 flex items-center gap-3 transition-all cursor-pointer ${
                  isDone
                    ? dark
                      ? "bg-emerald-950/30 border-emerald-700/60"
                      : "bg-emerald-50/80 border-emerald-200"
                    : isActive
                    ? dark
                      ? "bg-[#2C3644] border-[#4B7BB0]"
                      : "bg-[#EEF6FF] border-[#93C5FD] shadow-2xs"
                    : dark
                    ? "bg-[#24221E] border-[#3A3730] hover:bg-[#2E2B25]"
                    : "bg-white border-[#E6DFD2] hover:bg-[#F7F4EC]"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                    isDone
                      ? "bg-emerald-500 text-white"
                      : isActive
                      ? "bg-[#2563EB] text-white"
                      : "bg-[#E2ECF8] text-[#1D4ED8]"
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : stop.stepNum}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">{stop.tag}</div>
                  <div className="text-[11px] font-semibold opacity-70 truncate">
                    {stop.subtitle} (+{stop.xpBonus} XP)
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Real Roadmap-Synced Footer Progress Strip */}
        <div className="mt-6 pt-4 border-t-2 border-dashed border-slate-300/70 dark:border-[#243659] flex flex-wrap items-center justify-between gap-4 text-[13.5px]">
          <div className="flex items-center gap-2.5">
            <span>
              Hôm nay <strong>{minutesDone}/45 phút</strong> ({doneCount}/4 bước)
            </span>
            <div className="w-24 h-2.5 rounded-full bg-slate-200 dark:bg-[#1B2845] overflow-hidden">
              <div
                className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                style={{ width: `${Math.max(8, (doneCount / 4) * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-extrabold mr-1">
              Lộ trình Lớp {gradeGoal}: {roadmapContext.gradeDoneCount}/{roadmapContext.gradeTotalCount} bài ({roadmapContext.gradePercent}%)
            </span>
            {roadmapContext.chapterStatuses.map((ch) => (
              <span
                key={ch.num}
                title={`Chương ${ch.num}: ${ch.title} (${ch.done}/${ch.total} bài)`}
                className={`w-3 h-3 rounded-full border-2 transition-colors ${
                  ch.isComplete
                    ? "bg-emerald-500 border-emerald-500"
                    : ch.isCurrent
                    ? "bg-[#2563EB] border-[#2563EB] ring-2 ring-[#2563EB]/30"
                    : "border-slate-300 dark:border-slate-600"
                }`}
              />
            ))}
            <Trophy className="w-4 h-4 text-amber-500 ml-1" />
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab("roadmap")}
            className="font-extrabold text-[#2563EB] dark:text-sky-300 inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>Mở toàn bộ lộ trình</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Subtle paper utility spacer */}
      <div className={`hidden ${paperBg}`} />
    </div>
  );
}
