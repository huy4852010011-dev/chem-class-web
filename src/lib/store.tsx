"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_COURSES } from "@/data/courses";
import {
  ClassGroup,
  Course,
  Lesson,
  QuizAttempt,
  UserProfile,
  UserRole,
} from "@/lib/types";

const DEMO_USERS: Record<UserRole, UserProfile> = {
  student: {
    id: "usr-student-1",
    name: "Lan Chi",
    email: "lanchi.demo@bloomistry.edu",
    role: "student",
    grade: 10,
    className: "10A1 Hóa học",
    avatarInitials: "LC",
    points: 185,
    badges: ["Người Khởi Hành", "Nhà Giả Kim Sắc Màu", "Bậc Thầy Bảo Toàn"],
    joinedAt: "2026-09-05",
  },
  teacher: {
    id: "usr-teacher-1",
    name: "Cô Minh Anh",
    email: "minhanh.teacher@bloomistry.edu",
    role: "teacher",
    avatarInitials: "MA",
    points: 0,
    badges: ["Giảng viên Bloomistry"],
    joinedAt: "2026-08-15",
  },
  admin: {
    id: "usr-admin-1",
    name: "Quản trị Hệ thống",
    email: "admin@bloomistry.edu",
    role: "admin",
    avatarInitials: "AD",
    points: 0,
    badges: ["Quản trị viên"],
    joinedAt: "2026-08-01",
  },
};

const INITIAL_CLASSES: ClassGroup[] = [
  {
    id: "cls-1",
    name: "10A1 – Cấu tạo Nguyên tử",
    grade: 10,
    teacherName: "Cô Minh Anh",
    studentCount: 28,
    activeAssignments: 3,
  },
  {
    id: "cls-2",
    name: "9B2 – Vô cơ & Thực nghiệm",
    grade: 9,
    teacherName: "Thầy Hoàng Nam",
    studentCount: 32,
    activeAssignments: 2,
  },
  {
    id: "cls-3",
    name: "12A3 – Hữu cơ & Hương liệu",
    grade: 12,
    teacherName: "Cô Thảo Vy",
    studentCount: 25,
    activeAssignments: 4,
  },
];

interface BloomistryContextValue {
  user: UserProfile | null;
  isBackendConfigured: boolean;
  courses: Course[];
  completedLessons: string[];
  savedLessons: string[];
  quizAttempts: QuizAttempt[];
  classes: ClassGroup[];
  allAccounts: UserProfile[];
  signInAsDemo: (role: UserRole, customName?: string) => void;
  signOut: () => void;
  toggleCompleteLesson: (lessonId: string) => void;
  toggleSaveLesson: (lessonId: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, "id" | "date">) => void;
  addCourse: (course: Omit<Course, "id" | "slug" | "chapters">) => void;
  addLessonToCourse: (courseId: string, lessonTitle: string, objective: string, theoryText: string) => void;
  addClassGroup: (name: string, grade: number) => void;
}

const BloomistryContext = createContext<BloomistryContextValue | null>(null);

const STORAGE_KEY = "bloomistry_state_v1";

export function BloomistryProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [completedLessons, setCompletedLessons] = useState<string[]>(["l-8-1-1"]);
  const [savedLessons, setSavedLessons] = useState<string[]>(["l-10-1-1"]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([
    {
      id: "att-1",
      title: "Thử thách Bảng tuần hoàn & Liên kết",
      score: 4,
      total: 5,
      date: "2026-12-20",
      pointsEarned: 80,
    },
  ]);
  const [classes, setClasses] = useState<ClassGroup[]>(INITIAL_CLASSES);
  const [allAccounts, setAllAccounts] = useState<UserProfile[]>([
    DEMO_USERS.student,
    DEMO_USERS.teacher,
    DEMO_USERS.admin,
  ]);

  const isBackendConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user) setUser(parsed.user);
        if (Array.isArray(parsed.completedLessons)) setCompletedLessons(parsed.completedLessons);
        if (Array.isArray(parsed.savedLessons)) setSavedLessons(parsed.savedLessons);
        if (Array.isArray(parsed.quizAttempts)) setQuizAttempts(parsed.quizAttempts);
        if (Array.isArray(parsed.courses) && parsed.courses.length > 0) setCourses(parsed.courses);
        if (Array.isArray(parsed.classes)) setClasses(parsed.classes);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          completedLessons,
          savedLessons,
          quizAttempts,
          courses,
          classes,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [user, completedLessons, savedLessons, quizAttempts, courses, classes]);

  const signInAsDemo = (role: UserRole, customName?: string) => {
    const base = DEMO_USERS[role];
    const profile: UserProfile = {
      ...base,
      name: customName?.trim() || base.name,
      avatarInitials: (customName?.trim() || base.name)
        .split(" ")
        .map((w) => w[0])
        .slice(-2)
        .join("")
        .toUpperCase(),
    };
    setUser(profile);
  };

  const signOut = () => setUser(null);

  const toggleCompleteLesson = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const toggleSaveLesson = (lessonId: string) => {
    setSavedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const recordQuizAttempt = (attempt: Omit<QuizAttempt, "id" | "date">) => {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `att-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setQuizAttempts((prev) => [newAttempt, ...prev]);
    setUser((prev) =>
      prev ? { ...prev, points: prev.points + attempt.pointsEarned } : prev
    );
  };

  const addCourse = (input: Omit<Course, "id" | "slug" | "chapters">) => {
    const id = `course-${Date.now()}`;
    const slug = `${input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;
    const newCourse: Course = {
      ...input,
      id,
      slug,
      chapters: [
        {
          id: `ch-${Date.now()}`,
          title: "Chương 1: Giới thiệu & Kiến thức nền tảng",
          lessons: [
            {
              id: `l-${Date.now()}`,
              chapterId: `ch-${Date.now()}`,
              title: "Bài 1: Mở đầu khóa học",
              durationMinutes: 20,
              objectives: ["Nắm vững mục tiêu và cấu trúc kiến thức trọng tâm của khóa học."],
              introduction: input.description,
              theory: [
                {
                  heading: "Tổng quan nội dung",
                  body: input.description,
                },
              ],
              definitions: [],
              examples: [],
              exercises: [],
            },
          ],
        },
      ],
    };
    setCourses((prev) => [newCourse, ...prev]);
  };

  const addLessonToCourse = (
    courseId: string,
    lessonTitle: string,
    objective: string,
    theoryText: string
  ) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const firstChapter = c.chapters[0];
        if (!firstChapter) return c;
        const newLesson: Lesson = {
          id: `l-${Date.now()}`,
          chapterId: firstChapter.id,
          title: lessonTitle,
          durationMinutes: 25,
          objectives: [objective || "Hiểu bản chất và ứng dụng của bài học."],
          introduction: "Bài giảng được biên soạn trực tiếp bởi giảng viên trên hệ thống Bloomistry.",
          theory: [{ heading: "Nội dung trọng tâm", body: theoryText }],
          definitions: [],
          examples: [],
          exercises: [],
        };
        return {
          ...c,
          chapters: c.chapters.map((ch, idx) =>
            idx === 0 ? { ...ch, lessons: [...ch.lessons, newLesson] } : ch
          ),
        };
      })
    );
  };

  const addClassGroup = (name: string, grade: number) => {
    const newCls: ClassGroup = {
      id: `cls-${Date.now()}`,
      name,
      grade,
      teacherName: user?.name || "Giảng viên Bloomistry",
      studentCount: 0,
      activeAssignments: 0,
    };
    setClasses((prev) => [newCls, ...prev]);
    setAllAccounts((prev) => prev);
  };

  return (
    <BloomistryContext.Provider
      value={{
        user,
        isBackendConfigured,
        courses,
        completedLessons,
        savedLessons,
        quizAttempts,
        classes,
        allAccounts,
        signInAsDemo,
        signOut,
        toggleCompleteLesson,
        toggleSaveLesson,
        recordQuizAttempt,
        addCourse,
        addLessonToCourse,
        addClassGroup,
      }}
    >
      {children}
    </BloomistryContext.Provider>
  );
}

export function useBloomistry() {
  const ctx = useContext(BloomistryContext);
  if (!ctx) throw new Error("useBloomistry must be used within BloomistryProvider");
  return ctx;
}
