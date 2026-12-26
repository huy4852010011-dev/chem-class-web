"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Sparkles } from "lucide-react";
import { useBloomistry } from "@/lib/store";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
  loadAccounts,
  logoutAccount,
} from "@/lib/auth-accounts";
import {
  loadAllSubmissions,
  StudentSubmission,
  SUBMISSIONS_EVENT,
} from "@/lib/exercise-store";
import {
  ANNOUNCEMENTS_EVENT,
  AttendanceStatus,
  ClassAnnouncement,
  loadAllAttendance,
  loadAllTuition,
  loadAnnouncements,
  TuitionEntry,
} from "@/lib/teacher-ops";
import { getTodayIsoDate } from "@/lib/learning-progress";
import {
  TeacherNavTab,
  TeacherSidebar,
} from "@/components/teacher/TeacherSidebar";
import { TeacherOverviewPanel } from "@/components/teacher/TeacherOverviewPanel";
import { TeacherStudentsAndAnalytics } from "@/components/teacher/TeacherStudentsAndAnalytics";
import { TeacherContentAndGrading } from "@/components/teacher/TeacherContentAndGrading";
import { TeacherCommsAndOps } from "@/components/teacher/TeacherCommsAndOps";

const MOBILE_NAV: { id: TeacherNavTab; label: string }[] = [
  { id: "overview", label: "Tổng quan" },
  { id: "students", label: "Học sinh" },
  { id: "content", label: "Đề Word" },
  { id: "grading", label: "Chấm bài" },
  { id: "analytics", label: "Thống kê" },
  { id: "announcements", label: "Thông báo" },
  { id: "tuition", label: "Học phí" },
];

export default function TeacherDashboardPage() {
  const router = useRouter();
  const { user, signOut } = useBloomistry();

  const [session, setSession] = useState<AccountRecord | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState<TeacherNavTab>("overview");

  const [students, setStudents] = useState<AccountRecord[]>([]);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [announcements, setAnnouncements] = useState<ClassAnnouncement[]>([]);
  const [attendanceMap, setAttendanceMap] = useState<
    Record<string, Record<string, AttendanceStatus>>
  >({});
  const [tuitionMap, setTuitionMap] = useState<
    Record<string, Record<string, TuitionEntry>>
  >({});
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((cur) => (cur === msg ? null : cur));
    }, 3200);
  };

  const refreshStudents = () => {
    setStudents(loadAccounts().filter((a) => a.role === "student"));
  };

  useEffect(() => {
    const syncAll = () => {
      setSession(getActiveSession());
      setAuthChecked(true);
      refreshStudents();
      setSubmissions(loadAllSubmissions());
      setAnnouncements(loadAnnouncements());
      setAttendanceMap(loadAllAttendance());
      setTuitionMap(loadAllTuition());
    };

    syncAll();
    window.addEventListener(AUTH_EVENT_NAME, syncAll);
    window.addEventListener(SUBMISSIONS_EVENT, syncAll);
    window.addEventListener(ANNOUNCEMENTS_EVENT, syncAll);
    window.addEventListener("storage", syncAll);
    return () => {
      window.removeEventListener(AUTH_EVENT_NAME, syncAll);
      window.removeEventListener(SUBMISSIONS_EVENT, syncAll);
      window.removeEventListener(ANNOUNCEMENTS_EVENT, syncAll);
      window.removeEventListener("storage", syncAll);
    };
  }, []);

  if (!authChecked) return null;

  const isTeacherAuthorized =
    session?.role === "teacher" ||
    user?.role === "teacher" ||
    user?.role === "admin";

  if (!isTeacherAuthorized) {
    return (
      <div className="min-h-screen bg-[#EFF5FC] flex items-center justify-center p-5 font-notebook-body">
        <div className="max-w-md rounded-3xl bg-white border border-[#DCE7F5] p-8 text-center space-y-4 shadow-lg">
          <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
            Cổng Quản lý Giáo viên
          </h1>
          <p className="text-sm font-medium text-[#64748B]">
            Khu vực này chỉ dành cho tài khoản Giảng viên (`thayhuy@lophoathayhuy.vn`). Vui lòng đăng nhập để quản lý lớp học.
          </p>
          <Link
            href="/auth"
            className="inline-block px-6 py-3 rounded-full bg-[#2563EB] text-white text-sm font-extrabold hover:bg-[#1D4ED8] shadow-sm"
          >
            Đăng nhập Giáo viên →
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logoutAccount();
    signOut();
    router.push("/auth");
  };

  const pendingGradingCount = submissions.filter((s) => !s.gradedAt).length;
  const currentMonth = getTodayIsoDate().slice(0, 7);

  return (
    <div className="min-h-screen bg-[#EFF5FC] text-[#0F172A] font-notebook-body">
      {/* Left Smart-School Sidebar (Desktop) */}
      <TeacherSidebar
        activeTab={activeTab}
        onSelect={setActiveTab}
        teacherName={session?.name || user?.name || "Thầy Huy"}
        teacherEmail={session?.email || "thayhuy@lophoathayhuy.vn"}
        pendingGradingCount={pendingGradingCount}
        studentCount={students.length}
        onLogout={handleLogout}
      />

      {/* Right Main Workspace */}
      <div className="lg:pl-[264px] min-h-screen flex flex-col">
        {/* Mobile Header + Scrollable Tabs */}
        <header className="lg:hidden sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DCE7F5] px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/images/logo-flask.png"
                alt="Lớp Hóa Thầy Huy"
                className="w-8 h-8 object-contain"
              />
              <span className="font-notebook-display text-sm font-extrabold text-[#0F2A56]">
                Cổng Giáo viên
              </span>
            </div>
            <Link
              href="/app?tab=roadmap"
              className="text-xs font-extrabold text-[#2563EB]"
            >
              Xem trang HS →
            </Link>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {MOBILE_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap cursor-pointer ${
                  activeTab === item.id
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#F1F5F9] text-[#475569]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {activeTab === "overview" && (
            <TeacherOverviewPanel
              students={students}
              submissions={submissions}
              announcements={announcements}
              currentMonthTuition={tuitionMap[currentMonth] || {}}
              onJumpTab={setActiveTab}
            />
          )}

          {(activeTab === "students" || activeTab === "analytics") && (
            <TeacherStudentsAndAnalytics
              mode={activeTab}
              students={students}
              submissions={submissions}
              onRefresh={refreshStudents}
              onNotice={showNotice}
            />
          )}

          {(activeTab === "content" || activeTab === "grading") && (
            <TeacherContentAndGrading
              mode={activeTab}
              submissions={submissions}
              onSubmissionsChange={setSubmissions}
              onNotice={showNotice}
            />
          )}

          {(activeTab === "announcements" || activeTab === "tuition") && (
            <TeacherCommsAndOps
              mode={activeTab}
              students={students}
              announcements={announcements}
              onAnnouncementsChange={setAnnouncements}
              attendanceMap={attendanceMap}
              onAttendanceChange={setAttendanceMap}
              tuitionMap={tuitionMap}
              onTuitionChange={setTuitionMap}
              onNotice={showNotice}
            />
          )}
        </main>
      </div>

      {/* Floating Toast */}
      {notice && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2A56] text-white text-xs font-extrabold shadow-xl">
          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
