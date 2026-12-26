"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, Gem, Home, Moon, Search, Sun, Zap } from "lucide-react";
import { KnowledgeTab } from "@/components/aio/KnowledgeTab";
import { EquationTypingTab } from "@/components/aio/EquationTypingTab";
import { IupacAudioTab } from "@/components/aio/IupacAudioTab";
import { ThptqgExamTab } from "@/components/aio/ThptqgExamTab";
import { AioJourneyDashboard } from "@/components/aio/AioJourneyDashboard";
import { RoadmapTab } from "@/components/aio/RoadmapTab";
import { FormulaHandbookTab } from "@/components/aio/FormulaHandbookTab";
import { VirtualLabTab } from "@/components/aio/VirtualLabTab";
import { RewardsShopTab } from "@/components/aio/RewardsShopTab";
import { WorkspaceWallpaper3D } from "@/components/aio/WorkspaceWallpaper3D";
import { StudentProfileTab } from "@/components/aio/StudentProfileTab";
import { QuickChemPalette } from "@/components/aio/QuickChemPalette";
import { getShopItemById } from "@/data/rewards-shop";
import {
  NotebookSidebar,
  WorkspaceTab,
} from "@/components/aio/NotebookSidebar";
import { useBloomistry } from "@/lib/store";
import {
  MistakeEntry,
  MistakesAndAiTab,
} from "@/components/aio/MistakesAndAiTab";
import {
  checkInTodayManual,
  getTodayIsoDate,
  loadLearningState,
  PROGRESS_EVENT_NAME,
  updateLearningState,
} from "@/lib/learning-progress";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
} from "@/lib/auth-accounts";

const MOBILE_TABS: { id: WorkspaceTab; label: string; icon: string }[] = [
  { id: "journey", label: "Trang chủ", icon: "/images/sidebar/nav-1.png" },
  { id: "roadmap", label: "Lộ trình", icon: "/images/sidebar/nav-10.png" },
  { id: "typing", label: "Gõ PT", icon: "/images/sidebar/nav-2.png" },
  { id: "iupac", label: "IUPAC", icon: "/images/sidebar/nav-5.png" },
  { id: "exam", label: "Đề thi", icon: "/images/sidebar/nav-7.png" },
];

export default function AioWorkspacePage() {
  const router = useRouter();
  const { user } = useBloomistry();
  const [tab, setTab] = useState<WorkspaceTab>("journey");
  const [activeNavId, setActiveNavId] = useState<string>("home");
  const [dark, setDark] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const [gradeGoal, setGradeGoalState] = useState<10 | 11 | 12>(10);
  const [xp, setXp] = useState(120);
  const [diamonds, setDiamonds] = useState(120);
  const [streak, setStreak] = useState(3);
  const [streakShields, setStreakShields] = useState(1);
  const [ownedItems, setOwnedItems] = useState<string[]>([
    "bg-paper",
    "frame-classic",
    "title-default",
  ]);
  const [equippedBg, setEquippedBg] = useState("bg-paper");
  const [equippedFrame, setEquippedFrame] = useState("frame-classic");
  const [equippedTitle, setEquippedTitle] = useState("title-default");
  const [checkedInToday, setCheckedInToday] = useState(false);
  const [doneTaskIds, setDoneTaskIds] = useState<string[]>([]);
  const [doneLessonCount, setDoneLessonCount] = useState(0);
  const [session, setSession] = useState<AccountRecord | null>(null);
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 2600);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Load & subscribe to unified persisted learning progress (never overwrites on mount!)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qTab = params.get("tab") as WorkspaceTab | null;
    if (
      qTab &&
      [
        "journey",
        "roadmap",
        "formula",
        "knowledge",
        "typing",
        "iupac",
        "lab",
        "exam",
        "mistakes",
        "rewards",
        "profile",
      ].includes(qTab)
    ) {
      setTab(qTab);
      const navMap: Record<WorkspaceTab, string> = {
        journey: "home",
        roadmap: "roadmap",
        formula: "formula",
        typing: "typing",
        knowledge: "theory",
        iupac: "iupac",
        lab: "lab",
        exam: "exam",
        mistakes: "flashcard",
        rewards: "rewards",
        profile: "friends",
      };
      setActiveNavId(navMap[qTab]);
    }

    const syncFromStore = () => {
      const activeSess = getActiveSession();
      if (!activeSess) {
        router.replace("/auth");
        return;
      }
      setSession(activeSess);
      setAuthChecked(true);
      const s = loadLearningState();
      setDark(s.dark);
      setXp(s.xp);
      setDiamonds(s.diamonds);
      setStreak(s.streak);
      setStreakShields(s.streakShields);
      setOwnedItems(s.ownedItems);
      setEquippedBg(s.equippedBg);
      setEquippedFrame(s.equippedFrame);
      setEquippedTitle(s.equippedTitle);
      setCheckedInToday(
        (s.checkInDates || []).includes(getTodayIsoDate())
      );
      setDoneTaskIds(s.doneTaskIds);
      setDoneLessonCount(s.doneLessonIds.length);
      setMistakes(s.mistakes);
      setGradeGoalState(activeSess.assignedGrade || s.gradeGoal);
    };

    syncFromStore();
    window.addEventListener(PROGRESS_EVENT_NAME, syncFromStore);
    window.addEventListener(AUTH_EVENT_NAME, syncFromStore);
    window.addEventListener("storage", syncFromStore);
    return () => {
      window.removeEventListener(PROGRESS_EVENT_NAME, syncFromStore);
      window.removeEventListener(AUTH_EVENT_NAME, syncFromStore);
      window.removeEventListener("storage", syncFromStore);
    };
  }, [router]);

  const setGradeGoal = (g: 10 | 11 | 12) => {
    setGradeGoalState(g);
    updateLearningState((prev) => ({
      ...prev,
      gradeGoal: g,
      activeStageId: g === 10 ? "l10" : g === 11 ? "l11" : "l12",
    }));
  };

  const toggleDark = () => {
    updateLearningState((prev) => ({ ...prev, dark: !prev.dark }));
  };

  const handleNavigateTab = (nextTab: WorkspaceTab) => {
    setTab(nextTab);
    const navMap: Record<WorkspaceTab, string> = {
      journey: "home",
      roadmap: "roadmap",
      formula: "formula",
      typing: "typing",
      knowledge: "theory",
      iupac: "iupac",
      lab: "lab",
      exam: "exam",
      mistakes: "flashcard",
      rewards: "rewards",
      profile: "friends",
    };
    setActiveNavId(navMap[nextTab]);
  };

  const handleSidebarSelect = (navId: string, nextTab?: WorkspaceTab) => {
    setActiveNavId(navId);
    if (nextTab) setTab(nextTab);
  };

  const handleCheckIn = () => {
    if (checkedInToday) return;
    const { newlyCheckedIn } = checkInTodayManual(15);
    if (newlyCheckedIn) {
      showToast("🔥 Thắp lửa thành công! +15 XP & giữ vững chuỗi học!");
    }
  };

  const handleGainXp = (amount: number, taskId?: string) => {
    const diamondBonus = Math.max(5, Math.round(amount / 2));
    updateLearningState((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      diamonds: prev.diamonds + diamondBonus,
      doneTaskIds:
        taskId && !prev.doneTaskIds.includes(taskId)
          ? [...prev.doneTaskIds, taskId]
          : prev.doneTaskIds,
    }));
    showToast(`⚡ Tuyệt vời! Nhận +${amount} XP & +${diamondBonus} 💎`);
  };

  const handleRecordMistake = (item: {
    topic: string;
    prompt: string;
    correct: string;
    explanation: string;
  }) => {
    updateLearningState((prev) => {
      if (prev.mistakes.some((m) => m.prompt === item.prompt)) return prev;
      return {
        ...prev,
        mistakes: [
          {
            id: `mk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            ...item,
            date: getTodayIsoDate(),
          },
          ...prev.mistakes,
        ],
      };
    });
  };

  const handleClearMistake = (id: string) => {
    updateLearningState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.id !== id),
    }));
  };

  const displayName = session?.name || user?.name || "Học sinh Lớp Hóa";

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#F6F6F2] flex items-center justify-center text-sm font-bold text-[#6B675E]">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  const equippedBgItem = getShopItemById(equippedBg);

  return (
    <div
      className={`relative min-h-screen font-notebook-body paper-grain transition-colors duration-300 ${
        dark
          ? "bg-[#23211D] text-[#F4F1EA]"
          : "bg-[#F6F6F2] text-[#201F1B]"
      }`}
      style={
        dark
          ? undefined
          : {
              backgroundImage:
                equippedBgItem?.cssBg ||
                equippedBgItem?.previewStyle ||
                "radial-gradient(circle at 60% 3%, rgba(227, 218, 196, 0.45) 0%, transparent 28%), radial-gradient(circle at 24% 30%, rgba(226, 234, 246, 0.35) 0%, transparent 26%)",
            }
      }
    >
      {/* Live 3D Animated Wallpaper Canvas (when a 3D wallpaper is equipped!) */}
      {!dark && <WorkspaceWallpaper3D wallpaperId={equippedBg} />}

      {/* Loose-Leaf Scrapbook Left Sidebar (Desktop) */}
      <NotebookSidebar
        activeTab={tab}
        activeNavId={activeNavId}
        onSelect={handleSidebarSelect}
        dark={dark}
        onToggleDark={toggleDark}
        userName={displayName}
        gradeGoal={gradeGoal}
        mistakeCount={mistakes.length}
        equippedFrame={equippedFrame}
        equippedTitle={equippedTitle}
      />

      {/* Right Main Workspace Column */}
      <div className="relative z-10 lg:pl-[256px] min-h-screen flex flex-col">
        {/* Minimal Airy Utility Topbar (NO dark pill bar!) */}
        <header className="sticky top-0 z-20 px-4 sm:px-8 pt-3.5 pb-2 flex items-center justify-between gap-3">
          {/* Mobile Brand */}
          <Link href="/" className="lg:hidden flex items-center gap-2">
            <img
              src="/images/sidebar/logo-ngang.png"
              alt="Lớp Hóa Thầy Huy"
              className="h-7 w-auto object-contain"
            />
          </Link>
          <div className="hidden lg:block" />

          {/* Right Utility Chips */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition-colors ${
                dark
                  ? "border-[#3E3A33] bg-[#2B2823] text-[#C8C2B6] hover:text-white"
                  : "border-[#E5DFD2] bg-white/90 text-[#6B675E] hover:text-[#201F1B] shadow-2xs"
              }`}
              title="Tra cứu nhanh Hóa học (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tra nhanh</span>
              <kbd className="hidden sm:inline text-[10px] opacity-60 font-mono">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => handleNavigateTab("rewards")}
              title="Mở Cửa hàng Đổi quà Kim cương"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0284C7] dark:text-sky-300 text-xs font-extrabold cursor-pointer hover:brightness-95 transition-all"
            >
              <Gem className="w-3.5 h-3.5" />
              <span>{diamonds}</span>
            </button>
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FFF0EA] dark:bg-orange-500/15 text-[#E55B3C] text-xs font-extrabold">
              <Flame className="w-3.5 h-3.5 fill-current" />
              {streak}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#EEF2FF] dark:bg-indigo-500/15 text-[#4338CA] dark:text-indigo-300 text-xs font-extrabold">
              <Zap className="w-3.5 h-3.5" />
              {xp} XP
            </span>
            <button
              type="button"
              onClick={toggleDark}
              className={`p-2 rounded-full border cursor-pointer ${
                dark
                  ? "border-[#3E3A33] bg-[#2B2823] text-amber-300"
                  : "border-[#E5DFD2] bg-white/90 text-[#6B675E] hover:text-[#201F1B]"
              }`}
              aria-label="Chuyển chế độ Sáng/Tối"
              title={dark ? "Chế độ Sáng" : "Học đêm (Dark Mode)"}
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              href="/"
              className={`p-2 rounded-full border ${
                dark
                  ? "border-[#3E3A33] bg-[#2B2823] text-[#C8C2B6]"
                  : "border-[#E5DFD2] bg-white/90 text-[#6B675E] hover:text-[#201F1B]"
              }`}
              title="Về trang chủ"
              aria-label="Về trang chủ"
            >
              <Home className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main
          className={`flex-1 w-full mx-auto px-4 sm:px-7 pt-2 pb-20 lg:pb-12 ${
            tab === "roadmap" || tab === "iupac"
              ? "max-w-[1460px]"
              : "max-w-[1260px]"
          }`}
        >
          {tab === "journey" && (
            <AioJourneyDashboard
              dark={dark}
              userName={displayName}
              gradeGoal={gradeGoal}
              setGradeGoal={setGradeGoal}
              xp={xp}
              streak={streak}
              doneTaskIds={doneTaskIds}
              onNavigateTab={handleNavigateTab}
              onCheckIn={handleCheckIn}
              checkedInToday={checkedInToday}
            />
          )}
          {tab === "roadmap" && (
            <RoadmapTab
              dark={dark}
              gradeGoal={gradeGoal}
              onNavigateTab={handleNavigateTab}
              onGainXp={handleGainXp}
            />
          )}
          {tab === "formula" && (
            <FormulaHandbookTab
              dark={dark}
              gradeGoal={gradeGoal}
              onGainXp={(amt) => handleGainXp(amt)}
            />
          )}
          {tab === "knowledge" && (
            <KnowledgeTab dark={dark} onGainXp={handleGainXp} />
          )}
          {tab === "typing" && (
            <EquationTypingTab
              dark={dark}
              onGainXp={handleGainXp}
              onRecordMistake={handleRecordMistake}
            />
          )}
          {tab === "iupac" && (
            <IupacAudioTab dark={dark} onGainXp={handleGainXp} />
          )}
          {tab === "lab" && (
            <VirtualLabTab dark={dark} onGainXp={(amt) => handleGainXp(amt)} />
          )}
          {tab === "exam" && (
            <ThptqgExamTab
              dark={dark}
              onGainXp={handleGainXp}
              onRecordMistake={handleRecordMistake}
            />
          )}
          {tab === "mistakes" && (
            <MistakesAndAiTab
              dark={dark}
              mistakes={mistakes}
              onClearMistake={handleClearMistake}
              xp={xp}
              streak={streak}
              onGainXp={(amt) => handleGainXp(amt)}
            />
          )}
          {tab === "rewards" && (
            <RewardsShopTab
              dark={dark}
              diamonds={diamonds}
              streakShields={streakShields}
              ownedItems={ownedItems}
              equippedBg={equippedBg}
              equippedFrame={equippedFrame}
              equippedTitle={equippedTitle}
              onToast={showToast}
            />
          )}
          {tab === "profile" && (
            <StudentProfileTab
              dark={dark}
              session={session}
              xp={xp}
              streak={streak}
              completedLessonsCount={doneLessonCount}
              gradeGoal={gradeGoal}
            />
          )}
        </main>
      </div>

      {/* Mobile Sticky Bottom Tab Bar using User's Custom PNG Icons */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className={`lg:hidden fixed bottom-0 inset-x-0 z-30 border-t px-2 py-1.5 flex items-center justify-around backdrop-blur-md ${
          dark
            ? "bg-[#23211D]/95 border-[#3A3730]"
            : "bg-[#F6F6F2]/95 border-[#E6E1D5]"
        }`}
      >
        {MOBILE_TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigateTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl text-[10px] font-extrabold cursor-pointer ${
                active
                  ? "text-[#1E1D19] dark:text-[#FAF7F0] scale-105"
                  : dark
                  ? "text-[#A9A396] opacity-75"
                  : "text-[#6B675E] opacity-80"
              }`}
            >
              <img
                src={item.icon}
                alt={item.label}
                className="w-6 h-6 object-contain"
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-16 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#201F1B] text-[#FAF9F5] dark:bg-[#F4F1EA] dark:text-[#201F1B] text-xs font-extrabold shadow-xl">
          {toastMsg}
        </div>
      )}

      {/* Ctrl+K Quick Chemistry Palette */}
      <QuickChemPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        dark={dark}
        onJumpTab={handleNavigateTab}
      />
    </div>
  );
}
