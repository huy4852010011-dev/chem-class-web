"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Gem,
  GraduationCap,
  ImagePlus,
  KeyRound,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import {
  AccountRecord,
  changeOwnPassword,
  logoutAccount,
} from "@/lib/auth-accounts";
import { setStudentAvatar } from "@/lib/learning-progress";
import { AVATAR_PRESETS, getShopItemById } from "@/data/rewards-shop";
import { StudentAvatarWithRing } from "./StudentAvatarWithRing";

interface StudentProfileTabProps {
  dark: boolean;
  session: AccountRecord | null;
  xp: number;
  streak: number;
  completedLessonsCount: number;
  gradeGoal: 10 | 11 | 12;
  avatarUrl?: string;
  equippedFrame?: string;
  equippedTitle?: string;
  onOpenRewardsShop?: () => void;
}

export function StudentProfileTab({
  dark,
  session,
  xp,
  streak,
  completedLessonsCount,
  gradeGoal,
  avatarUrl = "/images/sidebar/avatar.png",
  equippedFrame = "frame-classic",
  equippedTitle = "title-default",
  onOpenRewardsShop,
}: StudentProfileTabProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);
  const [avatarNotice, setAvatarNotice] = useState<string | null>(null);

  const frameItem = getShopItemById(equippedFrame);
  const titleItem = getShopItemById(equippedTitle);

  const handleUploadAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setAvatarNotice("Vui lòng chọn tệp ảnh (.jpg, .png, .webp) nhé!");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 200;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Center-crop square
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        setStudentAvatar(dataUrl);
        setAvatarNotice("Đã cập nhật ảnh đại diện mới và đồng bộ lên đám mây!");
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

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
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Custom Avatar + Luxury Animated Ring + Quick Camera Button */}
            <div className="relative shrink-0">
              <StudentAvatarWithRing
                avatarUrl={avatarUrl}
                frameId={equippedFrame}
                alt={session?.name || "Ảnh đại diện học sinh"}
                size="xl"
              />
              <button
                type="button"
                onClick={() => setAvatarPickerOpen((v) => !v)}
                title="Đổi ảnh đại diện"
                aria-label="Đổi ảnh đại diện"
                className="absolute -bottom-1 -right-1 z-20 w-8 h-8 rounded-full bg-[#2563EB] text-white border-2 border-white shadow-md flex items-center justify-center hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8F2FC] text-[#1E5692] text-xs font-extrabold">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>
                    {session?.role === "teacher"
                      ? "Giảng viên Lớp Hóa Thầy Huy"
                      : `Hóa Lớp ${session?.assignedGrade || gradeGoal}`}
                  </span>
                </span>
                {titleItem?.titleLabel && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-extrabold">
                    {titleItem.titleLabel}
                  </span>
                )}
              </div>
              <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold truncate">
                {session?.name || "Khách trải nghiệm (Chưa đăng nhập)"}
              </h1>
              <div className={`flex items-center gap-1.5 text-sm font-semibold ${muted}`}>
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{session?.email || "Chưa đăng nhập tài khoản lớp"}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setAvatarPickerOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EEF2FF] text-[#4338CA] text-xs font-extrabold hover:bg-[#E0E7FF] transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>{avatarPickerOpen ? "Ẩn chọn ảnh" : "Đổi logo hồ sơ"}</span>
                </button>
                {onOpenRewardsShop && (
                  <button
                    type="button"
                    onClick={onOpenRewardsShop}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FDF2F8] to-[#FEF3C7] border border-[#FBCFE8] text-[#BE185D] text-xs font-extrabold hover:brightness-95 transition-all cursor-pointer"
                  >
                    <Gem className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>Đổi vòng ({frameItem?.name || "Cổ điển"}) →</span>
                  </button>
                )}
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

        {/* Avatar Studio Drawer (Upload own photo OR pick preset Chemistry mascots) */}
        {avatarPickerOpen && (
          <div
            className={`mt-5 p-4 sm:p-5 rounded-2xl border-2 border-dashed space-y-4 ${
              dark
                ? "bg-[#23211D] border-[#4A453D]"
                : "bg-[#F8FAFC] border-[#CBD5E1]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2563EB]" />
                  <span>Tự đổi Logo / Ảnh đại diện hồ sơ</span>
                </h3>
                <p className={`text-xs font-semibold mt-0.5 ${muted}`}>
                  Tải ảnh từ điện thoại/máy tính hoặc chọn nhanh linh vật Hóa học (tự động đồng bộ trên mọi thiết bị).
                </p>
              </div>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadAvatarFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] shadow-xs cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Tải ảnh của em lên</span>
                </button>
              </div>
            </div>

            {avatarNotice && (
              <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
                ✓ {avatarNotice}
              </div>
            )}

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
              {AVATAR_PRESETS.map((preset) => {
                const selected = avatarUrl === preset.url;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setStudentAvatar(preset.url);
                      setAvatarNotice(`Đã đổi sang ảnh đại diện "${preset.label}"!`);
                    }}
                    className={`p-2.5 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      selected
                        ? "border-[#2563EB] bg-[#EFF6FF] dark:bg-sky-950/40 shadow-xs"
                        : dark
                        ? "border-[#3E3A33] bg-[#2B2823] hover:border-[#64748B]"
                        : "border-[#E5DFD2] bg-white hover:border-[#93C5FD]"
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="w-12 h-12 rounded-full object-cover bg-white border border-slate-200"
                    />
                    <span className="text-[11px] font-extrabold text-center leading-tight">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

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
