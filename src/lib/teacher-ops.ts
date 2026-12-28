import { fetchSharedState, saveSharedState } from "./supabase-cloud";

export interface ClassAnnouncement {
  id: string;
  title: string;
  content: string;
  gradeScope: "all" | 10 | 11 | 12;
  scheduleTime?: string;
  pinned?: boolean;
  createdAt: string;
}

export type AttendanceStatus = "present" | "late" | "absent";

export interface TuitionEntry {
  paid: boolean;
  amount: number;
  note?: string;
  paidAt?: string;
}

export interface CustomLessonLinks {
  meetLink?: string;
  meetSchedule?: string;
  wordLink?: string;
  pdfLink?: string;
}

export const ANNOUNCEMENTS_KEY = "bloomistry_announcements_v1";
export const ANNOUNCEMENTS_EVENT = "bloomistry:announcements-updated";
export const ATTENDANCE_KEY = "bloomistry_attendance_v1";
export const TUITION_KEY = "bloomistry_tuition_v1";
export const LESSON_LINKS_KEY = "aio_chem_lesson_custom_links_v1";

const SEED_ANNOUNCEMENTS: ClassAnnouncement[] = [
  {
    id: "ann-seed-1",
    title: "Lịch học Google Meet tuần này — Chương 1 Hóa 10",
    content:
      "Thứ 3 & Thứ 5 lúc 19:30 thầy sẽ chữa chi tiết Bài 1: Thành phần của nguyên tử và hướng dẫn mẹo bấm máy tính nhanh bài tập tổng số hạt. Các em nhớ tải phiếu PDF trước giờ học nhé!",
    gradeScope: 10,
    scheduleTime: "Thứ 3 & Thứ 5 • 19:30",
    pinned: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "ann-seed-2",
    title: "Nhắc nộp bài tập 4 dạng (có Tự luận)",
    content:
      "Các em làm đủ 4 phần Trắc nghiệm, Đúng/Sai, Trả lời ngắn và Tự luận trước 21:00 Chủ nhật để thầy chấm và gửi nhận xét riêng từng bạn.",
    gradeScope: "all",
    scheduleTime: "Hạn nộp: Chủ nhật • 21:00",
    pinned: false,
    createdAt: new Date().toISOString(),
  },
];

export function loadAnnouncements(): ClassAnnouncement[] {
  if (typeof window === "undefined") return SEED_ANNOUNCEMENTS;
  try {
    const raw = window.localStorage.getItem(ANNOUNCEMENTS_KEY);
    if (!raw) {
      window.localStorage.setItem(
        ANNOUNCEMENTS_KEY,
        JSON.stringify(SEED_ANNOUNCEMENTS)
      );
      return SEED_ANNOUNCEMENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClassAnnouncement[]) : [];
  } catch {
    return SEED_ANNOUNCEMENTS;
  }
}

export function saveAnnouncements(list: ClassAnnouncement[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(ANNOUNCEMENTS_EVENT, { detail: list }));
    void saveSharedState("announcements", list);
  } catch {
    // ignore
  }
}

export function addAnnouncement(
  item: Omit<ClassAnnouncement, "id" | "createdAt">
): ClassAnnouncement[] {
  const list = loadAnnouncements();
  const next: ClassAnnouncement[] = [
    {
      ...item,
      id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      createdAt: new Date().toISOString(),
    },
    ...list,
  ];
  saveAnnouncements(next);
  return next;
}

export function togglePinAnnouncement(id: string): ClassAnnouncement[] {
  const next = loadAnnouncements().map((a) =>
    a.id === id ? { ...a, pinned: !a.pinned } : a
  );
  saveAnnouncements(next);
  return next;
}

export function deleteAnnouncement(id: string): ClassAnnouncement[] {
  const next = loadAnnouncements().filter((a) => a.id !== id);
  saveAnnouncements(next);
  return next;
}

// --- Attendance (keyed by YYYY-MM-DD -> studentId -> status) ---
export function loadAllAttendance(): Record<
  string,
  Record<string, AttendanceStatus>
> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(ATTENDANCE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setStudentAttendance(
  date: string,
  studentId: string,
  status: AttendanceStatus
): Record<string, Record<string, AttendanceStatus>> {
  const all = loadAllAttendance();
  const next = {
    ...all,
    [date]: {
      ...(all[date] || {}),
      [studentId]: status,
    },
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(next));
      void saveSharedState("attendance", next);
    } catch {
      // ignore
    }
  }
  return next;
}

// --- Tuition (keyed by YYYY-MM -> studentId -> TuitionEntry) ---
export function loadAllTuition(): Record<string, Record<string, TuitionEntry>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(TUITION_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function updateStudentTuition(
  month: string,
  studentId: string,
  patch: Partial<TuitionEntry>
): Record<string, Record<string, TuitionEntry>> {
  const all = loadAllTuition();
  const prevEntry: TuitionEntry = all[month]?.[studentId] || {
    paid: false,
    amount: 500000,
    note: "",
  };
  const merged: TuitionEntry = {
    ...prevEntry,
    ...patch,
    paidAt:
      patch.paid === true
        ? new Date().toISOString().slice(0, 10)
        : patch.paid === false
        ? undefined
        : prevEntry.paidAt,
  };
  const next = {
    ...all,
    [month]: {
      ...(all[month] || {}),
      [studentId]: merged,
    },
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(TUITION_KEY, JSON.stringify(next));
      void saveSharedState("tuition", next);
    } catch {
      // ignore
    }
  }
  return next;
}

// --- Shared Lesson Resource Links (synced with /app/lesson/[lessonId]) ---
export function loadAllLessonLinks(): Record<string, CustomLessonLinks> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LESSON_LINKS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveLessonLinks(lessonId: string, links: CustomLessonLinks) {
  if (typeof window === "undefined") return;
  try {
    const all = loadAllLessonLinks();
    all[lessonId] = links;
    window.localStorage.setItem(LESSON_LINKS_KEY, JSON.stringify(all));
    void saveSharedState("lesson_links", all);
  } catch {
    // ignore
  }
}

export async function syncTeacherOpsFromCloud(includePrivate = false) {
  if (typeof window === "undefined") return;
  const [cloudAnn, cloudLinks] = await Promise.all([
    fetchSharedState<ClassAnnouncement[]>("announcements"),
    fetchSharedState<Record<string, CustomLessonLinks>>("lesson_links"),
  ]);

  if (Array.isArray(cloudAnn)) {
    try {
      window.localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(cloudAnn));
      window.dispatchEvent(
        new CustomEvent(ANNOUNCEMENTS_EVENT, { detail: cloudAnn })
      );
    } catch {
      // ignore
    }
  }
  if (cloudLinks && typeof cloudLinks === "object") {
    try {
      window.localStorage.setItem(LESSON_LINKS_KEY, JSON.stringify(cloudLinks));
    } catch {
      // ignore
    }
  }

  if (includePrivate) {
    const [cloudAtt, cloudTuition] = await Promise.all([
      fetchSharedState<Record<string, Record<string, AttendanceStatus>>>(
        "attendance"
      ),
      fetchSharedState<Record<string, Record<string, TuitionEntry>>>("tuition"),
    ]);
    if (cloudAtt && typeof cloudAtt === "object") {
      try {
        window.localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(cloudAtt));
      } catch {
        // ignore
      }
    }
    if (cloudTuition && typeof cloudTuition === "object") {
      try {
        window.localStorage.setItem(TUITION_KEY, JSON.stringify(cloudTuition));
      } catch {
        // ignore
      }
    }
  }
}
