"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Announcement,
  Assignment,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS,
  UserRole,
} from "@/data/mockData";

export interface ClassUser {
  name: string;
  email: string;
  role: UserRole;
  className: string;
  streakDays: number;
}

interface ClassContextValue {
  user: ClassUser | null;
  cheers: number;
  hasCheered: boolean;
  announcements: Announcement[];
  assignments: Assignment[];
  triggerCheer: () => void;
  loginAs: (role: UserRole, custom?: Partial<ClassUser>) => void;
  logout: () => void;
  addAnnouncement: (title: string, content: string, tag: Announcement["tag"]) => void;
  submitAssignment: (assignmentId: string, studentNote: string) => void;
  gradeAssignment: (assignmentId: string, score: number, feedback: string) => void;
}

const ClassContext = createContext<ClassContextValue | null>(null);

const DEFAULT_STUDENT: ClassUser = {
  name: "Nguyễn Minh Anh",
  email: "minhanh.12h1@chemclass.vn",
  role: "student",
  className: "Lớp Hóa 12H1 · Luyện thi 9+",
  streakDays: 14,
};

const DEFAULT_TEACHER: ClassUser = {
  name: "Thầy Minh",
  email: "thayminh@chemclass.vn",
  role: "teacher",
  className: "Quản trị Lớp Hóa Thầy Minh",
  streakDays: 30,
};

export function ClassProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ClassUser | null>(null);
  const [cheers, setCheers] = useState<number>(128);
  const [hasCheered, setHasCheered] = useState<boolean>(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);

  useEffect(() => {
    try {
      const savedCheers = localStorage.getItem("chemclass_cheers");
      if (savedCheers) {
        const parsed = parseInt(savedCheers, 10);
        if (!Number.isNaN(parsed) && parsed >= 128) setCheers(parsed);
      }
      const savedUser = localStorage.getItem("chemclass_user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // Ignore
    }
  }, []);

  const triggerCheer = () => {
    setCheers((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem("chemclass_cheers", String(next));
      } catch {
        // ignore
      }
      return next;
    });
    setHasCheered(true);
  };

  const loginAs = (role: UserRole, custom?: Partial<ClassUser>) => {
    const base = role === "teacher" ? DEFAULT_TEACHER : DEFAULT_STUDENT;
    const nextUser: ClassUser = { ...base, ...custom, role };
    setUser(nextUser);
    try {
      localStorage.setItem("chemclass_user", JSON.stringify(nextUser));
    } catch {
      // ignore
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("chemclass_user");
    } catch {
      // ignore
    }
  };

  const addAnnouncement = (title: string, content: string, tag: Announcement["tag"]) => {
    const newItem: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      content,
      tag,
      createdAt: "Vừa xong",
      isUrgent: tag === "Kiểm tra" || tag === "Bài tập",
    };
    setAnnouncements((prev) => [newItem, ...prev]);
  };

  const submitAssignment = (assignmentId: string, studentNote: string) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === assignmentId
          ? {
              ...item,
              status: "submitted",
              dueDate: "Đã nộp · Vừa xong",
              studentNote: studentNote || "Em đã hoàn thành và nộp bài đầy đủ ạ!",
            }
          : item
      )
    );
  };

  const gradeAssignment = (assignmentId: string, score: number, feedback: string) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === assignmentId
          ? {
              ...item,
              status: "graded",
              score,
              teacherFeedback: feedback,
              feedbackTimestamp: "Vừa chấm",
            }
          : item
      )
    );
  };

  return (
    <ClassContext.Provider
      value={{
        user,
        cheers,
        hasCheered,
        announcements,
        assignments,
        triggerCheer,
        loginAs,
        logout,
        addAnnouncement,
        submitAssignment,
        gradeAssignment,
      }}
    >
      {children}
    </ClassContext.Provider>
  );
}

export function useClass() {
  const ctx = useContext(ClassContext);
  if (!ctx) throw new Error("useClass must be used inside ClassProvider");
  return ctx;
}
