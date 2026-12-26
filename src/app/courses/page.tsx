"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Clock, Search, ArrowRight, CheckCircle2 } from "lucide-react";
import { useBloomistry } from "@/lib/store";
import { CHEMISTRY_CATEGORIES } from "@/data/courses";

export default function CoursesPage() {
  const { courses, completedLessons, user } = useBloomistry();
  const [grade, setGrade] = useState<number | "all">("all");
  const [category, setCategory] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      const okGrade = grade === "all" || c.grade === grade;
      const okCat = category === "all" || c.category === category;
      const okQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return okGrade && okCat && okQuery;
    });
  }, [courses, grade, category, search]);

  return (
    <div className="min-h-screen bg-[#0E0B13] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs tracking-[0.28em] uppercase text-[#B49AE8]">
            Thư viện Khóa học • Lớp 8 – 12
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#F5EFE2]">
            Hành trình Hóa học theo Khối lớp
          </h1>
          <p className="text-sm sm:text-base text-[#B8AEC9] leading-relaxed">
            Mỗi khóa học được biên soạn theo chương trình phổ thông Việt Nam, kết
            hợp ký hiệu toán – hóa học chuẩn xác và ví dụ gắn liền với thiên nhiên.
          </p>
        </div>

        {/* Filters */}
        <div className="floral-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#B8AEC9] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm kiếm khóa học hoặc chủ đề..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#0E0B13] border border-[#DCC8FF]/20 text-sm text-[#F5EFE2] placeholder:text-[#B8AEC9]/60 focus:outline-none focus:border-[#B49AE8]"
              />
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <button
                onClick={() => setGrade("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs cursor-pointer ${
                  grade === "all"
                    ? "bg-[#B49AE8] text-[#09070D] font-semibold"
                    : "bg-[#0E0B13] text-[#B8AEC9] border border-[#DCC8FF]/15"
                }`}
              >
                Tất cả khối
              </button>
              {[8, 9, 10, 11, 12].map((g) => (
                <button
                  key={g}
                  onClick={() => setGrade(g)}
                  className={`px-3.5 py-1.5 rounded-full text-xs cursor-pointer ${
                    grade === g
                      ? "bg-[#D8466E] text-[#F5EFE2] font-medium"
                      : "bg-[#0E0B13] text-[#B8AEC9] border border-[#DCC8FF]/15"
                  }`}
                >
                  Lớp {g}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => setCategory("all")}
              className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                category === "all"
                  ? "bg-[#4E2860] text-[#FFC48C]"
                  : "text-[#B8AEC9] hover:text-[#F5EFE2]"
              }`}
            >
              Mọi chuyên đề
            </button>
            {CHEMISTRY_CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.title)}
                className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                  category === c.title
                    ? "bg-[#4E2860] text-[#FFC48C]"
                    : "text-[#B8AEC9] hover:text-[#F5EFE2]"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {filtered.length === 0 ? (
          <div className="floral-card rounded-2xl p-12 text-center text-[#B8AEC9]">
            Không có khóa học nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course) => {
              const allLessons = course.chapters.flatMap((ch) => ch.lessons);
              const done = allLessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              const pct =
                allLessons.length > 0
                  ? Math.round((done / allLessons.length) * 100)
                  : 0;

              return (
                <div
                  key={course.id}
                  className="floral-card rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="h-32 p-5 flex flex-col justify-between"
                      style={{
                        background: `linear-gradient(135deg, ${course.accentColor}30 0%, #15101D 88%)`,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-[11px] bg-[#09070D]/75 border border-[#DCC8FF]/20 text-[#DCC8FF]">
                          Lớp {course.grade}
                        </span>
                        <span className="text-xs text-[#F5EFE2]/80">
                          {course.category}
                        </span>
                      </div>
                      <span className="text-xs text-[#FFC48C]">
                        Giảng viên: {course.instructor}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <h2 className="font-editorial text-2xl text-[#F5EFE2] leading-snug">
                        {course.title}
                      </h2>
                      <p className="text-sm text-[#B8AEC9] leading-relaxed">
                        {course.description}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-[#B8AEC9] pt-2">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-[#B49AE8]" />
                          {allLessons.length} bài học
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#FFC48C]" />
                          {course.durationHours} giờ
                        </span>
                        {done > 0 && (
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {done}/{allLessons.length}
                          </span>
                        )}
                      </div>

                      {user && (
                        <div className="pt-2">
                          <div className="h-1.5 rounded-full bg-[#09070D] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#B49AE8] to-[#FF9FC5]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1C1526] border border-[#DCC8FF]/20 text-sm text-[#F5EFE2] hover:border-[#FFC48C]/60 hover:text-[#FFC48C] transition-colors"
                    >
                      <span>Bắt đầu học</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
