"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  FileEdit,
  ImagePlus,
  MessageSquareHeart,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getLessonDetailById } from "@/data/lesson-details";
import {
  EXERCISES_EVENT,
  getExerciseSetForLesson,
  LessonExerciseSet,
  loadAllSubmissions,
  saveStudentSubmission,
  StudentSubmission,
  SUBMISSIONS_EVENT,
} from "@/lib/exercise-store";
import { getActiveSession } from "@/lib/auth-accounts";
import { saveLessonQuizResult } from "@/lib/learning-progress";

function normalizeShortAnswer(v: string): string {
  return v.trim().toLowerCase().replace(/,/g, ".").replace(/\s+/g, "");
}

export default function PinkFourPartExercisePage() {
  const params = useParams<{ lessonId: string }>();
  const lessonId = params?.lessonId || "l10-c1-1";
  const lesson = getLessonDetailById(lessonId);

  const [exerciseSet, setExerciseSet] = useState<LessonExerciseSet>(() =>
    getExerciseSetForLesson(lessonId)
  );
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<
    Record<string, Record<string, boolean>>
  >({});
  const [shortAnswers, setShortAnswers] = useState<Record<string, string>>({});
  const [essayAnswers, setEssayAnswers] = useState<Record<string, string>>({});
  const [essayImages, setEssayImages] = useState<Record<string, string>>({});

  const [submitted, setSubmitted] = useState(false);
  const [latestSubmission, setLatestSubmission] =
    useState<StudentSubmission | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 3000);
  };

  useEffect(() => {
    const syncData = () => {
      setExerciseSet(getExerciseSetForLesson(lessonId));
      const sess = getActiveSession();
      const allSubs = loadAllSubmissions();
      const mine = allSubs.find(
        (s) =>
          s.lessonId === lessonId &&
          (!sess || s.studentEmail.toLowerCase() === sess.email.toLowerCase())
      );
      if (mine) {
        setLatestSubmission(mine);
      }
    };

    syncData();
    window.addEventListener(EXERCISES_EVENT, syncData);
    window.addEventListener(SUBMISSIONS_EVENT, syncData);
    window.addEventListener("storage", syncData);
    return () => {
      window.removeEventListener(EXERCISES_EVENT, syncData);
      window.removeEventListener(SUBMISSIONS_EVENT, syncData);
      window.removeEventListener("storage", syncData);
    };
  }, [lessonId]);

  const handleEssayImage = (qId: string, file?: File | null) => {
    if (!file) return;
    if (file.size > 1.8 * 1024 * 1024) {
      showToast("Ảnh hơi nặng (>1.8MB), em chọn ảnh nhẹ hơn giúp thầy nhé!");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEssayImages((prev) => ({ ...prev, [qId]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Compute automatic score for Parts I, II, III
  const computeAutoScore = () => {
    let score = 0;
    let maxScore = 0;

    // Part I: 1 pt per MCQ
    for (const q of exerciseSet.mcq) {
      maxScore += 1;
      if (mcqAnswers[q.id] === q.correctIndex) score += 1;
    }

    // Part II: 0.25 pt per statement (1 pt per 4-statement TF question)
    for (const q of exerciseSet.trueFalse) {
      maxScore += 1;
      const ans = tfAnswers[q.id] || {};
      let correctSt = 0;
      for (const st of q.statements) {
        if (ans[st.key] === st.isTrue) correctSt += 1;
      }
      score += correctSt * 0.25;
    }

    // Part III: 1 pt per short answer
    for (const q of exerciseSet.shortAnswer) {
      maxScore += 1;
      if (
        normalizeShortAnswer(shortAnswers[q.id] || "") ===
        normalizeShortAnswer(q.correctAnswer)
      ) {
        score += 1;
      }
    }

    return {
      score: Math.round(score * 100) / 100,
      maxScore,
    };
  };

  const handleSubmit = () => {
    const { score, maxScore } = computeAutoScore();
    const sess = getActiveSession();

    const saved = saveStudentSubmission({
      lessonId,
      lessonTitle: lesson.title,
      studentName: sess?.name || "Học sinh trải nghiệm",
      studentEmail: sess?.email || "guest@lophoathayhuy.vn",
      assignedGrade: sess?.assignedGrade || 10,
      autoScore: score,
      autoMaxScore: maxScore,
      mcqAnswers,
      tfAnswers,
      shortAnswers,
      essayAnswers,
      essayImages,
    });

    setLatestSubmission(saved);
    setSubmitted(true);

    // Also record completion & score onto the Roadmap progress store
    saveLessonQuizResult(
      lessonId,
      Math.round(score),
      Math.max(1, maxScore),
      mcqAnswers
    );

    showToast(
      `🎀 Đã nộp bài thành công! Điểm tự động: ${score}/${maxScore} — Bài đã gửi về trang Thầy Huy!`
    );
  };

  const handleRetry = () => {
    setMcqAnswers({});
    setTfAnswers({});
    setShortAnswers({});
    setEssayAnswers({});
    setEssayImages({});
    setSubmitted(false);
  };

  const autoResult = computeAutoScore();

  return (
    <div
      className="min-h-screen font-notebook-body pb-20 text-[#3B1628]"
      style={{
        background:
          "linear-gradient(160deg, #FFF5F8 0%, #FFEAF2 48%, #FFF8FB 100%)",
      }}
    >
      {/* Pink Sticky Topbar */}
      <header className="sticky top-0 z-30 bg-[#FFF5F8]/92 backdrop-blur-md border-b border-[#F8C8DC]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href={`/app/lesson/${lessonId}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#F5BDD4] text-xs font-extrabold text-[#9D174D] hover:bg-[#FCE7F3] shadow-2xs shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Về bài học</span>
            </Link>
            <Link
              href="/app?tab=roadmap"
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-white/80 border border-[#F5BDD4] text-xs font-bold text-[#9D174D]/80 hover:text-[#9D174D]"
            >
              Lộ trình
            </Link>
          </div>

          <div className="flex items-center gap-2 text-xs font-extrabold text-[#BE185D]">
            <Sparkles className="w-4 h-4 text-[#EC4899]" />
            <span>Bài tập 4 dạng • Lớp Hóa Thầy Huy</span>
          </div>
        </div>
      </header>

      <main className="max-w-[1040px] mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Hero Pink Banner */}
        <div className="rounded-[28px] bg-white/95 border-2 border-[#F9C6DC] p-6 sm:p-8 shadow-[0_7px_0_#F7B6D2]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#DB2777] mb-2">
            <span className="px-3 py-0.5 rounded-full bg-[#FCE7F3] border border-[#F9A8D4]">
              {lesson.stageCode} • Chương {lesson.chapterNum}
            </span>
            <span>{lesson.chapterTitle}</span>
          </div>
          <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold text-[#6B1037]">
            {exerciseSet.title}
          </h1>
          <p className="text-sm font-semibold text-[#8C4566] mt-1.5">
            Hoàn thành đủ 4 dạng bài bên dưới rồi nhấn <strong>Nộp bài</strong> — Phần I, II, III được chấm điểm ngay, Phần IV Tự luận sẽ gửi thẳng về trang quản lý của Thầy Huy chấm & nhận xét.
          </p>

          {/* 4 Part Jump Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <a
              href="#part-1"
              className="px-3.5 py-1.5 rounded-full bg-[#FCE7F3] border border-[#F9A8D4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8]"
            >
              1. Trắc nghiệm ({exerciseSet.mcq.length})
            </a>
            <a
              href="#part-2"
              className="px-3.5 py-1.5 rounded-full bg-[#FCE7F3] border border-[#F9A8D4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8]"
            >
              2. Đúng / Sai ({exerciseSet.trueFalse.length})
            </a>
            <a
              href="#part-3"
              className="px-3.5 py-1.5 rounded-full bg-[#FCE7F3] border border-[#F9A8D4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8]"
            >
              3. Trả lời ngắn ({exerciseSet.shortAnswer.length})
            </a>
            <a
              href="#part-4"
              className="px-3.5 py-1.5 rounded-full bg-[#DB2777] text-white text-xs font-extrabold hover:bg-[#BE185D]"
            >
              4. Tự luận ({exerciseSet.essay.length})
            </a>
          </div>
        </div>

        {/* Teacher Feedback Banner (if Teacher already graded this student's submission!) */}
        {latestSubmission?.gradedAt && (
          <div className="rounded-[24px] bg-gradient-to-r from-[#FFF0F6] to-[#FDF2F8] border-2 border-[#EC4899] p-5 sm:p-6 shadow-sm space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#BE185D]">
                <MessageSquareHeart className="w-5 h-5" />
                <span>Nhận xét & Điểm chấm từ Thầy Huy</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#DB2777] text-white text-xs font-extrabold">
                Tự động: {latestSubmission.autoScore}/{latestSubmission.autoMaxScore} • Tự luận:{" "}
                {latestSubmission.teacherEssayScore ?? 0} điểm
              </span>
            </div>
            <p className="text-sm font-semibold text-[#5C1D3A] leading-relaxed">
              {latestSubmission.teacherFeedback || "Thầy đã chấm bài làm của em rất tốt!"}
            </p>
          </div>
        )}

        {/* =============================================================== */}
        {/* PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN                              */}
        {/* =============================================================== */}
        <section
          id="part-1"
          className="rounded-[26px] bg-white/95 border-2 border-[#F8C8DC] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_#F8C8DC]"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-[#F5BDD4]">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DB2777]">
                Dạng 1 • Chấm tự động
              </span>
              <h2 className="font-notebook-display text-xl font-extrabold text-[#6B1037]">
                Phần I. Trắc nghiệm nhiều lựa chọn
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FCE7F3] text-[#9D174D] text-xs font-extrabold">
              {exerciseSet.mcq.length} câu
            </span>
          </div>

          {exerciseSet.mcq.length === 0 ? (
            <p className="text-sm text-[#8C4566]">
              Chưa có câu trắc nghiệm nào trong bài này.
            </p>
          ) : (
            <div className="space-y-4">
              {exerciseSet.mcq.map((q, idx) => {
                const chosen = mcqAnswers[q.id];
                const isRight = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-[#FFF8FA] border border-[#F7D1E1] p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm sm:text-[15px] font-extrabold text-[#4A142D]">
                        <span className="text-[#DB2777] mr-1.5">
                          Câu {idx + 1}.
                        </span>
                        {q.question}
                      </p>
                      {submitted &&
                        (isRight ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const letter = String.fromCharCode(65 + oIdx);
                        const selected = chosen === oIdx;
                        const showRight = submitted && oIdx === q.correctIndex;
                        const showWrong =
                          submitted && selected && oIdx !== q.correctIndex;

                        let cls =
                          "bg-white border-[#F5CFE0] text-[#4A142D] hover:border-[#EC4899] hover:bg-[#FFF0F6]";
                        if (showRight) {
                          cls =
                            "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold";
                        } else if (showWrong) {
                          cls =
                            "bg-rose-100 border-rose-500 text-rose-900 font-extrabold";
                        } else if (selected) {
                          cls =
                            "bg-[#FCE7F3] border-[#DB2777] text-[#831843] font-extrabold shadow-xs";
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setMcqAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold flex items-start gap-2.5 transition-all ${
                              submitted ? "cursor-default" : "cursor-pointer"
                            } ${cls}`}
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#FCE7F3] text-[#BE185D] flex items-center justify-center text-xs font-extrabold shrink-0">
                              {letter}
                            </span>
                            <span className="pt-0.5">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {submitted && q.explanation && (
                      <div className="rounded-xl bg-[#FFF0F6] border border-[#F5BDD4] px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#7A1C46]">
                        <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* =============================================================== */}
        {/* PHẦN II: ĐÚNG / SAI                                             */}
        {/* =============================================================== */}
        <section
          id="part-2"
          className="rounded-[26px] bg-white/95 border-2 border-[#F8C8DC] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_#F8C8DC]"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-[#F5BDD4]">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DB2777]">
                Dạng 2 • Chấm tự động theo từng ý a, b, c, d
              </span>
              <h2 className="font-notebook-display text-xl font-extrabold text-[#6B1037]">
                Phần II. Trắc nghiệm Đúng / Sai
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FCE7F3] text-[#9D174D] text-xs font-extrabold">
              {exerciseSet.trueFalse.length} câu
            </span>
          </div>

          {exerciseSet.trueFalse.length === 0 ? (
            <p className="text-sm text-[#8C4566]">
              Chưa có câu Đúng/Sai nào trong bài này.
            </p>
          ) : (
            <div className="space-y-4">
              {exerciseSet.trueFalse.map((q, idx) => {
                const ansMap = tfAnswers[q.id] || {};
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-[#FFF8FA] border border-[#F7D1E1] p-4 sm:p-5 space-y-3"
                  >
                    <p className="text-sm sm:text-[15px] font-extrabold text-[#4A142D]">
                      <span className="text-[#DB2777] mr-1.5">
                        Câu {idx + 1}.
                      </span>
                      {q.prompt}
                    </p>

                    <div className="space-y-2">
                      {q.statements.map((st) => {
                        const chosen = ansMap[st.key];
                        const isRight = submitted && chosen === st.isTrue;
                        return (
                          <div
                            key={st.key}
                            className={`rounded-xl border px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                              submitted
                                ? isRight
                                  ? "bg-emerald-50 border-emerald-300"
                                  : "bg-rose-50 border-rose-300"
                                : "bg-white border-[#F5CFE0]"
                            }`}
                          >
                            <div className="text-xs sm:text-sm font-semibold text-[#4A142D]">
                              <strong className="text-[#DB2777] mr-1.5">
                                {st.key})
                              </strong>
                              {st.text}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setTfAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: { ...(prev[q.id] || {}), [st.key]: true },
                                  }))
                                }
                                className={`px-3.5 py-1.5 rounded-lg border text-xs font-extrabold transition-all ${
                                  submitted ? "cursor-default" : "cursor-pointer"
                                } ${
                                  chosen === true
                                    ? "bg-[#DB2777] border-[#DB2777] text-white"
                                    : "bg-white border-[#F5BDD4] text-[#9D174D] hover:bg-[#FCE7F3]"
                                }`}
                              >
                                Đúng
                              </button>
                              <button
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setTfAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: {
                                      ...(prev[q.id] || {}),
                                      [st.key]: false,
                                    },
                                  }))
                                }
                                className={`px-3.5 py-1.5 rounded-lg border text-xs font-extrabold transition-all ${
                                  submitted ? "cursor-default" : "cursor-pointer"
                                } ${
                                  chosen === false
                                    ? "bg-[#9D174D] border-[#9D174D] text-white"
                                    : "bg-white border-[#F5BDD4] text-[#9D174D] hover:bg-[#FCE7F3]"
                                }`}
                              >
                                Sai
                              </button>
                              {submitted && (
                                <span className="text-[11px] font-extrabold text-[#7A1C46] ml-1">
                                  ({st.isTrue ? "Đáp án: Đúng" : "Đáp án: Sai"})
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {submitted && q.explanation && (
                      <div className="rounded-xl bg-[#FFF0F6] border border-[#F5BDD4] px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#7A1C46]">
                        <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* =============================================================== */}
        {/* PHẦN III: TRẢ LỜI NGẮN                                          */}
        {/* =============================================================== */}
        <section
          id="part-3"
          className="rounded-[26px] bg-white/95 border-2 border-[#F8C8DC] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_#F8C8DC]"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-[#F5BDD4]">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DB2777]">
                Dạng 3 • Nhập đáp số ngắn
              </span>
              <h2 className="font-notebook-display text-xl font-extrabold text-[#6B1037]">
                Phần III. Trả lời ngắn
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FCE7F3] text-[#9D174D] text-xs font-extrabold">
              {exerciseSet.shortAnswer.length} câu
            </span>
          </div>

          {exerciseSet.shortAnswer.length === 0 ? (
            <p className="text-sm text-[#8C4566]">
              Chưa có câu trả lời ngắn nào trong bài này.
            </p>
          ) : (
            <div className="space-y-4">
              {exerciseSet.shortAnswer.map((q, idx) => {
                const val = shortAnswers[q.id] || "";
                const isRight =
                  submitted &&
                  normalizeShortAnswer(val) ===
                    normalizeShortAnswer(q.correctAnswer);

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-[#FFF8FA] border border-[#F7D1E1] p-4 sm:p-5 space-y-3"
                  >
                    <p className="text-sm sm:text-[15px] font-extrabold text-[#4A142D]">
                      <span className="text-[#DB2777] mr-1.5">
                        Câu {idx + 1}.
                      </span>
                      {q.question}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        type="text"
                        disabled={submitted}
                        value={val}
                        onChange={(e) =>
                          setShortAnswers((prev) => ({
                            ...prev,
                            [q.id]: e.target.value,
                          }))
                        }
                        placeholder="Nhập đáp số của em..."
                        className={`w-full sm:w-64 px-4 py-2.5 rounded-xl border-2 text-sm font-extrabold focus:outline-none ${
                          submitted
                            ? isRight
                              ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                              : "bg-rose-50 border-rose-400 text-rose-900"
                            : "bg-white border-[#F5BDD4] text-[#4A142D] focus:border-[#DB2777]"
                        }`}
                      />
                      {q.unit && (
                        <span className="text-xs font-bold text-[#8C4566]">
                          ({q.unit})
                        </span>
                      )}
                      {submitted && (
                        <span
                          className={`text-xs font-extrabold ${
                            isRight ? "text-emerald-700" : "text-rose-700"
                          }`}
                        >
                          {isRight
                            ? "✓ Chính xác!"
                            : `✗ Đáp án đúng: ${q.correctAnswer}`}
                        </span>
                      )}
                    </div>

                    {submitted && q.explanation && (
                      <div className="rounded-xl bg-[#FFF0F6] border border-[#F5BDD4] px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#7A1C46]">
                        <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* =============================================================== */}
        {/* PHẦN IV: TỰ LUẬN (GỬI THẲNG VỀ TRANG GIÁO VIÊN CHẤM)            */}
        {/* =============================================================== */}
        <section
          id="part-4"
          className="rounded-[26px] bg-white/95 border-2 border-[#F4A6C8] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_#F4A6C8]"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-[#F5BDD4]">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#BE185D]">
                Dạng 4 • Gửi thẳng về Thầy Huy chấm & nhận xét
              </span>
              <h2 className="font-notebook-display text-xl font-extrabold text-[#6B1037] flex items-center gap-2">
                <FileEdit className="w-5 h-5 text-[#DB2777]" />
                <span>Phần IV. Tự luận</span>
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#DB2777] text-white text-xs font-extrabold">
              {exerciseSet.essay.length} câu
            </span>
          </div>

          {exerciseSet.essay.length === 0 ? (
            <p className="text-sm text-[#8C4566]">
              Chưa có câu tự luận nào trong bài này.
            </p>
          ) : (
            <div className="space-y-4">
              {exerciseSet.essay.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-2xl bg-[#FFF8FA] border border-[#F7D1E1] p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm sm:text-[15px] font-extrabold text-[#4A142D] whitespace-pre-line">
                      <span className="text-[#DB2777] mr-1.5">
                        Câu {idx + 1}.
                      </span>
                      {q.question}
                    </p>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#BE185D] text-[11px] font-extrabold shrink-0">
                      {q.maxPoints} điểm
                    </span>
                  </div>

                  <textarea
                    rows={5}
                    disabled={submitted}
                    value={essayAnswers[q.id] || ""}
                    onChange={(e) =>
                      setEssayAnswers((prev) => ({
                        ...prev,
                        [q.id]: e.target.value,
                      }))
                    }
                    placeholder="Em trình bày chi tiết bài làm tự luận tại đây (hoặc chụp ảnh vở đính kèm bên dưới)..."
                    className="w-full rounded-xl bg-white border-2 border-[#F5BDD4] p-3.5 text-sm font-medium text-[#3B1628] focus:outline-none focus:border-[#DB2777] disabled:bg-[#FFF3F7]"
                  />

                  <div className="flex flex-wrap items-center gap-3">
                    {!submitted && (
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FCE7F3] border border-[#F5BDD4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8] cursor-pointer">
                        <ImagePlus className="w-4 h-4" />
                        <span>Đính kèm ảnh chụp vở bài làm (tùy chọn)</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleEssayImage(q.id, e.target.files?.[0])
                          }
                        />
                      </label>
                    )}
                    {essayImages[q.id] && (
                      <img
                        src={essayImages[q.id]}
                        alt="Ảnh bài làm tự luận"
                        className="max-h-48 rounded-xl border-2 border-[#F5BDD4] object-contain"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Submit / Result Bar */}
        <div className="rounded-[26px] bg-white/95 border-2 border-[#F4A6C8] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
          {!submitted ? (
            <>
              <div className="text-xs sm:text-sm font-bold text-[#7A1C46]">
                Kiểm tra lại đủ 4 phần rồi nhấn nút nộp bài để gửi kết quả về trang quản lý của Thầy Huy nhé!
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#DB2777] text-white text-sm font-extrabold shadow-[0_10px_24px_-6px_rgba(219,39,119,0.55)] hover:brightness-105 cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Nộp bài & Gửi về Thầy Huy</span>
              </button>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#BE185D]">
                  <ClipboardCheck className="w-5 h-5" />
                  <span>
                    Điểm tự động (Phần I + II + III): {autoResult.score}/
                    {autoResult.maxScore}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#8C4566]">
                  Bài làm Phần IV Tự luận đã được gửi về trang Giáo viên. Thầy sẽ chấm và gửi nhận xét sớm!
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FCE7F3] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại</span>
                </button>
                <Link
                  href="/app?tab=roadmap"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#DB2777] text-white text-xs font-extrabold hover:bg-[#BE185D]"
                >
                  <span>Quay lại Lộ trình</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#831843] text-white text-xs font-extrabold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
