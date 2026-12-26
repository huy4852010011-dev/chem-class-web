import { getLessonDetailById } from "@/data/lesson-details";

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
  "l10-c1-1": {
    lessonId: "l10-c1-1",
    title: "Bài tập Bài 1: Thành phần của nguyên tử",
    updatedAt: "2026-01-10",
    mcq: [
      {
        id: "mcq-1",
        question: "Thành phần cấu tạo của hạt nhân nguyên tử gồm các loại hạt nào?",
        options: [
          "Proton và electron",
          "Proton và neutron",
          "Neutron và electron",
          "Proton, neutron và electron",
        ],
        correctIndex: 1,
        explanation:
          "Hạt nhân nằm ở tâm nguyên tử gồm proton (điện tích +1) và neutron (không mang điện). Electron nằm ở lớp vỏ.",
      },
      {
        id: "mcq-2",
        question:
          "Trong nguyên tử, loại hạt nào có khối lượng nhỏ nhất (khoảng 0,00055 amu)?",
        options: ["Proton", "Neutron", "Electron", "Hạt nhân"],
        correctIndex: 2,
        explanation:
          "Khối lượng electron nhỏ hơn khoảng 1836 lần so với proton và neutron.",
      },
      {
        id: "mcq-3",
        question:
          "Nguyên tử nguyên tố X có 13 proton và 14 neutron. Tổng số hạt cơ bản (p, n, e) trong nguyên tử X là:",
        options: ["27", "39", "40", "41"],
        correctIndex: 2,
        explanation: "Vì nguyên tử trung hòa điện nên e = p = 13 ⇒ S = 13 + 14 + 13 = 40.",
      },
    ],
    trueFalse: [
      {
        id: "tf-1",
        prompt:
          "Cho nguyên tử nguyên tố Sodium (Na) có 11 hạt proton và 12 hạt neutron. Xét các phát biểu sau:",
        statements: [
          {
            key: "a",
            text: "Số hạt electron ở lớp vỏ của nguyên tử Na là 11.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Tổng số hạt mang điện trong nguyên tử Na là 11.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Khối lượng của nguyên tử Na tập trung chủ yếu ở hạt nhân.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Tất cả mọi hạt nhân nguyên tử đều bắt buộc phải có hạt neutron.",
            isTrue: false,
          },
        ],
        explanation:
          "a) Đúng (e = p = 11); b) Sai (hạt mang điện = p + e = 22); c) Đúng; d) Sai vì Hydrogen (¹₁H) không có neutron.",
      },
    ],
    shortAnswer: [
      {
        id: "sa-1",
        question:
          "Tổng số hạt cơ bản (p, n, e) trong nguyên tử nguyên tố Y là 52, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 16. Hãy tính số hạt proton của nguyên tử Y.",
        correctAnswer: "17",
        unit: "proton",
        explanation:
          "Hệ phương trình: 2Z + N = 52 và 2Z - N = 16 ⇒ 4Z = 68 ⇒ Z = 17.",
      },
      {
        id: "sa-2",
        question:
          "Một nguyên tử Oxygen có 8 proton và 8 neutron. Tổng số hạt cơ bản trong nguyên tử Oxygen này là bao nhiêu?",
        correctAnswer: "24",
        unit: "hạt",
        explanation: "p = e = 8, n = 8 ⇒ Tổng số hạt = 8 + 8 + 8 = 24.",
      },
    ],
    essay: [
      {
        id: "es-1",
        question:
          "Nguyên tử nguyên tố X có tổng số hạt cơ bản là 34. Số hạt mang điện nhiều hơn số hạt không mang điện là 10. Hãy trình bày chi tiết các bước tìm số hạt p, n, e của X và cho biết vì sao khối lượng nguyên tử hầu như tập trung ở hạt nhân.",
        maxPoints: 2,
        rubric:
          "- Lập đúng hệ 2Z + N = 34 và 2Z - N = 10 (0.5đ)\n- Giải ra Z = p = e = 11, N = 12 (0.75đ)\n- Giải thích đúng do mₑ ≈ 0,00055 amu ≪ mₚ ≈ mₙ ≈ 1 amu (0.75đ)",
      },
    ],
  },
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
  } catch {
    // ignore
  }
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
    } catch {
      // ignore
    }
  }
  return next;
}
