"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Lock,
  Mail,
  UserCheck,
} from "lucide-react";
import { useBloomistry } from "@/lib/store";
import { authenticateAccount, loadAccounts } from "@/lib/auth-accounts";
import { updateLearningState } from "@/lib/learning-progress";

export default function AuthPage() {
  const router = useRouter();
  const { signInAsDemo } = useBloomistry();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const res = authenticateAccount(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    const acc = res.account;
    // Sync role into existing Bloomistry store as well
    signInAsDemo(acc.role === "teacher" ? "teacher" : "student", acc.name);

    if (acc.role === "teacher") {
      router.push("/dashboard/teacher");
      return;
    }

    // Ensure student enters right into their assigned grade roadmap
    const assignedStage =
      acc.assignedGrade === 10
        ? "l10"
        : acc.assignedGrade === 11
        ? "l11"
        : "l12";

    updateLearningState((prev) => ({
      ...prev,
      gradeGoal: acc.assignedGrade,
      activeStageId: assignedStage,
    }));

    router.push("/app?tab=roadmap");
  };

  const quickAccounts =
    typeof window !== "undefined" ? loadAccounts().slice(0, 4) : [];

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-5 flex items-center justify-center font-notebook-body"
      style={{
        background:
          "linear-gradient(150deg, #E2EEFF 0%, #F3F0FF 48%, #FFF4E8 100%)",
      }}
    >
      <div className="w-full max-w-lg bg-white/95 backdrop-blur-md border border-white rounded-3xl p-7 sm:p-10 shadow-[0_20px_50px_-15px_rgba(61,69,141,0.18)] space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A5578] hover:text-[#3D458D]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Quay lại trang chủ</span>
        </Link>

        <div className="space-y-2 text-center">
          <img
            src="/images/logo-flask.png"
            alt="Logo Lớp Hóa Thầy Huy"
            className="w-14 h-14 object-contain mx-auto"
          />
          <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#3D458D] block">
            Lớp Hóa Thầy Huy • AIO Hóa Học
          </span>
          <h1 className="font-notebook-display text-3xl font-extrabold text-[#1B234A]">
            Đăng nhập Lớp học
          </h1>
          <p className="text-sm text-[#4A5578]">
            Nhập Email và Mật khẩu do thầy Huy cấp để vào đúng lộ trình lớp của em.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-bold text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-[#3B4466] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#3D458D]" />
              <span>Email học sinh / giáo viên</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ví dụ: hocsinh11@lophoathayhuy.vn"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-[#1B234A] placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-[#3B4466] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#3D458D]" />
              <span>Mật khẩu</span>
            </label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu thầy cấp (hoặc mật khẩu em đã đổi)"
                className="w-full pl-4 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-[#1B234A] placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPass ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#3D458D] text-white font-extrabold text-sm shadow-lg hover:bg-[#313878] transition-all cursor-pointer"
          >
            Đăng nhập & Vào đúng lộ trình →
          </button>
        </form>

        {/* Quick Demo Account Selector */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#4A5578]">
            <KeyRound className="w-3.5 h-3.5 text-indigo-500" />
            <span>Chọn nhanh tài khoản mẫu để thử nghiệm (lưu cục bộ trên trình duyệt):</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(quickAccounts.length > 0
              ? quickAccounts
              : [
                  {
                    id: "t",
                    name: "Thầy Huy (Cấp tài khoản)",
                    email: "thayhuy@lophoathayhuy.vn",
                    password: "thayhuy123",
                    role: "teacher" as const,
                    assignedGrade: 12 as const,
                  },
                  {
                    id: "10",
                    name: "Học sinh Lớp 10",
                    email: "hocsinh10@lophoathayhuy.vn",
                    password: "hoa10",
                    role: "student" as const,
                    assignedGrade: 10 as const,
                  },
                  {
                    id: "11",
                    name: "Học sinh Lớp 11",
                    email: "hocsinh11@lophoathayhuy.vn",
                    password: "hoa11",
                    role: "student" as const,
                    assignedGrade: 11 as const,
                  },
                  {
                    id: "12",
                    name: "Học sinh Lớp 12",
                    email: "hocsinh12@lophoathayhuy.vn",
                    password: "hoa12",
                    role: "student" as const,
                    assignedGrade: 12 as const,
                  },
                ]
            ).map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword(acc.password);
                  setError(null);
                }}
                className="text-left p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1 text-xs font-extrabold text-[#1B234A]">
                  <span className="truncate flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    {acc.name}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] shrink-0">
                    {acc.role === "teacher" ? "GV" : `L${acc.assignedGrade}`}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-slate-500 truncate mt-0.5">
                  {acc.email} • MK: {acc.password}
                </div>
              </button>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-[11px] text-amber-900 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Chế độ lưu trình duyệt (Local Demo) — sẵn sàng kết nối Supabase Auth khi triển khai thật. Sau khi đăng nhập, học sinh có thể vào mục{" "}
              <strong>Hồ sơ & bạn bè</strong> để tự đổi mật khẩu riêng.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
