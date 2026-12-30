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
  XCircle,
} from "lucide-react";
import { getLessonDetailById } from "@/data/lesson-details";
import {
  DEFAULT_PACK_ID,
  EXERCISES_EVENT,
  getExercisePacksForLesson,
  LessonExerciseSet,
  loadAllSubmissions,
  saveStudentSubmission,
  StudentSubmission,
  SUBMISSIONS_EVENT,
  syncExercisesAndSubmissionsFromCloud,
} from "@/lib/exercise-store";
import { getActiveSession } from "@/lib/auth-accounts";
import { saveLessonQuizResult } from "@/lib/learning-progress";

function normalizeShortAnswer(v: string): string {
  return v.trim().toLowerCase().replace(/,/g, ".").replace(/\s+/g, "");
}

export default function FourPartExercisePage() {
  const params = useParams<{ lessonId: string }>();
  const lessonId = params?.lessonId || "l10-c1-1";
  const lesson = getLessonDetailById(lessonId);

  const [packs, setPacks] = useState<LessonExerciseSet[]>(() =>
    getExercisePacksForLesson(lessonId)
  );
  const [activePackId, setActivePackId] = useState<string>(DEFAULT_PACK_ID);
  const [allMySubmissions, setAllMySubmissions] = useState<StudentSubmission[]>([]);

  const exerciseSet =
    packs.find((p) => (p.packId || DEFAULT_PACK_ID) === activePackId) ||
    packs[0];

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
    if (typeof window !== "undefined") {
      const qPack = new URLSearchParams(window.location.search).get("pack");
      if (qPack) setActivePackId(qPack);
    }
  }, [lessonId]);

  useEffect(() => {
    const syncData = () => {
      const list = getExercisePacksForLesson(lessonId);
      setPacks(list);
      const sess = getActiveSession();
      const allSubs = loadAllSubmissions().filter(
        (s) =>
          s.lessonId === lessonId &&
          (!sess || s.studentEmail.toLowerCase() === sess.email.toLowerCase())
      );
      setAllMySubmissions(allSubs);
    };

    syncData();
    void syncExercisesAndSubmissionsFromCloud();
    window.addEventListener(EXERCISES_EVENT, syncData);
    window.addEventListener(SUBMISSIONS_EVENT, syncData);
    window.addEventListener("storage", syncData);
    return () => {
      window.removeEventListener(EXERCISES_EVENT, syncData);
      window.removeEventListener(SUBMISSIONS_EVENT, syncData);
      window.removeEventListener("storage", syncData);
    };
  }, [lessonId]);

  useEffect(() => {
    const mine = allMySubmissions.find(
      (s) => (s.packId || DEFAULT_PACK_ID) === activePackId
    );
    setLatestSubmission(mine || null);
  }, [allMySubmissions, activePackId]);

  const handleSwitchPack = (nextPackId: string) => {
    if (nextPackId === activePackId) return;
    setActivePackId(nextPackId);
    setMcqAnswers({});
    setTfAnswers({});
    setShortAnswers({});
    setEssayAnswers({});
    setEssayImages({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

  const computeAutoScore = () => {
    let mcqCorrect = 0;
    for (const q of exerciseSet.mcq) {
      if (mcqAnswers[q.id] === q.correctIndex) mcqCorrect += 1;
    }

    let tfEarned = 0;
    let tfCorrectStatements = 0;
    let tfTotalStatements = 0;
    for (const q of exerciseSet.trueFalse) {
      const ans = tfAnswers[q.id] || {};
      let correctSt = 0;
      for (const st of q.statements) {
        tfTotalStatements += 1;
        if (ans[st.key] === st.isTrue) {
          correctSt += 1;
          tfCorrectStatements += 1;
        }
      }
      if (correctSt === 1) tfEarned += 0.1;
      else if (correctSt === 2) tfEarned += 0.25;
      else if (correctSt === 3) tfEarned += 0.5;
      else if (correctSt >= 4) tfEarned += 1.0;
    }

    let shortCorrect = 0;
    for (const q of exerciseSet.shortAnswer) {
      if (
        normalizeShortAnswer(shortAnswers[q.id] || "") ===
        normalizeShortAnswer(q.correctAnswer)
      ) {
        shortCorrect += 1;
      }
    }

    const mcqScore = Math.round(mcqCorrect * 0.25 * 100) / 100;
    const mcqMax = Math.round(exerciseSet.mcq.length * 0.25 * 100) / 100;
    const tfScore = Math.round(tfEarned * 100) / 100;
    const tfMax = exerciseSet.trueFalse.length * 1.0;
    const shortScore = Math.round(shortCorrect * 0.25 * 100) / 100;
    const shortMax = Math.round(exerciseSet.shortAnswer.length * 0.25 * 100) / 100;

    const score = Math.round((mcqScore + tfScore + shortScore) * 100) / 100;
    const maxScore = Math.round((mcqMax + tfMax + shortMax) * 100) / 100;
    const scale10 =
      maxScore > 0 ? Math.round((score / maxScore) * 10 * 100) / 100 : 0;

    return {
      score,
      maxScore,
      scale10,
      mcqCorrect,
      mcqTotal: exerciseSet.mcq.length,
      mcqScore,
      mcqMax,
      tfCorrectStatements,
      tfTotalStatements,
      tfScore,
      tfMax,
      shortCorrect,
      shortTotal: exerciseSet.shortAnswer.length,
      shortScore,
      shortMax,
    };
  };

  const handleSubmit = () => {
    const { score, maxScore } = computeAutoScore();
    const sess = getActiveSession();

    const saved = saveStudentSubmission({
      lessonId,
      lessonTitle: lesson.title,
      packId: exerciseSet.packId || DEFAULT_PACK_ID,
      packTitle: exerciseSet.title,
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

    if (maxScore > 0) {
      saveLessonQuizResult(
        lessonId,
        Math.round(score),
        Math.max(1, maxScore),
        mcqAnswers
      );
    }

    showToast(
      `🎉 Đã nộp bài! Điểm tự động: ${score}/${maxScore}. Phần tự luận đã gửi về Thầy Huy!`
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  // Live completion progress across all 4 parts (handles large exercise sets smoothly)
  const totalQ =
    exerciseSet.mcq.length +
    exerciseSet.trueFalse.length +
    exerciseSet.shortAnswer.length +
    exerciseSet.essay.length;

  const answeredMcq = exerciseSet.mcq.filter((q) => mcqAnswers[q.id] !== undefined).length;
  const answeredTf = exerciseSet.trueFalse.filter((q) => {
    const m = tfAnswers[q.id];
    return m && Object.keys(m).length > 0;
  }).length;
  const answeredShort = exerciseSet.shortAnswer.filter(
    (q) => (shortAnswers[q.id] || "").trim().length > 0
  ).length;
  const answeredEssay = exerciseSet.essay.filter(
    (q) => (essayAnswers[q.id] || "").trim().length > 0 || Boolean(essayImages[q.id])
  ).length;
  const totalAnswered = answeredMcq + answeredTf + answeredShort + answeredEssay;
  const progressPct = totalQ > 0 ? Math.round((totalAnswered / totalQ) * 100) : 0;

  return (
    <div className="min-h-screen font-notebook-body paper-grain bg-[#F6F6F2] text-[#201F1B] pb-24">
      {/* Sticky Notebook Topbar */}
      <header className="sticky top-0 z-30 bg-[#F6F6F2]/94 backdrop-blur-md border-b-2 border-[#E4DCCB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href={`/app/lesson/${lessonId}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[13.5px] font-extrabold text-[#201F1B] hover:bg-[#EFECE3] shadow-[0_2px_0_rgba(32,31,27,0.06)] shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Về bài học</span>
            </Link>
            <Link
              href="/app?tab=roadmap"
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-2xl bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[13.5px] font-extrabold text-[#5C574D] hover:text-[#201F1B]"
            >
              Lộ trình
            </Link>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-[#DBEAFE] text-[#1D4ED8] text-[13px] font-extrabold">
              Đã làm: {totalAnswered}/{totalQ} câu ({progressPct}%)
            </span>
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-[13px] font-extrabold shadow-[0_3px_0_#1E40AF] cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Nộp bài</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#059669] text-white text-[13px] font-extrabold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Mini Exercise Pack Switcher (Bài tập 1, Bài tập 2, ...) */}
        {packs.length > 1 && (
          <section className="rounded-[26px] bg-gradient-to-br from-[#FFF5F9] via-[#FFFDF8] to-[#F4F8FF] border-2 border-[#FBCFE8] p-4 sm:p-5 shadow-[0_5px_0_rgba(219,39,119,0.1)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] text-xs font-extrabold">
                  ✨ Chia nhỏ cho nhẹ nhàng
                </span>
                <span className="text-sm sm:text-base font-notebook-display font-extrabold text-[#1B234A]">
                  Chọn bài tập nhỏ ({packs.length} bài)
                </span>
              </div>
              <span className="text-xs font-bold text-[#6B675E]">
                Làm xong từng bài nhỏ một, không cần làm hết một lúc nhé!
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {packs.map((pack, idx) => {
                const pid = pack.packId || DEFAULT_PACK_ID;
                const isActive = pid === activePackId;
                const subForPack = allMySubmissions.find(
                  (s) => (s.packId || DEFAULT_PACK_ID) === pid
                );
                const packQCount =
                  pack.mcq.length +
                  pack.trueFalse.length +
                  pack.shortAnswer.length +
                  pack.essay.length;

                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => handleSwitchPack(pid)}
                    className={`text-left rounded-2xl border-2 p-3.5 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? "bg-[#BE185D] text-white border-[#9D174D] shadow-[0_4px_0_#831843] -translate-y-0.5"
                        : "bg-white text-[#1B234A] border-[#FBCFE8] hover:border-[#F472B6] hover:bg-[#FDF2F8]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-notebook-display text-base font-black shrink-0 ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#FCE7F3] text-[#BE185D]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-extrabold truncate">
                          {pack.title}
                        </div>
                        <div
                          className={`text-[11.5px] font-bold ${
                            isActive ? "text-pink-100" : "text-[#6B675E]"
                          }`}
                        >
                          {packQCount} câu hỏi
                        </div>
                      </div>
                    </div>

                    {subForPack ? (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
                          isActive
                            ? "bg-emerald-400/25 text-emerald-100 border border-emerald-200/40"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        ✓ {subForPack.autoScore}/{subForPack.autoMaxScore}đ
                      </span>
                    ) : (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-pink-50 text-pink-700"
                        }`}
                      >
                        {isActive ? "Đang làm" : "Chưa làm"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Chunky Notebook Title Banner */}
        <div
          className="relative rounded-[28px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-7 shadow-[0_5px_0_rgba(32,31,27,0.08)] space-y-4"
          style={{
            backgroundImage:
              "radial-gradient(rgba(180,165,140,0.16) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <span className="hidden sm:block absolute -top-2.5 left-8 w-16 h-4 rounded-sm bg-[#FCD34D] opacity-90 -rotate-2" />

          <div className="flex flex-wrap items-center gap-2 text-[13px] font-extrabold">
            <span className="px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8]">
              {lesson.stageCode} • Chương {lesson.chapterNum}
            </span>
            <span className="text-[#5C574D]">{lesson.chapterTitle}</span>
          </div>

          <h1 className="font-notebook-display text-[26px] sm:text-[34px] font-extrabold text-[#1B234A] leading-tight">
            {exerciseSet.title}
          </h1>

          <p className="text-[15px] font-bold text-[#5C574D] leading-relaxed">
            Trình bày đầy đủ cả 4 dạng bài trên cùng một đề: <strong>Phần I, II, III</strong> tự động chấm điểm ngay khi nộp, <strong>Phần IV Tự luận</strong> gửi thẳng về Thầy Huy chấm &amp; nhận xét.
          </p>

          {/* 4 Color-Coded Part Jump Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <a
              href="#part-1"
              className="px-4 py-2 rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] text-[#1D4ED8] text-[13.5px] font-extrabold shrink-0 shadow-[0_2px_0_rgba(37,99,235,0.12)]"
            >
              📝 1. Trắc nghiệm ({exerciseSet.mcq.length})
            </a>
            <a
              href="#part-2"
              className="px-4 py-2 rounded-2xl bg-[#FFF7E6] border-2 border-[#FDE0A6] text-[#B45309] text-[13.5px] font-extrabold shrink-0 shadow-[0_2px_0_rgba(217,119,6,0.12)]"
            >
              ⚖️ 2. Đúng / Sai ({exerciseSet.trueFalse.length})
            </a>
            <a
              href="#part-3"
              className="px-4 py-2 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] text-[#047857] text-[13.5px] font-extrabold shrink-0 shadow-[0_2px_0_rgba(5,150,105,0.12)]"
            >
              🔢 3. Trả lời ngắn ({exerciseSet.shortAnswer.length})
            </a>
            <a
              href="#part-4"
              className="px-4 py-2 rounded-2xl bg-[#FDF2F8] border-2 border-[#FBCFE8] text-[#BE185D] text-[13.5px] font-extrabold shrink-0 shadow-[0_2px_0_rgba(219,39,119,0.12)]"
            >
              ✍️ 4. Tự luận ({exerciseSet.essay.length})
            </a>
          </div>
        </div>

        {/* LIVE SCOREBOARD CARD AFTER SUBMISSION */}
        {submitted && (
          <div className="rounded-[28px] bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0EA5A4] text-white p-5 sm:p-7 shadow-[0_6px_0_rgba(30,64,175,0.35)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-100">
                  🏆 Bảng Tổng Kết Điểm Bài Tập (Chấm Tự Động Chuẩn 2025+)
                </div>
                <div className="font-notebook-display text-3xl sm:text-4xl font-extrabold">
                  {autoResult.scale10} / 10 điểm
                  <span className="ml-2.5 text-base sm:text-lg font-bold text-blue-100">
                    ({autoResult.score} / {autoResult.maxScore} điểm gốc)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white text-[#1D4ED8] text-[14px] font-extrabold shadow-xs cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Làm lại bài</span>
                </button>
                <Link
                  href="/app?tab=roadmap"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/15 border-2 border-white/30 text-white text-[14px] font-extrabold"
                >
                  <span>Về Lộ trình →</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="rounded-2xl bg-white/14 border border-white/20 p-3">
                <div className="text-[11.5px] font-bold text-blue-100">Phần I • Trắc nghiệm</div>
                <div className="font-notebook-display text-lg font-extrabold mt-0.5">
                  {autoResult.mcqCorrect}/{autoResult.mcqTotal} câu
                </div>
                <div className="text-[12px] font-bold text-blue-50">+{autoResult.mcqScore} đ</div>
              </div>
              <div className="rounded-2xl bg-white/14 border border-white/20 p-3">
                <div className="text-[11.5px] font-bold text-blue-100">Phần II • Đúng / Sai</div>
                <div className="font-notebook-display text-lg font-extrabold mt-0.5">
                  {autoResult.tfCorrectStatements}/{autoResult.tfTotalStatements} ý
                </div>
                <div className="text-[12px] font-bold text-blue-50">+{autoResult.tfScore} đ</div>
              </div>
              <div className="rounded-2xl bg-white/14 border border-white/20 p-3">
                <div className="text-[11.5px] font-bold text-blue-100">Phần III • Trả lời ngắn</div>
                <div className="font-notebook-display text-lg font-extrabold mt-0.5">
                  {autoResult.shortCorrect}/{autoResult.shortTotal} câu
                </div>
                <div className="text-[12px] font-bold text-blue-50">+{autoResult.shortScore} đ</div>
              </div>
              <div className="rounded-2xl bg-white/14 border border-white/20 p-3">
                <div className="text-[11.5px] font-bold text-blue-100">Phần IV • Tự luận</div>
                <div className="font-notebook-display text-lg font-extrabold mt-0.5">
                  {answeredEssay}/{exerciseSet.essay.length} câu
                </div>
                <div className="text-[12px] font-bold text-amber-200">Đã gửi Thầy Huy</div>
              </div>
            </div>
          </div>
        )}

        {/* Teacher Feedback Banner */}
        {latestSubmission?.gradedAt && (
          <div className="rounded-[26px] bg-[#ECFDF5] border-2 border-[#6EE7B7] p-5 sm:p-6 shadow-[0_4px_0_rgba(5,150,105,0.12)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-base font-extrabold text-[#047857]">
                <MessageSquareHeart className="w-5 h-5" />
                <span>Nhận xét &amp; Điểm chấm từ Thầy Huy</span>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-[#059669] text-white text-[13px] font-extrabold">
                Tự động: {latestSubmission.autoScore}/{latestSubmission.autoMaxScore} • Tự luận:{" "}
                {latestSubmission.teacherEssayScore ?? 0} điểm
              </span>
            </div>
            <p className="text-[15px] font-bold text-[#065F46] leading-relaxed">
              {latestSubmission.teacherFeedback || "Thầy đã chấm bài làm của em rất tốt!"}
            </p>
          </div>
        )}

        {/* 2-Column Scalable Layout: Left = Full 4-Part Paper, Right = Sticky Question Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: FULL 4-PART EXERCISE PAPER */}
          <div className="lg:col-span-8 space-y-6">
            {/* PHẦN I: TRẮC NGHIỆM */}
            <section
              id="part-1"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#BFDBFE] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_rgba(37,99,235,0.12)]"
            >
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b-2 border-dashed border-[#BFDBFE]">
                <div>
                  <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Dạng 1 • Chấm tự động
                  </span>
                  <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold text-[#1B234A]">
                    📝 Phần I. Trắc nghiệm nhiều lựa chọn
                  </h2>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[13px] font-extrabold shrink-0">
                  {exerciseSet.mcq.length} câu
                </span>
              </div>

              {exerciseSet.mcq.length === 0 ? (
                <p className="text-[15px] font-semibold text-[#5C574D]">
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
                        id={`q-p1-${idx + 1}`}
                        className="scroll-mt-24 rounded-2xl bg-[#FAF8F2] border-2 border-[#E4DCCB] p-4 sm:p-5 space-y-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[16px] sm:text-[17px] font-extrabold text-[#1B234A] leading-relaxed">
                            <span className="text-[#2563EB] mr-1.5">
                              Câu {idx + 1}.
                            </span>
                            {q.question}
                          </p>
                          {submitted &&
                            (isRight ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {q.options.map((opt, oIdx) => {
                            const letter = String.fromCharCode(65 + oIdx);
                            const selected = chosen === oIdx;
                            const showRight = submitted && oIdx === q.correctIndex;
                            const showWrong =
                              submitted && selected && oIdx !== q.correctIndex;

                            let cls =
                              "bg-white border-[#E4DCCB] text-[#201F1B] hover:border-[#2563EB] hover:bg-[#EFF6FF]";
                            if (showRight) {
                              cls =
                                "bg-emerald-500/15 border-emerald-500 text-emerald-800 font-extrabold";
                            } else if (showWrong) {
                              cls =
                                "bg-rose-500/15 border-rose-500 text-rose-800 font-extrabold";
                            } else if (selected) {
                              cls =
                                "bg-[#2563EB] border-[#2563EB] text-white font-extrabold shadow-[0_3px_0_#1E40AF]";
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setMcqAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                }
                                className={`text-left px-4 py-3 rounded-2xl border-2 text-[15px] font-bold flex items-start gap-2.5 transition-all ${
                                  submitted ? "cursor-default" : "cursor-pointer active:translate-y-0.5"
                                } ${cls}`}
                              >
                                <span
                                  className={`w-7 h-7 rounded-xl flex items-center justify-center text-[13px] font-extrabold shrink-0 ${
                                    selected && !submitted
                                      ? "bg-white/20 text-white"
                                      : "bg-[#DBEAFE] text-[#1D4ED8]"
                                  }`}
                                >
                                  {letter}
                                </span>
                                <span className="pt-0.5 leading-snug">{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {submitted && (
                          <div
                            className={`rounded-2xl border-2 px-4 py-3 text-[14.5px] space-y-1.5 ${
                              isRight
                                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                                : "bg-rose-50 border-rose-300 text-rose-900"
                            }`}
                          >
                            <div className="font-extrabold">
                              {isRight ? (
                                <span>
                                  ✓ Chính xác (+0,25đ) • Đáp án đúng:{" "}
                                  {String.fromCharCode(65 + q.correctIndex)}.{" "}
                                  {q.options[q.correctIndex]}
                                </span>
                              ) : (
                                <span>
                                  ✗ Chưa đúng (0đ) •{" "}
                                  {chosen !== undefined
                                    ? `Em chọn ${String.fromCharCode(65 + chosen)}`
                                    : "Em chưa chọn"}{" "}
                                  → Đáp án đúng:{" "}
                                  {String.fromCharCode(65 + q.correctIndex)}.{" "}
                                  {q.options[q.correctIndex]}
                                </span>
                              )}
                            </div>
                            {q.explanation && (
                              <div className="font-semibold text-[14px] opacity-90">
                                <strong>💡 Giải thích chi tiết:</strong> {q.explanation}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* PHẦN II: ĐÚNG / SAI */}
            <section
              id="part-2"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#FDE0A6] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_rgba(217,119,6,0.12)]"
            >
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b-2 border-dashed border-[#FDE0A6]">
                <div>
                  <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#EA580C]">
                    Dạng 2 • Chấm tự động theo từng ý a, b, c, d
                  </span>
                  <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold text-[#1B234A]">
                    ⚖️ Phần II. Trắc nghiệm Đúng / Sai
                  </h2>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[13px] font-extrabold shrink-0">
                  {exerciseSet.trueFalse.length} câu
                </span>
              </div>

              {exerciseSet.trueFalse.length === 0 ? (
                <p className="text-[15px] font-semibold text-[#5C574D]">
                  Chưa có câu Đúng/Sai nào trong bài này.
                </p>
              ) : (
                <div className="space-y-4">
                  {exerciseSet.trueFalse.map((q, idx) => {
                    const ansMap = tfAnswers[q.id] || {};
                    return (
                      <div
                        key={q.id}
                        id={`q-p2-${idx + 1}`}
                        className="scroll-mt-24 rounded-2xl bg-[#FAF8F2] border-2 border-[#E4DCCB] p-4 sm:p-5 space-y-3.5"
                      >
                        <p className="text-[16px] sm:text-[17px] font-extrabold text-[#1B234A] leading-relaxed">
                          <span className="text-[#EA580C] mr-1.5">
                            Câu {idx + 1}.
                          </span>
                          {q.prompt}
                        </p>

                        <div className="space-y-2.5">
                          {q.statements.map((st) => {
                            const chosen = ansMap[st.key];
                            const isRight = submitted && chosen === st.isTrue;
                            return (
                              <div
                                key={st.key}
                                className={`rounded-2xl border-2 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                  submitted
                                    ? isRight
                                      ? "bg-emerald-50 border-emerald-400"
                                      : "bg-rose-50 border-rose-400"
                                    : "bg-white border-[#E4DCCB]"
                                }`}
                              >
                                <div className="text-[15px] font-bold text-[#201F1B] leading-relaxed">
                                  <strong className="text-[#EA580C] mr-1.5">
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
                                    className={`flex-1 sm:flex-none px-4 py-2 rounded-xl border-2 text-[14px] font-extrabold transition-all ${
                                      submitted ? "cursor-default" : "cursor-pointer"
                                    } ${
                                      chosen === true
                                        ? "bg-[#2563EB] border-[#2563EB] text-white"
                                        : "bg-white border-[#D8D0C0] text-[#3B3831] hover:border-[#2563EB]"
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
                                    className={`flex-1 sm:flex-none px-4 py-2 rounded-xl border-2 text-[14px] font-extrabold transition-all ${
                                      submitted ? "cursor-default" : "cursor-pointer"
                                    } ${
                                      chosen === false
                                        ? "bg-[#EA580C] border-[#EA580C] text-white"
                                        : "bg-white border-[#D8D0C0] text-[#3B3831] hover:border-[#EA580C]"
                                    }`}
                                  >
                                    Sai
                                  </button>
                                  {submitted && (
                                    <span className="text-[12.5px] font-extrabold text-[#1B234A] ml-1">
                                      ({st.isTrue ? "Đúng" : "Sai"})
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {submitted && (
                          <div className="rounded-2xl bg-[#FFF7E6] border-2 border-[#FDE0A6] px-4 py-3 text-[14.5px] text-[#92400E] space-y-1.5">
                            <div className="font-extrabold">
                              📊 Kết quả câu Đúng/Sai này:{" "}
                              {(() => {
                                const c = q.statements.filter(
                                  (s) => ansMap[s.key] === s.isTrue
                                ).length;
                                const pts =
                                  c === 1 ? "0,1" : c === 2 ? "0,25" : c === 3 ? "0,5" : c >= 4 ? "1,0" : "0";
                                return `Đúng ${c}/${q.statements.length} ý (+${pts} điểm)`;
                              })()}
                            </div>
                            {q.explanation && (
                              <div className="font-semibold text-[14px]">
                                <strong>💡 Giải thích chi tiết:</strong> {q.explanation}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* PHẦN III: TRẢ LỜI NGẮN */}
            <section
              id="part-3"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#A7F3D0] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_rgba(5,150,105,0.12)]"
            >
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b-2 border-dashed border-[#A7F3D0]">
                <div>
                  <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#059669]">
                    Dạng 3 • Nhập đáp số ngắn
                  </span>
                  <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold text-[#1B234A]">
                    🔢 Phần III. Trả lời ngắn
                  </h2>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#D1FAE5] text-[#047857] text-[13px] font-extrabold shrink-0">
                  {exerciseSet.shortAnswer.length} câu
                </span>
              </div>

              {exerciseSet.shortAnswer.length === 0 ? (
                <p className="text-[15px] font-semibold text-[#5C574D]">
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
                        id={`q-p3-${idx + 1}`}
                        className="scroll-mt-24 rounded-2xl bg-[#FAF8F2] border-2 border-[#E4DCCB] p-4 sm:p-5 space-y-3.5"
                      >
                        <p className="text-[16px] sm:text-[17px] font-extrabold text-[#1B234A] leading-relaxed">
                          <span className="text-[#059669] mr-1.5">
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
                            className={`w-full sm:w-64 px-4 py-3 rounded-xl border-2 text-base font-mono font-extrabold focus:outline-none ${
                              submitted
                                ? isRight
                                  ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                                  : "bg-rose-50 border-rose-400 text-rose-900"
                                : "bg-white border-[#D8D0C0] text-[#201F1B] focus:border-[#059669]"
                            }`}
                          />
                          {q.unit && (
                            <span className="text-[14px] font-bold text-[#5C574D]">
                              ({q.unit})
                            </span>
                          )}
                          {submitted && (
                            <span
                              className={`text-[14px] font-extrabold ${
                                isRight ? "text-emerald-700" : "text-rose-700"
                              }`}
                            >
                              {isRight
                                ? "✓ Chính xác!"
                                : `✗ Đáp án đúng: ${q.correctAnswer}`}
                            </span>
                          )}
                        </div>

                        {submitted && (
                          <div
                            className={`rounded-2xl border-2 px-4 py-3 text-[14.5px] space-y-1.5 ${
                              isRight
                                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                                : "bg-rose-50 border-rose-300 text-rose-900"
                            }`}
                          >
                            <div className="font-extrabold">
                              {isRight
                                ? `✓ Chính xác (+0,25đ) • Đáp số chuẩn: ${q.correctAnswer}${q.unit ? ` ${q.unit}` : ""}`
                                : `✗ Chưa đúng (0đ) • Đáp số chuẩn: ${q.correctAnswer}${q.unit ? ` ${q.unit}` : ""}`}
                            </div>
                            {q.explanation && (
                              <div className="font-semibold text-[14px] opacity-90">
                                <strong>💡 Giải thích chi tiết:</strong> {q.explanation}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* PHẦN IV: TỰ LUẬN */}
            <section
              id="part-4"
              className="scroll-mt-24 rounded-[26px] bg-[#FFFDF8] border-2 border-[#FBCFE8] p-5 sm:p-7 space-y-5 shadow-[0_5px_0_rgba(219,39,119,0.12)]"
            >
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b-2 border-dashed border-[#FBCFE8]">
                <div>
                  <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#BE185D]">
                    Dạng 4 • Gửi thẳng về Thầy Huy chấm &amp; nhận xét
                  </span>
                  <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold text-[#1B234A] flex items-center gap-2">
                    <FileEdit className="w-5 h-5 text-[#DB2777]" />
                    <span>Phần IV. Tự luận</span>
                  </h2>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] text-[13px] font-extrabold shrink-0">
                  {exerciseSet.essay.length} câu
                </span>
              </div>

              {exerciseSet.essay.length === 0 ? (
                <p className="text-[15px] font-semibold text-[#5C574D]">
                  Chưa có câu tự luận nào trong bài này.
                </p>
              ) : (
                <div className="space-y-4">
                  {exerciseSet.essay.map((q, idx) => (
                    <div
                      key={q.id}
                      id={`q-p4-${idx + 1}`}
                      className="scroll-mt-24 rounded-2xl bg-[#FAF8F2] border-2 border-[#E4DCCB] p-4 sm:p-5 space-y-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[16px] sm:text-[17px] font-extrabold text-[#1B234A] whitespace-pre-line leading-relaxed">
                          <span className="text-[#DB2777] mr-1.5">
                            Câu {idx + 1}.
                          </span>
                          {q.question}
                        </p>
                        <span className="px-3 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] text-[12.5px] font-extrabold shrink-0">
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
                        className="w-full rounded-2xl bg-white border-2 border-[#D8D0C0] p-4 text-[15px] font-semibold text-[#201F1B] focus:outline-none focus:border-[#DB2777] disabled:opacity-75"
                      />

                      <div className="flex flex-wrap items-center gap-3">
                        {!submitted && (
                          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-[#FBCFE8] text-[#BE185D] text-[13.5px] font-extrabold hover:bg-[#FDF2F8] cursor-pointer">
                            <ImagePlus className="w-4 h-4" />
                            <span>Đính kèm ảnh chụp vở bài làm</span>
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
                            className="max-h-52 rounded-2xl border-2 border-[#E4DCCB] object-contain"
                          />
                        )}
                      </div>
                      {submitted && (
                        <div className="rounded-2xl bg-[#FDF2F8] border-2 border-[#FBCFE8] px-4 py-3 text-[14.5px] text-[#831843] space-y-1">
                          <div className="font-extrabold">
                            ✓ Đã gửi bài làm câu tự luận này về trang Giáo viên của Thầy Huy!
                          </div>
                          {q.rubric && (
                            <div className="font-semibold text-[14px]">
                              <strong>📘 Gợi ý đáp án / Thang điểm:</strong> {q.rubric}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Bottom Submit / Result Bar */}
            <div className="rounded-[26px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-[0_5px_0_rgba(32,31,27,0.08)]">
              {!submitted ? (
                <>
                  <div className="text-[14.5px] font-bold text-[#5C574D]">
                    Đã hoàn thành <strong className="text-[#2563EB]">{totalAnswered}/{totalQ} câu</strong> trên cả 4 phần. Kiểm tra lại rồi nộp bài nhé!
                  </div>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-extrabold shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 cursor-pointer transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Nộp bài &amp; Gửi về Thầy Huy</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-base font-extrabold text-[#047857]">
                      <ClipboardCheck className="w-5 h-5" />
                      <span>
                        Điểm tự động (Phần I + II + III): {autoResult.score}/
                        {autoResult.maxScore}
                      </span>
                    </div>
                    <p className="text-[13.5px] font-semibold text-[#5C574D]">
                      Bài làm Phần IV Tự luận đã gửi về trang Giáo viên để Thầy chấm &amp; nhận xét!
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#D8D0C0] text-[#201F1B] text-[14px] font-extrabold cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Làm lại</span>
                    </button>
                    <Link
                      href="/app?tab=roadmap"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#2563EB] text-white text-[14px] font-extrabold shadow-[0_3px_0_#1E40AF]"
                    >
                      <span>Quay lại Lộ trình</span>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* RIGHT: STICKY QUESTION MAP SIDEBAR (SCALABLE FOR LARGE EXERCISE SETS!) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
            <div className="rounded-[26px] bg-[#FFFDF8] border-2 border-[#E4DCCB] p-5 shadow-[0_5px_0_rgba(32,31,27,0.08)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-notebook-display text-lg font-extrabold text-[#1B234A]">
                  📋 Phiếu câu hỏi
                </h3>
                <span className="px-2.5 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[12.5px] font-extrabold">
                  {totalAnswered}/{totalQ} ({progressPct}%)
                </span>
              </div>

              <div className="h-3 rounded-full bg-[#ECE7DA] overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(4, progressPct)}%` }}
                />
              </div>

              {/* Part I Map */}
              {exerciseSet.mcq.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[12px] font-extrabold text-[#2563EB]">
                    Phần I • Trắc nghiệm ({answeredMcq}/{exerciseSet.mcq.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exerciseSet.mcq.map((q, i) => {
                      const done = mcqAnswers[q.id] !== undefined;
                      const right = submitted && mcqAnswers[q.id] === q.correctIndex;
                      return (
                        <a
                          key={q.id}
                          href={`#q-p1-${i + 1}`}
                          className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center text-[13px] font-extrabold transition-colors ${
                            submitted
                              ? right
                                ? "bg-[#059669] border-[#059669] text-white"
                                : "bg-rose-500 border-rose-500 text-white"
                              : done
                              ? "bg-[#2563EB] border-[#2563EB] text-white"
                              : "bg-[#FAF8F2] border-[#E4DCCB] text-[#3B3831] hover:border-[#2563EB]"
                          }`}
                        >
                          {i + 1}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Part II Map */}
              {exerciseSet.trueFalse.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[12px] font-extrabold text-[#EA580C]">
                    Phần II • Đúng / Sai ({answeredTf}/{exerciseSet.trueFalse.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exerciseSet.trueFalse.map((q, i) => {
                      const m = tfAnswers[q.id];
                      const done = m && Object.keys(m).length > 0;
                      return (
                        <a
                          key={q.id}
                          href={`#q-p2-${i + 1}`}
                          className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center text-[13px] font-extrabold transition-colors ${
                            done
                              ? "bg-[#EA580C] border-[#EA580C] text-white"
                              : "bg-[#FAF8F2] border-[#E4DCCB] text-[#3B3831] hover:border-[#EA580C]"
                          }`}
                        >
                          {i + 1}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Part III Map */}
              {exerciseSet.shortAnswer.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[12px] font-extrabold text-[#059669]">
                    Phần III • Trả lời ngắn ({answeredShort}/{exerciseSet.shortAnswer.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exerciseSet.shortAnswer.map((q, i) => {
                      const done = (shortAnswers[q.id] || "").trim().length > 0;
                      return (
                        <a
                          key={q.id}
                          href={`#q-p3-${i + 1}`}
                          className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center text-[13px] font-extrabold transition-colors ${
                            done
                              ? "bg-[#059669] border-[#059669] text-white"
                              : "bg-[#FAF8F2] border-[#E4DCCB] text-[#3B3831] hover:border-[#059669]"
                          }`}
                        >
                          {i + 1}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Part IV Map */}
              {exerciseSet.essay.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[12px] font-extrabold text-[#BE185D]">
                    Phần IV • Tự luận ({answeredEssay}/{exerciseSet.essay.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exerciseSet.essay.map((q, i) => {
                      const done =
                        (essayAnswers[q.id] || "").trim().length > 0 ||
                        Boolean(essayImages[q.id]);
                      return (
                        <a
                          key={q.id}
                          href={`#q-p4-${i + 1}`}
                          className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center text-[13px] font-extrabold transition-colors ${
                            done
                              ? "bg-[#DB2777] border-[#DB2777] text-white"
                              : "bg-[#FAF8F2] border-[#E4DCCB] text-[#3B3831] hover:border-[#DB2777]"
                          }`}
                        >
                          {i + 1}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {!submitted ? (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-extrabold shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Nộp bài ngay</span>
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] text-center space-y-1">
                  <div className="text-[12px] font-extrabold text-[#047857]">
                    Điểm quy đổi (Thang 10)
                  </div>
                  <div className="font-notebook-display text-3xl font-extrabold text-[#065F46]">
                    {autoResult.scale10} / 10
                  </div>
                  <div className="text-[12px] font-bold text-[#047857]">
                    Điểm gốc: {autoResult.score}/{autoResult.maxScore}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#1B234A] text-white text-[13.5px] font-extrabold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
