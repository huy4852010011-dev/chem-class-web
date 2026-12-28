"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";
import { useBloomistry } from "@/lib/store";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  changeOwnPasswordAsync,
  fetchTeacherAccountsAsync,
  logoutAccount,
  SecurityMode,
  verifySessionWithServer,
} from "@/lib/auth-accounts";
import {
  loadAllSubmissions,
  StudentSubmission,
  SUBMISSIONS_EVENT,
  syncExercisesAndSubmissionsFromCloud,
} from "@/lib/exercise-store";
import {
  ANNOUNCEMENTS_EVENT,
  AttendanceStatus,
  ClassAnnouncement,
  loadAllAttendance,
  loadAllTuition,
  loadAnnouncements,
  syncTeacherOpsFromCloud,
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
  const { signOut } = useBloomistry();

  const [session, setSession] = useState<AccountRecord | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [securityMode, setSecurityMode] = useState<SecurityMode>("transition");
  const [activeTab, setActiveTab] = useState<TeacherNavTab>("overview");

  const [students, setStudents] = useState<AccountRecord[]>([]);
  const [progressMap, setProgressMap] = useState<
    Record<string, Record<string, unknown>>
  >({});
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [announcements, setAnnouncements] = useState<ClassAnnouncement[]>([]);
  const [attendanceMap, setAttendanceMap] = useState<
    Record<string, Record<string, AttendanceStatus>>
  >({});
  const [tuitionMap, setTuitionMap] = useState<
    Record<string, Record<string, TuitionEntry>>
  >({});
  const [notice, setNotice] = useState<string | null>(null);

  // Teacher password change drawer
  const [showPassModal, setShowPassModal] = useState(false);
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [passErr, setPassErr] = useState<string | null>(null);
  const [savingPass, setSavingPass] = useState(false);

  const showNotice = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((cur) => (cur === msg ? null : cur));
    }, 3600);
  }, []);

  const refreshStudentsFromCloud = useCallback(async () => {
    setLoadingCloud(true);
    const res = await fetchTeacherAccountsAsync();
    setLoadingCloud(false);
    if (res.ok) {
      setStudents(res.students);
      setProgressMap(res.progressMap);
      setSecurityMode(res.securityMode);
    } else {
      showNotice(res.error);
    }
  }, [showNotice]);

  useEffect(() => {
    let active = true;
    const syncLocalShared = () => {
      setSubmissions(loadAllSubmissions());
      setAnnouncements(loadAnnouncements());
      setAttendanceMap(loadAllAttendance());
      setTuitionMap(loadAllTuition());
    };

    syncLocalShared();

    void (async () => {
      const { account, securityMode: mode } = await verifySessionWithServer();
      if (!active) return;
      setSession(account);
      setSecurityMode(mode);
      setAuthChecked(true);

      if (account?.role === "teacher") {
        await Promise.all([
          refreshStudentsFromCloud(),
          syncExercisesAndSubmissionsFromCloud(),
          syncTeacherOpsFromCloud(true),
        ]);
        if (active) syncLocalShared();
      }
    })();

    const onAuthChanged = () => {
      void (async () => {
        const { account } = await verifySessionWithServer();
        if (active) setSession(account);
      })();
    };

    window.addEventListener(AUTH_EVENT_NAME, onAuthChanged);
    window.addEventListener(SUBMISSIONS_EVENT, syncLocalShared);
    window.addEventListener(ANNOUNCEMENTS_EVENT, syncLocalShared);
    window.addEventListener("storage", syncLocalShared);
    return () => {
      active = false;
      window.removeEventListener(AUTH_EVENT_NAME, onAuthChanged);
      window.removeEventListener(SUBMISSIONS_EVENT, syncLocalShared);
      window.removeEventListener(ANNOUNCEMENTS_EVENT, syncLocalShared);
      window.removeEventListener("storage", syncLocalShared);
    };
  }, [refreshStudentsFromCloud]);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#EFF5FC] flex items-center justify-center p-5 text-sm font-bold text-[#475569]">
        Đang xác thực quyền Giáo viên với máy chủ...
      </div>
    );
  }

  const isTeacherAuthorized = session?.role === "teacher";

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
            Khu vực này được bảo vệ bằng phiên máy chủ HttpOnly và chỉ dành cho tài khoản Giảng viên. Vui lòng đăng nhập để quản lý lớp học.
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

  const handleChangeTeacherPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassErr(null);
    if (newPass.trim().length < 6) {
      setPassErr("Mật khẩu giáo viên mới nên dài ít nhất 6 ký tự.");
      return;
    }
    setSavingPass(true);
    const res = await changeOwnPasswordAsync(curPass, newPass);
    setSavingPass(false);
    if (!res.ok) {
      setPassErr(res.error);
      return;
    }
    setCurPass("");
    setNewPass("");
    setShowPassModal(false);
    showNotice("Đã đổi và mã hóa (scrypt) mật khẩu Giáo viên thành công!");
  };

  const pendingGradingCount = submissions.filter((s) => !s.gradedAt).length;
  const currentMonth = getTodayIsoDate().slice(0, 7);

  return (
    <div className="min-h-screen bg-[#EFF5FC] text-[#0F172A] font-notebook-body">
      {/* Left Smart-School Sidebar (Desktop) */}
      <TeacherSidebar
        activeTab={activeTab}
        onSelect={setActiveTab}
        teacherName={session.name || "Thầy Huy"}
        teacherEmail={session.email}
        pendingGradingCount={pendingGradingCount}
        studentCount={students.length}
        onLogout={handleLogout}
      />

      {/* Right Main Workspace */}
      <div className="lg:pl-[264px] min-h-screen flex flex-col">
        {/* Mobile Header + Scrollable Tabs */}
        <header className="lg:hidden sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DCE7F5] px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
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
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPassModal(true)}
                className="text-[11px] font-extrabold text-[#475569] bg-[#F1F5F9] px-2.5 py-1 rounded-full cursor-pointer"
              >
                Đổi MK
              </button>
              <Link
                href="/app?tab=roadmap"
                className="text-xs font-extrabold text-[#2563EB]"
              >
                Trang HS →
              </Link>
            </div>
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

        <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-5">
          {/* Security Status Banner */}
          <div
            className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
              securityMode === "hardened"
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}
          >
            <div className="flex items-start sm:items-center gap-2.5 text-xs font-semibold">
              {securityMode === "hardened" ? (
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
              ) : (
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
              )}
              <span>
                {securityMode === "hardened" ? (
                  <>
                    <strong>Bảo mật Server & Cloud đang bật:</strong> Mật khẩu mã hóa scrypt, cookie HttpOnly xác thực trực tiếp trên Supabase.
                  </>
                ) : (
                  <>
                    <strong>Chế độ chuyển tiếp:</strong> Đã bật xác thực server & mã hóa scrypt. Hãy thêm{" "}
                    <code className="bg-amber-100 px-1 rounded">SUPABASE_SERVICE_ROLE_KEY</code> vào Vercel và chạy{" "}
                    <code className="bg-amber-100 px-1 rounded">supabase/schema.sql</code> để khóa kín quyền truy cập trực tiếp.
                  </>
                )}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowPassModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-current/20 text-xs font-extrabold hover:opacity-90 cursor-pointer shrink-0"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Đổi mật khẩu GV</span>
            </button>
          </div>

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
              progressMap={progressMap}
              loadingCloud={loadingCloud}
              submissions={submissions}
              onRefresh={refreshStudentsFromCloud}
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

      {/* Teacher Change Password Modal */}
      {showPassModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#DCE7F5] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-notebook-display text-lg font-extrabold text-[#0F172A] flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#2563EB]" />
                <span>Đổi mật khẩu Giáo viên</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowPassModal(false)}
                className="text-xs font-bold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                Đóng
              </button>
            </div>
            <p className="text-xs font-medium text-[#64748B]">
              Mật khẩu mới sẽ được băm bảo mật (<code>scrypt</code> + salt ngẫu nhiên) trước khi lưu vào Supabase.
            </p>
            {passErr && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                {passErr}
              </div>
            )}
            <form onSubmit={handleChangeTeacherPassword} className="space-y-3">
              <input
                type="password"
                required
                value={curPass}
                onChange={(e) => setCurPass(e.target.value)}
                placeholder="Mật khẩu hiện tại"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-semibold"
              />
              <input
                type="password"
                required
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="Mật khẩu mới (nên ≥ 6 ký tự)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-semibold"
              />
              <button
                type="submit"
                disabled={savingPass}
                className="w-full py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-extrabold hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
              >
                {savingPass ? "Đang lưu..." : "Cập nhật mật khẩu mới"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Toast */}
      {notice && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2A56] text-white text-xs font-extrabold shadow-xl max-w-[92vw]">
          <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />
          <span className="truncate">{notice}</span>
        </div>
      )}
    </div>
  );
}
