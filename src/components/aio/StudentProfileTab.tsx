"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  KeyRound,
  LogOut,
  Mail,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import {
  AccountRecord,
  changeOwnPassword,
  logoutAccount,
} from "@/lib/auth-accounts";

interface StudentProfileTabProps {
  dark: boolean;
  session: AccountRecord | null;
  xp: number;
  streak: number;
  completedLessonsCount: number;
  gradeGoal: 10 | 11 | 12;
}

export function StudentProfileTab({
  dark,
  session,
  xp,
  streak,
  completedLessonsCount,
  gradeGoal,
}: StudentProfileTabProps) {
  const router = useRouter();
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const cardBg = dark
    ? "bg-[#2A2722] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#FDFCF9] border-[#E4DEC9] text-[#201F1B]";
  const muted = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!session) {
      setError("Vui lòng đăng nhập bằng tài khoản thầy Huy cấp để đổi mật khẩu.");
      return;
    }
    if (newPass.trim().length < 4) {
      setError("Mật khẩu mới cần có ít nhất 4 ký tự.");
      return;
    }
    if (newPass !== confirmPass) {
      setError("Xác nhận mật khẩu mới chưa khớp.");
      return;
    }

    const res = changeOwnPassword(session.email, currentPass, newPass);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
    setSuccess(
      "Đổi mật khẩu thành công! Lần đăng nhập tiếp theo em hãy dùng mật khẩu mới này nhé."
    );
  };

  const handleLogout = () => {
    logoutAccount();
    router.push("/auth");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      {/* Profile Overview Card */}
      <div
        className={`rounded-[26px] border-2 p-6 sm:p-8 shadow-sm ${cardBg}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img
              src="/images/sidebar/avatar.png"
              alt="Ảnh đại diện học sinh"
              className="w-20 h-20 rounded-full object-cover border-4 border-[#DDEBF8] bg-white shrink-0"
            />
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8F2FC] text-[#1E5692] text-xs font-extrabold">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>
                  {session?.role === "teacher"
                    ? "Giảng viên Lớp Hóa Thầy Huy"
                    : `Lộ trình được phân công: Hóa Lớp ${session?.assignedGrade || gradeGoal}`}
                </span>
              </div>
              <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold">
                {session?.name || "Khách trải nghiệm (Chưa đăng nhập)"}
              </h1>
              <div className={`flex items-center gap-1.5 text-sm font-semibold ${muted}`}>
                <Mail className="w-4 h-4" />
                <span>{session?.email || "Chưa đăng nhập tài khoản lớp"}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {session?.role === "teacher" && (
              <Link
                href="/dashboard/teacher"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3574B3] text-white text-xs font-extrabold hover:bg-[#2A5E94]"
              >
                <Users className="w-4 h-4" />
                <span>Cấp tài khoản Học sinh</span>
              </Link>
            )}

            {session ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold hover:bg-rose-100 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất</span>
              </button>
            ) : (
              <Link
                href="/auth"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#3574B3] text-white text-xs font-extrabold hover:bg-[#2A5E94]"
              >
                <span>Đăng nhập tài khoản học sinh →</span>
              </Link>
            )}
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-dashed border-[#DDD6C6]">
          <div
            className={`rounded-2xl p-4 border ${
              dark ? "bg-[#23211D] border-[#3E3A33]" : "bg-[#FAF8F2] border-[#E6E0D3]"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#E55B3C]">
              <Flame className="w-4 h-4 fill-current" />
              <span>Chuỗi học</span>
            </div>
            <div className="font-notebook-display text-2xl font-extrabold mt-1">
              {streak} ngày
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 border ${
              dark ? "bg-[#23211D] border-[#3E3A33]" : "bg-[#FAF8F2] border-[#E6E0D3]"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#4338CA]">
              <Zap className="w-4 h-4" />
              <span>Tổng XP</span>
            </div>
            <div className="font-notebook-display text-2xl font-extrabold mt-1">
              {xp} XP
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 border ${
              dark ? "bg-[#23211D] border-[#3E3A33]" : "bg-[#FAF8F2] border-[#E6E0D3]"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Bài đã học</span>
            </div>
            <div className="font-notebook-display text-2xl font-extrabold mt-1">
              {completedLessonsCount} bài
            </div>
          </div>
        </div>
      </div>

      {/* Change Password Card */}
      <div className={`rounded-[26px] border-2 p-6 sm:p-8 shadow-sm ${cardBg}`}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF4FC] border border-[#C6DCF5] flex items-center justify-center text-[#245C99]">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-notebook-display text-xl font-extrabold">
              Đổi mật khẩu đăng nhập
            </h2>
            <p className={`text-xs font-semibold ${muted}`}>
              Sau khi đăng nhập bằng mật khẩu thầy Huy cấp, em có thể tự đổi sang mật khẩu riêng của mình tại đây.
            </p>
          </div>
        </div>

        {!session ? (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-sm font-bold text-amber-900 flex flex-wrap items-center justify-between gap-3">
            <span>Em cần đăng nhập bằng email & mật khẩu thầy cấp để đổi mật khẩu.</span>
            <Link
              href="/auth"
              className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-extrabold"
            >
              Đi tới trang Đăng nhập
            </Link>
          </div>
        ) : (
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold">Mật khẩu hiện tại</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="Nhập mật khẩu hiện tại"
                  className={`w-full pl-3.5 pr-10 py-2.5 rounded-xl border text-sm font-semibold ${
                    dark
                      ? "bg-[#23211D] border-[#3E3A33] text-white"
                      : "bg-white border-[#DDD6C6] text-[#201F1B]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold">Mật khẩu mới</label>
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Ít nhất 4 ký tự"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold ${
                    dark
                      ? "bg-[#23211D] border-[#3E3A33] text-white"
                      : "bg-white border-[#DDD6C6] text-[#201F1B]"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-extrabold">
                  Xác nhận mật khẩu mới
                </label>
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="Nhập lại mật khẩu mới"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold ${
                    dark
                      ? "bg-[#23211D] border-[#3E3A33] text-white"
                      : "bg-white border-[#DDD6C6] text-[#201F1B]"
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3574B3] text-white text-sm font-extrabold hover:bg-[#2A5E94] cursor-pointer shadow-sm"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Lưu mật khẩu mới</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
