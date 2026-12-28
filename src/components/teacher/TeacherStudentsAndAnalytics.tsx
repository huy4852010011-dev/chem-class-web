"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Award,
  Check,
  Copy,
  KeyRound,
  Lock,
  RefreshCw,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react";
import {
  AccountRecord,
  createStudentAccountAsync,
  deleteStudentAccountAsync,
  resetStudentPasswordAsync,
  updateStudentGradeAsync,
} from "@/lib/auth-accounts";
import type { StudentSubmission } from "@/lib/exercise-store";

interface TeacherStudentsPanelProps {
  mode: "students" | "analytics";
  students: AccountRecord[];
  progressMap: Record<string, Record<string, unknown>>;
  loadingCloud?: boolean;
  submissions: StudentSubmission[];
  onRefresh: () => Promise<void> | void;
  onNotice: (msg: string) => void;
}

export function TeacherStudentsAndAnalytics({
  mode,
  students,
  progressMap,
  loadingCloud = false,
  submissions,
  onRefresh,
  onNotice,
}: TeacherStudentsPanelProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [assignedGrade, setAssignedGrade] = useState<10 | 11 | 12>(11);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  // Holds plaintext passwords ONLY in volatile React memory right after create/reset so teacher can copy once
  const [recentPasswords, setRecentPasswords] = useState<Record<string, string>>({});

  const [gradeFilter, setGradeFilter] = useState<"all" | 10 | 11 | 12>("all");
  const [query, setQuery] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCreating(true);
    const res = await createStudentAccountAsync({
      name,
      email,
      password,
      assignedGrade,
    });
    setCreating(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setRecentPasswords((prev) => ({
      ...prev,
      [res.account.id]: res.initialPassword,
    }));
    setName("");
    setEmail("");
    setPassword("");
    onNotice(
      `Đã lưu Cloud tài khoản ${res.account.name} (${res.account.email}) — Lớp ${res.account.assignedGrade}!`
    );
    await onRefresh();
  };

  const handleCopyInvite = async (st: AccountRecord) => {
    const tempPass = recentPasswords[st.id];
    const passLine = tempPass
      ? `- Mật khẩu: ${tempPass}`
      : `- Mật khẩu: (đã mã hóa bảo mật — bấm "Reset MK" nếu em quên)`;
    const msg = `Tài khoản Lớp Hóa Thầy Huy của ${st.name}:\n- Email: ${st.email}\n${passLine}\n- Lộ trình: Hóa Lớp ${st.assignedGrade}\nEm đăng nhập tại https://lop-hoa-thay-huy.vercel.app/auth và có thể tự đổi mật khẩu trong mục Hồ sơ nhé!`;
    try {
      await navigator.clipboard.writeText(msg);
      setCopiedId(st.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleResetPass = async (st: AccountRecord) => {
    const nextPass = `hoa${st.assignedGrade}@${Math.floor(100 + Math.random() * 900)}`;
    setBusyId(st.id);
    setError(null);
    const res = await resetStudentPasswordAsync(st.id, nextPass);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setRecentPasswords((prev) => ({ ...prev, [st.id]: res.resetPassword }));
    onNotice(
      `Đã đặt lại mật khẩu trên Cloud cho ${st.name}: ${res.resetPassword}`
    );
    await onRefresh();
  };

  const handleUpdateGrade = async (
    st: AccountRecord,
    nextGrade: 10 | 11 | 12
  ) => {
    setBusyId(st.id);
    setError(null);
    const res = await updateStudentGradeAsync(st.id, nextGrade);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onNotice(`Đã chuyển ${st.name} sang lộ trình Lớp ${nextGrade}.`);
    await onRefresh();
  };

  const handleDelete = async (st: AccountRecord) => {
    const confirmed = window.confirm(
      `Xóa vĩnh viễn tài khoản "${st.name}" (${st.email})?\nHọc sinh này sẽ bị đăng xuất ngay lập tức khỏi hệ thống.`
    );
    if (!confirmed) return;

    setBusyId(st.id);
    setError(null);
    const res = await deleteStudentAccountAsync(st.id, st.email);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setRecentPasswords((prev) => {
      const next = { ...prev };
      delete next[st.id];
      return next;
    });
    onNotice(`Đã xóa vĩnh viễn tài khoản ${st.name} khỏi Supabase Cloud!`);
    await onRefresh();
  };

  const enrichedStudents = useMemo(() => {
    return students
      .map((st) => {
        const prog = progressMap[st.email.toLowerCase()] || {};
        const doneLessonIds = Array.isArray(prog.doneLessonIds)
          ? prog.doneLessonIds
          : [];
        const xp = typeof prog.xp === "number" ? prog.xp : 0;
        const streak = typeof prog.streak === "number" ? prog.streak : 0;

        const stSubs = submissions.filter(
          (s) => s.studentEmail.toLowerCase() === st.email.toLowerCase()
        );
        const avgPct =
          stSubs.length > 0
            ? Math.round(
                (stSubs.reduce(
                  (acc, s) =>
                    acc + (s.autoMaxScore > 0 ? s.autoScore / s.autoMaxScore : 0),
                  0
                ) /
                  stSubs.length) *
                  100
              )
            : null;
        return {
          ...st,
          doneCount: doneLessonIds.length,
          xp,
          streak,
          subCount: stSubs.length,
          avgPct,
        };
      })
      .filter((st) => {
        if (gradeFilter !== "all" && st.assignedGrade !== gradeFilter)
          return false;
        if (
          query.trim() &&
          !st.name.toLowerCase().includes(query.toLowerCase()) &&
          !st.email.toLowerCase().includes(query.toLowerCase())
        ) {
          return false;
        }
        return true;
      });
  }, [students, progressMap, submissions, gradeFilter, query]);

  if (mode === "analytics") {
    const inactiveStudents = enrichedStudents.filter(
      (s) => s.doneCount === 0 && s.subCount === 0
    );
    const topPerformers = [...enrichedStudents]
      .sort((a, b) => b.xp - a.xp || b.doneCount - a.doneCount)
      .slice(0, 6);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
              Thống kê Lớp học (10 – 11 – 12)
            </h1>
            <p className="text-xs font-semibold text-[#64748B]">
              Số liệu đồng bộ trực tiếp từ Supabase Cloud theo từng tài khoản học sinh.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(["all", 10, 11, 12] as const).map((g) => (
              <button
                key={String(g)}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                  gradeFilter === g
                    ? "bg-[#2563EB] text-white"
                    : "bg-white border border-[#DCE7F5] text-[#475569] hover:bg-[#F8FAFC]"
                }`}
              >
                {g === "all" ? "Tất cả" : `Lớp ${g}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Students who haven't done work */}
          <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-sm font-extrabold text-rose-700">
              <AlertCircle className="w-4 h-4" />
              <span>
                Học sinh chưa hoàn thành bài nào ({inactiveStudents.length})
              </span>
            </div>
            {inactiveStudents.length === 0 ? (
              <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-xl p-3">
                Tuyệt vời! Tất cả học sinh trong danh sách đều đã bắt đầu học bài.
              </p>
            ) : (
              <div className="space-y-2">
                {inactiveStudents.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-xl bg-rose-50/70 border border-rose-200 px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-[#0F172A]">
                        {st.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[#64748B]">
                        {st.email} • Lớp {st.assignedGrade}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[10px] font-extrabold">
                      0 bài xong
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top Scorers */}
          <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#1D4ED8]">
              <Award className="w-4 h-4" />
              <span>Học sinh chăm chỉ & Điểm cao</span>
            </div>
            <div className="space-y-2">
              {topPerformers.map((st, idx) => (
                <div
                  key={st.id}
                  className="rounded-xl bg-[#F8FBFF] border border-[#E2ECF8] px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#2563EB] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[#0F172A] truncate">
                        {st.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[#64748B]">
                        Lớp {st.assignedGrade} • {st.doneCount} bài •{" "}
                        {st.avgPct !== null ? `TB ${st.avgPct}%` : "Chưa nộp đề"}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold shrink-0">
                    {st.xp} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
            Quản lý Học sinh & Cấp Tài khoản
          </h1>
          <p className="text-xs font-semibold text-[#64748B] mt-0.5">
            Mọi thao tác cấp / đổi lớp / reset mật khẩu / xóa đều lưu xác nhận trực tiếp trên Supabase Cloud. Mật khẩu được mã hóa an toàn (scrypt).
          </p>
        </div>
        <button
          type="button"
          onClick={() => void onRefresh()}
          disabled={loadingCloud}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE7F5] text-xs font-extrabold text-[#2563EB] hover:bg-[#EFF6FF] cursor-pointer disabled:opacity-60"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loadingCloud ? "animate-spin" : ""}`}
          />
          <span>{loadingCloud ? "Đang đồng bộ..." : "Tải lại từ Cloud"}</span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
          {error}
        </div>
      )}

      {/* Create Student Account Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white border border-[#DCE7F5] p-5 shadow-2xs space-y-3"
      >
        <div className="text-sm font-extrabold text-[#1E3A8A] flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-[#2563EB]" />
          <span>Thêm học sinh mới</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Họ tên học sinh"
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email học sinh"
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
          />
          <input
            type="text"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mật khẩu thầy cấp (≥4 ký tự)"
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
          />
          <select
            value={assignedGrade}
            onChange={(e) =>
              setAssignedGrade(Number(e.target.value) as 10 | 11 | 12)
            }
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A]"
          >
            <option value={10}>Lộ trình Hóa Lớp 10</option>
            <option value={11}>Lộ trình Hóa Lớp 11</option>
            <option value={12}>Lộ trình Hóa Lớp 12</option>
          </select>
          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] cursor-pointer shadow-xs disabled:opacity-60"
          >
            <UserPlus className="w-4 h-4" />
            <span>{creating ? "Đang lưu Cloud..." : "Cấp tài khoản"}</span>
          </button>
        </div>
      </form>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên hoặc email..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-[#DCE7F5] text-xs font-semibold text-[#0F172A]"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(["all", 10, 11, 12] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              onClick={() => setGradeFilter(g)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                gradeFilter === g
                  ? "bg-[#2563EB] text-white"
                  : "bg-white border border-[#DCE7F5] text-[#475569]"
              }`}
            >
              {g === "all" ? `Tất cả (${students.length})` : `Lớp ${g}`}
            </button>
          ))}
        </div>
      </div>

      {/* Student List */}
      <div className="space-y-2.5">
        {enrichedStudents.length === 0 && !loadingCloud && (
          <div className="rounded-2xl bg-white border border-[#DCE7F5] p-8 text-center text-xs font-semibold text-[#64748B]">
            Chưa có tài khoản học sinh nào khớp bộ lọc.
          </div>
        )}
        {enrichedStudents.map((st) => {
          const tempPass = recentPasswords[st.id];
          const isBusy = busyId === st.id;
          return (
            <div
              key={st.id}
              className="rounded-2xl bg-white border border-[#DCE7F5] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 hover:border-[#93C5FD] transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-[#0F172A]">
                    {st.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-extrabold">
                    {st.doneCount} bài xong • {st.xp} XP
                  </span>
                  {st.passwordChangedByStudent && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-extrabold">
                      HS đã tự đổi MK
                    </span>
                  )}
                </div>
                <div className="text-xs font-mono text-[#64748B] flex flex-wrap items-center gap-3">
                  <span>{st.email}</span>
                  {tempPass ? (
                    <span className="inline-flex items-center gap-1 text-[#2563EB] font-bold">
                      <KeyRound className="w-3 h-3" />
                      MK mới: {tempPass}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-sans font-semibold text-[11px]">
                      <Lock className="w-3 h-3" />
                      Đã mã hóa (bấm Reset MK nếu HS quên)
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  value={st.assignedGrade}
                  disabled={isBusy}
                  onChange={(e) =>
                    void handleUpdateGrade(
                      st,
                      Number(e.target.value) as 10 | 11 | 12
                    )
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A] disabled:opacity-50"
                >
                  <option value={10}>Lớp 10</option>
                  <option value={11}>Lớp 11</option>
                  <option value={12}>Lớp 12</option>
                </select>

                <button
                  type="button"
                  onClick={() => void handleCopyInvite(st)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold hover:bg-[#DBEAFE] cursor-pointer"
                >
                  {copiedId === st.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Chép gửi HS</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleResetPass(st)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-extrabold hover:bg-amber-100 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset MK</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleDelete(st)}
                  title="Xóa tài khoản vĩnh viễn"
                  className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
