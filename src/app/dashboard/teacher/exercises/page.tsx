"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileUp,
  Lock,
  MessageSquare,
  Save,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { CHEMISTRY_ROADMAP_STAGES } from "@/data/chemistry-roadmap";
import { verifySessionWithServer } from "@/lib/auth-accounts";
import { useBloomistry } from "@/lib/store";
import {
  deleteStudentSubmission,
  getExerciseSetForLesson,
  gradeStudentSubmission,
  LessonExerciseSet,
  loadAllSubmissions,
  saveExerciseSetForLesson,
  StudentSubmission,
  SUBMISSIONS_EVENT,
  syncExercisesAndSubmissionsFromCloud,
} from "@/lib/exercise-store";
import {
  parseExerciseText,
  parseWordFileToExerciseSet,
  SAMPLE_WORD_TEMPLATE_TEXT,
} from "@/lib/word-exercise-parser";

export default function TeacherExercisesManagerPage() {
  const { user } = useBloomistry();
  const [authorized, setAuthorized] = useState(false);
  const [checkedAuth, setCheckedAuth] = useState(false);

  const [activeTab, setActiveTab] = useState<"upload" | "submissions">("upload");

  // Target lesson picker (Stage -> Chapter -> Lesson)
  const [stageId, setStageId] = useState("l10");
  const [chapterNum, setChapterNum] = useState(1);
  const [lessonId, setLessonId] = useState("l10-c1-1");

  const [rawText, setRawText] = useState("");
  const [parsedSet, setParsedSet] = useState<LessonExerciseSet | null>(null);
  const [parsing, setParsing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Student submissions management
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [filterLesson, setFilterLesson] = useState<string>("all");
  const [gradeInputs, setGradeInputs] = useState<
    Record<string, { score: string; feedback: string }>
  >({});

  useEffect(() => {
    let active = true;
    const syncSubs = () => setSubmissions(loadAllSubmissions());
    syncSubs();

    void (async () => {
      const { account } = await verifySessionWithServer();
      if (!active) return;
      const ok = account?.role === "teacher";
      setAuthorized(ok);
      setCheckedAuth(true);
      if (ok) {
        await syncExercisesAndSubmissionsFromCloud();
        if (active) syncSubs();
      }
    })();

    window.addEventListener(SUBMISSIONS_EVENT, syncSubs);
    window.addEventListener("storage", syncSubs);
    return () => {
      active = false;
      window.removeEventListener(SUBMISSIONS_EVENT, syncSubs);
      window.removeEventListener("storage", syncSubs);
    };
  }, [user]);

  const stage = useMemo(
    () =>
      CHEMISTRY_ROADMAP_STAGES.find((s) => s.id === stageId) ||
      CHEMISTRY_ROADMAP_STAGES[0],
    [stageId]
  );

  const chapter = useMemo(
    () => stage.chapters.find((c) => c.num === chapterNum) || stage.chapters[0],
    [stage, chapterNum]
  );

  const selectedLesson = useMemo(
    () => chapter.lessons.find((l) => l.id === lessonId) || chapter.lessons[0],
    [chapter, lessonId]
  );

  useEffect(() => {
    if (selectedLesson) {
      setParsedSet(getExerciseSetForLesson(selectedLesson.id));
    }
  }, [selectedLesson]);

  const handleStageChange = (nextStageId: string) => {
    setStageId(nextStageId);
    const st = CHEMISTRY_ROADMAP_STAGES.find((s) => s.id === nextStageId);
    if (st && st.chapters[0]) {
      setChapterNum(st.chapters[0].num);
      if (st.chapters[0].lessons[0]) {
        setLessonId(st.chapters[0].lessons[0].id);
      }
    }
  };

  const handleChapterChange = (nextNum: number) => {
    setChapterNum(nextNum);
    const ch = stage.chapters.find((c) => c.num === nextNum);
    if (ch && ch.lessons[0]) {
      setLessonId(ch.lessons[0].id);
    }
  };

  const handleWordFileUpload = async (file?: File | null) => {
    if (!file || !selectedLesson) return;
    setParsing(true);
    setNotice(null);
    try {
      const { set, rawText: extracted } = await parseWordFileToExerciseSet(
        file,
        selectedLesson.id,
        `Bài tập ${selectedLesson.title}`
      );
      setRawText(extracted);
      setParsedSet(set);
      setNotice(
        `Đã đọc file "${file.name}" và tự nhận diện: ${set.mcq.length} Trắc nghiệm, ${set.trueFalse.length} Đúng/Sai, ${set.shortAnswer.length} Trả lời ngắn, ${set.essay.length} Tự luận!`
      );
    } catch {
      setNotice(
        "Không đọc được file Word này. Thầy hãy kiểm tra lại định dạng .docx hoặc dán nội dung trực tiếp vào khung bên dưới nhé!"
      );
    } finally {
      setParsing(false);
    }
  };

  const handleParseFromRawText = () => {
    if (!rawText.trim() || !selectedLesson) return;
    const set = parseExerciseText(
      rawText,
      selectedLesson.id,
      `Bài tập ${selectedLesson.title}`
    );
    setParsedSet(set);
    setNotice(
      `Đã nhận diện tự động: ${set.mcq.length} Trắc nghiệm, ${set.trueFalse.length} Đúng/Sai, ${set.shortAnswer.length} Trả lời ngắn, ${set.essay.length} Tự luận!`
    );
  };

  const handlePublish = () => {
    if (!parsedSet) return;
    saveExerciseSetForLesson(parsedSet);
    setNotice(
      `🎉 Đã lưu & xuất bản bộ bài tập 4 dạng cho "${selectedLesson?.title}"! Học sinh mở trang bài tập màu hồng sẽ thấy ngay.`
    );
  };

  const handleGradeSubmit = (subId: string) => {
    const inp = gradeInputs[subId] || { score: "2", feedback: "" };
    const numScore = Number(inp.score) || 0;
    const updated = gradeStudentSubmission(subId, numScore, inp.feedback);
    setSubmissions(updated);
    setNotice("Đã lưu điểm Tự luận & gửi nhận xét về trang bài tập của học sinh!");
  };

  const filteredSubmissions = useMemo(() => {
    if (filterLesson === "all") return submissions;
    return submissions.filter((s) => s.lessonId === filterLesson);
  }, [submissions, filterLesson]);

  if (!checkedAuth) return null;

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#FFF5F8] flex items-center justify-center p-5">
        <div className="max-w-md rounded-3xl bg-white border-2 border-[#F8C8DC] p-8 text-center space-y-4 shadow-md">
          <Lock className="w-10 h-10 text-[#DB2777] mx-auto" />
          <h1 className="font-notebook-display text-2xl font-extrabold text-[#6B1037]">
            Khu vực dành riêng cho Giáo viên
          </h1>
          <p className="text-sm text-[#8C4566]">
            Vui lòng đăng nhập bằng tài khoản Giáo viên (`huynl5727@gmail.com`) để tải file Word soạn đề 4 dạng và chấm bài học sinh.
          </p>
          <Link
            href="/auth"
            className="inline-block px-6 py-2.5 rounded-full bg-[#DB2777] text-white text-sm font-extrabold"
          >
            Đăng nhập Giáo viên
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen font-notebook-body pb-20 text-[#3B1628]"
      style={{
        background:
          "linear-gradient(155deg, #FFF5F8 0%, #FCE7F3 45%, #F8F4FF 100%)",
      }}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#FFF5F8]/92 backdrop-blur-md border-b border-[#F8C8DC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/teacher"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#F5BDD4] text-xs font-extrabold text-[#9D174D] hover:bg-[#FCE7F3]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Về Không gian Giáo viên</span>
            </Link>
            <span className="font-notebook-display text-base sm:text-lg font-extrabold text-[#6B1037]">
              Quản lý Đề Word 4 Dạng & Bài nộp Học sinh
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("upload")}
              className={`px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                activeTab === "upload"
                  ? "bg-[#DB2777] text-white shadow-sm"
                  : "bg-white border border-[#F5BDD4] text-[#9D174D]"
              }`}
            >
              1. Tải file Word & Soạn đề
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("submissions")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                activeTab === "submissions"
                  ? "bg-[#DB2777] text-white shadow-sm"
                  : "bg-white border border-[#F5BDD4] text-[#9D174D]"
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>2. Bài nộp Học sinh ({submissions.length})</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {notice && (
          <div className="rounded-2xl bg-white border-2 border-[#EC4899] px-5 py-3.5 text-sm font-bold text-[#831843] shadow-xs flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#EC4899] shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* =============================================================== */}
        {/* TAB 1: UPLOAD WORD (.DOCX) & AUTO-DETECT 4 QUESTION TYPES       */}
        {/* =============================================================== */}
        {activeTab === "upload" && (
          <div className="space-y-6">
            {/* Step 1: Pick Target Lesson */}
            <div className="rounded-[24px] bg-white/95 border-2 border-[#F8C8DC] p-5 sm:p-6 space-y-4 shadow-[0_5px_0_#F8C8DC]">
              <h2 className="font-notebook-display text-lg font-extrabold text-[#6B1037]">
                Bước 1 — Chọn Bài học muốn gắn bộ bài tập
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <select
                  value={stageId}
                  onChange={(e) => handleStageChange(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF8FA] border-2 border-[#F5BDD4] text-sm font-bold text-[#4A142D]"
                >
                  {CHEMISTRY_ROADMAP_STAGES.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.code} — {st.name}
                    </option>
                  ))}
                </select>

                <select
                  value={chapterNum}
                  onChange={(e) => handleChapterChange(Number(e.target.value))}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF8FA] border-2 border-[#F5BDD4] text-sm font-bold text-[#4A142D]"
                >
                  {stage.chapters.map((ch) => (
                    <option key={ch.num} value={ch.num}>
                      Chương {ch.num}: {ch.title}
                    </option>
                  ))}
                </select>

                <select
                  value={lessonId}
                  onChange={(e) => setLessonId(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF8FA] border-2 border-[#F5BDD4] text-sm font-bold text-[#4A142D]"
                >
                  {chapter.lessons.map((ls) => (
                    <option key={ls.id} value={ls.id}>
                      {ls.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Upload .docx OR Paste Text */}
            <div className="rounded-[24px] bg-white/95 border-2 border-[#F8C8DC] p-5 sm:p-6 space-y-4 shadow-[0_5px_0_#F8C8DC]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-notebook-display text-lg font-extrabold text-[#6B1037]">
                  Bước 2 — Tải file Word (.docx) để tự động nhận diện 4 dạng câu hỏi
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setRawText(SAMPLE_WORD_TEMPLATE_TEXT);
                    if (selectedLesson) {
                      const set = parseExerciseText(
                        SAMPLE_WORD_TEMPLATE_TEXT,
                        selectedLesson.id,
                        `Bài tập ${selectedLesson.title}`
                      );
                      setParsedSet(set);
                      setNotice(
                        "Đã nạp đề mẫu chuẩn 4 dạng — Thầy có thể xem cách ghi *A. / (Đ) / (S) / Đáp án: để soạn file Word tương tự!"
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FCE7F3] border border-[#F5BDD4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8] cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Nạp đề mẫu 4 dạng để thử ngay</span>
                </button>
              </div>

              <label className="block rounded-2xl border-2 border-dashed border-[#EC4899] bg-[#FFF5F8] hover:bg-[#FFEBF2] p-6 text-center cursor-pointer transition-colors">
                <FileUp className="w-9 h-9 text-[#DB2777] mx-auto mb-2" />
                <div className="text-sm font-extrabold text-[#6B1037]">
                  {parsing
                    ? "Đang đọc & phân tách câu hỏi từ file Word..."
                    : "Nhấn để chọn file Word (.docx) hoặc file văn bản (.txt) từ máy tính"}
                </div>
                <p className="text-xs font-semibold text-[#8C4566] mt-1">
                  Hệ thống tự tách: PHẦN I (Trắc nghiệm *A/B/C/D) • PHẦN II (Đúng/Sai a) b) c) d) kèm (Đ)/(S)) • PHẦN III (Trả lời ngắn kèm Đáp án:) • PHẦN IV (Tự luận)
                </p>
                <input
                  type="file"
                  accept=".docx,.txt"
                  className="hidden"
                  onChange={(e) => handleWordFileUpload(e.target.files?.[0])}
                />
              </label>

              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#7A1C46] block">
                  Hoặc dán / chỉnh sửa nội dung đề Word trực tiếp rồi bấm Phân tích:
                </label>
                <textarea
                  rows={7}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Dán nội dung từ file Word vào đây..."
                  className="w-full rounded-2xl bg-[#FFF8FA] border-2 border-[#F5BDD4] p-3.5 text-xs sm:text-sm font-mono text-[#4A142D] focus:outline-none focus:border-[#DB2777]"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleParseFromRawText}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FCE7F3] border border-[#F5BDD4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FBCFE8] cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Tự động nhận diện 4 dạng</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Step 3: Parsed Preview & Publish */}
            {parsedSet && (
              <div className="rounded-[24px] bg-white/95 border-2 border-[#F4A6C8] p-5 sm:p-6 space-y-5 shadow-[0_5px_0_#F4A6C8]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-notebook-display text-lg font-extrabold text-[#6B1037]">
                      Bước 3 — Xem trước kết quả nhận diện & Xuất bản cho Học sinh
                    </h2>
                    <div className="flex flex-wrap gap-2 mt-1.5 text-xs font-extrabold">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#9D174D]">
                        I. Trắc nghiệm: {parsedSet.mcq.length} câu
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#9D174D]">
                        II. Đúng/Sai: {parsedSet.trueFalse.length} câu
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#9D174D]">
                        III. Trả lời ngắn: {parsedSet.shortAnswer.length} câu
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#DB2777] text-white">
                        IV. Tự luận: {parsedSet.essay.length} câu
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/app/lesson/${parsedSet.lessonId}/exercise`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border-2 border-[#F5BDD4] text-[#9D174D] text-xs font-extrabold hover:bg-[#FCE7F3]"
                    >
                      <span>Xem trang làm bài</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={handlePublish}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#DB2777] text-white text-xs sm:text-sm font-extrabold hover:bg-[#BE185D] shadow-md cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Lưu & Xuất bản cho Học sinh</span>
                    </button>
                  </div>
                </div>

                {/* Quick Summary Preview of all 4 parts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="rounded-2xl bg-[#FFF8FA] border border-[#F5CFE0] p-4 space-y-2">
                    <div className="font-extrabold text-[#BE185D]">
                      Phần I — Trắc nghiệm ({parsedSet.mcq.length})
                    </div>
                    {parsedSet.mcq.map((q, i) => (
                      <div key={q.id} className="text-[#4A142D]">
                        <strong>Câu {i + 1}:</strong> {q.question}{" "}
                        <span className="text-emerald-700 font-extrabold">
                          (Đáp án: {String.fromCharCode(65 + q.correctIndex)})
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#FFF8FA] border border-[#F5CFE0] p-4 space-y-2">
                    <div className="font-extrabold text-[#BE185D]">
                      Phần II — Đúng / Sai ({parsedSet.trueFalse.length})
                    </div>
                    {parsedSet.trueFalse.map((q, i) => (
                      <div key={q.id} className="text-[#4A142D]">
                        <strong>Câu {i + 1}:</strong> {q.prompt}{" "}
                        <span className="text-emerald-700 font-extrabold">
                          [{q.statements.map((s) => `${s.key}:${s.isTrue ? "Đ" : "S"}`).join(", ")}]
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#FFF8FA] border border-[#F5CFE0] p-4 space-y-2">
                    <div className="font-extrabold text-[#BE185D]">
                      Phần III — Trả lời ngắn ({parsedSet.shortAnswer.length})
                    </div>
                    {parsedSet.shortAnswer.map((q, i) => (
                      <div key={q.id} className="text-[#4A142D]">
                        <strong>Câu {i + 1}:</strong> {q.question}{" "}
                        <span className="text-emerald-700 font-extrabold">
                          (Đáp số: {q.correctAnswer})
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#FFF8FA] border border-[#F5CFE0] p-4 space-y-2">
                    <div className="font-extrabold text-[#BE185D]">
                      Phần IV — Tự luận ({parsedSet.essay.length})
                    </div>
                    {parsedSet.essay.map((q, i) => (
                      <div key={q.id} className="text-[#4A142D]">
                        <strong>Câu {i + 1}:</strong> {q.question}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =============================================================== */}
        {/* TAB 2: STUDENT SUBMISSIONS & TEACHER GRADING                    */}
        {/* =============================================================== */}
        {activeTab === "submissions" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-notebook-display text-xl font-extrabold text-[#6B1037]">
                Danh sách bài làm học sinh đã nộp ({filteredSubmissions.length})
              </h2>
              <select
                value={filterLesson}
                onChange={(e) => setFilterLesson(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white border-2 border-[#F5BDD4] text-xs font-extrabold text-[#6B1037]"
              >
                <option value="all">Tất cả bài học</option>
                {Array.from(new Set(submissions.map((s) => s.lessonId))).map(
                  (lid) => (
                    <option key={lid} value={lid}>
                      {submissions.find((s) => s.lessonId === lid)?.lessonTitle ||
                        lid}
                    </option>
                  )
                )}
              </select>
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="rounded-[24px] bg-white/95 border-2 border-[#F8C8DC] p-10 text-center space-y-2">
                <ClipboardList className="w-10 h-10 text-[#F472B6] mx-auto" />
                <div className="text-base font-extrabold text-[#6B1037]">
                  Chưa có học sinh nào nộp bài
                </div>
                <p className="text-xs font-semibold text-[#8C4566]">
                  Khi học sinh nhấn &quot;Nộp bài & Gửi về Thầy Huy&quot; ở trang bài tập 4 dạng màu hồng, bài làm sẽ hiện ngay tại đây!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSubmissions.map((sub) => {
                  const inp = gradeInputs[sub.id] || {
                    score:
                      sub.teacherEssayScore !== undefined
                        ? String(sub.teacherEssayScore)
                        : "2",
                    feedback: sub.teacherFeedback || "",
                  };
                  return (
                    <div
                      key={sub.id}
                      className="rounded-[24px] bg-white/95 border-2 border-[#F8C8DC] p-5 sm:p-6 space-y-4 shadow-[0_5px_0_#F8C8DC]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-extrabold text-[#6B1037]">
                              {sub.studentName}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#FCE7F3] text-[#9D174D] text-[11px] font-extrabold">
                              Lớp {sub.assignedGrade}
                            </span>
                            {sub.gradedAt ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                                <CheckCircle2 className="w-3 h-3" />
                                Đã chấm tự luận
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">
                                Chờ thầy chấm tự luận
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-[#8C4566] mt-0.5">
                            {sub.studentEmail} • {sub.lessonTitle} • Nộp lúc{" "}
                            {new Date(sub.submittedAt).toLocaleString("vi-VN")}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-3.5 py-1.5 rounded-full bg-[#DB2777] text-white text-xs font-extrabold">
                            Phần I–III: {sub.autoScore}/{sub.autoMaxScore} đ
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSubmissions(deleteStudentSubmission(sub.id))
                            }
                            title="Xóa bài nộp"
                            className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Essay Answers Display */}
                      <div className="rounded-2xl bg-[#FFF8FA] border border-[#F5CFE0] p-4 space-y-2.5">
                        <div className="text-xs font-extrabold text-[#BE185D]">
                          Bài làm Phần IV — Tự luận của học sinh:
                        </div>
                        {Object.keys(sub.essayAnswers).length === 0 &&
                        Object.keys(sub.essayImages).length === 0 ? (
                          <p className="text-xs italic text-[#8C4566]">
                            Học sinh để trống phần tự luận.
                          </p>
                        ) : (
                          Object.entries(sub.essayAnswers).map(([qId, text], idx) => (
                            <div key={qId} className="space-y-2">
                              <p className="text-xs sm:text-sm font-semibold text-[#3B1628] whitespace-pre-line">
                                <strong className="text-[#DB2777]">
                                  Câu {idx + 1}:{" "}
                                </strong>
                                {text || "(Chỉ đính kèm ảnh)"}
                              </p>
                              {sub.essayImages[qId] && (
                                <img
                                  src={sub.essayImages[qId]}
                                  alt="Ảnh vở bài làm học sinh"
                                  className="max-h-60 rounded-xl border border-[#F5BDD4] object-contain"
                                />
                              )}
                            </div>
                          ))
                        )}
                      </div>

                      {/* Teacher Grading Form */}
                      <div className="grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-3 items-end">
                        <label className="space-y-1">
                          <span className="text-xs font-extrabold text-[#7A1C46]">
                            Điểm Tự luận
                          </span>
                          <input
                            type="number"
                            step="0.25"
                            min="0"
                            max="10"
                            value={inp.score}
                            onChange={(e) =>
                              setGradeInputs((prev) => ({
                                ...prev,
                                [sub.id]: { ...inp, score: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-[#F5BDD4] text-sm font-extrabold text-[#4A142D]"
                          />
                        </label>

                        <label className="space-y-1">
                          <span className="text-xs font-extrabold text-[#7A1C46]">
                            Nhận xét gửi học sinh
                          </span>
                          <input
                            type="text"
                            value={inp.feedback}
                            onChange={(e) =>
                              setGradeInputs((prev) => ({
                                ...prev,
                                [sub.id]: { ...inp, feedback: e.target.value },
                              }))
                            }
                            placeholder="VD: Trình bày rất sạch đẹp, chú ý ghi đủ đơn vị nhé!"
                            className="w-full px-3.5 py-2 rounded-xl bg-white border-2 border-[#F5BDD4] text-sm font-semibold text-[#4A142D]"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => handleGradeSubmit(sub.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#DB2777] text-white text-xs font-extrabold hover:bg-[#BE185D] cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Lưu điểm & Nhận xét</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
