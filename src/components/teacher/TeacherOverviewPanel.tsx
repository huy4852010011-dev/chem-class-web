"use client";

import React from "react";
import {
  ArrowRight,
  Bell,
  ClipboardCheck,
  FileUp,
  GraduationCap,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import type { AccountRecord } from "@/lib/auth-accounts";
import type { StudentSubmission } from "@/lib/exercise-store";
import type { ClassAnnouncement, TuitionEntry } from "@/lib/teacher-ops";
import { loadLearningStateForEmail } from "@/lib/learning-progress";
import type { TeacherNavTab } from "./TeacherSidebar";

interface TeacherOverviewPanelProps {
  students: AccountRecord[];
  submissions: StudentSubmission[];
  announcements: ClassAnnouncement[];
  currentMonthTuition: Record<string, TuitionEntry>;
  onJumpTab: (tab: TeacherNavTab) => void;
}

export function TeacherOverviewPanel({
  students,
  submissions,
  announcements,
  currentMonthTuition,
  onJumpTab,
}: TeacherOverviewPanelProps) {
  const pendingSubmissions = submissions.filter((s) => !s.gradedAt);
  const paidCount = students.filter(
    (st) => currentMonthTuition[st.id]?.paid
  ).length;

  const gradeStats = ([10, 11, 12] as const).map((g) => {
    const list = students.filter((s) => s.assignedGrade === g);
    const totalDone = list.reduce(
      (acc, st) => acc + loadLearningStateForEmail(st.email, g).doneLessonIds.length,
      0
    );
    const avgDone = list.length > 0 ? Math.round((totalDone / list.length) * 10) / 10 : 0;
    return { grade: g, count: list.length, avgDone };
  });

  const avgAutoPct =
    submissions.length > 0
      ? Math.round(
          (submissions.reduce(
            (acc, s) =>
              acc + (s.autoMaxScore > 0 ? s.autoScore / s.autoMaxScore : 0),
            0
          ) /
            submissions.length) *
            100
        )
      : 0;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-[24px] bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] p-6 sm:p-7 text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.45)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 text-xs font-extrabold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Bảng điều khiển Giáo viên • Lớp Hóa Thầy Huy</span>
          </span>
          <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold">
            Chào Thầy Huy! Hôm nay lớp học thế nào?
          </h1>
          <p className="text-sm text-blue-100 font-medium">
            Quản lý tài khoản học sinh, soạn đề Word 4 dạng, chấm tự luận, điểm danh Meet và học phí tại một nơi duy nhất.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onJumpTab("students")}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#1D4ED8] text-xs font-extrabold hover:bg-blue-50 cursor-pointer shadow-xs"
          >
            <UserPlus className="w-4 h-4" />
            <span>Cấp tài khoản HS</span>
          </button>
          <button
            type="button"
            onClick={() => onJumpTab("content")}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 border border-white/30 text-white text-xs font-extrabold hover:bg-white/25 cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            <span>Tải đề Word</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onJumpTab("students")}
          className="text-left rounded-2xl bg-white border border-[#DCE7F5] p-5 hover:border-[#93C5FD] hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">Tổng số Học sinh</span>
            <span className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="font-notebook-display text-3xl font-extrabold text-[#0F172A] mt-2">
            {students.length}
          </div>
          <div className="text-xs font-semibold text-[#2563EB] mt-1">
            L10: {gradeStats[0].count} • L11: {gradeStats[1].count} • L12:{" "}
            {gradeStats[2].count}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab("grading")}
          className="text-left rounded-2xl bg-white border border-[#DCE7F5] p-5 hover:border-[#93C5FD] hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">
              Bài chờ chấm Tự luận
            </span>
            <span className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <ClipboardCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="font-notebook-display text-3xl font-extrabold text-[#0F172A] mt-2">
            {pendingSubmissions.length}
          </div>
          <div className="text-xs font-semibold text-[#64748B] mt-1">
            Tổng {submissions.length} bài đã nộp
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab("analytics")}
          className="text-left rounded-2xl bg-white border border-[#DCE7F5] p-5 hover:border-[#93C5FD] hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">
              Điểm TB Phần I–III
            </span>
            <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="font-notebook-display text-3xl font-extrabold text-[#0F172A] mt-2">
            {submissions.length > 0 ? `${avgAutoPct}%` : "—"}
          </div>
          <div className="text-xs font-semibold text-emerald-600 mt-1">
            Tự động chấm ngay khi nộp
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab("tuition")}
          className="text-left rounded-2xl bg-white border border-[#DCE7F5] p-5 hover:border-[#93C5FD] hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">
              Học phí tháng này
            </span>
            <span className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <div className="font-notebook-display text-3xl font-extrabold text-[#0F172A] mt-2">
            {paidCount}/{students.length}
          </div>
          <div className="text-xs font-semibold text-amber-700 mt-1">
            {students.length - paidCount} học sinh chưa đóng
          </div>
        </button>
      </div>

      {/* Bottom 2 Columns: Pending Submissions + Class Progress & Announcements */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left: Pending Submissions */}
        <div className="xl:col-span-7 rounded-2xl bg-white border border-[#DCE7F5] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-notebook-display text-lg font-extrabold text-[#0F172A]">
              Bài nộp mới nhất từ Học sinh
            </h2>
            <button
              type="button"
              onClick={() => onJumpTab("grading")}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563EB] hover:underline cursor-pointer"
            >
              <span>Xem tất cả</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {submissions.length === 0 ? (
            <div className="rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] p-6 text-center text-xs font-semibold text-[#64748B]">
              Chưa có bài nộp nào. Khi học sinh làm bài tập 4 dạng màu hồng và bấm Nộp bài, bài sẽ hiện ngay tại đây.
            </div>
          ) : (
            <div className="space-y-2.5">
              {submissions.slice(0, 5).map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-xl bg-[#F8FBFF] border border-[#E2ECF8] p-3.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-extrabold text-[#0F172A]">
                      {sub.studentName}{" "}
                      <span className="text-xs font-bold text-[#2563EB]">
                        (Lớp {sub.assignedGrade})
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#64748B]">
                      {sub.lessonTitle} • {new Date(sub.submittedAt).toLocaleString("vi-VN")}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold">
                      {sub.autoScore}/{sub.autoMaxScore} đ
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpTab("grading")}
                      className={`px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                        sub.gradedAt
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-500 text-white hover:bg-rose-600"
                      }`}
                    >
                      {sub.gradedAt ? "Đã chấm ✓" : "Chấm ngay"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Class Progress + Recent Announcements */}
        <div className="xl:col-span-5 space-y-5">
          <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-3.5">
            <h2 className="font-notebook-display text-lg font-extrabold text-[#0F172A]">
              Tiến độ theo Khối Lớp
            </h2>
            {gradeStats.map((g) => (
              <div key={g.grade} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-[#1E293B]">Hóa học Lớp {g.grade}</span>
                  <span className="text-[#2563EB]">
                    {g.count} HS • TB {g.avgDone} bài xong
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#EFF6FF] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9]"
                    style={{
                      width: `${Math.min(100, Math.max(8, g.avgDone * 12))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-notebook-display text-base font-extrabold text-[#0F172A] flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-[#2563EB]" />
                <span>Thông báo đang hiển thị</span>
              </h2>
              <button
                type="button"
                onClick={() => onJumpTab("announcements")}
                className="text-xs font-extrabold text-[#2563EB] hover:underline cursor-pointer"
              >
                Đăng mới →
              </button>
            </div>
            <div className="space-y-2">
              {announcements.slice(0, 2).map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3"
                >
                  <div className="text-xs font-extrabold text-[#0F172A]">
                    {a.title}
                  </div>
                  <div className="text-[11px] font-semibold text-[#64748B] mt-0.5 line-clamp-2">
                    {a.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
