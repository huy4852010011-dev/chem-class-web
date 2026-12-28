"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Gem,
  GraduationCap,
  ImagePlus,
  KeyRound,
  Link2,
  LogOut,
  Mail,
  Pencil,
  Share2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import {
  AccountRecord,
  changeOwnPassword,
  loadAccounts,
  logoutAccount,
} from "@/lib/auth-accounts";
import {
  loadLearningStateForEmail,
  setStudentAvatar,
} from "@/lib/learning-progress";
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
  equippedBg?: string;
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
  equippedBg = "bg-paper",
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

  // Friends & Personal @ID (matching AIO mobile profile reference)
  const defaultHandle = useMemo(() => {
    const base = (session?.email?.split("@")[0] || "hocsinh")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    return base || "hocsinh";
  }, [session?.email]);

  const [handle, setHandle] = useState(defaultHandle);
  const [editingHandle, setEditingHandle] = useState(false);
  const [handleDraft, setHandleDraft] = useState(defaultHandle);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [friendEmails, setFriendEmails] = useState<string[]>([]);
  const [classmates, setClassmates] = useState<AccountRecord[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const emailKey = (session?.email || "guest").toLowerCase();
    const savedHandle = window.localStorage.getItem(`bloomistry_handle:${emailKey}`);
    const resolved = savedHandle || defaultHandle;
    setHandle(resolved);
    setHandleDraft(resolved);

    try {
      const rawFriends = window.localStorage.getItem(`bloomistry_friends:${emailKey}`);
      setFriendEmails(rawFriends ? JSON.parse(rawFriends) : []);
    } catch {
      setFriendEmails([]);
    }

    const all = loadAccounts().filter(
      (a) =>
        a.role === "student" &&
        a.email.toLowerCase() !== (session?.email || "").toLowerCase()
    );
    setClassmates(all);
  }, [session?.email, defaultHandle]);

  const saveCustomHandle = () => {
    const clean = handleDraft.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 20);
    if (!clean) return;
    setHandle(clean);
    setHandleDraft(clean);
    setEditingHandle(false);
    if (typeof window !== "undefined") {
      const emailKey = (session?.email || "guest").toLowerCase();
      window.localStorage.setItem(`bloomistry_handle:${emailKey}`, clean);
    }
  };

  const toggleFriend = (friendEmail: string) => {
    const clean = friendEmail.toLowerCase();
    const next = friendEmails.includes(clean)
      ? friendEmails.filter((e) => e !== clean)
      : [...friendEmails, clean];
    setFriendEmails(next);
    if (typeof window !== "undefined") {
      const emailKey = (session?.email || "guest").toLowerCase();
      window.localStorage.setItem(`bloomistry_friends:${emailKey}`, JSON.stringify(next));
    }
  };

  const inviteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/auth?ref=${encodeURIComponent(handle)}`
      : `https://lop-hoa-thay-huy.vercel.app/auth?ref=${encodeURIComponent(handle)}`;

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Học Hóa cùng mình tại Lớp Hóa Thầy Huy!",
          text: `Kết bạn với mình (@${handle}) tại Lớp Hóa Thầy Huy nhé!`,
          url: inviteUrl,
        });
        return;
      } catch {
        // fallback to copy
      }
    }
    void handleCopyInviteLink();
  };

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

  const bgItem = getShopItemById(equippedBg);
  const hasCustomBg = Boolean(equippedBg && equippedBg !== "bg-paper" && bgItem);

  const cardBg = dark
    ? "bg-[#111A2E] border-[#243659] text-[#F1F5F9]"
    : "bg-[#FFFDF8] border-[#E4DCCB] text-[#201F1B]";
  const muted = dark ? "text-[#94A3B8]" : "text-[#5C574D]";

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
    <div className="max-w-4xl mx-auto space-y-6 pb-10 font-notebook-body">
      {/* Profile Overview Card — Equipped Background applies ONLY here! */}
      <div
        className={`relative overflow-hidden rounded-[28px] border-2 p-6 sm:p-8 shadow-[0_5px_0_rgba(32,31,27,0.08)] ${cardBg}`}
        style={
          hasCustomBg
            ? {
                background: bgItem?.cssBg || bgItem?.previewStyle,
              }
            : undefined
        }
      >
        {/* Soft readability scrim when a custom profile background is active */}
        {hasCustomBg && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-0 ${
              dark ? "bg-[#0B1120]/65 backdrop-blur-[1px]" : "bg-white/55 backdrop-blur-[1px]"
            }`}
          />
        )}

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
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

      {/* Soft Pink "Bạn bè." Card (Matching AIO Mobile Reference) */}
      <div
        className={`rounded-[28px] border-2 p-5 sm:p-7 space-y-4 ${
          dark
            ? "bg-[#31232B] border-[#573A4A] text-[#F9ECF2]"
            : "bg-gradient-to-b from-[#FCE4EE] to-[#F8D3E4] border-[#F2BBD4] text-[#201F1B] shadow-[0_7px_0_#E6A5C4]"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-white/80 dark:bg-white/10 flex items-center justify-center text-xl shadow-2xs">
            🧑‍🤝‍🧑
          </span>
          <h2 className="font-notebook-display text-2xl font-extrabold">
            Bạn bè.
          </h2>
          <span className="text-sm font-extrabold text-[#B83B73] dark:text-pink-300">
            {friendEmails.length === 0
              ? "Chưa có bạn nào"
              : `${friendEmails.length} bạn học cùng`}
          </span>
        </div>

        <p
          className={`text-sm font-semibold leading-relaxed ${
            dark ? "text-pink-100/80" : "text-[#4A2A3B]"
          }`}
        >
          Mời bạn học cùng: bạn ấy mở link và đăng nhập là thành bạn bè.
        </p>

        {/* Inner Darker Pink Personal @ID Box */}
        <div
          className={`rounded-2xl border p-4 flex items-center justify-between gap-3 ${
            dark
              ? "bg-[#432B38] border-[#6B4559]"
              : "bg-[#F6BDD7]/75 border-[#EC9EC2]"
          }`}
        >
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-[#9D2E61] dark:text-pink-300">
              ID của bạn
            </div>
            {editingHandle ? (
              <div className="flex items-center gap-2 mt-1">
                <span className="font-extrabold text-base">@</span>
                <input
                  type="text"
                  value={handleDraft}
                  onChange={(e) => setHandleDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveCustomHandle();
                  }}
                  autoFocus
                  className="w-full max-w-[200px] px-2.5 py-1 rounded-lg bg-white text-[#201F1B] text-sm font-extrabold border border-pink-300 focus:outline-none"
                />
              </div>
            ) : (
              <div className="font-notebook-display text-xl sm:text-2xl font-extrabold truncate mt-0.5">
                @{handle}
              </div>
            )}
          </div>

          {editingHandle ? (
            <button
              type="button"
              onClick={saveCustomHandle}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#201F1B] text-white text-xs font-extrabold shadow-xs cursor-pointer shrink-0"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Lưu</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEditingHandle(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#201F1B] text-xs font-extrabold shadow-xs hover:bg-pink-50 cursor-pointer shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Đổi</span>
            </button>
          )}
        </div>

        {/* Copy Invite Link + Share Row */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyInviteLink}
            className="flex-1 py-3 px-4 rounded-full bg-white/95 hover:bg-white text-[#201F1B] text-sm font-extrabold shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
          >
            {copiedInvite ? (
              <>
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                <span className="text-emerald-700">Đã sao chép link mời!</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" />
                <span>Sao chép link mời</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            aria-label="Chia sẻ link mời bạn bè"
            title="Chia sẻ link mời bạn bè"
            className="w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#201F1B] shadow-xs flex items-center justify-center cursor-pointer shrink-0 active:scale-95 transition-transform"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cream Notebook "Gợi ý kết bạn" Card (Real Classmates from Lớp Hóa Thầy Huy) */}
      <div className={`rounded-[28px] border-2 p-5 sm:p-7 space-y-4 shadow-sm ${cardBg}`}>
        <h2 className="font-notebook-display text-2xl font-extrabold">
          Gợi ý kết bạn
        </h2>

        {classmates.length === 0 ? (
          <p className={`text-sm font-semibold ${muted}`}>
            Chia sẻ link mời ở trên để rủ bạn cùng lớp vào học Hóa nhé!
          </p>
        ) : (
          <div className="space-y-3">
            {classmates.map((mate, idx) => {
              const mateEmail = mate.email.toLowerCase();
              const isFriend = friendEmails.includes(mateEmail);
              const mateHandle = mateEmail.split("@")[0].replace(/[^a-z0-9]/g, "");
              const mateState = loadLearningStateForEmail(
                mate.email,
                mate.assignedGrade
              );
              const fallbackPreset =
                AVATAR_PRESETS[(idx + 1) % AVATAR_PRESETS.length].url;

              return (
                <div
                  key={mate.id}
                  className={`rounded-2xl border p-3.5 flex items-center justify-between gap-3 ${
                    dark
                      ? "bg-[#23211D] border-[#3E3A33]"
                      : "bg-[#FAF8F2] border-[#ECE6D9]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <StudentAvatarWithRing
                      avatarUrl={mateState.avatarUrl || fallbackPreset}
                      frameId={mateState.equippedFrame || "frame-classic"}
                      alt={mate.name}
                      size="md"
                    />
                    <div className="min-w-0">
                      <div className="text-[15px] font-extrabold truncate">
                        {mate.name}
                      </div>
                      <div className={`text-xs font-bold truncate ${muted}`}>
                        @{mateHandle}
                      </div>
                      <div className={`text-xs font-semibold mt-0.5 ${muted}`}>
                        Lớp {mate.assignedGrade} • {mateState.xp} XP
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFriend(mate.email)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border text-xs font-extrabold shrink-0 cursor-pointer transition-all active:scale-95 ${
                      isFriend
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : dark
                        ? "bg-[#2F2B25] border-[#4A453D] text-white"
                        : "bg-white border-[#E5DFD2] text-[#201F1B] shadow-2xs hover:bg-[#F5F2EA]"
                    }`}
                  >
                    {isFriend ? (
                      <>
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Đã kết bạn</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Kết bạn</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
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
