"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileDown,
  FileText,
  Lightbulb,
  Pencil,
  RotateCcw,
  Save,
  Sparkles,
  Video,
  XCircle,
} from "lucide-react";
import { getLessonDetailById } from "@/data/lesson-details";
import {
  loadLearningState,
  markLessonCompleted,
  saveLessonQuizResult,
} from "@/lib/learning-progress";

const CUSTOM_LINKS_KEY = "aio_chem_lesson_custom_links_v1";

interface CustomLessonLinks {
  meetLink?: string;
  meetSchedule?: string;
  wordLink?: string;
  pdfLink?: string;
}

export default function LessonDetailPage() {
  const params = useParams<{ lessonId: string }>();
  const lessonId = params?.lessonId || "l10-c1-1";
  const lesson = getLessonDetailById(lessonId);

  // Custom links editable by teacher (persisted in localStorage)
  const [meetLink, setMeetLink] = useState(lesson.meetLink);
  const [meetSchedule, setMeetSchedule] = useState(lesson.meetSchedule);
  const [wordLink, setWordLink] = useState(lesson.wordLink);
  const [pdfLink, setPdfLink] = useState(lesson.pdfLink);
  const [editingLinks, setEditingLinks] = useState(false);
  const [copiedMeet, setCopiedMeet] = useState(false);

  // Online quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // Roadmap completion state
  const [isCompleted, setIsCompleted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 2600);
  };

  useEffect(() => {
    try {
      const state = loadLearningState();
      if (state.doneLessonIds.includes(lessonId)) {
        setIsCompleted(true);
      }
      const savedQuiz = state.quizResults[lessonId];
      if (savedQuiz) {
        setAnswers(savedQuiz.answers);
        setSubmitted(true);
      }
      const rawLinks = localStorage.getItem(CUSTOM_LINKS_KEY);
      if (rawLinks) {
        const allLinks: Record<string, CustomLessonLinks> = JSON.parse(rawLinks);
        const saved = allLinks[lessonId];
        if (saved) {
          if (saved.meetLink) setMeetLink(saved.meetLink);
          if (saved.meetSchedule) setMeetSchedule(saved.meetSchedule);
          if (saved.wordLink) setWordLink(saved.wordLink);
          if (saved.pdfLink) setPdfLink(saved.pdfLink);
        }
      }
    } catch {
      // ignore
    }
  }, [lessonId]);

  const handleSaveLinks = () => {
    try {
      const raw = localStorage.getItem(CUSTOM_LINKS_KEY);
      const all: Record<string, CustomLessonLinks> = raw ? JSON.parse(raw) : {};
      all[lessonId] = { meetLink, meetSchedule, wordLink, pdfLink };
      localStorage.setItem(CUSTOM_LINKS_KEY, JSON.stringify(all));
      setEditingLinks(false);
      showToast("Đã lưu link Google Meet, Word và PDF cho bài học này!");
    } catch {
      // ignore
    }
  };

  const handleCopyMeet = async () => {
    try {
      await navigator.clipboard.writeText(meetLink);
      setCopiedMeet(true);
      setTimeout(() => setCopiedMeet(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleMarkCompleted = () => {
    const { newlyCompleted } = markLessonCompleted(lessonId, 30);
    setIsCompleted(true);
    showToast(
      newlyCompleted
        ? "🎉 Đã lưu hoàn thành bài học trên Lộ trình (+30 XP)!"
        : "✓ Bài học này đã được lưu hoàn thành trên Lộ trình!"
    );
  };

  const totalQuestions = lesson.onlineExercises.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = lesson.onlineExercises.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    const { passed, newlyCompleted } = saveLessonQuizResult(
      lessonId,
      correctCount,
      totalQuestions,
      answers
    );
    if (passed) {
      setIsCompleted(true);
      showToast(
        newlyCompleted
          ? `🎉 Xuất sắc ${correctCount}/${totalQuestions}! Đã lưu hoàn thành bài học (+30 XP)`
          : `✓ Đã cập nhật điểm ${correctCount}/${totalQuestions} vào Lộ trình!`
      );
    } else {
      showToast(
        `Đã lưu kết quả ${correctCount}/${totalQuestions}. Xem giải thích và làm lại để đạt ≥ 60% nhé!`
      );
    }
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen font-notebook-body paper-grain bg-[#F6F6F2] text-[#201F1B] pb-16">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-30 bg-[#F6F6F2]/92 backdrop-blur-md border-b border-[#E5DFD2]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/app?tab=roadmap"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DACB] text-xs font-extrabold text-[#201F1B] hover:bg-[#EFECE3] transition-colors shadow-2xs shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại Lộ trình</span>
            </Link>

            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-[#6B675E] truncate">
              <span className="px-2 py-0.5 rounded-md bg-[#DDEBF8] text-[#1D558F] font-extrabold">
                {lesson.stageCode}
              </span>
              <span>Chương {lesson.chapterNum}: {lesson.chapterTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditingLinks((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DDD6C7] bg-white text-xs font-extrabold text-[#5B5343] hover:bg-[#F2EFE6] cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{editingLinks ? "Đóng chỉnh link" : "Gắn link Meet / Word / PDF"}</span>
            </button>

            <button
              type="button"
              onClick={handleMarkCompleted}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition-colors ${
                isCompleted
                  ? "bg-emerald-600 text-white"
                  : "bg-[#201F1B] text-white hover:bg-[#3A3832]"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? "Đã hoàn thành ✓" : "Đánh dấu đã học"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1040px] mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Title Banner */}
        <div className="rounded-[24px] bg-[#FDFCF9] border-2 border-[#D6E4F0] p-5 sm:p-7 shadow-[0_6px_0_#A7CBEB]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#3574B3] mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#E6F1FB]">
              {lesson.stageName}
            </span>
            <span>•</span>
            <span>
              Chương {lesson.chapterNum}: {lesson.chapterTitle}
            </span>
            <span>•</span>
            <span className="text-[#6B675E]">{lesson.duration}</span>
          </div>
          <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1D19]">
            {lesson.title}
          </h1>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <a
              href="#sec-meet"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF7F0] border border-[#BDE4CD] text-[#156C3D] text-xs font-extrabold hover:brightness-95"
            >
              <Video className="w-3.5 h-3.5" />
              <span>1. Link Google Meet</span>
            </a>
            <a
              href="#sec-content"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF4FC] border border-[#C6DCF5] text-[#1E5692] text-xs font-extrabold hover:brightness-95"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>2. Nội dung bài học</span>
            </a>
            <a
              href="#sec-exercise"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF2E8] border border-[#F6D0B4] text-[#9E4710] text-xs font-extrabold hover:brightness-95"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>3. Bài tập (Word, PDF & Làm Online)</span>
            </a>
          </div>
        </div>

        {/* Teacher Link Editor Panel (Optional Quick Config) */}
        {editingLinks && (
          <div className="rounded-[22px] bg-[#FFFDF7] border-2 border-dashed border-[#C7B99B] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-notebook-display text-base font-extrabold text-[#3E3524]">
                Cài đặt nhanh đường dẫn cho {lesson.title}
              </h2>
              <span className="text-[11px] font-bold text-[#7A6F5A]">
                Lưu tự động trên trình duyệt
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-extrabold text-[#4E4637]">Link phòng Google Meet</span>
                <input
                  type="url"
                  value={meetLink}
                  onChange={(e) => setMeetLink(e.target.value)}
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD7C5] bg-white font-semibold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-extrabold text-[#4E4637]">Lịch học / Ghi chú phòng Meet</span>
                <input
                  type="text"
                  value={meetSchedule}
                  onChange={(e) => setMeetSchedule(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD7C5] bg-white font-semibold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-extrabold text-[#4E4637]">Link file Word (.docx)</span>
                <input
                  type="url"
                  value={wordLink}
                  onChange={(e) => setWordLink(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD7C5] bg-white font-semibold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-extrabold text-[#4E4637]">Link file PDF (.pdf)</span>
                <input
                  type="url"
                  value={pdfLink}
                  onChange={(e) => setPdfLink(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD7C5] bg-white font-semibold"
                />
              </label>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveLinks}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3574B3] text-white text-xs font-extrabold hover:bg-[#2A5E94] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu đường dẫn</span>
              </button>
            </div>
          </div>
        )}

        {/* =============================================================== */}
        {/* MỤC 1: LINK GOOGLE MEET                                         */}
        {/* =============================================================== */}
        <section
          id="sec-meet"
          className="rounded-[24px] bg-[#FDFCF9] border-2 border-[#C3E5D2] p-5 sm:p-6 shadow-[0_5px_0_#C3E5D2]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#E4F7EC] border border-[#B5E3C8] flex items-center justify-center text-[#16794B] shrink-0">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16794B]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>1. Lớp học trực tuyến — Google Meet</span>
                </div>
                <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold mt-0.5">
                  Phòng học trực tiếp cùng Thầy Huy
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#6B675E] mt-1">
                  {meetSchedule}
                </p>
                <p className="text-xs font-mono text-[#3574B3] mt-1 break-all">
                  {meetLink}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyMeet}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#D8E5DD] text-xs font-extrabold text-[#36413B] hover:bg-[#F3F8F5] cursor-pointer"
              >
                {copiedMeet ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Đã chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Sao chép link</span>
                  </>
                )}
              </button>

              <a
                href={meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#16794B] text-white text-xs sm:text-sm font-extrabold hover:bg-[#11603B] shadow-sm transition-colors"
              >
                <span>Vào Google Meet</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* MỤC 2: NỘI DUNG BÀI HỌC                                         */}
        {/* =============================================================== */}
        <section
          id="sec-content"
          className="rounded-[24px] bg-[#FDFCF9] border-2 border-[#E4DEC9] p-5 sm:p-7 space-y-6 shadow-[0_5px_0_#E4DEC9]"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-dashed border-[#DDD6C6]">
            <div className="w-10 h-10 rounded-xl bg-[#E8F2FC] border border-[#C6DCF5] flex items-center justify-center text-[#245C99]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#3574B3]">
                2. Nội dung bài học
              </div>
              <h2 className="font-notebook-display text-xl font-extrabold">
                Kiến thức trọng tâm & Ví dụ minh họa
              </h2>
            </div>
          </div>

          {/* Mục tiêu bài học */}
          <div className="rounded-2xl bg-[#F5F9FD] border border-[#D4E6F7] p-4 space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#245C99]">
              Mục tiêu cần đạt
            </div>
            <ul className="space-y-1.5 text-sm font-semibold text-[#2E343B]">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#3574B3] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Các mục lý thuyết */}
          <div className="space-y-5">
            {lesson.theorySections.map((sec, idx) => (
              <div key={idx} className="space-y-2.5">
                <h3 className="font-notebook-display text-lg font-extrabold text-[#1E1D19]">
                  {sec.heading}
                </h3>
                <ul className="space-y-2 text-[14.5px] leading-relaxed text-[#2F2D28]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="pl-1">
                      {b}
                    </li>
                  ))}
                </ul>

                {sec.formulaBox && (
                  <div className="rounded-2xl bg-[#FBF7EC] border-l-4 border-[#3574B3] px-4 py-3 font-mono text-xs sm:text-sm font-bold text-[#1E3A5F] whitespace-pre-line">
                    {sec.formulaBox}
                  </div>
                )}

                {sec.note && (
                  <div className="rounded-2xl bg-[#FFF6EB] border border-[#F5D6B3] px-4 py-2.5 flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#8A4611]">
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    <span>{sec.note}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Ví dụ minh họa */}
          <div className="rounded-2xl bg-[#FAF8F2] border border-[#E5DEC9] p-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#6E56CF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ví dụ minh họa có lời giải</span>
            </div>
            <p className="text-sm font-extrabold text-[#1E1D19]">
              {lesson.workedExample.prompt}
            </p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#3A3730]">
              {lesson.workedExample.steps.map((st, sIdx) => (
                <li key={sIdx}>{st}</li>
              ))}
            </ol>
            <div className="pt-2 border-t border-dashed border-[#DDD6C6] text-sm font-extrabold text-emerald-700">
              ⇒ Đáp số: {lesson.workedExample.answer}
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* MỤC 3: BÀI TẬP (3A: LINK WORD & PDF + 3B: LÀM BÀI TẬP ONLINE)   */}
        {/* =============================================================== */}
        <section
          id="sec-exercise"
          className="rounded-[24px] bg-[#FDFCF9] border-2 border-[#F1D5BC] p-5 sm:p-7 space-y-6 shadow-[0_5px_0_#F1D5BC]"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-dashed border-[#EAD5C2]">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0E3] border border-[#F5CEAE] flex items-center justify-center text-[#B85012]">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B85012]">
                3. Bài tập thực hành
              </div>
              <h2 className="font-notebook-display text-xl font-extrabold">
                Tải phiếu bài tập (Word / PDF) & Làm bài Online
              </h2>
            </div>
          </div>

          {/* 3A: Link Word & Link PDF */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6B675E]">
              Phần A — Phiếu bài tập tải về (Word & PDF)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Word Card */}
              <a
                href={wordLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#EEF5FE] border-2 border-[#C4DCF8] p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#2B579A] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                    W
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1E4785]">
                      Tài liệu Word (.docx)
                    </div>
                    <div className="text-xs font-semibold text-[#5A6C86] truncate mt-0.5">
                      {lesson.wordFileName}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#C4DCF8] text-[#1E4785] text-xs font-extrabold shrink-0 group-hover:bg-[#2B579A] group-hover:text-white transition-colors">
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Mở Word</span>
                </span>
              </a>

              {/* PDF Card */}
              <a
                href={pdfLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#FFF0F0] border-2 border-[#F6C8C8] p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#D9383A] text-white flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#9E2224]">
                      Tài liệu PDF (.pdf)
                    </div>
                    <div className="text-xs font-semibold text-[#875858] truncate mt-0.5">
                      {lesson.pdfFileName}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#F6C8C8] text-[#9E2224] text-xs font-extrabold shrink-0 group-hover:bg-[#D9383A] group-hover:text-white transition-colors">
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Mở PDF</span>
                </span>
              </a>
            </div>
          </div>

          <hr className="border-t border-dashed border-[#EAD5C2]" />

          {/* 3B: Chuyển sang trang riêng Làm bài tập 4 dạng (Tone hồng) */}
          <div className="rounded-[22px] bg-gradient-to-br from-[#FFF1F6] via-[#FFE8F0] to-[#FFF6F9] border-2 border-[#F5B8D0] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FCE7F3] border border-[#F5B8D0] text-[11px] font-extrabold text-[#BE185D]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Phần B — Làm bài tập Online trên trang riêng</span>
              </div>
              <h3 className="font-notebook-display text-lg sm:text-xl font-extrabold text-[#6B1037]">
                Bộ bài tập đầy đủ 4 dạng chuẩn mới
              </h3>
              <div className="flex flex-wrap gap-1.5 text-xs font-bold text-[#8C365C]">
                <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#F5C2D6]">
                  1. Trắc nghiệm
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#F5C2D6]">
                  2. Đúng / Sai
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#F5C2D6]">
                  3. Trả lời ngắn
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#F5C2D6]">
                  4. Tự luận (gửi thầy chấm)
                </span>
              </div>
            </div>

            <Link
              href={`/app/lesson/${lessonId}/exercise`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#DB2777] text-white text-sm font-extrabold shadow-[0_10px_22px_-6px_rgba(219,39,119,0.5)] hover:brightness-105 transition-all hover:-translate-y-0.5 shrink-0"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Bắt đầu làm bài tập →</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#201F1B] text-[#FAF9F5] text-xs font-extrabold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
