"use client";

import React, { useState } from "react";
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Pin,
  Send,
  Trash2,
  Wallet,
  XCircle,
} from "lucide-react";
import type { AccountRecord } from "@/lib/auth-accounts";
import {
  addAnnouncement,
  AttendanceStatus,
  ClassAnnouncement,
  deleteAnnouncement,
  setStudentAttendance,
  togglePinAnnouncement,
  TuitionEntry,
  updateStudentTuition,
} from "@/lib/teacher-ops";
import { getTodayIsoDate } from "@/lib/learning-progress";

interface TeacherCommsAndOpsProps {
  mode: "announcements" | "tuition";
  students: AccountRecord[];
  announcements: ClassAnnouncement[];
  onAnnouncementsChange: (next: ClassAnnouncement[]) => void;
  attendanceMap: Record<string, Record<string, AttendanceStatus>>;
  onAttendanceChange: (
    next: Record<string, Record<string, AttendanceStatus>>
  ) => void;
  tuitionMap: Record<string, Record<string, TuitionEntry>>;
  onTuitionChange: (
    next: Record<string, Record<string, TuitionEntry>>
  ) => void;
  onNotice: (msg: string) => void;
}

export function TeacherCommsAndOps({
  mode,
  students,
  announcements,
  onAnnouncementsChange,
  attendanceMap,
  onAttendanceChange,
  tuitionMap,
  onTuitionChange,
  onNotice,
}: TeacherCommsAndOpsProps) {
  // Announcement form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [gradeScope, setGradeScope] = useState<"all" | 10 | 11 | 12>("all");
  const [scheduleTime, setScheduleTime] = useState("");
  const [pinned, setPinned] = useState(true);

  // Attendance & Tuition date/month pickers
  const [selectedDate, setSelectedDate] = useState(getTodayIsoDate());
  const [selectedMonth, setSelectedMonth] = useState(
    getTodayIsoDate().slice(0, 7)
  );
  const [opsSubTab, setOpsSubTab] = useState<"attendance" | "tuition">(
    "attendance"
  );

  const handlePublishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const next = addAnnouncement({
      title: title.trim(),
      content: content.trim(),
      gradeScope,
      scheduleTime: scheduleTime.trim() || undefined,
      pinned,
    });
    onAnnouncementsChange(next);
    setTitle("");
    setContent("");
    setScheduleTime("");
    onNotice("Đã đăng Thông báo mới — hiện ngay trên Trang chủ Học sinh!");
  };

  if (mode === "announcements") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
            Thông báo Lớp học & Lịch học tuần tới
          </h1>
          <p className="text-xs font-semibold text-[#64748B] mt-0.5">
            Thông báo đăng tại đây sẽ hiển thị trực tiếp lên Trang chủ học sinh đúng theo lớp được chọn.
          </p>
        </div>

        <form
          onSubmit={handlePublishAnnouncement}
          className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tiêu đề thông báo / Lịch học tuần tới..."
              className="md:col-span-2 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-bold text-[#0F172A]"
            />
            <select
              value={String(gradeScope)}
              onChange={(e) =>
                setGradeScope(
                  e.target.value === "all"
                    ? "all"
                    : (Number(e.target.value) as 10 | 11 | 12)
                )
              }
              className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-extrabold text-[#0F172A]"
            >
              <option value="all">Gửi Toàn bộ các lớp</option>
              <option value="10">Chỉ gửi Lớp 10</option>
              <option value="11">Chỉ gửi Lớp 11</option>
              <option value="12">Chỉ gửi Lớp 12</option>
            </select>
          </div>

          <textarea
            rows={3}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Nội dung dặn dò học sinh, nội dung buổi học Google Meet tuần tới..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-medium text-[#0F172A]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                placeholder="Thời gian (VD: Thứ 4 • 19:30)"
                className="px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]"
              />
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#334155] cursor-pointer">
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={(e) => setPinned(e.target.checked)}
                  className="rounded"
                />
                <span>Ghim lên đầu Trang chủ</span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Đăng thông báo</span>
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {announcements.map((a) => (
            <div
              key={a.id}
              className={`rounded-2xl bg-white border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                a.pinned ? "border-[#93C5FD] bg-[#F8FBFF]" : "border-[#DCE7F5]"
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Bell className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-sm font-extrabold text-[#0F172A]">
                    {a.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[10.5px] font-extrabold">
                    {a.gradeScope === "all" ? "Toàn lớp" : `Lớp ${a.gradeScope}`}
                  </span>
                  {a.scheduleTime && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10.5px] font-extrabold">
                      {a.scheduleTime}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#475569] leading-relaxed">
                  {a.content}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onAnnouncementsChange(togglePinAnnouncement(a.id))
                  }
                  title="Ghim / Bỏ ghim"
                  className={`p-2 rounded-xl cursor-pointer ${
                    a.pinned
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "bg-[#F8FAFC] text-[#94A3B8]"
                  }`}
                >
                  <Pin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAnnouncementsChange(deleteAnnouncement(a.id))
                  }
                  title="Xóa thông báo"
                  className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // TUITION & MEET ATTENDANCE MODE
  const dayRecords = attendanceMap[selectedDate] || {};
  const monthRecords = tuitionMap[selectedMonth] || {};
  const totalCollected = students.reduce((acc, st) => {
    const entry = monthRecords[st.id];
    return acc + (entry?.paid ? entry.amount || 500000 : 0);
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
            Điểm danh Google Meet & Quản lý Học phí
          </h1>
          <p className="text-xs font-semibold text-[#64748B] mt-0.5">
            Tick nhanh tình trạng tham gia buổi học trực tuyến và theo dõi học phí từng tháng.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpsSubTab("attendance")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              opsSubTab === "attendance"
                ? "bg-[#2563EB] text-white"
                : "bg-white border border-[#DCE7F5] text-[#475569]"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Điểm danh Meet</span>
          </button>
          <button
            type="button"
            onClick={() => setOpsSubTab("tuition")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              opsSubTab === "tuition"
                ? "bg-[#2563EB] text-white"
                : "bg-white border border-[#DCE7F5] text-[#475569]"
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Học phí tháng</span>
          </button>
        </div>
      </div>

      {opsSubTab === "attendance" ? (
        <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-extrabold text-[#334155]">
                Chọn ngày buổi học Google Meet:
              </span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-extrabold text-[#0F172A]"
              />
            </div>

            <div className="text-xs font-extrabold text-[#2563EB]">
              Có mặt:{" "}
              {
                students.filter((s) => dayRecords[s.id] === "present").length
              }
              /{students.length} học sinh
            </div>
          </div>

          <div className="space-y-2">
            {students.map((st) => {
              const status = dayRecords[st.id];
              return (
                <div
                  key={st.id}
                  className="rounded-xl bg-[#F8FBFF] border border-[#E2ECF8] px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-extrabold text-[#0F172A]">
                      {st.name}
                    </div>
                    <div className="text-xs font-semibold text-[#64748B]">
                      Lớp {st.assignedGrade} • {st.email}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        {
                          val: "present",
                          label: "Có mặt",
                          icon: CheckCircle2,
                          activeCls: "bg-emerald-600 text-white border-emerald-600",
                        },
                        {
                          val: "late",
                          label: "Muộn",
                          icon: Clock,
                          activeCls: "bg-amber-500 text-white border-amber-500",
                        },
                        {
                          val: "absent",
                          label: "Vắng",
                          icon: XCircle,
                          activeCls: "bg-rose-600 text-white border-rose-600",
                        },
                      ] as const
                    ).map((opt) => {
                      const Icon = opt.icon;
                      const isActive = status === opt.val;
                      return (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() =>
                            onAttendanceChange(
                              setStudentAttendance(selectedDate, st.id, opt.val)
                            )
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer transition-colors ${
                            isActive
                              ? opt.activeCls
                              : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-[#F1F5F9]"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-extrabold text-[#334155]">
                Tháng học phí:
              </span>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-extrabold text-[#0F172A]"
              />
            </div>

            <div className="px-4 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-700">
              Tổng đã thu: {totalCollected.toLocaleString("vi-VN")} đ
            </div>
          </div>

          <div className="space-y-2.5">
            {students.map((st) => {
              const entry: TuitionEntry = monthRecords[st.id] || {
                paid: false,
                amount: 500000,
                note: "",
              };

              return (
                <div
                  key={st.id}
                  className="rounded-xl bg-[#F8FBFF] border border-[#E2ECF8] p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-extrabold text-[#0F172A]">
                      {st.name}{" "}
                      <span className="text-xs font-bold text-[#2563EB]">
                        (Lớp {st.assignedGrade})
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#64748B]">
                      {entry.paid
                        ? `Đã đóng ngày ${entry.paidAt || "hôm nay"}`
                        : "Chưa đóng học phí tháng này"}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      step={50000}
                      value={entry.amount}
                      onChange={(e) =>
                        onTuitionChange(
                          updateStudentTuition(selectedMonth, st.id, {
                            amount: Number(e.target.value) || 0,
                          })
                        )
                      }
                      className="w-28 px-2.5 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-xs font-extrabold text-[#0F172A]"
                    />
                    <input
                      type="text"
                      value={entry.note || ""}
                      onChange={(e) =>
                        onTuitionChange(
                          updateStudentTuition(selectedMonth, st.id, {
                            note: e.target.value,
                          })
                        )
                      }
                      placeholder="Ghi chú (CK/Tiền mặt)"
                      className="w-40 px-2.5 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onTuitionChange(
                          updateStudentTuition(selectedMonth, st.id, {
                            paid: !entry.paid,
                          })
                        )
                      }
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                        entry.paid
                          ? "bg-emerald-600 text-white"
                          : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                      }`}
                    >
                      {entry.paid ? "Đã đóng ✓" : "Chưa đóng"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
