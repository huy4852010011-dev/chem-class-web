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
  | "typing"
  | "iupac"
  | "lab"
  | "exam"
  | "mistakes";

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
    id: "phuong-trinh",
    label: "Phương trình — 45.000 phản ứng",
    baseImg: "/images/cards/deck/card-3.png?v=2",
    overImg: "/images/cards/deck/over-3.png?v=2",
    overlayOffsetClass: "top-[10%] h-full",
    hoverRotate: -1,
    artHoverRotate: 6,
    targetTab: "typing",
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
    id: "thi-nghiem",
    label: "Thí nghiệm — Xem mô phỏng",
    baseImg: "/images/cards/deck/card-5.png?v=3",
    overImg: "/images/cards/deck/over-5.png?v=3",
    overlayOffsetClass: "top-[44%] h-[55%] px-2",
    hoverRotate: -1.1,
    artHoverRotate: -5,
    targetTab: "lab",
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
    tag: "Vào Google Meet",
    subtitle: "Học trực tiếp cùng thầy",
    xpBonus: 10,
    stationImg: "/images/journey/station-1.png",
    posClass: "left-[27%] top-[40%] w-[23%]",
  },
  {
    id: "s2",
    stepNum: 2,
    missionId: "daily-theory",
    tag: "Đọc lý thuyết",
    subtitle: "Trọng tâm & ví dụ mẫu",
    xpBonus: 10,
    stationImg: "/images/journey/station-2.png",
    posClass: "left-[42%] top-[74%] w-[23%]",
  },
  {
    id: "s3",
    stepNum: 3,
    missionId: "daily-ex-1",
    tag: "Bài tập ngắn 1",
    subtitle: "Trắc nghiệm & Đúng/Sai",
    xpBonus: 15,
    stationImg: "/images/journey/station-3.png",
    posClass: "left-[59%] top-[36%] w-[23%]",
  },
  {
    id: "s4",
    stepNum: 4,
    missionId: "daily-ex-2",
    tag: "Bài tập ngắn 2",
    subtitle: "Trả lời ngắn & Tự luận",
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
  { handle: "@phuonghung89", action: "Học xong bài", topic: "Gõ phương trình", time: "3 phút", emoji: "🐱" },
  { handle: "@tiendunghaeli", action: "Học xong bài", topic: "Sơ đồ Ester", time: "5 phút", emoji: "🧪" },
  { handle: "@thanhphuongbzk", action: "Hoàn thành", topic: "Đề THPTQG 2025+", time: "8 phút", emoji: "🦉" },
  { handle: "@maine8xg", action: "Học xong bài", topic: "Phát âm IUPAC", time: "12 phút", emoji: "⚛️" },
  { handle: "@huongdangtc9", action: "Học xong bài", topic: "Flashcard Kết tủa", time: "15 phút", emoji: "🌸" },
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

  // Automatically pick the student's next unfinished lesson for their assigned grade
  const todayLesson = useMemo(() => {
    const stageId = gradeGoal === 10 ? "l10" : gradeGoal === 11 ? "l11" : "l12";
    const stage =
      CHEMISTRY_ROADMAP_STAGES.find((s) => s.id === stageId) ||
      CHEMISTRY_ROADMAP_STAGES[0];
    for (const ch of stage.chapters) {
      for (const ls of ch.lessons) {
        if (!doneLessonIds.includes(ls.id)) {
          return { lesson: ls, chapterNum: ch.num, chapterTitle: ch.title };
        }
      }
    }
    const fallbackCh = stage.chapters[0];
    return {
      lesson: fallbackCh.lessons[0],
      chapterNum: fallbackCh.num,
      chapterTitle: fallbackCh.title,
    };
  }, [gradeGoal, doneLessonIds]);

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
      {/* 1. Greeting & Daily Check-in Strip */}
      {/* 1A. Mobile AIO Scrapbook Compact Greeting + Flame Check-in Card (Reference Screenshot 1) */}
      <div
        className={`sm:hidden relative rounded-[24px] border-2 p-4 space-y-3 shadow-sm ${
          dark
            ? "bg-[#2B2823] border-[#3E3A33]"
            : "bg-[#FAF8F2] border-[#E5DEC9]"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="font-notebook-display text-[1.45rem] font-extrabold tracking-tight leading-tight truncate">
              Chào {userName}.
            </h1>
            <div className="flex items-center gap-1.5 mt-1.5">
              {([10, 11, 12] as const).map((g) => (
                <button
                  key={`mob-g-${g}`}
                  type="button"
                  onClick={() => setGradeGoal(g)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold cursor-pointer transition-all ${
                    gradeGoal === g
                      ? "bg-[#201F1B] text-white dark:bg-[#E8D5B7] dark:text-[#201F1B]"
                      : dark
                      ? "bg-[#38342D] text-[#C8C2B6]"
                      : "bg-[#ECE7DA] text-[#5B5343]"
                  }`}
                >
                  Lớp {g}
                </button>
              ))}
            </div>
          </div>
          <img
            src="/images/logo-flask.png"
            alt=""
            className="w-12 h-12 object-contain drop-shadow-xs shrink-0"
          />
        </div>

        {/* Inner White Check-in Pill with Top-Left Washi Tape */}
        <div
          className={`relative rounded-2xl border px-3.5 py-3 flex items-center justify-between gap-2 ${
            dark
              ? "bg-[#23211D] border-[#3E3A33]"
              : "bg-white border-[#E7E1D4] shadow-2xs"
          }`}
        >
          <span className="absolute -top-2 left-5 w-12 h-3 rounded-xs bg-[#E3D9C1]/85" />
          <div className="flex items-center gap-2.5 min-w-0">
            <AnimatedFlame3D lit={checkedInToday} size="sm" />
            <div className="min-w-0">
              <div className="flex items-baseline gap-1">
                <span className="font-notebook-display text-lg font-extrabold leading-none">
                  {streak}
                </span>
                <span className="text-xs font-bold opacity-75">ngày</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                {getCurrentWeekDates().map((d) => {
                  const isDone = checkInDates.includes(d.iso);
                  return (
                    <span
                      key={`m-dot-${d.iso}`}
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] ${
                        isDone
                          ? "bg-[#E55B3C] text-white"
                          : dark
                          ? "border border-dashed border-[#575046]"
                          : "border border-dashed border-[#D6CFC0]"
                      }`}
                    >
                      {isDone ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : null}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={checkedInToday}
            onClick={onCheckIn}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold shrink-0 transition-all ${
              checkedInToday
                ? "text-[#B45309] bg-[#FFF7ED] border border-[#FED7AA] cursor-default"
                : "bg-[#E55B3C] text-white shadow-xs cursor-pointer active:scale-95"
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{checkedInToday ? "Đã điểm danh" : "Điểm danh"}</span>
          </button>
        </div>
      </div>

      {/* 1B. Desktop & Tablet Greeting & Full 7-Day Check-in Strip */}
      <div className="hidden sm:block space-y-3.5 relative">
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

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <img
              src="/images/icons/benzene-ring.png"
              alt=""
              className="w-8 h-8 object-contain"
            />
            <h2 className="text-xl font-extrabold">Hành trình hôm nay.</h2>
            <span className="px-3 py-1 rounded-full bg-[#DCEEFF] text-[#2B6CB0] text-xs font-extrabold">
              Lớp {gradeGoal} • Chương {todayLesson.chapterNum} • {todayLesson.lesson.title}
            </span>
          </div>

          {/* 0/4 nhiệm vụ Circular Badge */}
          <div className="w-12 h-12 rounded-full border-2 border-[#3B82C4] flex flex-col items-center justify-center leading-none bg-white dark:bg-slate-950">
            <span className="text-xs font-extrabold text-[#1E1E1E] dark:text-white">
              {doneCount}/4
            </span>
            <span className="text-[9px] text-slate-500">trạm</span>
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

        {/* Mobile Vertical Dashed-Road Timeline matching Reference Screenshots 2 & 3 */}
        <div className="sm:hidden relative pl-1 py-1">
          {/* Vertical Blue Dashed Road Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[22px] top-4 bottom-8 w-2.5 rounded-full bg-gradient-to-b from-[#98C5F3] via-[#BBD9F8] to-[#D6E8FB] flex flex-col items-center justify-around py-2"
          >
            <span className="w-0.5 h-full border-l-2 border-dashed border-white/85" />
          </div>

          <div className="space-y-4 relative z-10">
            {/* Start Node */}
            <div className="flex items-center gap-3.5 pl-1">
              <span className="w-5 h-5 rounded-full bg-white border-[3px] border-[#6FA8E6] shadow-2xs shrink-0" />
              <span className="text-xs font-extrabold text-[#6B675E] dark:text-[#A9A396]">
                Xuất phát
              </span>
            </div>

            {/* 4 Vertical Micro-Mission Stops */}
            {JOURNEY_STOPS.map((stop, idx) => {
              const isDone = todayMissions.includes(stop.missionId);
              const isActive = idx === activeStopIdx;
              const ringStyle = isDone
                ? "bg-emerald-100 border-emerald-500 text-emerald-700"
                : isActive
                ? "bg-white border-[#3B82C4] ring-4 ring-[#3B82C4]/20 text-[#1D4ED8]"
                : idx === 1
                ? "bg-[#EFE6FA] border-[#B99AE6] text-[#6D28D9]"
                : idx === 2
                ? "bg-[#EFE6FA] border-[#B99AE6] text-[#6D28D9]"
                : "bg-[#FDE9DA] border-[#F0A574] text-[#C2410C]";

              return (
                <div
                  key={`mob-road-${stop.id}`}
                  className="flex items-start gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shrink-0 shadow-xs transition-transform active:scale-95 cursor-pointer ${ringStyle}`}
                  >
                    {isDone ? (
                      <Check className="w-5 h-5 stroke-[3]" />
                    ) : (
                      <img
                        src={stop.stationImg}
                        alt={stop.tag}
                        className="w-7 h-7 object-contain"
                      />
                    )}
                  </button>

                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="text-[11px] font-bold text-[#6B675E] dark:text-[#A9A396]">
                      Trạm {stop.stepNum} • +{stop.xpBonus} XP
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                      className="text-left text-[15px] font-extrabold leading-snug hover:text-[#2563EB] cursor-pointer"
                    >
                      {stop.tag}
                    </button>
                    <div className="text-xs font-semibold text-[#6B675E] dark:text-[#A9A396]">
                      {stop.subtitle}
                    </div>

                    {isActive && (
                      <button
                        type="button"
                        onClick={() => handleRunDailyStop(stop.missionId, stop.xpBonus)}
                        className="mt-2.5 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#1C1B18] text-white text-xs font-extrabold shadow-md active:scale-95 transition-transform cursor-pointer"
                      >
                        <span>Học tiếp</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Finish Node */}
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#DCF0FC] border-2 border-[#7EB8EA] flex items-center justify-center shrink-0 shadow-xs">
                <span className="text-lg">{doneCount >= 4 ? "🏆" : "🎁"}</span>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#6B675E] dark:text-[#A9A396]">
                  Đích
                </div>
                <div className="text-[15px] font-extrabold">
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

        {/* Footer Progress Strip */}
        <div className="mt-6 pt-4 border-t border-dashed border-slate-300/70 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <span>
              Hôm nay <strong>{minutesDone}/45 phút</strong>
            </span>
            <Pencil className="w-3.5 h-3.5 text-slate-400" />
            <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#5BA4E6] rounded-full"
                style={{ width: `${Math.max(8, (minutesDone / 45) * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-bold mr-1">
              Lộ trình hoàn thành Lớp {gradeGoal}
            </span>
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-full border ${
                  i === 0
                    ? "bg-[#3B82C4] border-[#3B82C4]"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              />
            ))}
            <Trophy className="w-4 h-4 text-indigo-500 ml-1" />
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab("roadmap")}
            className="font-extrabold inline-flex items-center gap-1 hover:text-indigo-500 cursor-pointer"
          >
            <span>Mở lộ trình</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4. Bottom 2-Column Scrapbook Split: Peach XP Podium + Soft Pink Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Peach Graph-Paper XP Podium */}
        <div
          style={
            dark
              ? undefined
              : {
                  backgroundColor: "#FCE5DB",
                  backgroundImage:
                    "linear-gradient(to right, rgba(220,130,100,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,130,100,0.12) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }
          }
          className={`lg:col-span-8 relative rounded-3xl border p-6 space-y-6 ${
            dark ? "bg-slate-900 border-slate-800" : "border-[#F4CBB9]"
          }`}
        >
          <span className="absolute -top-2.5 left-6 w-14 h-4 rounded-xs bg-[#F3A88B] opacity-80" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🏆</span>
              <div>
                <h2 className="font-extrabold text-lg leading-tight">
                  Xếp hạng XP
                </h2>
                <p className="text-xs text-slate-500">
                  Thi đua tích lũy XP chăm chỉ cùng Lớp Hóa Thầy Huy
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-white/80 dark:bg-slate-800 text-xs font-bold">
              <button
                type="button"
                onClick={() => setRankPeriod("month")}
                className={`px-3 py-1 rounded-full cursor-pointer ${
                  rankPeriod === "month"
                    ? "bg-[#F3B096] text-[#1E1E1E]"
                    : "text-slate-500"
                }`}
              >
                Tháng này
              </button>
              <button
                type="button"
                onClick={() => setRankPeriod("all")}
                className={`px-3 py-1 rounded-full cursor-pointer ${
                  rankPeriod === "all"
                    ? "bg-[#F3B096] text-[#1E1E1E]"
                    : "text-slate-500"
                }`}
              >
                Toàn thời gian
              </button>
            </div>
          </div>

          {/* 3-Step Podium (2 - 1 - 3) */}
          <div className="grid grid-cols-3 gap-3 items-end pt-4 text-center">
            {DEMO_PODIUM.map((p) => {
              const heightCls =
                p.rank === 1 ? "h-28" : p.rank === 2 ? "h-20" : "h-16";
              return (
                <div key={p.rank} className="flex flex-col items-center">
                  <div className="relative mb-2">
                    {p.rank === 1 && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-lg">
                        👑
                      </span>
                    )}
                    <div className="w-14 h-14 rounded-full bg-white border-2 border-[#E89B7C] flex items-center justify-center text-2xl shadow-sm">
                      {p.emoji}
                    </div>
                  </div>
                  <div className="text-xs font-bold truncate max-w-full">
                    {p.name}
                  </div>
                  <div className="text-sm font-extrabold">
                    {p.xp.toLocaleString("vi-VN")} XP
                  </div>
                  <div className="text-[11px] font-bold text-[#E55B3C] mb-2">
                    🔥 {p.streak}
                  </div>
                  <div
                    className={`w-full ${heightCls} rounded-t-2xl bg-[#F2AE93] dark:bg-orange-500/30 border-t-4 border-[#E39374] flex items-center justify-center font-extrabold text-xl text-[#8A3B1E] dark:text-orange-200`}
                  >
                    {p.rank}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Your Own Live Rank Row */}
          <div
            className={`p-3.5 rounded-2xl border flex items-center justify-between text-sm font-bold ${
              dark
                ? "bg-slate-950 border-slate-800"
                : "bg-white/95 border-[#F2C7B5]"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-6 text-center text-slate-400">★</span>
              <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-extrabold">
                {userName.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <div>{userName} (Bạn)</div>
                <div className="text-[11px] font-normal text-slate-500">
                  Lớp {gradeGoal} • Tiến độ cá nhân
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-[#E55B3C] font-extrabold">🔥 {streak}</span>
              <span className="font-extrabold">{xp} XP</span>
            </div>
          </div>
        </div>

        {/* Right: Soft Pink Activity Feed ("Bảng tin.") */}
        <div
          className={`lg:col-span-4 rounded-3xl border p-5 space-y-4 ${
            dark
              ? "bg-slate-900 border-slate-800"
              : "bg-[#FCE4EE] border-[#F5C6DA]"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-lg leading-tight">
                📰 Bảng tin.
              </h2>
              <p className="text-[11px] text-[#C84B82] font-semibold">
                Hoạt động mẫu • @lophoathayhuy
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("mistakes")}
              className="text-xs font-extrabold text-[#1E1E1E] dark:text-white cursor-pointer"
            >
              Ôn tập →
            </button>
          </div>

          <div className="space-y-2.5">
            {DEMO_FEED.map((f) => {
              const added = friended.includes(f.handle);
              return (
                <div
                  key={f.handle}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-2.5 ${
                    dark
                      ? "bg-slate-950 border-slate-800"
                      : "bg-white/95 border-white shadow-2xs"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg shrink-0">
                      {f.emoji}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">
                        {f.handle}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {f.action}{" "}
                        <strong className="text-[#1E1E1E] dark:text-slate-200 underline decoration-indigo-300">
                          {f.topic}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[10px] text-slate-400">{f.time}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFriended((prev) =>
                          prev.includes(f.handle) ? prev : [...prev, f.handle]
                        )
                      }
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                        added
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-[#FCE4EE] text-[#C84B82] hover:bg-[#F8CBE0]"
                      }`}
                    >
                      {added ? "Đã gửi ✓" : "Kết bạn"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle paper utility spacer */}
      <div className={`hidden ${paperBg}`} />
    </div>
  );
}
