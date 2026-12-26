"use client";

import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  RotateCw,
  BookMarked,
  Trophy,
  Plus,
} from "lucide-react";
import { FlashcardItem, INITIAL_FLASHCARDS } from "@/data/aio-chemistry";

export interface MistakeEntry {
  id: string;
  topic: string;
  prompt: string;
  correct: string;
  explanation: string;
  date: string;
}

interface MistakesAndAiTabProps {
  dark: boolean;
  mistakes: MistakeEntry[];
  onClearMistake: (id: string) => void;
  xp: number;
  streak: number;
  onGainXp: (xp: number) => void;
}

export function MistakesAndAiTab({
  dark,
  mistakes,
  onClearMistake,
  xp,
  streak,
  onGainXp,
}: MistakesAndAiTabProps) {
  const [cards, setCards] = useState<FlashcardItem[]>(INITIAL_FLASHCARDS);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [aiTopic, setAiTopic] = useState("");
  const [generating, setGenerating] = useState(false);

  const cardBg = dark
    ? "bg-[#2B2823] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-white border-[#E5DFD2] text-[#201F1B] shadow-[0_3px_0_rgba(32,31,27,0.05)]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  const activeCard = cards[cardIdx] || cards[0];

  const handleGenerateFlashcard = async (e: React.FormEvent) => {
    e.preventDefault();
    const topic = aiTopic.trim();
    if (!topic || generating) return;
    setGenerating(true);

    try {
      const res = await fetch("/api/lumi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Tạo 1 thẻ ghi nhớ ngắn gọn (câu hỏi và đáp án) về chủ đề Hóa học: ${topic}`,
          grade: 12,
        }),
      });
      const data = await res.json();
      const newCard: FlashcardItem = {
        id: `fc-ai-${Date.now()}`,
        topic,
        front: `Kiến thức trọng tâm về "${topic}" (AI Flashcard)`,
        back:
          data.reply ||
          `Hãy ôn kỹ cấu tạo, tính chất đặc trưng và phương trình tiêu biểu của ${topic}.`,
      };
      setCards((prev) => [newCard, ...prev]);
      setCardIdx(0);
      setFlipped(false);
      setAiTopic("");
      onGainXp(15);
    } catch {
      // ignore
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
          Ôn tập thông minh &amp; Động lực học tập
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
          Nhật ký Lỗi sai, AI Flashcard &amp; Xếp hạng
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: AI Flashcard SRS Deck */}
        <div className={`lg:col-span-6 rounded-2xl border p-6 space-y-5 ${cardBg}`}>
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Flashcard Hóa học (Lặp lại ngắt quãng)
            </h2>
            <span className={`text-xs font-bold ${mutedText}`}>
              {cardIdx + 1} / {cards.length}
            </span>
          </div>

          {/* Interactive Flip Card */}
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className={`w-full min-h-[190px] p-6 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer ${
              flipped
                ? "bg-indigo-600 border-indigo-600 text-white"
                : dark
                ? "bg-slate-950 border-slate-800 hover:border-indigo-500"
                : "bg-indigo-50/50 border-indigo-200 hover:border-indigo-400"
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider opacity-80">
              <span>{activeCard.topic}</span>
              <span className="inline-flex items-center gap-1">
                <RotateCw className="w-3 h-3" />
                {flipped ? "Đáp án" : "Nhấn để lật"}
              </span>
            </div>
            <p className="text-base font-bold leading-relaxed my-3 whitespace-pre-line">
              {flipped ? activeCard.back : activeCard.front}
            </p>
            <span className="text-[11px] opacity-75">
              {flipped
                ? "Nhấn lần nữa để quay lại mặt câu hỏi"
                : activeCard.hint
                ? `💡 Gợi ý: ${activeCard.hint}`
                : "Nhấn để xem đáp án chuẩn GDPT 2018"}
            </span>
          </button>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i - 1 + cards.length) % cards.length);
                setFlipped(false);
              }}
              className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                dark
                  ? "border-slate-700 text-slate-300"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              ← Thẻ trước
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i + 1) % cards.length);
                setFlipped(false);
                onGainXp(5);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              Đã thuộc • Thẻ tiếp →
            </button>
          </div>

          {/* AI Flashcard Creator */}
          <form
            onSubmit={handleGenerateFlashcard}
            className="pt-4 border-t border-slate-200/20 flex gap-2"
          >
            <input
              type="text"
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
              placeholder="Nhập chủ đề (VD: Magnesium, Ester, Fe + O2 -> Fe3O4)..."
              className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-indigo-500 ${
                dark
                  ? "bg-slate-950 border-slate-800 text-white"
                  : "bg-slate-50 border-slate-200 text-slate-900"
              }`}
            />
            <button
              type="submit"
              disabled={generating}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{generating ? "Đang tạo..." : "AI tạo thẻ"}</span>
            </button>
          </form>
        </div>

        {/* Right: Mistake Notebook + Honest Leaderboard Status */}
        <div className="lg:col-span-6 space-y-6">
          <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-base flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-rose-500" />
                Nhật ký lỗi sai cần ôn ({mistakes.length})
              </h2>
            </div>

            {mistakes.length === 0 ? (
              <div className={`p-6 rounded-xl text-center text-xs ${mutedText} border border-dashed border-slate-300/40`}>
                Tuyệt vời! Bạn chưa có câu lỗi sai nào tồn đọng. Mọi câu làm sai ở phần Luyện PT hoặc Đề THPTQG sẽ tự động lưu tại đây.
              </div>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {mistakes.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3.5 rounded-xl border space-y-1.5 ${
                      dark
                        ? "bg-slate-950/70 border-slate-800"
                        : "bg-rose-50/40 border-rose-200/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-rose-500">
                        {m.topic} • {m.date}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClearMistake(m.id);
                          onGainXp(10);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-500 hover:underline cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đã hiểu (+10 XP)</span>
                      </button>
                    </div>
                    <p className="text-xs font-bold">{m.prompt}</p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                      Đáp án đúng: {m.correct}
                    </p>
                    <p className={`text-[11px] ${mutedText}`}>{m.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`rounded-2xl border p-6 space-y-3 ${cardBg}`}>
            <h2 className="font-extrabold text-base flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              Thành tích &amp; Bảng xếp hạng Lớp học
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div
                className={`p-3.5 rounded-xl border ${
                  dark ? "bg-slate-950 border-slate-800" : "bg-amber-50/60 border-amber-200/70"
                }`}
              >
                <span className={`text-[11px] font-semibold ${mutedText}`}>
                  Chuỗi ngày học
                </span>
                <div className="text-2xl font-extrabold text-amber-500 mt-0.5">
                  🔥 {streak} ngày
                </div>
              </div>
              <div
                className={`p-3.5 rounded-xl border ${
                  dark ? "bg-slate-950 border-slate-800" : "bg-indigo-50/60 border-indigo-200/70"
                }`}
              >
                <span className={`text-[11px] font-semibold ${mutedText}`}>
                  Tổng điểm XP
                </span>
                <div className="text-2xl font-extrabold text-indigo-500 mt-0.5">
                  ⚡ {xp} XP
                </div>
              </div>
            </div>
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              Bảng xếp hạng nhiều học sinh &amp; thách đấu bạn bè theo thời gian thực sẽ tự động đồng bộ khi kết nối Supabase (hiện không hiển thị số liệu giả lập).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
