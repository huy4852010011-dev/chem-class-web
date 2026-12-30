import { getLessonDetailById } from "@/data/lesson-details";
import { EXERCISES_GRADE10_C1_C2 } from "@/data/exercises-grade10-c1-c2";
import { EXERCISES_GRADE10_C3 } from "@/data/exercises-grade10-c3";
import {
  fetchSharedState,
  saveSharedState,
  submitExerciseToCloud,
} from "./supabase-cloud";

export interface McqQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation?: string;
}

export interface TrueFalseStatement {
  key: "a" | "b" | "c" | "d";
  text: string;
  isTrue: boolean;
}

export interface TrueFalseQuestion {
  id: string;
  prompt: string;
  statements: TrueFalseStatement[];
  explanation?: string;
}

export interface ShortAnswerQuestion {
  id: string;
  question: string;
  correctAnswer: string;
  unit?: string;
  explanation?: string;
}

export interface EssayQuestion {
  id: string;
  question: string;
  maxPoints: number;
  rubric?: string;
}

export interface LessonExerciseSet {
  lessonId: string;
  /** Unique ID for each mini exercise pack inside a lesson (e.g., "pack-1", "pack-1735...") */
  packId?: string;
  /** 1-based display order inside the lesson */
  packIndex?: number;
  title: string;
  updatedAt: string;
  mcq: McqQuestion[];
  trueFalse: TrueFalseQuestion[];
  shortAnswer: ShortAnswerQuestion[];
  essay: EssayQuestion[];
}

export interface StudentSubmission {
  id: string;
  lessonId: string;
  lessonTitle: string;
  /** Optional mini-pack identifier & label */
  packId?: string;
  packTitle?: string;
  studentName: string;
  studentEmail: string;
  assignedGrade: 10 | 11 | 12;
  submittedAt: string;
  autoScore: number;
  autoMaxScore: number;
  mcqAnswers: Record<string, number>;
  tfAnswers: Record<string, Record<string, boolean>>;
  shortAnswers: Record<string, string>;
  essayAnswers: Record<string, string>;
  essayImages: Record<string, string>;
  teacherEssayScore?: number;
  teacherFeedback?: string;
  gradedAt?: string;
}

export const CUSTOM_EXERCISES_KEY = "bloomistry_custom_exercises_v1";
export const SUBMISSIONS_KEY = "bloomistry_submissions_v1";
export const EXERCISES_EVENT = "bloomistry:exercises-updated";
export const SUBMISSIONS_EVENT = "bloomistry:submissions-updated";

export const DEFAULT_PACK_ID = "pack-1";

const DEFAULT_EXERCISE_SETS: Record<string, LessonExerciseSet> = {
  ...EXERCISES_GRADE10_C1_C2,
  ...EXERCISES_GRADE10_C3,
};

type RawStoredExercisesMap = Record<
  string,
  LessonExerciseSet | LessonExerciseSet[]
>;

function normalizePack(
  set: LessonExerciseSet,
  lessonId: string,
  idx: number
): LessonExerciseSet {
  return {
    ...set,
    lessonId,
    packId: set.packId || (idx === 0 ? DEFAULT_PACK_ID : `pack-${idx + 1}`),
    packIndex: idx + 1,
    mcq: Array.isArray(set.mcq) ? set.mcq : [],
    trueFalse: Array.isArray(set.trueFalse) ? set.trueFalse : [],
    shortAnswer: Array.isArray(set.shortAnswer) ? set.shortAnswer : [],
    essay: Array.isArray(set.essay) ? set.essay : [],
  };
}

function buildDefaultPackForLesson(lessonId: string): LessonExerciseSet {
  if (DEFAULT_EXERCISE_SETS[lessonId]) {
    return normalizePack(
      {
        ...DEFAULT_EXERCISE_SETS[lessonId],
        packId: DEFAULT_PACK_ID,
        packIndex: 1,
      },
      lessonId,
      0
    );
  }

  const detail = getLessonDetailById(lessonId);
  return normalizePack(
    {
      lessonId,
      packId: DEFAULT_PACK_ID,
      packIndex: 1,
      title: `Bài tập 1: ${detail.title}`,
      updatedAt: new Date().toISOString(),
      mcq: detail.onlineExercises.map((q) => ({
        id: q.id,
        question: q.question,
        options: [
          q.options[0] || "A",
          q.options[1] || "B",
          q.options[2] || "C",
          q.options[3] || "D",
        ],
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
      trueFalse: [
        {
          id: `${lessonId}-tf-1`,
          prompt: `Xét các nhận định liên quan đến bài "${detail.title}":`,
          statements: [
            {
              key: "a",
              text: "Cần nắm vững bản chất hiện tượng và công thức cốt lõi của bài học.",
              isTrue: true,
            },
            {
              key: "b",
              text: "Có thể bỏ qua việc kiểm tra đơn vị và điều kiện phản ứng.",
              isTrue: false,
            },
            {
              key: "c",
              text: "Luyện tập đều cả 4 dạng câu hỏi giúp đạt điểm cao đề THPTQG 2025+.",
              isTrue: true,
            },
            {
              key: "d",
              text: "Không cần xem lại giải thích các câu làm sai.",
              isTrue: false,
            },
          ],
          explanation:
            "Thầy Huy có thể tải file Word (.docx) đề thật ở trang Giáo viên để tự động thay thế bộ câu hỏi này.",
        },
      ],
      shortAnswer: [
        {
          id: `${lessonId}-sa-1`,
          question:
            "Nhập số lượng dạng câu hỏi trong đề luyện tập chuẩn mới của Lớp Hóa Thầy Huy (gồm Trắc nghiệm, Đúng/Sai, Trả lời ngắn, Tự luận):",
          correctAnswer: "4",
          unit: "dạng",
          explanation: "Đề gồm 4 dạng đầy đủ để ôn chắc cả lý thuyết lẫn tự luận.",
        },
      ],
      essay: [
        {
          id: `${lessonId}-es-1`,
          question: `Em hãy tóm tắt ngắn gọn 3 ý trọng tâm nhất của bài "${detail.title}" và ghi lại 1 câu hỏi muốn hỏi thầy Huy trong buổi học tới.`,
          maxPoints: 2,
          rubric: "Trình bày rõ ràng, đúng thuật ngữ Hóa học GDPT 2018.",
        },
      ],
    },
    lessonId,
    0
  );
}

function loadRawCustomExercisesMap(): RawStoredExercisesMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_EXERCISES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as RawStoredExercisesMap)
      : {};
  } catch {
    return {};
  }
}

function persistRawCustomExercisesMap(map: RawStoredExercisesMap) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CUSTOM_EXERCISES_KEY, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent(EXERCISES_EVENT, { detail: map }));
    void saveSharedState("custom_exercises", map);
  } catch {
    // ignore
  }
}

export function loadAllCustomExercisePacks(): Record<string, LessonExerciseSet[]> {
  const raw = loadRawCustomExercisesMap();
  const out: Record<string, LessonExerciseSet[]> = {};
  for (const [lessonId, value] of Object.entries(raw)) {
    if (Array.isArray(value)) {
      out[lessonId] = value.map((item, idx) => normalizePack(item, lessonId, idx));
    } else if (value && typeof value === "object") {
      out[lessonId] = [normalizePack(value, lessonId, 0)];
    }
  }
  return out;
}

/** Legacy helper preserved for backward compatibility */
export function loadAllCustomExerciseSets(): Record<string, LessonExerciseSet> {
  const packs = loadAllCustomExercisePacks();
  const out: Record<string, LessonExerciseSet> = {};
  for (const [lessonId, list] of Object.entries(packs)) {
    if (list[0]) out[lessonId] = list[0];
  }
  return out;
}

/**
 * Returns ALL small exercise packs (Bài tập 1, Bài tập 2, ...) for a lesson.
 * Always returns at least 1 pack.
 */
export function getExercisePacksForLesson(lessonId: string): LessonExerciseSet[] {
  const custom = loadAllCustomExercisePacks()[lessonId];
  if (custom && custom.length > 0) {
    return custom.map((p, idx) => normalizePack(p, lessonId, idx));
  }
  return [buildDefaultPackForLesson(lessonId)];
}

export function getExercisePackById(
  lessonId: string,
  packId?: string | null
): LessonExerciseSet {
  const packs = getExercisePacksForLesson(lessonId);
  if (!packId) return packs[0];
  return packs.find((p) => p.packId === packId) || packs[0];
}

/**
 * Saves (inserts or updates) a specific mini exercise pack inside a lesson
 * and syncs to Supabase Cloud (`custom_exercises`).
 */
export function saveExercisePackForLesson(
  pack: LessonExerciseSet
): LessonExerciseSet[] {
  const lessonId = pack.lessonId;
  const targetPackId = pack.packId || DEFAULT_PACK_ID;
  const currentPacks = getExercisePacksForLesson(lessonId);
  const existsIdx = currentPacks.findIndex((p) => p.packId === targetPackId);

  const updatedPack: LessonExerciseSet = {
    ...pack,
    lessonId,
    packId: targetPackId,
    updatedAt: new Date().toISOString(),
  };

  let nextPacks: LessonExerciseSet[];
  if (existsIdx >= 0) {
    nextPacks = [...currentPacks];
    nextPacks[existsIdx] = updatedPack;
  } else {
    nextPacks = [...currentPacks, updatedPack];
  }
  nextPacks = nextPacks.map((p, idx) => normalizePack(p, lessonId, idx));

  const raw = loadRawCustomExercisesMap();
  raw[lessonId] = nextPacks;
  persistRawCustomExercisesMap(raw);
  return nextPacks;
}

/**
 * Creates a new blank mini exercise pack (Bài tập 2, Bài tập 3, ...) in a lesson.
 */
export function createNewExercisePackForLesson(
  lessonId: string,
  customTitle?: string
): { pack: LessonExerciseSet; packs: LessonExerciseSet[] } {
  const currentPacks = getExercisePacksForLesson(lessonId);
  const nextNum = currentPacks.length + 1;
  const newPack: LessonExerciseSet = {
    lessonId,
    packId: `pack-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    packIndex: nextNum,
    title: (customTitle || "").trim() || `Bài tập ${nextNum}`,
    updatedAt: new Date().toISOString(),
    mcq: [],
    trueFalse: [],
    shortAnswer: [],
    essay: [],
  };
  const packs = saveExercisePackForLesson(newPack);
  const saved = packs.find((p) => p.packId === newPack.packId) || newPack;
  return { pack: saved, packs };
}

/**
 * Deletes a mini exercise pack from a lesson.
 * Keeps at least 1 pack (if deleting the last pack, falls back to the default starter pack).
 */
export function deleteExercisePackForLesson(
  lessonId: string,
  packId: string
): LessonExerciseSet[] {
  const currentPacks = getExercisePacksForLesson(lessonId);
  const remaining = currentPacks.filter((p) => p.packId !== packId);
  const raw = loadRawCustomExercisesMap();

  if (remaining.length === 0) {
    delete raw[lessonId];
    persistRawCustomExercisesMap(raw);
    return [buildDefaultPackForLesson(lessonId)];
  }

  const normalized = remaining.map((p, idx) => normalizePack(p, lessonId, idx));
  raw[lessonId] = normalized;
  persistRawCustomExercisesMap(raw);
  return normalized;
}

/** Legacy single-set saver (updates pack 1 or matching packId) */
export function saveExerciseSetForLesson(set: LessonExerciseSet) {
  saveExercisePackForLesson(set);
}

/** Legacy single-set getter (returns pack 1) */
export function getExerciseSetForLesson(lessonId: string): LessonExerciseSet {
  return getExercisePacksForLesson(lessonId)[0];
}

export async function syncExercisesAndSubmissionsFromCloud(): Promise<{
  exercises: RawStoredExercisesMap | null;
  submissions: StudentSubmission[] | null;
}> {
  if (typeof window === "undefined") {
    return { exercises: null, submissions: null };
  }
  const [cloudExercises, cloudSubmissions] = await Promise.all([
    fetchSharedState<RawStoredExercisesMap>("custom_exercises"),
    fetchSharedState<StudentSubmission[]>("submissions"),
  ]);

  if (cloudExercises && typeof cloudExercises === "object") {
    try {
      window.localStorage.setItem(
        CUSTOM_EXERCISES_KEY,
        JSON.stringify(cloudExercises)
      );
      window.dispatchEvent(
        new CustomEvent(EXERCISES_EVENT, { detail: cloudExercises })
      );
    } catch {
      // ignore
    }
  }

  if (Array.isArray(cloudSubmissions)) {
    try {
      window.localStorage.setItem(
        SUBMISSIONS_KEY,
        JSON.stringify(cloudSubmissions)
      );
      window.dispatchEvent(
        new CustomEvent(SUBMISSIONS_EVENT, { detail: cloudSubmissions })
      );
    } catch {
      // ignore
    }
  }

  return { exercises: cloudExercises, submissions: cloudSubmissions };
}

export function loadAllSubmissions(): StudentSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StudentSubmission[]) : [];
  } catch {
    return [];
  }
}

export function saveStudentSubmission(
  submission: Omit<StudentSubmission, "id" | "submittedAt">
): StudentSubmission {
  const created: StudentSubmission = {
    ...submission,
    packId: submission.packId || DEFAULT_PACK_ID,
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    submittedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      const list = loadAllSubmissions();
      const next = [created, ...list];
      window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(SUBMISSIONS_EVENT, { detail: next }));
      void submitExerciseToCloud(created as unknown as Record<string, unknown>);
    } catch {
      // ignore
    }
  }
  return created;
}

export function gradeStudentSubmission(
  submissionId: string,
  teacherEssayScore: number,
  teacherFeedback: string
): StudentSubmission[] {
  const list = loadAllSubmissions();
  const next = list.map((s) =>
    s.id === submissionId
      ? {
          ...s,
          teacherEssayScore,
          teacherFeedback: teacherFeedback.trim(),
          gradedAt: new Date().toISOString(),
        }
      : s
  );
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(SUBMISSIONS_EVENT, { detail: next }));
      void saveSharedState("submissions", next);
    } catch {
      // ignore
    }
  }
  return next;
}

export function deleteStudentSubmission(submissionId: string): StudentSubmission[] {
  const list = loadAllSubmissions();
  const next = list.filter((s) => s.id !== submissionId);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(SUBMISSIONS_EVENT, { detail: next }));
      void saveSharedState("submissions", next);
    } catch {
      // ignore
    }
  }
  return next;
}
