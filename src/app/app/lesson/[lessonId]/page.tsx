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
  FileUp,
  Lightbulb,
  Loader2,
  Pencil,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Video,
  XCircle,
} from "lucide-react";
import { getLessonDetailById } from "@/data/lesson-details";
import {
  loadLearningState,
  markLessonCompleted,
  saveLessonQuizResult,
} from "@/lib/learning-progress";
import { getActiveSession } from "@/lib/auth-accounts";
import {
  deleteLessonFileAsync,
  formatFileSize,
  getLessonFileDownloadUrl,
  LESSON_LINKS_EVENT,
  loadAllLessonLinks,
  saveLessonLinks,
  syncTeacherOpsFromCloud,
  uploadLessonFileAsync,
} from "@/lib/teacher-ops";
import {
  DEFAULT_PACK_ID,
  EXERCISES_EVENT,
  getExercisePacksForLesson,
  LessonExerciseSet,
  syncExercisesAndSubmissionsFromCloud,
} from "@/lib/exercise-store";

export default function LessonDetailPage() {
  const params = useParams<{ lessonId: string }>();
  const lessonId = params?.lessonId || "l10-c1-1";
  const lesson = getLessonDetailById(lessonId);

  // Custom Meet link & uploaded Word/PDF files (synced with Supabase Cloud)
  const [meetLink, setMeetLink] = useState(lesson.meetLink);
  const [meetSchedule, setMeetSchedule] = useState(lesson.meetSchedule);
  const [wordFileName, setWordFileName] = useState<string | undefined>(undefined);
  const [wordFileSize, setWordFileSize] = useState<number | undefined>(undefined);
  const [pdfFileName, setPdfFileName] = useState<string | undefined>(undefined);
  const [pdfFileSize, setPdfFileSize] = useState<number | undefined>(undefined);
  const [uploadingKind, setUploadingKind] = useState<"word" | "pdf" | null>(null);
  const [isTeacher, setIsTeacher] = useState(false);
  const [editingLinks, setEditingLinks] = useState(false);
  const [copiedMeet, setCopiedMeet] = useState(false);

  // Online quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [exercisePacks, setExercisePacks] = useState<LessonExerciseSet[]>(() =>
    getExercisePacksForLesson(lessonId)
  );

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
    const syncLessonLinks = () => {
      const saved = loadAllLessonLinks()[lessonId];
      if (saved) {
        if (saved.meetLink) setMeetLink(saved.meetLink);
        if (saved.meetSchedule) setMeetSchedule(saved.meetSchedule);
        setWordFileName(saved.wordFileName);
        setWordFileSize(saved.wordFileSize);
        setPdfFileName(saved.pdfFileName);
        setPdfFileSize(saved.pdfFileSize);
      } else {
        setWordFileName(undefined);
        setWordFileSize(undefined);
        setPdfFileName(undefined);
        setPdfFileSize(undefined);
      }
    };

    const syncPacks = () => {
      setExercisePacks(getExercisePacksForLesson(lessonId));
    };

    try {
      const sess = getActiveSession();
      setIsTeacher(sess?.role === "teacher");
      const state = loadLearningState();
      if (state.doneLessonIds.includes(lessonId)) {
        setIsCompleted(true);
      }
      const savedQuiz = state.quizResults[lessonId];
      if (savedQuiz) {
        setAnswers(savedQuiz.answers);
        setSubmitted(true);
      }
      syncLessonLinks();
      syncPacks();
      void syncTeacherOpsFromCloud(false);
      void syncExercisesAndSubmissionsFromCloud();
    } catch {
      // ignore
    }

    window.addEventListener(LESSON_LINKS_EVENT, syncLessonLinks);
    window.addEventListener(EXERCISES_EVENT, syncPacks);
    return () => {
      window.removeEventListener(LESSON_LINKS_EVENT, syncLessonLinks);
      window.removeEventListener(EXERCISES_EVENT, syncPacks);
    };
  }, [lessonId]);

  const handleSaveLinks = () => {
    saveLessonLinks(lessonId, { meetLink, meetSchedule });
    setEditingLinks(false);
    showToast("Đã lưu link Google Meet & lịch học cho bài này!");
  };

  const handleUploadLessonFile = async (
    kind: "word" | "pdf",
    file?: File | null
  ) => {
    if (!file) return;
    setUploadingKind(kind);
    const res = await uploadLessonFileAsync(lessonId, kind, file);
    setUploadingKind(null);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    if (kind === "word") {
      setWordFileName(res.fileName);
      setWordFileSize(res.sizeBytes);
    } else {
      setPdfFileName(res.fileName);
      setPdfFileSize(res.sizeBytes);
    }
    showToast(`✓ Đã tải lên "${res.fileName}" — Học sinh bấm vào là tự tải về!`);
  };

  const handleDeleteLessonFile = async (kind: "word" | "pdf") => {
    setUploadingKind(kind);
    const res = await deleteLessonFileAsync(lessonId, kind);
    setUploadingKind(null);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    if (kind === "word") {
      setWordFileName(undefined);
      setWordFileSize(undefined);
    } else {
      setPdfFileName(undefined);
      setPdfFileSize(undefined);
    }
    showToast(`Đã xóa file ${kind === "word" ? "Word" : "PDF"}.`);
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
      <header className="sticky top-0 z-30 bg-[#F6F6F2]/94 backdrop-blur-md border-b-2 border-[#E4DCCB]">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/app?tab=roadmap"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[13.5px] font-extrabold text-[#201F1B] hover:bg-[#EFECE3] transition-colors shadow-[0_2px_0_rgba(32,31,27,0.06)] shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại Lộ trình</span>
            </Link>

            <div className="hidden sm:flex items-center gap-2 text-[13px] font-extrabold text-[#5C574D] truncate">
              <span className="px-2.5 py-1 rounded-xl bg-[#DBEAFE] text-[#1D4ED8] font-extrabold">
                {lesson.stageCode}
              </span>
              <span className="truncate">Chương {lesson.chapterNum}: {lesson.chapterTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isTeacher && (
              <button
                type="button"
                onClick={() => setEditingLinks((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border-2 border-[#E4DCCB] bg-[#FFFDF8] text-[13px] font-extrabold text-[#3B3831] hover:bg-[#F2EFE6] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {editingLinks ? "Đóng chỉnh file" : "Cài Meet / Tải file"}
                </span>
                <span className="sm:hidden">{editingLinks ? "Đóng" : "File"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleMarkCompleted}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-[13px] font-extrabold cursor-pointer transition-all active:translate-y-0.5 ${
                isCompleted
                  ? "bg-[#059669] text-white shadow-[0_3px_0_#047857]"
                  : "bg-[#1B234A] text-white hover:bg-[#2A3468] shadow-[0_3px_0_#0F172A]"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? "Đã hoàn thành ✓" : "Đánh dấu đã học"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — Balanced 2-Column Notebook Study Workspace */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Compact Hero Title Card */}
        <div
          className="relative rounded-[28px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-7 shadow-[0_5px_0_rgba(32,31,27,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          style={{
            backgroundImage:
              "radial-gradient(rgba(180,165,140,0.16) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <span className="hidden sm:block absolute -top-2.5 left-8 w-16 h-4 rounded-sm bg-[#93C5FD] opacity-90 -rotate-2" />

          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-extrabold">
              <span className="px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8]">
                {lesson.stageName}
              </span>
              <span className="text-[#3B3831]">
                Chương {lesson.chapterNum}: {lesson.chapterTitle}
              </span>
              <span className="text-[#5C574D]">• ⏱️ {lesson.duration}</span>
            </div>
            <h1 className="font-notebook-display text-[26px] sm:text-[34px] font-extrabold tracking-tight text-[#1B234A] leading-tight">
              {lesson.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href={`/app/lesson/${lessonId}/exercise`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-extrabold shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Làm Bài Tập 4 Dạng →</span>
            </Link>
            <a
              href={meetLink}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-[#059669] text-white text-[14px] font-extrabold shadow-[0_3px_0_#065F46]"
            >
              <Video className="w-4 h-4" />
              <span>Vào Meet</span>
            </a>
          </div>
        </div>

        {/* Teacher File & Meet Editor Panel (Teacher only) */}
        {isTeacher && editingLinks && (
          <div className="rounded-[24px] bg-[#FFFDF7] border-2 border-dashed border-[#C7B99B] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-notebook-display text-base font-extrabold text-[#3E3524]">
                Cài đặt Meet & Tải file Word / PDF cho {lesson.title}
              </h2>
              <span className="text-[12px] font-bold text-[#7A6F5A]">
                Lưu trực tiếp lên Cloud (≤ 3,2 MB)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
              <label className="space-y-1">
                <span className="font-extrabold text-[#4E4637]">Link phòng Google Meet</span>
                <input
                  type="url"
                  value={meetLink}
                  onChange={(e) => setMeetLink(e.target.value)}
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#DFD7C5] bg-white font-semibold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-extrabold text-[#4E4637]">Lịch học / Ghi chú phòng Meet</span>
                <input
                  type="text"
                  value={meetSchedule}
                  onChange={(e) => setMeetSchedule(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#DFD7C5] bg-white font-semibold"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-xl border-2 border-[#BFDBFE] bg-[#EFF6FF]/60 p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-extrabold text-[#1E4785]">File Word (.docx)</div>
                  <div className="text-[11.5px] font-semibold text-[#5A6C86] truncate">
                    {wordFileName
                      ? `${wordFileName} (${formatFileSize(wordFileSize)})`
                      : "Chưa tải file nào lên"}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold cursor-pointer">
                    {uploadingKind === "word" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FileUp className="w-3.5 h-3.5" />
                    )}
                    <span>{wordFileName ? "Đổi" : "Chọn file"}</span>
                    <input
                      type="file"
                      accept=".docx,.doc"
                      className="hidden"
                      disabled={uploadingKind === "word"}
                      onChange={(e) => {
                        void handleUploadLessonFile("word", e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {wordFileName && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteLessonFile("word")}
                      className="p-1.5 rounded-lg bg-rose-100 text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border-2 border-[#FECDD3] bg-[#FFF1F2]/70 p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-extrabold text-[#9E2224]">File PDF (.pdf)</div>
                  <div className="text-[11.5px] font-semibold text-[#875858] truncate">
                    {pdfFileName
                      ? `${pdfFileName} (${formatFileSize(pdfFileSize)})`
                      : "Chưa tải file nào lên"}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#D9383A] text-white text-xs font-extrabold cursor-pointer">
                    {uploadingKind === "pdf" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FileUp className="w-3.5 h-3.5" />
                    )}
                    <span>{pdfFileName ? "Đổi" : "Chọn file"}</span>
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      disabled={uploadingKind === "pdf"}
                      onChange={(e) => {
                        void handleUploadLessonFile("pdf", e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {pdfFileName && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteLessonFile("pdf")}
                      className="p-1.5 rounded-lg bg-rose-100 text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveLinks}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#2563EB] text-white text-[13.5px] font-extrabold shadow-[0_3px_0_#1E40AF] cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Lưu link Meet</span>
              </button>
            </div>
          </div>
        )}

        {/* 2-COLUMN WORKSPACE: LEFT = THEORY CONTENT, RIGHT = STICKY MEET & EXERCISES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT MAIN COLUMN: NỘI DUNG BÀI HỌC */}
          <div className="lg:col-span-8 space-y-6">
            <section
              id="sec-content"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-7 space-y-6 shadow-[0_5px_0_rgba(32,31,27,0.08)]"
            >
              <div className="flex items-center gap-3 pb-3.5 border-b-2 border-dashed border-[#E4DCCB]">
                <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] flex items-center justify-center text-[#1D4ED8] shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Nội dung bài học
                  </div>
                  <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold text-[#1B234A]">
                    Kiến thức trọng tâm &amp; Ví dụ minh họa
                  </h2>
                </div>
              </div>

              {/* Mục tiêu bài học */}
              <div className="rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] p-4 sm:p-5 space-y-2.5">
                <div className="text-[13px] font-extrabold uppercase tracking-wide text-[#1D4ED8]">
                  🎯 Mục tiêu cần đạt
                </div>
                <ul className="space-y-2 text-[15px] font-bold text-[#1B234A]">
                  {lesson.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-1 stroke-[3]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Các mục lý thuyết */}
              <div className="space-y-6">
                {lesson.theorySections.map((sec, idx) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="font-notebook-display text-[19px] sm:text-xl font-extrabold text-[#1B234A]">
                      {sec.heading}
                    </h3>
                    <ul className="space-y-2 text-[15.5px] font-semibold leading-relaxed text-[#2F2D28]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="pl-1">
                          {b}
                        </li>
                      ))}
                    </ul>

                    {sec.formulaBox && (
                      <div className="rounded-2xl bg-[#FBF7EC] border-2 border-[#E4DCCB] border-l-4 border-l-[#2563EB] px-4 py-3.5 font-mono text-[14px] font-bold text-[#1E3A5F] whitespace-pre-line">
                        {sec.formulaBox}
                      </div>
                    )}

                    {sec.note && (
                      <div className="rounded-2xl bg-[#FFF7E6] border-2 border-[#FDE0A6] px-4 py-3 flex items-start gap-2.5 text-[14.5px] font-bold text-[#92400E]">
                        <Lightbulb className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                        <span>{sec.note}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Ví dụ minh họa */}
              <div className="rounded-2xl bg-[#FAF8F2] border-2 border-[#E4DCCB] p-5 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold uppercase tracking-wide text-[#6D28D9]">
                  <Sparkles className="w-4 h-4" />
                  <span>Ví dụ minh họa có lời giải</span>
                </div>
                <p className="text-[16px] font-extrabold text-[#1B234A] leading-relaxed">
                  {lesson.workedExample.prompt}
                </p>
                <ol className="list-decimal list-inside space-y-2 text-[15px] font-semibold text-[#3A3730] leading-relaxed">
                  {lesson.workedExample.steps.map((st, sIdx) => (
                    <li key={sIdx}>{st}</li>
                  ))}
                </ol>
                <div className="pt-3 border-t-2 border-dashed border-[#E4DCCB] text-[15.5px] font-extrabold text-[#047857]">
                  ⇒ Đáp số: {lesson.workedExample.answer}
                </div>
              </div>
            </section>

            {/* Bottom Callout to Exercise */}
            <div className="rounded-[26px] bg-[#EFF6FF] border-2 border-[#BFDBFE] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_4px_0_rgba(37,99,235,0.12)]">
              <div className="space-y-1">
                <div className="font-notebook-display text-lg sm:text-xl font-extrabold text-[#1B234A]">
                  🎯 Đọc xong lý thuyết rồi? Thực hành ngay!
                </div>
                <p className="text-[14.5px] font-bold text-[#3B5998]">
                  Đầy đủ 4 dạng chuẩn mới: Trắc nghiệm • Đúng/Sai • Trả lời ngắn • Tự luận.
                </p>
              </div>
              <Link
                href={`/app/lesson/${lessonId}/exercise`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-extrabold shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all shrink-0"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Làm bài tập ngay →</span>
              </Link>
            </div>
          </div>

          {/* RIGHT STICKY SIDEBAR: PHÒNG HỌC MEET + TÀI LIỆU WORD/PDF + BÀI TẬP */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
            {/* Card 1: Google Meet */}
            <section
              id="sec-meet"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#A7F3D0] p-5 space-y-4 shadow-[0_5px_0_rgba(5,150,105,0.14)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] flex items-center justify-center text-[#059669] shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#059669]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Phòng học trực tuyến</span>
                  </div>
                  <h2 className="font-notebook-display text-lg font-extrabold text-[#1B234A] leading-tight">
                    Google Meet Thầy Huy
                  </h2>
                </div>
              </div>

              <div className="rounded-2xl bg-[#ECFDF5]/70 border border-[#A7F3D0] p-3.5 space-y-1">
                <p className="text-[14px] font-extrabold text-[#065F46]">
                  📅 {meetSchedule}
                </p>
                <p className="text-[12.5px] font-mono font-bold text-[#2563EB] truncate">
                  {meetLink}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-[14.5px] font-extrabold shadow-[0_3px_0_#065F46] active:translate-y-0.5 transition-all"
                >
                  <span>Vào Google Meet</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyMeet}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#D8D0C0] text-[13.5px] font-extrabold text-[#3B3831] hover:bg-[#FAF7F0] cursor-pointer"
                >
                  {copiedMeet ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Đã sao chép link ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao chép link phòng</span>
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Card 2: Tài liệu Word / PDF & Bài tập 4 dạng */}
            <section
              id="sec-exercise"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#FDE0A6] p-5 space-y-4 shadow-[0_5px_0_rgba(217,119,6,0.14)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF7E6] border-2 border-[#FDE0A6] flex items-center justify-center text-[#B45309] shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#B45309]">
                    Bài tập &amp; Tài liệu
                  </div>
                  <h2 className="font-notebook-display text-lg font-extrabold text-[#1B234A] leading-tight">
                    Tải Word, PDF &amp; Làm Online
                  </h2>
                </div>
              </div>

              <div className="space-y-2.5">
                {wordFileName ? (
                  <a
                    href={getLessonFileDownloadUrl(lessonId, "word")}
                    download={wordFileName}
                    className="group rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] p-3.5 flex items-center justify-between gap-2.5 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#2B579A] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                        W
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-extrabold text-[#1E4785]">
                          Tải phiếu Word (.docx)
                        </div>
                        <div className="text-[11.5px] font-semibold text-[#5A6C86] truncate">
                          {wordFileName}
                          {wordFileSize ? ` • ${formatFileSize(wordFileSize)}` : ""}
                        </div>
                      </div>
                    </div>
                    <FileDown className="w-4 h-4 text-[#1E4785] shrink-0 group-hover:translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 p-3.5 flex items-center gap-2.5 opacity-80">
                    <div className="w-9 h-9 rounded-xl bg-slate-300 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                      W
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold text-slate-600">
                        Phiếu Word (.docx)
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        Chưa có file — Thầy sẽ tải lên sớm
                      </div>
                    </div>
                  </div>
                )}

                {pdfFileName ? (
                  <a
                    href={getLessonFileDownloadUrl(lessonId, "pdf")}
                    download={pdfFileName}
                    className="group rounded-2xl bg-[#FFF1F2] border-2 border-[#FECDD3] p-3.5 flex items-center justify-between gap-2.5 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#D9383A] text-white flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-extrabold text-[#9E2224]">
                          Tải phiếu PDF (.pdf)
                        </div>
                        <div className="text-[11.5px] font-semibold text-[#875858] truncate">
                          {pdfFileName}
                          {pdfFileSize ? ` • ${formatFileSize(pdfFileSize)}` : ""}
                        </div>
                      </div>
                    </div>
                    <FileDown className="w-4 h-4 text-[#9E2224] shrink-0 group-hover:translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 p-3.5 flex items-center gap-2.5 opacity-80">
                    <div className="w-9 h-9 rounded-xl bg-slate-300 text-white flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold text-slate-600">
                        Phiếu PDF (.pdf)
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        Chưa có file — Thầy sẽ tải lên sớm
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {exercisePacks.length > 1 ? (
                <div className="space-y-2 pt-1">
                  <div className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#BE185D]">
                    ✨ {exercisePacks.length} bài tập nhỏ (làm từng bài cho nhẹ!)
                  </div>
                  <div className="space-y-2">
                    {exercisePacks.map((pack, idx) => {
                      const pid = pack.packId || DEFAULT_PACK_ID;
                      const qTotal =
                        pack.mcq.length +
                        pack.trueFalse.length +
                        pack.shortAnswer.length +
                        pack.essay.length;
                      return (
                        <Link
                          key={pid}
                          href={`/app/lesson/${lessonId}/exercise?pack=${encodeURIComponent(pid)}`}
                          className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#FDF2F8] to-[#EFF6FF] border-2 border-[#FBCFE8] hover:border-[#F472B6] text-[#1B234A] transition-all hover:-translate-y-0.5 shadow-[0_3px_0_rgba(219,39,119,0.12)]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 rounded-xl bg-[#BE185D] text-white text-xs font-black flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13px] font-extrabold truncate">
                                {pack.title}
                              </div>
                              <div className="text-[11px] font-bold text-[#6B675E]">
                                {qTotal} câu hỏi
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold text-[#BE185D] shrink-0">
                            Làm →
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <Link
                  href={`/app/lesson/${lessonId}/exercise`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-extrabold shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Làm Bài Tập 4 Dạng →</span>
                </Link>
              )}
            </section>
          </aside>
        </div>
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
