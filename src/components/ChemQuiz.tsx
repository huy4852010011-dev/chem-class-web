"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Sparkles, Trophy, XCircle } from "lucide-react";

interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    topic: "Este – Lipit",
    question: "Thủy phân hoàn toàn etyl axetat (CH₃COOC₂H₅) trong dung dịch NaOH đun nóng thu được sản phẩm là:",
    options: [
      "CH₃COONa và C₂H₅OH",
      "CH₃COOH và C₂H₅ONa",
      "HCOONa và C₂H₅OH",
      "CH₃COONa và CH₃OH",
    ],
    answerIndex: 0,
    explanation:
      "Phản ứng xà phòng hóa: CH₃COOC₂H₅ + NaOH → CH₃COONa (natri axetat) + C₂H₅OH (ancol etylic).",
  },
  {
    id: "q2",
    topic: "Nhận biết nhanh",
    question: "Thuốc thử nào dùng để phân biệt nhanh axetilen (CH≡CH) và etilen (CH₂=CH₂)?",
    options: [
      "Dung dịch Br₂",
      "Dung dịch AgNO₃ trong NH₃",
      "Dung dịch HCl",
      "Quỳ tím ẩm",
    ],
    answerIndex: 1,
    explanation:
      "CH≡CH có liên kết ba đầu mạch phản ứng với AgNO₃/NH₃ tạo kết tủa vàng nhạt AgC≡CAg↓, còn CH₂=CH₂ thì không.",
  },
  {
    id: "q3",
    topic: "Vô cơ cốt lõi",
    question: "Kim loại nào sau đây KHÔNG phản ứng với dung dịch HCl loãng?",
    options: ["Zn (Kẽm)", "Fe (Sắt)", "Cu (Đồng)", "Mg (Magiê)"],
    answerIndex: 2,
    explanation:
      "Trong dãy hoạt động hóa học, Cu đứng sau H nên không đẩy được hiđro ra khỏi dung dịch axit HCl loãng.",
  },
  {
    id: "q4",
    topic: "Tính nhanh công thức",
    question: "Công thức tổng quát của este no, đơn chức, mạch hở là:",
    options: [
      "CₙH₂ₙO (n ≥ 2)",
      "CₙH₂ₙO₂ (n ≥ 2)",
      "CₙH₂ₙ₋₂O₂ (n ≥ 2)",
      "CₙH₂ₙ₊₂O₂ (n ≥ 1)",
    ],
    answerIndex: 1,
    explanation:
      "Este no, đơn chức, mạch hở có 1 liên kết π trong nhóm -COO- (k = 1), nên công thức chung là CₙH₂ₙO₂ với n ≥ 2 (nhỏ nhất là HCOOCH₃).",
  },
  {
    id: "q5",
    topic: "Thực tế đời sống",
    question: "Thành phần chính của mùi thơm quả chuối chín là chất nào?",
    options: [
      "Etyl fomat",
      "Isoamyl axetat",
      "Benzyl axetat",
      "Metyl salixylat",
    ],
    answerIndex: 1,
    explanation:
      "Isoamyl axetat (CH₃COOCH₂CH₂CH(CH₃)₂) có mùi dầu chuối đặc trưng, hay gặp trong đề lý thuyết THPT QG!",
  },
];

export function ChemQuiz({ onCompleteCheer }: { onCompleteCheer?: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[currentIdx];

  const handleChoose = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.answerIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onCompleteCheer?.();
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="rounded-3xl bg-white p-6 sm:p-8 text-center shadow-sm ring-1 ring-slate-200/70 space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 ring-1 ring-amber-200">
          <Trophy className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#10243f]">
          Bạn đạt {score}/{QUIZ_QUESTIONS.length} câu ({percent}%)
        </h3>
        <p className="mx-auto max-w-md text-sm text-slate-600">
          {score === QUIZ_QUESTIONS.length
            ? "Xuất sắc tuyệt đối! 3 bạn mascot phòng thí nghiệm đang tung pháo chúc mừng bạn!"
            : score >= 3
            ? "Làm chắc tay lắm! Ôn nhẹ lại các câu giải thích là lên 10/10 ngay."
            : "Không sao cả, mỗi lần làm là nhớ thêm 1 phản ứng mới. Thử lại lượt nữa nhé!"}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-full bg-[#0d1b33] px-6 py-3 text-sm font-bold text-white hover:bg-[#162b4d] transition cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Làm lại bộ câu hỏi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-5 sm:p-7 shadow-sm ring-1 ring-slate-200/70 space-y-5">
      {/* Header & Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-gradient-to-r from-cyan-50 to-emerald-50 px-3 py-1 text-xs font-bold text-[#0E7C94]">
            {q.topic}
          </span>
          <span className="text-xs font-bold text-slate-500">
            Câu {currentIdx + 1}/{QUIZ_QUESTIONS.length}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" />
          Điểm: {score}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-teal-50">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5A4] to-[#10B981] transition-all duration-300"
          style={{
            width: `${((currentIdx + (selected !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
          }}
        />
      </div>

      {/* Question */}
      <h3 className="text-base sm:text-lg font-extrabold leading-snug text-[#10243f]">
        {q.question}
      </h3>

      {/* Options */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {q.options.map((opt, idx) => {
          const isPicked = selected === idx;
          const isCorrect = idx === q.answerIndex;
          let style =
            "bg-slate-50/80 text-[#10243f] ring-slate-200 hover:bg-sky-50 hover:ring-sky-300";

          if (selected !== null) {
            if (isCorrect) {
              style = "bg-emerald-50 text-emerald-900 ring-emerald-400 font-bold";
            } else if (isPicked && !isCorrect) {
              style = "bg-rose-50 text-rose-800 ring-rose-300";
            } else {
              style = "bg-slate-50/50 text-slate-400 ring-slate-100";
            }
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(idx)}
              className={`flex items-center justify-between gap-2 rounded-2xl p-4 text-left text-sm ring-1 transition cursor-pointer ${style}`}
            >
              <span>
                <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                {opt}
              </span>
              {selected !== null && isCorrect && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {selected !== null && isPicked && !isCorrect && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation & Next Button */}
      {selected !== null && (
        <div className="space-y-3 pt-1">
          <div className="rounded-2xl bg-gradient-to-r from-cyan-50/80 to-emerald-50/70 p-4 text-xs sm:text-sm text-[#0D2B38] ring-1 ring-teal-200/80">
            <strong className="text-[#0E7C94]">Giải thích nhanh: </strong>
            {q.explanation}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="rounded-full bg-gradient-to-r from-[#0284C7] to-[#0EA5A4] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:brightness-105 transition cursor-pointer"
            >
              {currentIdx + 1 < QUIZ_QUESTIONS.length
                ? "Câu tiếp theo →"
                : "Xem kết quả 🎉"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
