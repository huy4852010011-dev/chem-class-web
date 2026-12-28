"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Gem, Home, Menu, Moon, Search, Sun, X, Zap } from "lucide-react";
import { KnowledgeTab } from "@/components/aio/KnowledgeTab";
import { IupacAudioTab } from "@/components/aio/IupacAudioTab";
import { ThptqgExamTab } from "@/components/aio/ThptqgExamTab";
import { AioJourneyDashboard } from "@/components/aio/AioJourneyDashboard";
import { RoadmapTab } from "@/components/aio/RoadmapTab";
import { FormulaHandbookTab } from "@/components/aio/FormulaHandbookTab";
import { RewardsShopTab } from "@/components/aio/RewardsShopTab";
import { StudentAvatarWithRing } from "@/components/aio/StudentAvatarWithRing";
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
  checkInTodayManual,
  getTodayIsoDate,
  loadLearningState,
  PROGRESS_EVENT_NAME,
  syncLearningStateFromCloud,
  updateLearningState,
} from "@/lib/learning-progress";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
  verifySessionWithServer,
} from "@/lib/auth-accounts";
import { syncTeacherOpsFromCloud } from "@/lib/teacher-ops";
import { syncExercisesAndSubmissionsFromCloud } from "@/lib/exercise-store";

const MOBILE_TABS: { id: WorkspaceTab; label: string; icon: string }[] = [
  { id: "journey", label: "Trang chủ", icon: "/images/mobile-nav/home.png" },
  { id: "roadmap", label: "Lộ trình", icon: "/images/mobile-nav/roadmap.png" },
  { id: "formula", label: "Công thức", icon: "/images/sidebar/nav-3.png" },
  { id: "exam", label: "Đề thi", icon: "/images/sidebar/nav-7.png" },
];

const MOBILE_ALL_MODULES: {
  id: WorkspaceTab;
  label: string;
  desc: string;
  icon: string;
}[] = [
  { id: "journey", label: "Trang chủ", desc: "Điểm danh & Nhiệm vụ ngày", icon: "/images/sidebar/nav-1.png" },
  { id: "roadmap", label: "Lộ trình 10–12", desc: "145 bài học theo chương", icon: "/images/sidebar/nav-10.png" },
  { id: "formula", label: "Công thức", desc: "Sổ tay tính nhanh 10–12", icon: "/images/sidebar/nav-3.png" },
  { id: "knowledge", label: "Sơ đồ tư duy", desc: "Cây kiến thức theo chương", icon: "/images/sidebar/nav-4.png" },
  { id: "iupac", label: "Bảng tuần hoàn", desc: "118 nguyên tố & 3D", icon: "/images/sidebar/nav-5.png" },
  { id: "exam", label: "Đề THPTQG", desc: "Luyện đề 3 phần 2025+", icon: "/images/sidebar/nav-7.png" },
  { id: "rewards", label: "Đổi quà 💎", desc: "Nền hồ sơ & Vòng avatar", icon: "/images/sidebar/nav-11.png" },
  { id: "profile", label: "Hồ sơ & Mật khẩu", desc: "Thông tin & Đổi mật khẩu", icon: "/images/sidebar/nav-9.png" },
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
  const [avatarUrl, setAvatarUrl] = useState("/images/sidebar/avatar.png");
  const [shopInitialCat, setShopInitialCat] = useState<"bg-3d" | "frame">("bg-3d");
  const [checkedInToday, setCheckedInToday] = useState(false);
  const [doneTaskIds, setDoneTaskIds] = useState<string[]>([]);
  const [doneLessonCount, setDoneLessonCount] = useState(0);
  const [session, setSession] = useState<AccountRecord | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
        "iupac",
        "exam",
        "rewards",
        "profile",
      ].includes(qTab)
    ) {
      setTab(qTab);
      const navMap: Record<WorkspaceTab, string> = {
        journey: "home",
        roadmap: "roadmap",
        formula: "formula",
        knowledge: "theory",
        iupac: "iupac",
        exam: "exam",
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
      let resolvedDark = s.dark;
      try {
        const savedTheme = localStorage.getItem("chem_theme");
        if (savedTheme === "dark" || savedTheme === "light") {
          resolvedDark = savedTheme === "dark";
        }
        document.documentElement.setAttribute(
          "data-theme",
          resolvedDark ? "dark" : "light"
        );
      } catch {
        // ignore storage errors
      }
      setDark(resolvedDark);
      setXp(s.xp);
      setDiamonds(s.diamonds);
      setStreak(s.streak);
      setStreakShields(s.streakShields);
      setOwnedItems(s.ownedItems);
      setEquippedBg(s.equippedBg);
      setEquippedFrame(s.equippedFrame);
      setEquippedTitle(s.equippedTitle);
      setAvatarUrl(s.avatarUrl || "/images/sidebar/avatar.png");
      setCheckedInToday(
        (s.checkInDates || []).includes(getTodayIsoDate())
      );
      setDoneTaskIds(s.doneTaskIds);
      setDoneLessonCount(s.doneLessonIds.length);
      setGradeGoalState(activeSess.assignedGrade || s.gradeGoal);
    };

    syncFromStore();

    // Live server-side check: kicks deleted/revoked accounts out immediately across all devices
    const verifyAndSyncCloud = () => {
      void (async () => {
        const { account } = await verifySessionWithServer();
        if (!account) {
          router.replace("/auth");
          return;
        }
        setSession(account);
        setAuthChecked(true);
        await Promise.all([
          syncLearningStateFromCloud(account.email),
          syncTeacherOpsFromCloud(account.role === "teacher"),
          syncExercisesAndSubmissionsFromCloud(),
        ]);
      })();
    };
    verifyAndSyncCloud();

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        verifyAndSyncCloud();
      }
    };

    window.addEventListener(PROGRESS_EVENT_NAME, syncFromStore);
    window.addEventListener(AUTH_EVENT_NAME, syncFromStore);
    window.addEventListener("storage", syncFromStore);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener(PROGRESS_EVENT_NAME, syncFromStore);
      window.removeEventListener(AUTH_EVENT_NAME, syncFromStore);
      window.removeEventListener("storage", syncFromStore);
      document.removeEventListener("visibilitychange", onVisibility);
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
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    try {
      localStorage.setItem("chem_theme", next ? "dark" : "light");
      window.dispatchEvent(new CustomEvent("chem-theme-change"));
    } catch {
      // ignore storage errors
    }
    updateLearningState((prev) => ({ ...prev, dark: next }));
  };

  const handleNavigateTab = (nextTab: WorkspaceTab) => {
    setTab(nextTab);
    const navMap: Record<WorkspaceTab, string> = {
      journey: "home",
      roadmap: "roadmap",
      formula: "formula",
      knowledge: "theory",
      iupac: "iupac",
      exam: "exam",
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

  return (
    <div
      className={`relative min-h-screen font-notebook-body paper-grain transition-colors duration-300 ${
        dark
          ? "bg-[#0B1120] text-[#F1F5F9]"
          : "bg-[#F6F6F2] text-[#201F1B]"
      }`}
      style={
        dark
          ? undefined
          : {
              backgroundImage:
                "radial-gradient(circle at 60% 3%, rgba(227, 218, 196, 0.45) 0%, transparent 28%), radial-gradient(circle at 24% 30%, rgba(226, 234, 246, 0.35) 0%, transparent 26%)",
            }
      }
    >
      {/* Loose-Leaf Scrapbook Left Sidebar (Desktop) */}
      <NotebookSidebar
        activeTab={tab}
        activeNavId={activeNavId}
        onSelect={handleSidebarSelect}
        dark={dark}
        onToggleDark={toggleDark}
        userName={displayName}
        gradeGoal={gradeGoal}
        avatarUrl={avatarUrl}
        equippedFrame={equippedFrame}
        equippedTitle={equippedTitle}
      />

      {/* Right Main Workspace Column */}
      <div className="relative z-10 lg:pl-[278px] min-h-screen flex flex-col">
        {/* Topbar: Dedicated AIO Scrapbook Mobile Header (<lg) + Desktop Utility Topbar (lg+) */}
        <header
          className={`sticky top-0 z-20 px-3.5 sm:px-8 pt-3 pb-2.5 flex items-center justify-between gap-2 backdrop-blur-md lg:backdrop-blur-none transition-colors ${
            dark
              ? "bg-[#23211D]/90 lg:bg-transparent border-b border-[#3A3730]/60 lg:border-none"
              : "bg-[#F6F6F2]/92 lg:bg-transparent border-b border-[#E6E1D5]/70 lg:border-none"
          }`}
        >
          {/* Mobile Header: Prominent Custom Logo Left + Quick Actions & Avatar Ring Right */}
          <div className="lg:hidden w-full flex items-center justify-between gap-2">
            <Link href="/" className="flex items-center shrink-0">
              <img
                src="/images/sidebar/logo-ngang.png"
                alt="Lớp Hóa Thầy Huy"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Tra cứu nhanh Hóa học"
                title="Tra nhanh"
                className={`p-2 rounded-full border cursor-pointer ${
                  dark
                    ? "border-[#3E3A33] bg-[#2B2823] text-[#C8C2B6]"
                    : "border-[#E5DFD2] bg-white/90 text-[#5C574D] shadow-2xs"
                }`}
              >
                <Search className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={toggleDark}
                aria-label="Chuyển chế độ Sáng/Tối"
                title={dark ? "Chế độ Sáng" : "Học đêm (Dark Mode)"}
                className={`p-2 rounded-full border cursor-pointer ${
                  dark
                    ? "border-[#3E3A33] bg-[#2B2823] text-amber-300"
                    : "border-[#E5DFD2] bg-white/90 text-[#5C574D] shadow-2xs"
                }`}
              >
                {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => handleNavigateTab("rewards")}
                title="Cửa hàng Đổi quà Kim cương"
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#F7B299] text-[#5C2210] text-xs font-extrabold shadow-2xs shrink-0 cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 fill-current text-[#D94E28]" />
                <span>{streak}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigateTab("profile")}
                className="flex items-center gap-1.5 text-left cursor-pointer"
                title="Mở Hồ sơ cá nhân"
              >
                <StudentAvatarWithRing
                  avatarUrl={avatarUrl}
                  frameId={equippedFrame}
                  alt={displayName}
                  size="sm"
                />
                <span className="hidden xs:inline-block px-2 py-0.5 rounded-full bg-[#F7E8A8] text-[#7A5600] text-[10.5px] font-extrabold">
                  Lớp {gradeGoal}
                </span>
              </button>
            </div>
          </div>

          {/* Desktop Left Spacer */}
          <div className="hidden lg:block" />

          {/* Desktop Right Utility Chips */}
          <div className="hidden lg:flex items-center gap-2">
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
              <span>Tra nhanh</span>
              <kbd className="text-[10px] opacity-60 font-mono">Ctrl+K</kbd>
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
              className={`inline-flex p-2 rounded-full border ${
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
          className={`flex-1 w-full mx-auto px-3.5 sm:px-7 pt-2 pb-24 lg:pb-12 ${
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
          {tab === "iupac" && (
            <IupacAudioTab dark={dark} onGainXp={handleGainXp} />
          )}
          {tab === "exam" && (
            <ThptqgExamTab
              dark={dark}
              onGainXp={handleGainXp}
              onRecordMistake={handleRecordMistake}
            />
          )}
          {tab === "rewards" && (
            <RewardsShopTab
              dark={dark}
              diamonds={diamonds}
              streakShields={streakShields}
              ownedItems={ownedItems}
              avatarUrl={avatarUrl}
              equippedBg={equippedBg}
              equippedFrame={equippedFrame}
              equippedTitle={equippedTitle}
              initialCategory={shopInitialCat}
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
              avatarUrl={avatarUrl}
              equippedBg={equippedBg}
              equippedFrame={equippedFrame}
              equippedTitle={equippedTitle}
              onOpenRewardsShop={() => {
                setShopInitialCat("frame");
                handleNavigateTab("rewards");
              }}
            />
          )}
        </main>
      </div>

      {/* Mobile Sticky Bottom Tab Bar with Enlarged Borderless Icons & 3D Spring Press */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className={`lg:hidden fixed bottom-0 inset-x-0 z-30 border-t px-1.5 pt-2 pb-[max(0.55rem,env(safe-area-inset-bottom))] flex items-end justify-around backdrop-blur-xl shadow-[0_-8px_26px_-10px_rgba(32,31,27,0.16)] ${
          dark
            ? "bg-[#23211D]/96 border-[#3A3730]"
            : "bg-[#F4F1E8]/96 border-[#E5DEC9]"
        }`}
        style={{ perspective: "600px" }}
      >
        {MOBILE_TABS.map((item) => {
          const active = tab === item.id && !mobileMenuOpen;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavigateTab(item.id);
              }}
              whileTap={{ scale: 0.86, rotateX: 20, rotateY: -12, y: 2 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              style={{ transformStyle: "preserve-3d" }}
              className={`relative flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-2xl text-[11.5px] font-extrabold transition-colors cursor-pointer ${
                active
                  ? dark
                    ? "bg-[#353129] border border-[#4A4439] text-[#FAF7F0] shadow-sm"
                    : "bg-[#EAE4D4] border border-[#DDD5C2] text-[#1E1D19] shadow-sm"
                  : dark
                  ? "text-[#A9A396]"
                  : "text-[#5C574D]"
              }`}
            >
              <motion.img
                src={item.icon}
                alt={item.label}
                animate={
                  active
                    ? { scale: 1.15, y: -3, rotateY: [0, 14, -14, 0] }
                    : { scale: 1, y: 0, rotateY: 0 }
                }
                transition={{
                  scale: { type: "spring", stiffness: 360, damping: 16 },
                  y: { type: "spring", stiffness: 360, damping: 16 },
                  rotateY: { duration: 0.65, ease: "easeInOut" },
                }}
                className="w-9 h-9 object-contain drop-shadow-[0_4px_6px_rgba(32,31,27,0.16)]"
              />
              <span className="leading-none">{item.label}</span>
            </motion.button>
          );
        })}

        {/* Full Modules Drawer Trigger ("Menu") with 3D Spring Press */}
        <motion.button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          whileTap={{ scale: 0.86, rotateX: 20, rotateY: 12, y: 2 }}
          transition={{ type: "spring", stiffness: 420, damping: 18 }}
          className={`relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl text-[11.5px] font-extrabold transition-colors cursor-pointer ${
            mobileMenuOpen ||
            !MOBILE_TABS.some((t) => t.id === tab)
              ? dark
                ? "bg-[#353129] border border-[#4A4439] text-amber-300 shadow-sm"
                : "bg-[#EAE4D4] border border-[#DDD5C2] text-[#1E1D19] shadow-sm"
              : dark
              ? "text-[#A9A396]"
              : "text-[#5C574D]"
          }`}
        >
          <span className="w-9 h-9 flex items-center justify-center">
            {mobileMenuOpen ? (
              <X className="w-6 h-6 stroke-[2.5]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[2.5]" />
            )}
          </span>
          <span className="leading-none">Menu</span>
        </motion.button>
      </nav>

      {/* Mobile Full-Modules Bottom Sheet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className={`relative z-10 rounded-t-[28px] border-t max-h-[84vh] flex flex-col overflow-hidden shadow-2xl ${
                dark
                  ? "bg-[#23211D] border-[#3E3A33] text-[#F4F1EA]"
                  : "bg-[#FAF8F3] border-[#E5DFD2] text-[#201F1B]"
              }`}
            >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <span className="w-11 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            </div>

            {/* Header with Student Summary */}
            <div className="px-5 py-3 flex items-center justify-between gap-3 border-b border-[#E5DFD2]/70 dark:border-[#3E3A33] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <StudentAvatarWithRing
                  avatarUrl={avatarUrl}
                  frameId={equippedFrame}
                  alt={displayName}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="font-notebook-display text-base font-extrabold truncate">
                    {displayName}
                  </div>
                  <div className="text-[11px] font-bold text-[#6B675E] dark:text-[#A9A396] flex items-center gap-2 mt-0.5">
                    <span>Hóa lớp {gradeGoal}</span>
                    <span>•</span>
                    <span>⚡ {xp} XP</span>
                    <span>•</span>
                    <span>💎 {diamonds}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="p-2 rounded-full bg-slate-200/70 dark:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 2-Column Chunky Notebook Grid of Modules */}
            <div className="overflow-y-auto p-4 pb-8 grid grid-cols-2 gap-3 font-notebook-body">
              {MOBILE_ALL_MODULES.map((m) => {
                const isActive = tab === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      handleNavigateTab(m.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-[22px] border-2 text-left transition-all cursor-pointer active:translate-y-0.5 ${
                      isActive
                        ? dark
                          ? "bg-[#1B2845] border-sky-400/70 shadow-[0_3px_0_rgba(56,189,248,0.2)]"
                          : "bg-[#EFF6FF] border-[#2563EB] shadow-[0_3px_0_rgba(37,99,235,0.2)]"
                        : dark
                        ? "bg-[#111A2E] border-[#243659] shadow-[0_3px_0_rgba(0,0,0,0.3)]"
                        : "bg-[#FFFDF8] border-[#E4DCCB] shadow-[0_3px_0_rgba(32,31,27,0.08)]"
                    }`}
                  >
                    <img
                      src={m.icon}
                      alt={m.label}
                      className="w-11 h-11 object-contain shrink-0 drop-shadow-[0_3px_4px_rgba(32,31,27,0.12)]"
                    />
                    <div className="min-w-0">
                      <div className="font-notebook-display text-[14.5px] sm:text-[15.5px] font-extrabold leading-tight truncate">
                        {m.label}
                      </div>
                      <div className="text-[11.5px] sm:text-[12px] font-bold text-[#5C574D] dark:text-[#94A3B8] truncate mt-0.5">
                        {m.desc}
                      </div>
                    </div>
                  </button>
                );
              })}

              {session?.role === "teacher" && (
                <Link
                  href="/dashboard/teacher"
                  onClick={() => setMobileMenuOpen(false)}
                  className="col-span-2 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#2563EB] text-white text-[14px] font-extrabold shadow-[0_3px_0_#1E40AF]"
                >
                  <span>Chuyển sang Cổng Quản lý Giáo viên →</span>
                </Link>
              )}

              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`col-span-2 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl border-2 text-[13.5px] font-extrabold ${
                  dark
                    ? "bg-[#111A2E] border-[#243659] text-[#CBD5E1]"
                    : "bg-[#FFFDF8] border-[#E4DCCB] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.06)]"
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Về trang giới thiệu Lớp Hóa Thầy Huy</span>
              </Link>
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
