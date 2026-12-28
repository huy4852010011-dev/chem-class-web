"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Check,
  Copy,
  KeyRound,
  Lock,
  RefreshCw,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import {
  AccountRecord,
  createStudentAccountAsync,
  deleteStudentAccountAsync,
  fetchTeacherAccountsAsync,
  resetStudentPasswordAsync,
  updateStudentGradeAsync,
} from "@/lib/auth-accounts";

export function TeacherStudentManager() {
  const [students, setStudents] = useState<AccountRecord[]>([]);
  const [progressMap, setProgressMap] = useState<
    Record<string, Record<string, unknown>>
  >({});
  const [recentPasswords, setRecentPasswords] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [assignedGrade, setAssignedGrade] = useState<10 | 11 | 12>(11);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refreshList = useCallback(async () => {
    const res = await fetchTeacherAccountsAsync();
    if (res.ok) {
      setStudents(res.students);
      setProgressMap(res.progressMap);
    } else {
      setError(res.error);
    }
  }, []);

  useEffect(() => {
    void refreshList();
  }, [refreshList]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const res = await createStudentAccountAsync({
      name,
      email,
      password,
      assignedGrade,
    });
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
    setNotice(
      `Đã tạo tài khoản cho ${res.account.name} (${res.account.email}) — Lộ trình Lớp ${res.account.assignedGrade} trên Supabase Cloud!`
    );
    await refreshList();
  };

  const handleCopyInvite = async (st: AccountRecord) => {
    const tempPass = recentPasswords[st.id];
    const passText = tempPass
      ? tempPass
      : "(đã mã hóa — bấm Reset MK nếu quên)";
    const msg = `Tài khoản Lớp Hóa Thầy Huy của ${st.name}:\n- Email: ${st.email}\n- Mật khẩu: ${passText}\n- Lộ trình: Hóa Lớp ${st.assignedGrade}\nEm đăng nhập tại /auth và có thể tự đổi mật khẩu trong mục Hồ sơ nhé!`;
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
    const res = await resetStudentPasswordAsync(st.id, nextPass);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setRecentPasswords((prev) => ({ ...prev, [st.id]: res.resetPassword }));
    setNotice(`Đã đặt lại mật khẩu của ${st.name} thành: ${res.resetPassword}`);
    await refreshList();
  };

  const handleUpdateGrade = async (st: AccountRecord, nextGrade: 10 | 11 | 12) => {
    setBusyId(st.id);
    const res = await updateStudentGradeAsync(st.id, nextGrade);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    await refreshList();
  };

  const handleDelete = async (st: AccountRecord) => {
    if (!window.confirm(`Xóa vĩnh viễn tài khoản ${st.name} (${st.email})?`)) {
      return;
    }
    setBusyId(st.id);
    const res = await deleteStudentAccountAsync(st.id, st.email);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setNotice(`Đã xóa vĩnh viễn ${st.name} khỏi Supabase Cloud.`);
    await refreshList();
  };

  return (
    <section className="rounded-3xl bg-[#1A1526] border border-[#B49AE8]/30 p-6 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC48C]">
            Quản lý Học sinh & Lộ trình
          </span>
          <h2 className="font-editorial text-3xl text-[#F5EFE2] mt-1 flex items-center gap-2.5">
            <Users className="w-6 h-6 text-[#B49AE8]" />
            <span>Đăng ký Email & Cấp Mật khẩu Học sinh</span>
          </h2>
          <p className="text-xs text-[#B8AEC9] mt-1">
            Đồng bộ bảo mật qua máy chủ Supabase Cloud. Mật khẩu được mã hóa bằng scrypt.
          </p>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#B49AE8]/15 border border-[#B49AE8]/40 text-xs font-bold text-[#DCC8FF]">
          Tổng: {students.length} học sinh
        </span>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs font-bold text-rose-200">
          {error}
        </div>
      )}
      {notice && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-bold text-emerald-200">
          {notice}
        </div>
      )}

      {/* Create Student Form */}
      <form
        onSubmit={handleCreate}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-[#120E1B] border border-[#B49AE8]/20"
      >
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Họ tên học sinh (VD: Bé An)"
          className="px-3.5 py-2.5 rounded-xl bg-[#1E182B] border border-[#B49AE8]/25 text-xs text-[#F5EFE2] placeholder:text-[#8E84A3]"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email học sinh"
          className="px-3.5 py-2.5 rounded-xl bg-[#1E182B] border border-[#B49AE8]/25 text-xs text-[#F5EFE2] placeholder:text-[#8E84A3]"
        />
        <input
          type="text"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mật khẩu thầy cấp (≥4 ký tự)"
          className="px-3.5 py-2.5 rounded-xl bg-[#1E182B] border border-[#B49AE8]/25 text-xs text-[#F5EFE2] placeholder:text-[#8E84A3]"
        />
        <select
          value={assignedGrade}
          onChange={(e) =>
            setAssignedGrade(Number(e.target.value) as 10 | 11 | 12)
          }
          className="px-3.5 py-2.5 rounded-xl bg-[#1E182B] border border-[#B49AE8]/25 text-xs font-bold text-[#F5EFE2]"
        >
          <option value={10}>Lộ trình Hóa Lớp 10</option>
          <option value={11}>Lộ trình Hóa Lớp 11</option>
          <option value={12}>Lộ trình Hóa Lớp 12</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#B49AE8] text-[#09070D] text-xs font-extrabold hover:bg-[#C6B1F0] cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Cấp tài khoản</span>
        </button>
      </form>

      {/* Registered Students Table */}
      <div className="space-y-2.5">
        {students.map((st) => {
          const prog = progressMap[st.email.toLowerCase()] || {};
          const doneCount = Array.isArray(prog.doneLessonIds)
            ? prog.doneLessonIds.length
            : 0;
          const xp = typeof prog.xp === "number" ? prog.xp : 0;
          const tempPass = recentPasswords[st.id];
          const isBusy = busyId === st.id;

          return (
            <div
              key={st.id}
              className="rounded-2xl bg-[#120E1B] border border-[#B49AE8]/15 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-[#F5EFE2]">
                    {st.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[11px] font-bold">
                    {doneCount} bài xong • {xp} XP
                  </span>
                  {st.passwordChangedByStudent && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      HS đã tự đổi MK
                    </span>
                  )}
                </div>
                <div className="text-xs font-mono text-[#B8AEC9] flex flex-wrap items-center gap-3">
                  <span>Email: {st.email}</span>
                  {tempPass ? (
                    <span className="inline-flex items-center gap-1 text-[#FFC48C]">
                      <KeyRound className="w-3 h-3" />
                      MK mới: {tempPass}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-300 font-sans text-[11px]">
                      <Lock className="w-3 h-3" />
                      Đã mã hóa bảo mật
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
                  aria-label={`Đổi lớp lộ trình cho ${st.name}`}
                  className="px-2.5 py-1.5 rounded-lg bg-[#1E182B] border border-[#B49AE8]/30 text-xs font-bold text-[#F5EFE2]"
                >
                  <option value={10}>Lớp 10</option>
                  <option value={11}>Lớp 11</option>
                  <option value={12}>Lớp 12</option>
                </select>

                <button
                  type="button"
                  onClick={() => void handleCopyInvite(st)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#251E35] text-[#DCC8FF] text-xs font-bold hover:bg-[#312846] cursor-pointer"
                >
                  {copiedId === st.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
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
                  title="Cấp lại mật khẩu mới"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#251E35] text-[#FFC48C] text-xs font-bold hover:bg-[#312846] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset MK</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleDelete(st)}
                  title="Xóa tài khoản học sinh"
                  className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
