"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  FileText,
  FileUp,
  Link2,
  Loader2,
  MessageSquare,
  Save,
  Trash2,
  Video,
  Wand2,
} from "lucide-react";
import { CHEMISTRY_ROADMAP_STAGES } from "@/data/chemistry-roadmap";
import { getLessonDetailById } from "@/data/lesson-details";
import {
  deleteStudentSubmission,
  getExerciseSetForLesson,
  gradeStudentSubmission,
  LessonExerciseSet,
  saveExerciseSetForLesson,
  StudentSubmission,
} from "@/lib/exercise-store";
import {
  parseExerciseText,
  parseWordFileToExerciseSet,
  SAMPLE_WORD_TEMPLATE_TEXT,
} from "@/lib/word-exercise-parser";
import {
  deleteLessonFileAsync,
  formatFileSize,
  getLessonFileDownloadUrl,
  LESSON_LINKS_EVENT,
  loadAllLessonLinks,
  saveLessonLinks,
  uploadLessonFileAsync,
} from "@/lib/teacher-ops";

interface TeacherContentAndGradingProps {
  mode: "content" | "grading";
  submissions: StudentSubmission[];
  onSubmissionsChange: (next: StudentSubmission[]) => void;
  onNotice: (msg: string) => void;
}

export function TeacherContentAndGrading({
  mode,
  submissions,
  onSubmissionsChange,
  onNotice,
}: TeacherContentAndGradingProps) {
  const [stageId, setStageId] = useState("l10");
  const [chapterNum, setChapterNum] = useState(1);
  const [lessonId, setLessonId] = useState("l10-c1-1");

  // Lesson Meet Links & Direct File Uploads (Word / PDF)
  const [meetLink, setMeetLink] = useState("");
  const [meetSchedule, setMeetSchedule] = useState("");
  const [wordMeta, setWordMeta] = useState<{
    fileName?: string;
    fileSize?: number;
  }>({});
  const [pdfMeta, setPdfMeta] = useState<{
    fileName?: string;
    fileSize?: number;
  }>({});
  const [uploadingKind, setUploadingKind] = useState<"word" | "pdf" | null>(
    null
  );

  // Word Upload -> 4-Part Exercise Parser
  const [rawText, setRawText] = useState("");
  const [parsedSet, setParsedSet] = useState<LessonExerciseSet | null>(null);
  const [parsing, setParsing] = useState(false);

  // Grading State
  const [filterLesson, setFilterLesson] = useState("all");
  const [gradeInputs, setGradeInputs] = useState<
    Record<string, { score: string; feedback: string }>
  >({});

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
    if (!selectedLesson) return;
    setParsedSet(getExerciseSetForLesson(selectedLesson.id));
    const detail = getLessonDetailById(selectedLesson.id);
    const syncLinks = () => {
      const saved = loadAllLessonLinks()[selectedLesson.id];
      setMeetLink(saved?.meetLink || detail.meetLink);
      setMeetSchedule(saved?.meetSchedule || detail.meetSchedule);
      setWordMeta({
        fileName: saved?.wordFileName,
        fileSize: saved?.wordFileSize,
      });
      setPdfMeta({
        fileName: saved?.pdfFileName,
        fileSize: saved?.pdfFileSize,
      });
    };
    syncLinks();
    window.addEventListener(LESSON_LINKS_EVENT, syncLinks);
    return () => window.removeEventListener(LESSON_LINKS_EVENT, syncLinks);
  }, [selectedLesson]);

  const handleStageChange = (nextStageId: string) => {
    setStageId(nextStageId);
    const st = CHEMISTRY_ROADMAP_STAGES.find((s) => s.id === nextStageId);
    if (st && st.chapters[0]) {
      setChapterNum(st.chapters[0].num);
      if (st.chapters[0].lessons[0]) setLessonId(st.chapters[0].lessons[0].id);
    }
  };

  const handleChapterChange = (nextNum: number) => {
    setChapterNum(nextNum);
    const ch = stage.chapters.find((c) => c.num === nextNum);
    if (ch && ch.lessons[0]) setLessonId(ch.lessons[0].id);
  };

  const handleSaveLinks = () => {
    if (!selectedLesson) return;
    saveLessonLinks(selectedLesson.id, {
      meetLink,
      meetSchedule,
    });
    onNotice(
      `Đã lưu link Google Meet & lịch học cho "${selectedLesson.title}"!`
    );
  };

  const handleAttachLessonFile = async (
    kind: "word" | "pdf",
    file?: File | null
  ) => {
    if (!file || !selectedLesson) return;
    setUploadingKind(kind);
    const res = await uploadLessonFileAsync(selectedLesson.id, kind, file);
    setUploadingKind(null);
    if (!res.ok) {
      onNotice(res.error);
      return;
    }
    if (kind === "word") {
      setWordMeta({ fileName: res.fileName, fileSize: res.sizeBytes });
    } else {
      setPdfMeta({ fileName: res.fileName, fileSize: res.sizeBytes });
    }
    onNotice(
      `Đã tải lên file ${kind === "word" ? "Word" : "PDF"} "${res.fileName}" — Học sinh bấm vào là tự tải về ngay!`
    );
  };

  const handleRemoveLessonFile = async (kind: "word" | "pdf") => {
    if (!selectedLesson) return;
    setUploadingKind(kind);
    const res = await deleteLessonFileAsync(selectedLesson.id, kind);
    setUploadingKind(null);
    if (!res.ok) {
      onNotice(res.error);
      return;
    }
    if (kind === "word") setWordMeta({});
    else setPdfMeta({});
    onNotice(`Đã xóa file ${kind === "word" ? "Word" : "PDF"} của bài học này.`);
  };

  const handleWordFileUpload = async (file?: File | null) => {
    if (!file || !selectedLesson) return;
    setParsing(true);
    try {
      const { set, rawText: extracted } = await parseWordFileToExerciseSet(
        file,
        selectedLesson.id,
        `Bài tập ${selectedLesson.title}`
      );
      setRawText(extracted);
      setParsedSet(set);
      onNotice(
        `Đã đọc "${file.name}": ${set.mcq.length} Trắc nghiệm • ${set.trueFalse.length} Đúng/Sai • ${set.shortAnswer.length} Trả lời ngắn • ${set.essay.length} Tự luận!`
      );
    } catch {
      onNotice("Không đọc được file Word này — thầy kiểm tra lại định dạng .docx nhé!");
    } finally {
      setParsing(false);
    }
  };

  const handleParseText = () => {
    if (!rawText.trim() || !selectedLesson) return;
    const set = parseExerciseText(
      rawText,
      selectedLesson.id,
      `Bài tập ${selectedLesson.title}`
    );
    setParsedSet(set);
    onNotice(
      `Đã tách tự động: ${set.mcq.length} Trắc nghiệm • ${set.trueFalse.length} Đúng/Sai • ${set.shortAnswer.length} Trả lời ngắn • ${set.essay.length} Tự luận!`
    );
  };

  const handlePublishExercises = () => {
    if (!parsedSet) return;
    saveExerciseSetForLesson(parsedSet);
    onNotice(
      `Đã xuất bản bộ bài tập 4 dạng cho "${selectedLesson?.title}" — Học sinh làm bài màu hồng sẽ thấy ngay!`
    );
  };

  if (mode === "grading") {
    const filtered =
      filterLesson === "all"
        ? submissions
        : submissions.filter((s) => s.lessonId === filterLesson);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
              Chấm bài nộp của Học sinh ({filtered.length})
            </h1>
            <p className="text-xs font-semibold text-[#64748B]">
              Xem điểm tự động Phần I–III, đọc bài Tự luận & ảnh chụp vở, nhập điểm và gửi nhận xét cho học sinh.
            </p>
          </div>
          <select
            value={filterLesson}
            onChange={(e) => setFilterLesson(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#DCE7F5] text-xs font-extrabold text-[#0F172A]"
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

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#DCE7F5] p-10 text-center space-y-2">
            <ClipboardList className="w-10 h-10 text-[#93C5FD] mx-auto" />
            <div className="text-sm font-extrabold text-[#0F172A]">
              Chưa có bài nộp nào
            </div>
            <p className="text-xs text-[#64748B]">
              Khi học sinh nộp bài ở trang bài tập 4 dạng màu hồng, bài làm sẽ tự động đổ về đây.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((sub) => {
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
                  className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-extrabold text-[#0F172A]">
                          {sub.studentName}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-extrabold">
                          Lớp {sub.assignedGrade}
                        </span>
                        {sub.gradedAt ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold">
                            <CheckCircle2 className="w-3 h-3" />
                            Đã chấm
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">
                            Chờ chấm tự luận
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-[#64748B] mt-0.5">
                        {sub.studentEmail} • {sub.lessonTitle} •{" "}
                        {new Date(sub.submittedAt).toLocaleString("vi-VN")}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3.5 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold">
                        Phần I–III: {sub.autoScore}/{sub.autoMaxScore} đ
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSubmissionsChange(deleteStudentSubmission(sub.id))
                        }
                        className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                        title="Xóa bài nộp"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Essay answers */}
                  <div className="rounded-xl bg-[#F8FBFF] border border-[#E2ECF8] p-4 space-y-2.5">
                    <div className="text-xs font-extrabold text-[#1D4ED8]">
                      Bài làm Phần IV — Tự luận:
                    </div>
                    {Object.keys(sub.essayAnswers).length === 0 &&
                    Object.keys(sub.essayImages).length === 0 ? (
                      <p className="text-xs italic text-[#64748B]">
                        Học sinh để trống phần tự luận.
                      </p>
                    ) : (
                      Object.entries(sub.essayAnswers).map(([qId, text], idx) => (
                        <div key={qId} className="space-y-2">
                          <p className="text-xs sm:text-sm font-semibold text-[#0F172A] whitespace-pre-line">
                            <strong className="text-[#2563EB]">
                              Câu {idx + 1}:{" "}
                            </strong>
                            {text || "(Chỉ đính kèm ảnh)"}
                          </p>
                          {sub.essayImages[qId] && (
                            <img
                              src={sub.essayImages[qId]}
                              alt="Ảnh bài làm học sinh"
                              className="max-h-60 rounded-xl border border-[#CBD5E1] object-contain"
                            />
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Grade & Feedback */}
                  <div className="grid grid-cols-1 md:grid-cols-[150px_1fr_auto] gap-3 items-end">
                    <label className="space-y-1">
                      <span className="text-xs font-extrabold text-[#334155]">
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
                        className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-extrabold text-[#0F172A]"
                      />
                    </label>

                    <label className="space-y-1">
                      <span className="text-xs font-extrabold text-[#334155]">
                        Nhận xét của Thầy Huy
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
                        placeholder="VD: Trình bày rõ ràng, đúng công thức..."
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-semibold text-[#0F172A]"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        const updated = gradeStudentSubmission(
                          sub.id,
                          Number(inp.score) || 0,
                          inp.feedback
                        );
                        onSubmissionsChange(updated);
                        onNotice("Đã lưu điểm Tự luận & gửi nhận xét tới học sinh!");
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] cursor-pointer"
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
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
          Tải đề Word 4 dạng & Gắn link Bài học
        </h1>
        <p className="text-xs font-semibold text-[#64748B] mt-0.5">
          Chọn bài học để gắn link Google Meet, file Word/PDF tải về và tải file Word (.docx) tự tách 4 dạng bài tập online.
        </p>
      </div>

      {/* Target Lesson Picker */}
      <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-3">
        <div className="text-sm font-extrabold text-[#1E3A8A]">
          1. Chọn Bài học trong Lộ trình
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select
            value={stageId}
            onChange={(e) => handleStageChange(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A]"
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
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A]"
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
            className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A]"
          >
            {chapter.lessons.map((ls) => (
              <option key={ls.id} value={ls.id}>
                {ls.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Google Meet + Direct Word/PDF File Upload Panel */}
      <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-extrabold text-[#1E3A8A] flex items-center gap-2">
            <Link2 className="w-4 h-4 text-[#2563EB]" />
            <span>
              2. Gắn Link Google Meet & Tải file Word (.docx) / PDF (.pdf) cho học sinh tải về
            </span>
          </div>
          <Link
            href={`/app/lesson/${lessonId}`}
            target="_blank"
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563EB] hover:underline"
          >
            <span>Mở trang bài học</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-extrabold text-[#334155] flex items-center gap-1">
              <Video className="w-3.5 h-3.5 text-emerald-600" />
              Link phòng Google Meet
            </span>
            <input
              type="url"
              value={meetLink}
              onChange={(e) => setMeetLink(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] font-semibold text-[#0F172A]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-extrabold text-[#334155]">
              Lịch học / Ghi chú phòng Meet
            </span>
            <input
              type="text"
              value={meetSchedule}
              onChange={(e) => setMeetSchedule(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] font-semibold text-[#0F172A]"
            />
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSaveLinks}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Lưu link Meet</span>
          </button>
        </div>

        {/* Direct File Uploads: Word & PDF */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#E2ECF8]">
          {/* Word (.docx / .doc) uploader */}
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#F8FBFF] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#1E4785] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#2563EB]" />
                <span>File Word (.docx / .doc) tải về</span>
              </span>
              <span className="text-[11px] font-bold text-[#64748B]">
                Tối đa 3,2 MB
              </span>
            </div>

            {wordMeta.fileName ? (
              <div className="rounded-xl bg-white border border-[#BFDBFE] p-3 space-y-2.5">
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#0F172A] truncate">
                    {wordMeta.fileName}
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700">
                    ✓ Đã tải lên Cloud
                    {wordMeta.fileSize ? ` • ${formatFileSize(wordMeta.fileSize)}` : ""}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={getLessonFileDownloadUrl(lessonId, "word")}
                    download={wordMeta.fileName}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-extrabold hover:bg-[#DBEAFE]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải thử</span>
                  </a>
                  <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-extrabold hover:bg-slate-200 cursor-pointer">
                    <FileUp className="w-3.5 h-3.5" />
                    <span>Đổi file</span>
                    <input
                      type="file"
                      accept=".docx,.doc"
                      className="hidden"
                      disabled={uploadingKind === "word"}
                      onChange={(e) => {
                        void handleAttachLessonFile("word", e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    disabled={uploadingKind === "word"}
                    onClick={() => void handleRemoveLessonFile("word")}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-[11px] font-extrabold hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa</span>
                  </button>
                </div>
              </div>
            ) : (
              <label className="block rounded-xl border-2 border-dashed border-[#60A5FA] bg-white hover:bg-[#EFF6FF] p-4 text-center cursor-pointer transition-colors">
                {uploadingKind === "word" ? (
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#1D4ED8]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Đang tải file Word lên Cloud...</span>
                  </div>
                ) : (
                  <>
                    <FileUp className="w-6 h-6 text-[#2563EB] mx-auto mb-1" />
                    <div className="text-xs font-extrabold text-[#1E4785]">
                      Bấm để chọn file Word (.docx) từ máy
                    </div>
                    <div className="text-[11px] font-semibold text-[#64748B] mt-0.5">
                      Học sinh ấn vào sẽ tự tải về ngay
                    </div>
                  </>
                )}
                <input
                  type="file"
                  accept=".docx,.doc"
                  className="hidden"
                  disabled={uploadingKind === "word"}
                  onChange={(e) => {
                    void handleAttachLessonFile("word", e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>

          {/* PDF (.pdf) uploader */}
          <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF8F8] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#9E2224] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-rose-600" />
                <span>File PDF (.pdf) tải về</span>
              </span>
              <span className="text-[11px] font-bold text-[#875858]">
                Tối đa 3,2 MB
              </span>
            </div>

            {pdfMeta.fileName ? (
              <div className="rounded-xl bg-white border border-[#FECDD3] p-3 space-y-2.5">
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#0F172A] truncate">
                    {pdfMeta.fileName}
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700">
                    ✓ Đã tải lên Cloud
                    {pdfMeta.fileSize ? ` • ${formatFileSize(pdfMeta.fileSize)}` : ""}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={getLessonFileDownloadUrl(lessonId, "pdf")}
                    download={pdfMeta.fileName}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFF1F2] text-[#9E2224] text-[11px] font-extrabold hover:bg-[#FFE4E6]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải thử</span>
                  </a>
                  <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-extrabold hover:bg-slate-200 cursor-pointer">
                    <FileUp className="w-3.5 h-3.5" />
                    <span>Đổi file</span>
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      disabled={uploadingKind === "pdf"}
                      onChange={(e) => {
                        void handleAttachLessonFile("pdf", e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    disabled={uploadingKind === "pdf"}
                    onClick={() => void handleRemoveLessonFile("pdf")}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-[11px] font-extrabold hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa</span>
                  </button>
                </div>
              </div>
            ) : (
              <label className="block rounded-xl border-2 border-dashed border-[#FDA4AF] bg-white hover:bg-[#FFF1F2] p-4 text-center cursor-pointer transition-colors">
                {uploadingKind === "pdf" ? (
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#9E2224]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Đang tải file PDF lên Cloud...</span>
                  </div>
                ) : (
                  <>
                    <FileUp className="w-6 h-6 text-rose-600 mx-auto mb-1" />
                    <div className="text-xs font-extrabold text-[#9E2224]">
                      Bấm để chọn file PDF (.pdf) từ máy
                    </div>
                    <div className="text-[11px] font-semibold text-[#875858] mt-0.5">
                      Học sinh ấn vào sẽ tự tải về ngay
                    </div>
                  </>
                )}
                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  disabled={uploadingKind === "pdf"}
                  onChange={(e) => {
                    void handleAttachLessonFile("pdf", e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Upload .docx & Auto-parse 4 Exercise Types */}
      <div className="rounded-2xl bg-white border border-[#DCE7F5] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-extrabold text-[#1E3A8A] flex items-center gap-2">
            <FileUp className="w-4 h-4 text-[#2563EB]" />
            <span>3. Tải file Word (.docx) tự nhận diện 4 dạng bài tập Online</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setRawText(SAMPLE_WORD_TEMPLATE_TEXT);
              if (selectedLesson) {
                setParsedSet(
                  parseExerciseText(
                    SAMPLE_WORD_TEMPLATE_TEXT,
                    selectedLesson.id,
                    `Bài tập ${selectedLesson.title}`
                  )
                );
                onNotice("Đã nạp đề mẫu 4 dạng để thầy xem cấu trúc chuẩn!");
              }
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold hover:bg-[#DBEAFE] cursor-pointer"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Nạp đề mẫu 4 dạng</span>
          </button>
        </div>

        <label className="block rounded-2xl border-2 border-dashed border-[#60A5FA] bg-[#F8FBFF] hover:bg-[#EFF6FF] p-6 text-center cursor-pointer transition-colors">
          <FileUp className="w-8 h-8 text-[#2563EB] mx-auto mb-1.5" />
          <div className="text-sm font-extrabold text-[#0F172A]">
            {parsing
              ? "Đang đọc file Word..."
              : "Chọn file Word (.docx) hoặc .txt từ máy tính để tự động tách 4 dạng"}
          </div>
          <p className="text-xs font-semibold text-[#64748B] mt-1">
            Tự nhận diện: I. Trắc nghiệm (*A/B/C/D) • II. Đúng/Sai (a,b,c,d kèm Đ/S) • III. Trả lời ngắn (Đáp án:) • IV. Tự luận
          </p>
          <input
            type="file"
            accept=".docx,.txt"
            className="hidden"
            onChange={(e) => handleWordFileUpload(e.target.files?.[0])}
          />
        </label>

        <textarea
          rows={5}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Hoặc dán nội dung từ Word vào đây rồi bấm Phân tích tự động..."
          className="w-full rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] p-3 text-xs font-mono text-[#0F172A]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          {parsedSet && (
            <div className="flex flex-wrap gap-1.5 text-xs font-extrabold">
              <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                I. Trắc nghiệm: {parsedSet.mcq.length}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                II. Đúng/Sai: {parsedSet.trueFalse.length}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                III. Trả lời ngắn: {parsedSet.shortAnswer.length}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-pink-100 text-pink-700">
                IV. Tự luận: {parsedSet.essay.length}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleParseText}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold hover:bg-[#DBEAFE] cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Phân tích 4 dạng</span>
            </button>
            <Link
              href={`/app/lesson/${lessonId}/exercise`}
              target="_blank"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 text-xs font-extrabold hover:bg-pink-100"
            >
              <span>Xem trang bài tập hồng</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handlePublishExercises}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] cursor-pointer shadow-xs"
            >
              <Save className="w-4 h-4" />
              <span>Xuất bản cho Học sinh</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
