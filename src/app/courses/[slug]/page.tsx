"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  PlayCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useBloomistry } from "@/lib/store";
import { MathFormula } from "@/components/MathFormula";
import { formatFormulaUnicode } from "@/lib/chemistry";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const {
    courses,
    completedLessons,
    savedLessons,
    toggleCompleteLesson,
    toggleSaveLesson,
  } = useBloomistry();

  const course = useMemo(
    () => courses.find((c) => c.slug === params.slug) || courses[0],
    [courses, params.slug]
  );

  const flatLessons = useMemo(
    () => course.chapters.flatMap((ch) => ch.lessons),
    [course]
  );

  const [activeLessonId, setActiveLessonId] = useState<string>(
    flatLessons[0]?.id || ""
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const activeIndex = Math.max(
    0,
    flatLessons.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = flatLessons[activeIndex] || flatLessons[0];

  const isCompleted = lesson ? completedLessons.includes(lesson.id) : false;
  const isSaved = lesson ? savedLessons.includes(lesson.id) : false;

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#0E0B13] pt-32 px-6 text-center text-[#B8AEC9]">
        Khóa học hiện chưa có bài giảng.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0E0B13] pt-24 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#B8AEC9] hover:text-[#DCC8FF] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Thư viện khóa học</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Course Navigation Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3 floral-card rounded-2xl p-5 space-y-5 lg:sticky lg:top-24">
            <div className="space-y-1.5 pb-4 border-b border-[#DCC8FF]/12">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#FFC48C]">
                Lớp {course.grade} • {course.category}
              </span>
              <h2 className="font-editorial text-2xl text-[#F5EFE2] leading-snug">
                {course.title}
              </h2>
            </div>

            <div className="space-y-4">
              {course.chapters.map((chapter) => (
                <div key={chapter.id} className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8AEC9]">
                    {chapter.title}
                  </h3>
                  <div className="space-y-1.5">
                    {chapter.lessons.map((l) => {
                      const active = l.id === lesson.id;
                      const done = completedLessons.includes(l.id);
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => {
                            setActiveLessonId(l.id);
                            setAnswers({});
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm flex items-start gap-2.5 transition-colors cursor-pointer ${
                            active
                              ? "bg-[#4E2860]/55 text-[#F5EFE2] border border-[#B49AE8]/40"
                              : "text-[#B8AEC9] hover:bg-[#1C1526] hover:text-[#F5EFE2]"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#B49AE8]/50 shrink-0 mt-0.5" />
                          )}
                          <span className="leading-snug">{l.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Readable Lesson Content (calm, distraction-free) */}
          <article className="lg:col-span-8 xl:col-span-9 space-y-8">
            <div className="floral-card rounded-3xl p-6 sm:p-10 space-y-8">
              {/* Lesson Header */}
              <div className="space-y-4 pb-6 border-b border-[#DCC8FF]/12">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#B8AEC9]">
                    <Clock className="w-3.5 h-3.5 text-[#FFC48C]" />
                    Thời lượng ước tính: {lesson.durationMinutes} phút
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSaveLesson(lesson.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                        isSaved
                          ? "bg-[#FFC48C]/15 border-[#FFC48C]/50 text-[#FFC48C]"
                          : "bg-[#0E0B13] border-[#DCC8FF]/20 text-[#B8AEC9] hover:text-[#F5EFE2]"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{isSaved ? "Đã lưu" : "Lưu bài"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompleteLesson(lesson.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        isCompleted
                          ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-200"
                          : "bg-[#B49AE8] text-[#09070D]"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isCompleted ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}</span>
                    </button>
                  </div>
                </div>

                <h1 className="font-editorial text-3xl sm:text-5xl text-[#F5EFE2] leading-tight">
                  {lesson.title}
                </h1>
                <p className="text-[#F5EFE2]/80 text-base leading-relaxed">
                  {lesson.introduction}
                </p>
              </div>

              {/* Learning Objectives */}
              <div className="p-5 rounded-2xl bg-[#0E0B13]/85 border border-[#B49AE8]/25 space-y-2.5">
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#DCC8FF] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFC48C]" />
                  Mục tiêu bài học
                </h2>
                <ul className="space-y-2 text-sm text-[#F5EFE2]/90">
                  {lesson.objectives.map((obj, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="text-[#FFC48C]">•</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Video Area (when available) */}
              {lesson.videoSummary && (
                <div className="p-5 rounded-2xl bg-[#1C1526]/70 border border-[#DCC8FF]/15 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#4E2860]/60 flex items-center justify-center shrink-0">
                    <PlayCircle className="w-7 h-7 text-[#FFC48C]" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#DCC8FF]">
                      <span>Video minh họa bài giảng</span>
                      <span>•</span>
                      <span>{lesson.videoSummary.duration}</span>
                    </div>
                    <h3 className="font-medium text-[#F5EFE2]">
                      {lesson.videoSummary.title}
                    </h3>
                    <p className="text-xs text-[#B8AEC9]">
                      {lesson.videoSummary.caption}
                    </p>
                  </div>
                </div>
              )}

              {/* Theory Sections with KaTeX */}
              <div className="space-y-7">
                {lesson.theory.map((sec, idx) => (
                  <section key={idx} className="space-y-3">
                    <h2 className="font-editorial text-2xl sm:text-3xl text-[#DCC8FF]">
                      {sec.heading}
                    </h2>
                    <p className="text-[#F5EFE2]/88 leading-relaxed text-[15px]">
                      {sec.body}
                    </p>
                    {sec.formula && (
                      <div className="my-4 p-4 rounded-xl bg-[#09070D] border border-[#DCC8FF]/15 overflow-x-auto text-center">
                        <MathFormula latex={sec.formula} displayMode />
                      </div>
                    )}
                    {sec.note && (
                      <p className="text-xs text-[#FFC48C]/90 bg-[#FFC48C]/8 border-l-2 border-[#FFC48C] pl-3.5 py-2 rounded-r-lg">
                        Lưu ý: {sec.note}
                      </p>
                    )}
                  </section>
                ))}
              </div>

              {/* Important Definitions */}
              {lesson.definitions.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-editorial text-2xl text-[#FF9FC5]">
                    Khái niệm trọng tâm
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {lesson.definitions.map((d, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#0E0B13]/80 border border-[#DCC8FF]/12 space-y-1"
                      >
                        <div className="text-sm font-semibold text-[#DCC8FF]">
                          {d.term}
                        </div>
                        <p className="text-xs text-[#B8AEC9] leading-relaxed">
                          {d.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Worked Examples */}
              {lesson.examples.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-editorial text-2xl text-[#FFC48C]">
                    Ví dụ minh họa
                  </h2>
                  {lesson.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#15101D] border border-[#FFC48C]/20 space-y-2"
                    >
                      <h3 className="text-sm font-semibold text-[#F5EFE2]">
                        {ex.title}
                      </h3>
                      {ex.equation && (
                        <div className="text-base font-medium text-[#DCC8FF] chem-formula">
                          {formatFormulaUnicode(ex.equation)}
                        </div>
                      )}
                      <p className="text-sm text-[#B8AEC9] leading-relaxed">
                        {ex.solution}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Interactive Lesson Exercises */}
              {lesson.exercises.length > 0 && (
                <div className="space-y-5 pt-4 border-t border-[#DCC8FF]/12">
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#F5EFE2]">
                    Bài tập củng cố
                  </h2>
                  {lesson.exercises.map((ex, exIdx) => {
                    const chosen = answers[ex.id];
                    const answered = chosen !== undefined;
                    return (
                      <div
                        key={ex.id}
                        className="p-5 rounded-2xl bg-[#0E0B13]/85 border border-[#DCC8FF]/15 space-y-4"
                      >
                        <p className="text-sm sm:text-base text-[#F5EFE2] font-medium">
                          Câu {exIdx + 1}: {ex.question}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {ex.options.map((opt, optIdx) => {
                            const isPicked = chosen === optIdx;
                            const isRight = optIdx === ex.correctIndex;
                            let cls =
                              "bg-[#15101D] border-[#DCC8FF]/15 text-[#F5EFE2] hover:border-[#B49AE8]";
                            if (answered) {
                              if (isRight) {
                                cls =
                                  "bg-emerald-500/15 border-emerald-400/60 text-emerald-200";
                              } else if (isPicked) {
                                cls =
                                  "bg-[#D8466E]/20 border-[#D8466E] text-[#FF9FC5]";
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [ex.id]: optIdx,
                                  }))
                                }
                                className={`p-3 rounded-xl border text-left text-sm flex items-center justify-between cursor-pointer ${cls}`}
                              >
                                <span>{opt}</span>
                                {answered && isRight && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                )}
                                {answered && isPicked && !isRight && (
                                  <XCircle className="w-4 h-4 text-[#FF9FC5] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div className="p-3.5 rounded-xl bg-[#1C1526] border border-[#B49AE8]/25 text-xs sm:text-sm text-[#F5EFE2]/90">
                            <strong className="text-[#FFC48C]">Giải thích: </strong>
                            {ex.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Previous / Next Lesson Navigation */}
              <div className="pt-6 border-t border-[#DCC8FF]/12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() => {
                    if (activeIndex > 0) {
                      setActiveLessonId(flatLessons[activeIndex - 1].id);
                      setAnswers({});
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#15101D] border border-[#DCC8FF]/15 text-xs sm:text-sm text-[#F5EFE2] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Bài trước</span>
                </button>
                <button
                  type="button"
                  disabled={activeIndex >= flatLessons.length - 1}
                  onClick={() => {
                    if (activeIndex < flatLessons.length - 1) {
                      setActiveLessonId(flatLessons[activeIndex + 1].id);
                      setAnswers({});
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B49AE8] text-[#09070D] font-medium text-xs sm:text-sm disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Bài tiếp theo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
