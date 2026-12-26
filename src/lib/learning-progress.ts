import type { MistakeEntry } from "@/components/aio/MistakesAndAiTab";
import { getActiveSession } from "./auth-accounts";
import {
  fetchCloudProgress,
  isSupabaseConfigured,
  saveCloudProgress,
} from "./supabase-cloud";

export const LEARNING_STATE_PREFIX = "bloomistry_learning_state_v2";
export const PROGRESS_EVENT_NAME = "bloomistry:progress-updated";

export interface LessonQuizResult {
  score: number;
  total: number;
  answers: Record<string, number>;
  completedAt: string;
}

export interface LearningState {
  doneLessonIds: string[];
  quizResults: Record<string, LessonQuizResult>;
  activeStageId: string;
  selectedChapterByStage: Record<string, number>;
  dailyMinutes: number;
  celebratedStages: string[];
  xp: number;
  diamonds: number;
  streak: number;
  streakShields: number;
  ownedItems: string[];
  equippedBg: string;
  equippedFrame: string;
  equippedTitle: string;
  avatarUrl: string;
  lastCheckInDate: string | null;
  checkInDates: string[];
  dailyMissionDate: string | null;
  dailyMissionIds: string[];
  doneTaskIds: string[];
  mistakes: MistakeEntry[];
  gradeGoal: 10 | 11 | 12;
  dark: boolean;
}

export function getTodayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatLocalIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getCurrentWeekDates(): { label: string; iso: string; dayNum: number }[] {
  const labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const now = new Date();
  const mondayOffset = now.getDay() === 0 ? -6 : 1 - now.getDay();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);
  return labels.map((label, i) => {
    const dt = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    return { label, iso: formatLocalIsoDate(dt), dayNum: dt.getDate() };
  });
}

export function computeRealStreak(checkInDates: string[]): number {
  const set = new Set(checkInDates);
  if (set.size === 0) return 0;
  const now = new Date();
  const todayIso = formatLocalIsoDate(now);
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterdayIso = formatLocalIsoDate(yesterday);

  // Streak is active if studied today OR yesterday
  let cursor: Date | null = null;
  if (set.has(todayIso)) {
    cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  } else if (set.has(yesterdayIso)) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let count = 0;
  while (cursor && set.has(formatLocalIsoDate(cursor))) {
    count += 1;
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - 1);
  }
  return count;
}

function gradeToStageId(grade: 10 | 11 | 12): string {
  return grade === 10 ? "l10" : grade === 11 ? "l11" : "l12";
}

function getStorageKeyForEmail(email?: string | null): string {
  if (!email) return `${LEARNING_STATE_PREFIX}:guest`;
  return `${LEARNING_STATE_PREFIX}:${email.trim().toLowerCase()}`;
}

export function getDefaultLearningState(grade: 10 | 11 | 12 = 10): LearningState {
  const stageId = gradeToStageId(grade);
  return {
    doneLessonIds: [],
    quizResults: {},
    activeStageId: stageId,
    selectedChapterByStage: { l10: 1, l11: 1, l12: 1, "8plus": 1, "9plus": 1 },
    dailyMinutes: 45,
    celebratedStages: [],
    xp: 0,
    diamonds: 120,
    streak: 0,
    streakShields: 1,
    ownedItems: ["bg-paper", "frame-classic", "title-default"],
    equippedBg: "bg-paper",
    equippedFrame: "frame-classic",
    equippedTitle: "title-default",
    avatarUrl: "/images/sidebar/avatar.png",
    lastCheckInDate: null,
    checkInDates: [],
    dailyMissionDate: null,
    dailyMissionIds: [],
    doneTaskIds: [],
    mistakes: [],
    gradeGoal: grade,
    dark: false,
  };
}

export function loadLearningStateForEmail(
  email?: string | null,
  assignedGrade: 10 | 11 | 12 = 10
): LearningState {
  const defaults = getDefaultLearningState(assignedGrade);
  if (typeof window === "undefined") return defaults;

  const key = getStorageKeyForEmail(email);
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw) as Partial<LearningState>;
    const checkInDates = Array.isArray(parsed.checkInDates)
      ? parsed.checkInDates
      : parsed.lastCheckInDate
      ? [parsed.lastCheckInDate]
      : [];
    return {
      ...defaults,
      ...parsed,
      checkInDates,
      streak: computeRealStreak(checkInDates),
      diamonds:
        typeof parsed.diamonds === "number" ? parsed.diamonds : defaults.diamonds,
      streakShields:
        typeof parsed.streakShields === "number"
          ? parsed.streakShields
          : defaults.streakShields,
      ownedItems: Array.isArray(parsed.ownedItems)
        ? parsed.ownedItems
        : defaults.ownedItems,
      equippedBg: parsed.equippedBg || defaults.equippedBg,
      equippedFrame: parsed.equippedFrame || defaults.equippedFrame,
      equippedTitle: parsed.equippedTitle || defaults.equippedTitle,
      avatarUrl: parsed.avatarUrl || defaults.avatarUrl,
      doneLessonIds: Array.isArray(parsed.doneLessonIds)
        ? parsed.doneLessonIds
        : defaults.doneLessonIds,
      quizResults:
        parsed.quizResults && typeof parsed.quizResults === "object"
          ? parsed.quizResults
          : {},
      selectedChapterByStage: {
        ...defaults.selectedChapterByStage,
        ...(parsed.selectedChapterByStage || {}),
      },
      celebratedStages: Array.isArray(parsed.celebratedStages)
        ? parsed.celebratedStages
        : [],
      dailyMissionIds: Array.isArray(parsed.dailyMissionIds)
        ? parsed.dailyMissionIds
        : [],
      doneTaskIds: Array.isArray(parsed.doneTaskIds) ? parsed.doneTaskIds : [],
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
    };
  } catch {
    return defaults;
  }
}

export function loadLearningState(): LearningState {
  const session = getActiveSession();
  return loadLearningStateForEmail(
    session?.email || null,
    session?.assignedGrade || 10
  );
}

let cloudSaveTimer: number | null = null;

export async function syncLearningStateFromCloud(
  email?: string | null
): Promise<LearningState | null> {
  if (typeof window === "undefined" || !isSupabaseConfigured()) return null;
  const session = getActiveSession();
  const targetEmail = (email || session?.email || "").trim().toLowerCase();
  if (!targetEmail) return null;

  const cloud = await fetchCloudProgress<Partial<LearningState>>(targetEmail);
  if (!cloud) return null;

  const local = loadLearningStateForEmail(
    targetEmail,
    session?.assignedGrade || 10
  );
  const mergedDates = Array.from(
    new Set([...(local.checkInDates || []), ...(cloud.checkInDates || [])])
  );
  const mergedDone = Array.from(
    new Set([...(local.doneLessonIds || []), ...(cloud.doneLessonIds || [])])
  );
  const mergedOwned = Array.from(
    new Set([...(local.ownedItems || []), ...(cloud.ownedItems || [])])
  );

  const merged: LearningState = {
    ...local,
    ...cloud,
    doneLessonIds: mergedDone,
    checkInDates: mergedDates,
    streak: computeRealStreak(mergedDates),
    xp: Math.max(local.xp, typeof cloud.xp === "number" ? cloud.xp : 0),
    diamonds: Math.max(
      local.diamonds,
      typeof cloud.diamonds === "number" ? cloud.diamonds : local.diamonds
    ),
    ownedItems: mergedOwned,
    quizResults: { ...local.quizResults, ...(cloud.quizResults || {}) },
  };

  try {
    const key = getStorageKeyForEmail(targetEmail);
    window.localStorage.setItem(key, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT_NAME, { detail: merged }));
  } catch {
    // ignore
  }
  return merged;
}

export function updateLearningState(
  updater: (prev: LearningState) => LearningState
): LearningState {
  const session = getActiveSession();
  const key = getStorageKeyForEmail(session?.email || null);
  const prev = loadLearningState();
  const next = updater(prev);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(PROGRESS_EVENT_NAME, { detail: next }));
    } catch {
      // ignore quota errors
    }
    if (session?.email && isSupabaseConfigured()) {
      const targetEmail = session.email;
      if (cloudSaveTimer) window.clearTimeout(cloudSaveTimer);
      cloudSaveTimer = window.setTimeout(() => {
        void saveCloudProgress(targetEmail, next);
      }, 600);
    }
  }
  return next;
}

function applyTodayCheckIn(prev: LearningState, bonusXp = 0): LearningState {
  const today = getTodayIsoDate();
  const already = prev.checkInDates.includes(today);
  const nextDates = already ? prev.checkInDates : [...prev.checkInDates, today];
  return {
    ...prev,
    lastCheckInDate: today,
    checkInDates: nextDates,
    streak: computeRealStreak(nextDates),
    xp: already ? prev.xp : prev.xp + bonusXp,
    diamonds: already ? prev.diamonds : prev.diamonds + 15,
  };
}

export function checkInTodayManual(bonusXp = 15): {
  state: LearningState;
  newlyCheckedIn: boolean;
} {
  let newlyCheckedIn = false;
  const today = getTodayIsoDate();
  const state = updateLearningState((prev) => {
    if (prev.checkInDates.includes(today)) return prev;
    newlyCheckedIn = true;
    return applyTodayCheckIn(prev, bonusXp);
  });
  return { state, newlyCheckedIn };
}

export function markLessonCompleted(
  lessonId: string,
  xpBonus = 30
): { state: LearningState; newlyCompleted: boolean } {
  let newlyCompleted = false;
  const state = updateLearningState((prev) => {
    const withCheckIn = applyTodayCheckIn(prev, 15);
    if (withCheckIn.doneLessonIds.includes(lessonId)) {
      return withCheckIn;
    }
    newlyCompleted = true;
    return {
      ...withCheckIn,
      doneLessonIds: [...withCheckIn.doneLessonIds, lessonId],
      xp: withCheckIn.xp + xpBonus,
      diamonds: withCheckIn.diamonds + 25,
    };
  });
  return { state, newlyCompleted };
}

export function toggleLessonCompleted(
  lessonId: string,
  xpBonus = 20
): { state: LearningState; isNowDone: boolean } {
  let isNowDone = false;
  const state = updateLearningState((prev) => {
    if (prev.doneLessonIds.includes(lessonId)) {
      isNowDone = false;
      return {
        ...prev,
        doneLessonIds: prev.doneLessonIds.filter((id) => id !== lessonId),
      };
    }
    isNowDone = true;
    return {
      ...prev,
      doneLessonIds: [...prev.doneLessonIds, lessonId],
      xp: prev.xp + xpBonus,
    };
  });
  return { state, isNowDone };
}

export function getTodayDailyMissions(state: LearningState): string[] {
  const today = getTodayIsoDate();
  if (state.dailyMissionDate !== today) return [];
  return state.dailyMissionIds || [];
}

export function completeDailyMission(
  missionId: string,
  xpBonus = 15
): { state: LearningState; newlyDone: boolean } {
  const today = getTodayIsoDate();
  let newlyDone = false;
  const state = updateLearningState((prev) => {
    const withCheckIn = applyTodayCheckIn(prev, 15);
    const currentList =
      withCheckIn.dailyMissionDate === today
        ? withCheckIn.dailyMissionIds || []
        : [];
    if (currentList.includes(missionId)) {
      return withCheckIn;
    }
    newlyDone = true;
    return {
      ...withCheckIn,
      dailyMissionDate: today,
      dailyMissionIds: [...currentList, missionId],
      xp: withCheckIn.xp + xpBonus,
      diamonds: withCheckIn.diamonds + 10,
    };
  });
  return { state, newlyDone };
}

export function saveLessonQuizResult(
  lessonId: string,
  score: number,
  total: number,
  answers: Record<string, number>
): { state: LearningState; passed: boolean; newlyCompleted: boolean } {
  const passed = total > 0 && score >= Math.ceil(total * 0.6);
  let newlyCompleted = false;

  const state = updateLearningState((prev) => {
    const withCheckIn = applyTodayCheckIn(prev, 15);
    const alreadyDone = withCheckIn.doneLessonIds.includes(lessonId);
    const shouldComplete = passed && !alreadyDone;
    if (shouldComplete) newlyCompleted = true;

    return {
      ...withCheckIn,
      quizResults: {
        ...withCheckIn.quizResults,
        [lessonId]: {
          score,
          total,
          answers,
          completedAt: new Date().toISOString(),
        },
      },
      doneLessonIds: shouldComplete
        ? [...withCheckIn.doneLessonIds, lessonId]
        : withCheckIn.doneLessonIds,
      xp: shouldComplete ? withCheckIn.xp + 30 : withCheckIn.xp,
      diamonds: shouldComplete ? withCheckIn.diamonds + 25 : withCheckIn.diamonds,
    };
  });

  return { state, passed, newlyCompleted };
}

export function addDiamonds(amount: number): LearningState {
  return updateLearningState((prev) => ({
    ...prev,
    diamonds: Math.max(0, prev.diamonds + amount),
  }));
}

export function purchaseShopItem(
  itemId: string,
  price: number
): { ok: true; state: LearningState } | { ok: false; error: string } {
  const current = loadLearningState();
  if (current.ownedItems.includes(itemId)) {
    return { ok: true, state: current };
  }
  if (current.diamonds < price) {
    return {
      ok: false,
      error: `Em cần thêm ${price - current.diamonds} 💎 Kim cương nữa để đổi món này!`,
    };
  }
  const state = updateLearningState((prev) => ({
    ...prev,
    diamonds: prev.diamonds - price,
    ownedItems: [...prev.ownedItems, itemId],
  }));
  return { ok: true, state };
}

export function equipShopItem(
  slot: "bg" | "frame" | "title",
  itemId: string
): LearningState {
  return updateLearningState((prev) => {
    if (slot === "bg") return { ...prev, equippedBg: itemId };
    if (slot === "frame") return { ...prev, equippedFrame: itemId };
    return { ...prev, equippedTitle: itemId };
  });
}

export function buyStreakShield(
  price = 40
): { ok: true; state: LearningState } | { ok: false; error: string } {
  const current = loadLearningState();
  if (current.diamonds < price) {
    return {
      ok: false,
      error: `Cần ${price} 💎 để mua Khiên bảo vệ chuỗi lửa.`,
    };
  }
  const state = updateLearningState((prev) => ({
    ...prev,
    diamonds: prev.diamonds - price,
    streakShields: prev.streakShields + 1,
  }));
  return { ok: true, state };
}

export function setStudentAvatar(avatarUrl: string): LearningState {
  return updateLearningState((prev) => ({
    ...prev,
    avatarUrl: avatarUrl || "/images/sidebar/avatar.png",
  }));
}
