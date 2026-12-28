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

const DEFAULT_EXERCISE_SETS: Record<string, LessonExerciseSet> = {
  ...EXERCISES_GRADE10_C1_C2,
  ...EXERCISES_GRADE10_C3,
};

export function loadAllCustomExerciseSets(): Record<string, LessonExerciseSet> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_EXERCISES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, LessonExerciseSet>) : {};
  } catch {
    return {};
  }
}

export function saveExerciseSetForLesson(set: LessonExerciseSet) {
  if (typeof window === "undefined") return;
  try {
    const all = loadAllCustomExerciseSets();
    all[set.lessonId] = {
      ...set,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(CUSTOM_EXERCISES_KEY, JSON.stringify(all));
    window.dispatchEvent(new CustomEvent(EXERCISES_EVENT, { detail: all }));
    void saveSharedState("custom_exercises", all);
  } catch {
    // ignore
  }
}

export async function syncExercisesAndSubmissionsFromCloud(): Promise<{
  exercises: Record<string, LessonExerciseSet> | null;
  submissions: StudentSubmission[] | null;
}> {
  if (typeof window === "undefined") {
    return { exercises: null, submissions: null };
  }
  const [cloudExercises, cloudSubmissions] = await Promise.all([
    fetchSharedState<Record<string, LessonExerciseSet>>("custom_exercises"),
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

export function getExerciseSetForLesson(lessonId: string): LessonExerciseSet {
  const custom = loadAllCustomExerciseSets()[lessonId];
  if (custom) return custom;
  if (DEFAULT_EXERCISE_SETS[lessonId]) return DEFAULT_EXERCISE_SETS[lessonId];

  const detail = getLessonDetailById(lessonId);
  return {
    lessonId,
    title: `Bài tập ${detail.title}`,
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
  };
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
