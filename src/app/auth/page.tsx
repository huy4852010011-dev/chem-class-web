"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Lock,
  Mail,
} from "lucide-react";
import { useBloomistry } from "@/lib/store";
import { authenticateAccountAsync } from "@/lib/auth-accounts";
import {
  syncLearningStateFromCloud,
  updateLearningState,
} from "@/lib/learning-progress";

export default function AuthPage() {
  const { signInAsDemo } = useBloomistry();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    // Keep password field masked on submit so Chrome/Safari Password Manager detects it reliably
    setShowPass(false);
    setSubmitting(true);

    try {
      const res = await authenticateAccountAsync(email, password, rememberMe);
      if (!res.ok) {
        setError(res.error);
        setSubmitting(false);
        return;
      }

      const acc = res.account;

      // Trigger Google / Chrome Password Manager "Save password" prompt
      try {
        const win = window as unknown as {
          PasswordCredential?: new (data: {
            id: string;
            password: string;
            name?: string;
          }) => Credential;
        };
        if (
          typeof navigator !== "undefined" &&
          "credentials" in navigator &&
          typeof win.PasswordCredential === "function"
        ) {
          const cred = new win.PasswordCredential({
            id: email.trim().toLowerCase(),
            password,
            name: acc.name,
          });
          await navigator.credentials.store(cred);
        }
      } catch {
        // Ignore if browser blocks or doesn't support PasswordCredential
      }

      // Sync role into existing Bloomistry store as well
      signInAsDemo(acc.role === "teacher" ? "teacher" : "student", acc.name);

      if (acc.role === "teacher") {
        // Full browser navigation triggers Chrome/Safari/Edge native "Save password?" popup reliably
        window.location.assign("/dashboard/teacher");
        return;
      }

      // Pull student's cloud learning progress before entering roadmap
      await syncLearningStateFromCloud(acc.email);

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

      // Full browser navigation triggers native Google/Apple Password Manager save dialog
      window.location.assign("/app?tab=roadmap");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="dark-auth-bg min-h-screen pt-24 pb-20 px-5 flex items-center justify-center font-notebook-body"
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

        <form
          onSubmit={handleSubmit}
          method="post"
          action="/auth"
          autoComplete="on"
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="auth-email"
              className="text-xs font-extrabold text-[#3B4466] flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-[#3D458D]" />
              <span>Email học sinh / giáo viên</span>
            </label>
            <input
              id="auth-email"
              name="username"
              type="email"
              autoComplete="username"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ví dụ: hocsinh11@lophoathayhuy.vn"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-[#1B234A] placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="auth-password"
              className="text-xs font-extrabold text-[#3B4466] flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-[#3D458D]" />
              <span>Mật khẩu</span>
            </label>
            <div className="relative">
              <input
                id="auth-password"
                name="password"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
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

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#3B4466] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#3D458D] focus:ring-[#3D458D]"
              />
              <span>Ghi nhớ đăng nhập 90 ngày (không phải nhập lại)</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-full bg-[#3D458D] text-white font-extrabold text-sm shadow-lg hover:bg-[#313878] disabled:opacity-70 transition-all cursor-pointer"
          >
            {submitting
              ? "Đang kiểm tra tài khoản..."
              : "Đăng nhập & Vào đúng lộ trình →"}
          </button>

          <p className="text-[11.5px] text-center font-semibold text-[#5B6488]">
            💡 Khi trình duyệt (Google Chrome / Safari) hiện hỏi{" "}
            <strong className="text-[#3D458D]">Lưu mật khẩu</strong>, em bấm{" "}
            <strong className="text-[#3D458D]">Lưu</strong> để lần sau tự động điền chỉ 1 chạm nhé!
          </p>
        </form>

        <div className="pt-3 border-t border-slate-100">
          <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-[#3B4466] flex items-start gap-2.5 leading-relaxed">
            <Info className="w-4 h-4 text-[#3D458D] shrink-0 mt-0.5" />
            <span>
              Chưa có tài khoản hoặc quên mật khẩu? Nhắn trực tiếp cho{" "}
              <strong>Thầy Huy</strong> để được cấp lại. Sau khi đăng nhập, em có thể vào mục{" "}
              <strong>Hồ sơ &amp; bạn bè</strong> để tự đổi mật khẩu riêng.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
