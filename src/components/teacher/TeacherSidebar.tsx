"use client";

import React from "react";
import Link from "next/link";
import {
  BarChart3,
  Bell,
  ClipboardCheck,
  ExternalLink,
  FileUp,
  LayoutDashboard,
  LogOut,
  Users,
  Wallet,
} from "lucide-react";

export type TeacherNavTab =
  | "overview"
  | "students"
  | "content"
  | "grading"
  | "analytics"
  | "announcements"
  | "tuition";

interface TeacherSidebarProps {
  activeTab: TeacherNavTab;
  onSelect: (tab: TeacherNavTab) => void;
  teacherName: string;
  teacherEmail: string;
  pendingGradingCount: number;
  studentCount: number;
  onLogout: () => void;
}

const NAV_ITEMS: {
  id: TeacherNavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", label: "Tổng quan lớp học", icon: LayoutDashboard },
  { id: "students", label: "Học sinh & Tài khoản", icon: Users },
  { id: "content", label: "Đề Word & Link bài học", icon: FileUp },
  { id: "grading", label: "Chấm bài nộp", icon: ClipboardCheck },
  { id: "analytics", label: "Thống kê lớp học", icon: BarChart3 },
  { id: "announcements", label: "Thông báo & Lịch học", icon: Bell },
  { id: "tuition", label: "Học phí & Điểm danh", icon: Wallet },
];

export function TeacherSidebar({
  activeTab,
  onSelect,
  teacherName,
  teacherEmail,
  pendingGradingCount,
  studentCount,
  onLogout,
}: TeacherSidebarProps) {
  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-30 w-[264px] p-3.5 bg-[#EFF5FC]">
      <div className="w-full h-full rounded-[24px] bg-white border border-[#DCE7F5] shadow-[0_10px_30px_-14px_rgba(30,64,175,0.16)] flex flex-col overflow-hidden">
        {/* Subtle Smart-School Binder Dots */}
        <div className="flex items-center justify-evenly pt-3.5 pb-1 px-6 shrink-0">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-[#E6EFFA] border border-[#C9DCF3] shadow-inner"
            />
          ))}
        </div>

        {/* Brand Header */}
        <div className="px-5 pt-2 pb-4 border-b border-[#EDF3FA] shrink-0">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/images/logo-flask.png"
              alt="Lớp Hóa Thầy Huy"
              className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="min-w-0">
              <div className="font-notebook-display text-sm font-extrabold text-[#0F2A56] truncate">
                Lớp Hóa Thầy Huy
              </div>
              <div className="text-[11px] font-bold text-[#2563EB]">
                Cổng Quản lý Giáo viên
              </div>
            </div>
          </Link>
        </div>

        {/* Nav Menu */}
        <nav
          aria-label="Điều hướng giáo viên"
          className="flex-1 overflow-y-auto px-3 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13.5px] transition-all cursor-pointer ${
                  active
                    ? "bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-extrabold shadow-2xs"
                    : "border border-transparent text-[#475569] font-bold hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[#2563EB] text-white shadow-xs"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>

                {item.id === "grading" && pendingGradingCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold shrink-0">
                    {pendingGradingCount}
                  </span>
                )}
                {item.id === "students" && (
                  <span className="px-2 py-0.5 rounded-full bg-[#E0ECFF] text-[#1D4ED8] text-[10px] font-extrabold shrink-0">
                    {studentCount}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-[#EDF3FA]">
            <Link
              href="/app?tab=roadmap"
              className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-extrabold text-[#0284C7] bg-[#F0F9FF] border border-[#BAE6FD] hover:bg-[#E0F2FE] transition-colors"
            >
              <span>Xem giao diện Học sinh</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </nav>

        {/* Teacher Profile Footer */}
        <div className="p-3 border-t border-[#EDF3FA] shrink-0">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#DCE7F5] p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/images/thay-huy.jpg"
                alt={teacherName}
                className="w-10 h-10 rounded-full object-cover border-2 border-[#BFDBFE] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-[#0F172A] truncate">
                  {teacherName}
                </div>
                <div className="text-[10.5px] font-semibold text-[#64748B] truncate">
                  {teacherEmail}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              title="Đăng xuất"
              aria-label="Đăng xuất"
              className="p-2 rounded-xl text-[#64748B] hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
