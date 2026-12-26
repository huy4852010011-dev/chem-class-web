"use client";

import React from "react";
import Link from "next/link";
import { Award, Bookmark, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import { useBloomistry } from "@/lib/store";

export default function StudentDashboardPage() {
  const { user, courses, completedLessons, savedLessons, quizAttempts } =
    useBloomistry();

  const allLessons = courses.flatMap((c) =>
    c.chapters.flatMap((ch) =>
      ch.lessons.map((l) => ({ ...l, courseSlug: c.slug, courseTitle: c.title }))
    )
  );
  const savedItems = allLessons.filter((l) => savedLessons.includes(l.id));
  const overallPct =
    allLessons.length > 0
      ? Math.round((completedLessons.length / allLessons.length) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#0E0B13] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs tracking-[0.26em] uppercase text-[#B49AE8]">
              Không gian Học sinh
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#F5EFE2] mt-1">
              Xin chào, {user?.name || "Bạn học mới"}
            </h1>
          </div>
          {!user && (
            <Link
              href="/auth"
              className="px-5 py-2.5 rounded-full bg-[#B49AE8] text-[#09070D] text-xs font-semibold"
            >
              Đăng nhập Demo để lưu hồ sơ
            </Link>
          )}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="floral-card rounded-2xl p-5">
            <span className="text-xs text-[#B8AEC9]">Tiến độ tổng quan</span>
            <div className="font-editorial text-3xl text-[#DCC8FF] mt-1">
              {overallPct}%
            </div>
          </div>
          <div className="floral-card rounded-2xl p-5">
            <span className="text-xs text-[#B8AEC9]">Bài đã hoàn thành</span>
            <div className="font-editorial text-3xl text-emerald-300 mt-1">
              {completedLessons.length}/{allLessons.length}
            </div>
          </div>
          <div className="floral-card rounded-2xl p-5">
            <span className="text-xs text-[#B8AEC9]">Bài học đã lưu</span>
            <div className="font-editorial text-3xl text-[#FFC48C] mt-1">
              {savedItems.length}
            </div>
          </div>
          <div className="floral-card rounded-2xl p-5">
            <span className="text-xs text-[#B8AEC9]">Điểm tích lũy</span>
            <div className="font-editorial text-3xl text-[#FF9FC5] mt-1">
              {user?.points ?? 0}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Enrolled Courses */}
          <div className="lg:col-span-7 floral-card rounded-2xl p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#F5EFE2] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#B49AE8]" />
              Khóa học đang theo học
            </h2>
            <div className="space-y-3">
              {courses.map((c) => {
                const lessons = c.chapters.flatMap((ch) => ch.lessons);
                const done = lessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                const pct =
                  lessons.length > 0 ? Math.round((done / lessons.length) * 100) : 0;
                return (
                  <Link
                    key={c.id}
                    href={`/courses/${c.slug}`}
                    className="block p-4 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/12 hover:border-[#B49AE8]/45 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium text-[#F5EFE2]">
                          {c.title}
                        </div>
                        <div className="text-xs text-[#B8AEC9] mt-0.5">
                          Lớp {c.grade} • {done}/{lessons.length} bài hoàn thành
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#FFC48C] shrink-0" />
                    </div>
                    <div className="mt-3 h-1.5 rounded-full bg-[#15101D] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#B49AE8] to-[#FF9FC5]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Column: Badges, Saved Lessons, Quiz Results */}
          <div className="lg:col-span-5 space-y-6">
            <div className="floral-card rounded-2xl p-6 space-y-3">
              <h2 className="font-editorial text-2xl text-[#F5EFE2] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#FFC48C]" />
                Huy hiệu Thành tựu
              </h2>
              <div className="flex flex-wrap gap-2">
                {(user?.badges || ["Người Khởi Hành"]).map((b) => (
                  <span
                    key={b}
                    className="px-3.5 py-1.5 rounded-full bg-[#4E2860]/45 border border-[#B49AE8]/35 text-xs text-[#DCC8FF]"
                  >
                    ✦ {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="floral-card rounded-2xl p-6 space-y-3">
              <h2 className="font-editorial text-2xl text-[#F5EFE2] flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-[#FF9FC5]" />
                Bài học đã lưu
              </h2>
              {savedItems.length === 0 ? (
                <p className="text-sm text-[#B8AEC9]">Chưa có bài học nào được lưu.</p>
              ) : (
                <ul className="space-y-2">
                  {savedItems.map((l) => (
                    <li key={l.id}>
                      <Link
                        href={`/courses/${l.courseSlug}`}
                        className="block p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/10 hover:border-[#FFC48C]/40 text-sm text-[#F5EFE2]"
                      >
                        {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="floral-card rounded-2xl p-6 space-y-3">
              <h2 className="font-editorial text-2xl text-[#F5EFE2] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Kết quả Luyện tập gần đây
              </h2>
              <ul className="space-y-2 text-sm">
                {quizAttempts.slice(0, 3).map((a) => (
                  <li
                    key={a.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/10"
                  >
                    <span className="text-[#F5EFE2]">{a.title}</span>
                    <span className="text-[#FFC48C] font-medium">
                      {a.score}/{a.total}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
