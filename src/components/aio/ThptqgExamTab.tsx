"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  FileCheck2,
  FileText,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import {
  EXAM_PART_1,
  EXAM_PART_2,
  EXAM_PART_3,
} from "@/data/aio-chemistry";

interface ExamPart1Q {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  grade?: number;
}

interface ExamPart2Q {
  id: string;
  topic: string;
  stem: string;
  statements: {
    label: string;
    text: string;
    isTrue: boolean;
    reason: string;
  }[];
  grade?: number;
}

interface ExamPart3Q {
  id: string;
  topic: string;
  prompt: string;
  correctValue: string;
  unit?: string;
  explanation: string;
  grade?: number;
}

interface ThptqgExamTabProps {
  dark: boolean;
  onGainXp: (xp: number, taskId?: string) => void;
  onRecordMistake: (item: {
    topic: string;
    prompt: string;
    correct: string;
    explanation: string;
  }) => void;
}

interface SampleExam {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  level: string;
  levelColor: string;
  durationMin: number;
  tag: string;
  part1: ExamPart1Q[];
  part2: ExamPart2Q[];
  part3: ExamPart3Q[];
}

const SAMPLE_EXAMS: SampleExam[] = [
  {
    id: "de-01",
    code: "ĐỀ MẪU #01",
    title: "Đề Minh Họa Tổng Hợp Chuẩn 2025+",
    subtitle: "Bao quát Hóa 10–11–12: Ester, Pin Galvani, Tốc độ phản ứng, Hiệu suất.",
    level: "Mục tiêu 8+ → 9+",
    levelColor: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-400/30",
    durationMin: 50,
    tag: "Phổ biến nhất",
    part1: EXAM_PART_1,
    part2: EXAM_PART_2,
    part3: EXAM_PART_3,
  },
  {
    id: "de-02",
    code: "ĐỀ MẪU #02",
    title: "Trọng Tâm Hữu Cơ 12: Ester – Carbohydrate – Amine",
    subtitle: "Các câu hỏi thực tiễn xà phòng hóa, glucose, aniline & bài toán hiệu suất.",
    level: "Chuyên đề 12",
    levelColor: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/30",
    durationMin: 30,
    tag: "Dễ ăn điểm",
    part1: [
      {
        id: "o2-p1-1",
        topic: "Ester – Lipid",
        prompt: "Thủy phân hoàn toàn ethyl acetate (CH₃COOC₂H₅) trong dung dịch NaOH đun nóng thu được muối có công thức là:",
        options: ["CH₃COONa", "HCOONa", "C₂H₅COONa", "C₂H₅ONa"],
        correctIndex: 0,
        explanation: "CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH.",
      },
      {
        id: "o2-p1-2",
        topic: "Carbohydrate",
        prompt: "Chất nào sau đây thuộc loại disaccharide và có nhiều trong cây mía?",
        options: ["Glucose", "Fructose", "Saccharose", "Cellulose"],
        correctIndex: 2,
        explanation: "Saccharose (C₁₂H₂₂O₁₁) là disaccharide phổ biến nhất trong mía, củ cải đường.",
      },
      {
        id: "o2-p1-3",
        topic: "Amine",
        prompt: "Ở điều kiện thường, chất nào sau đây là chất khí, có mùi khai tương tự ammonia và làm quỳ tím ẩm hóa xanh?",
        options: ["Aniline", "Methylamine", "Glycine", "Alanine"],
        correctIndex: 1,
        explanation: "Methylamine (CH₃NH₂) là chất khí, tan tốt trong nước, có tính base mạnh hơn NH₃.",
      },
    ],
    part2: [
      {
        id: "o2-p2-1",
        topic: "Thí nghiệm Xà phòng hóa",
        stem: "Tiến hành đun nóng hỗn hợp dầu thực vật (chứa nhiều triolein) với dung dịch NaOH 40% trong bát sứ, khuấy đều và thêm vài giọt nước cất trong quá trình đun.",
        statements: [
          {
            label: "a",
            text: "Phản ứng xảy ra là phản ứng thủy phân chất béo trong môi trường kiềm (xà phòng hóa).",
            isTrue: true,
            reason: "Đúng. Chất béo tác dụng với NaOH tạo muối sodium của acid béo (xà phòng) và glycerol.",
          },
          {
            label: "b",
            text: "Việc thêm vài giọt nước cất giúp hỗn hợp không bị cạn khô và phản ứng xảy ra hoàn toàn.",
            isTrue: true,
            reason: "Đúng. Duy trì thể tích chất lỏng để phản ứng thủy phân tiếp tục diễn ra.",
          },
          {
            label: "c",
            text: "Sau phản ứng, thêm dung dịch NaCl bão hòa để hòa tan hoàn toàn lớp xà phòng.",
            isTrue: false,
            reason: "Sai. Thêm NaCl bão hòa để làm giảm độ tan của xà phòng, giúp xà phòng tách lớp nổi lên trên.",
          },
          {
            label: "d",
            text: "Sản phẩm phụ thu được có khả năng hòa tan Cu(OH)₂ tạo dung dịch màu xanh lam.",
            isTrue: true,
            reason: "Đúng. Glycerol là polyalcohol có các nhóm –OH liền kề nên hòa tan Cu(OH)₂ tạo phức xanh lam.",
          },
        ],
      },
    ],
    part3: [
      {
        id: "o2-p3-1",
        topic: "Lên men Glucose",
        prompt: "Lên men hoàn toàn 36 gam glucose thành ethanol với hiệu suất 75%. Tính khối lượng ethanol (gam) thu được.",
        correctValue: "13.8",
        unit: "gam",
        explanation: "n(glucose) = 36/180 = 0,2 mol → n(C₂H₅OH) = 0,2 × 2 × 0,75 = 0,3 mol → m = 0,3 × 46 = 13,8 gam.",
      },
      {
        id: "o2-p3-2",
        topic: "Số đồng phân Ester",
        prompt: "Có bao nhiêu ester đồng phân cấu tạo ứng với công thức phân tử C₄H₈O₂?",
        correctValue: "4",
        unit: "đồng phân",
        explanation: "Gồm 4 đồng phân: HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂, CH₃COOC₂H₅, C₂H₅COOCH₃.",
      },
    ],
  },
  {
    id: "de-03",
    code: "ĐỀ MẪU #03",
    title: "Vô Cơ & Điện Hóa: Pin Galvani – Điện Phân – Phức Chất",
    subtitle: "Ôn chắc các câu phân hóa 8,5 → 9,5 điểm về thế điện cực chuẩn & kim loại chuyển tiếp.",
    level: "Vận dụng 8.5+",
    levelColor: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30",
    durationMin: 35,
    tag: "Phân hóa cao",
    part1: [
      {
        id: "o3-p1-1",
        topic: "Pin điện hóa",
        prompt: "Cho E°(Zn²⁺/Zn) = −0,76 V và E°(Cu²⁺/Cu) = +0,34 V. Sức điện động chuẩn của pin Galvani Zn–Cu là:",
        options: ["0,42 V", "1,10 V", "−1,10 V", "0,76 V"],
        correctIndex: 1,
        explanation: "E°(pin) = E°(cathode) − E°(anode) = 0,34 − (−0,76) = 1,10 V.",
      },
      {
        id: "o3-p1-2",
        topic: "Điện phân",
        prompt: "Khi điện phân dung dịch CuSO₄ bằng điện cực trơ, ở cực âm (cathode) xảy ra quá trình:",
        options: [
          "Khử ion Cu²⁺ thành Cu",
          "Oxi hóa nước tạo khí O₂",
          "Khử nước tạo khí H₂ trước Cu²⁺",
          "Oxi hóa ion SO₄²⁻",
        ],
        correctIndex: 0,
        explanation: "Tại cathode xảy ra sự khử: Cu²⁺ + 2e → Cu.",
      },
      {
        id: "o3-p1-3",
        topic: "Phức chất",
        prompt: "Số phối trí của nguyên tử trung tâm Co trong phức chất [Co(NH₃)₆]³⁺ là:",
        options: ["3", "4", "6", "9"],
        correctIndex: 2,
        explanation: "Có 6 phối tử đơn càng NH₃ liên kết trực tiếp với Co³⁺ nên số phối trí là 6.",
      },
    ],
    part2: [
      {
        id: "o3-p2-1",
        topic: "Ăn mòn kim loại",
        stem: "Gắn một lá kẽm (Zn) vào vỏ tàu biển bằng thép (chủ yếu là Fe) để bảo vệ phần vỏ tàu ngâm trong nước biển.",
        statements: [
          {
            label: "a",
            text: "Đây là phương pháp bảo vệ kim loại bằng phương pháp điện hóa (anode hy sinh).",
            isTrue: true,
            reason: "Đúng. Zn hoạt động mạnh hơn Fe nên đóng vai trò cực âm (anode) bị ăn mòn thay cho vỏ tàu.",
          },
          {
            label: "b",
            text: "Trong quá trình ăn mòn, dòng electron di chuyển từ vỏ tàu (Fe) sang lá kẽm (Zn).",
            isTrue: false,
            reason: "Sai. Electron luôn di chuyển từ cực âm (Zn) sang cực dương (Fe).",
          },
          {
            label: "c",
            text: "Sau một thời gian sử dụng, cần thay thế các lá kẽm bị ăn mòn.",
            isTrue: true,
            reason: "Đúng. Lá Zn bị oxi hóa dần thành Zn²⁺ nên cần thay định kỳ.",
          },
          {
            label: "d",
            text: "Có thể thay lá kẽm (Zn) bằng lá đồng (Cu) để bảo vệ vỏ tàu hiệu quả hơn.",
            isTrue: false,
            reason: "Sai. Cu yếu hơn Fe nên nếu gắn Cu thì vỏ tàu Fe sẽ trở thành anode và bị ăn mòn nhanh hơn.",
          },
        ],
      },
    ],
    part3: [
      {
        id: "o3-p3-1",
        topic: "Điện phân CuSO₄",
        prompt: "Điện phân dung dịch CuSO₄ với cường độ dòng điện I = 2 A trong thời gian 9650 giây (hiệu suất 100%). Tính khối lượng Cu (gam) bám ở cathode (cho Cu = 64, F = 96500).",
        correctValue: "6.4",
        unit: "gam",
        explanation: "n(e) = I·t/F = 2×9650/96500 = 0,2 mol → n(Cu) = 0,1 mol → m(Cu) = 0,1 × 64 = 6,4 gam.",
      },
    ],
  },
];

const STRUCTURE_PARTS = [
  {
    code: "PHẦN I",
    title: "Nhiều phương án lựa chọn",
    count: "18 câu",
    points: "4,5 điểm",
    perItem: "0,25 đ / câu",
    timeTip: "Khuyên dùng: ~15 phút",
    accent: "from-indigo-500 to-blue-600",
    pillBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300",
    desc: "Chọn 1 đáp án đúng nhất (A, B, C, D). Tập trung nền tảng lý thuyết, danh pháp IUPAC, thí nghiệm nhận biết và bài tập cơ bản.",
  },
  {
    code: "PHẦN II",
    title: "Trắc nghiệm Đúng / Sai",
    count: "4 câu (16 ý)",
    points: "4,0 điểm",
    perItem: "Lũy tiến 0,1 → 1,0 đ",
    timeTip: "Khuyên dùng: ~20 phút",
    accent: "from-amber-500 to-orange-500",
    pillBg: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
    desc: "Mỗi câu có 4 ý a, b, c, d. Đúng 1 ý = 0,1đ • 2 ý = 0,25đ • 3 ý = 0,5đ • Cả 4 ý = 1,0đ. Cần đọc kỹ tình huống thực tiễn & đồ thị!",
  },
  {
    code: "PHẦN III",
    title: "Trả lời ngắn (Điền số)",
    count: "6 câu",
    points: "1,5 điểm",
    perItem: "0,25 đ / câu",
    timeTip: "Khuyên dùng: ~12 phút",
    accent: "from-emerald-500 to-teal-500",
    pillBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
    desc: "Điền trực tiếp kết quả số (tối đa 4 ký tự, gồm dấu trừ hoặc dấu phẩy). Kiểm tra kỹ năng tính toán & làm tròn theo yêu cầu đề.",
  },
];

function formatTimer(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ThptqgExamTab({
  dark,
  onGainXp,
  onRecordMistake,
}: ThptqgExamTabProps) {
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [previewSolutions, setPreviewSolutions] = useState(false);
  const [partFilter, setPartFilter] = useState<"all" | "p1" | "p2" | "p3">("all");
  const [p1Ans, setP1Ans] = useState<Record<string, number>>({});
  const [p2Ans, setP2Ans] = useState<Record<string, boolean>>({});
  const [p3Ans, setP3Ans] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);

  const activeExam = useMemo(
    () => SAMPLE_EXAMS.find((e) => e.id === activeExamId) || null,
    [activeExamId]
  );

  // Countdown timer while actively taking an exam
  useEffect(() => {
    if (!activeExam || submitted || previewSolutions) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, submitted, previewSolutions]);

  const startExam = (exam: SampleExam, asPreview = false) => {
    setActiveExamId(exam.id);
    setPreviewSolutions(asPreview);
    setPartFilter("all");
    setP1Ans({});
    setP2Ans({});
    setP3Ans({});
    setSubmitted(asPreview);
    setSecondsLeft(exam.durationMin * 60);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetExam = () => {
    if (!activeExam) return;
    setPreviewSolutions(false);
    setP1Ans({});
    setP2Ans({});
    setP3Ans({});
    setSubmitted(false);
    setSecondsLeft(activeExam.durationMin * 60);
  };

  const cardBg = dark
    ? "bg-[#111A2E] border-[#1E2D4A] text-[#F1F5F9]"
    : "bg-white border-[#E5DFD2] text-[#1B234A] shadow-[0_4px_20px_-10px_rgba(27,35,74,0.08)]";
  const subCardBg = dark
    ? "bg-[#16223B] border-[#243659]"
    : "bg-[#F8FAFC] border-[#E2E8F0]";
  const mutedText = dark ? "text-[#94A3B8]" : "text-[#4A5578]";

  // Compute score summary when submitted
  const scoreSummary = useMemo(() => {
    if (!activeExam) return null;
    let p1Correct = 0;
    activeExam.part1.forEach((q) => {
      if (p1Ans[q.id] === q.correctIndex) p1Correct++;
    });

    let p2Score = 0;
    let p2RightStatements = 0;
    let p2TotalStatements = 0;
    activeExam.part2.forEach((q) => {
      let c = 0;
      q.statements.forEach((st) => {
        p2TotalStatements++;
        if (p2Ans[`${q.id}-${st.label}`] === st.isTrue) {
          c++;
          p2RightStatements++;
        }
      });
      if (c === 1) p2Score += 0.1;
      else if (c === 2) p2Score += 0.25;
      else if (c === 3) p2Score += 0.5;
      else if (c === 4) p2Score += 1.0;
    });

    let p3Correct = 0;
    activeExam.part3.forEach((q) => {
      const got = (p3Ans[q.id] || "").trim().replace(",", ".");
      if (got === q.correctValue) p3Correct++;
    });

    const p1Max = activeExam.part1.length * 0.25;
    const p2Max = activeExam.part2.length * 1.0;
    const p3Max = activeExam.part3.length * 0.25;
    const rawEarned = p1Correct * 0.25 + p2Score + p3Correct * 0.25;
    const rawMax = p1Max + p2Max + p3Max;
    const scale10 = rawMax > 0 ? Number(((rawEarned / rawMax) * 10).toFixed(2)) : 0;

    return {
      p1Correct,
      p1Total: activeExam.part1.length,
      p2RightStatements,
      p2TotalStatements,
      p2Score: Number(p2Score.toFixed(2)),
      p3Correct,
      p3Total: activeExam.part3.length,
      scale10,
      totalCorrectItems: p1Correct + p2RightStatements + p3Correct,
    };
  }, [activeExam, p1Ans, p2Ans, p3Ans]);

  const handleSubmit = () => {
    if (!activeExam || submitted) return;
    setSubmitted(true);

    let correctItems = 0;

    activeExam.part1.forEach((q) => {
      if (p1Ans[q.id] === q.correctIndex) {
        correctItems++;
      } else {
        onRecordMistake({
          topic: q.topic,
          prompt: q.prompt,
          correct: q.options[q.correctIndex],
          explanation: q.explanation,
        });
      }
    });

    activeExam.part2.forEach((q) => {
      q.statements.forEach((st) => {
        const key = `${q.id}-${st.label}`;
        if (p2Ans[key] === st.isTrue) {
          correctItems++;
        } else {
          onRecordMistake({
            topic: q.topic,
            prompt: `${q.stem} (${st.label}) ${st.text}`,
            correct: st.isTrue ? "Đúng" : "Sai",
            explanation: st.reason,
          });
        }
      });
    });

    activeExam.part3.forEach((q) => {
      const got = (p3Ans[q.id] || "").trim().replace(",", ".");
      if (got === q.correctValue) {
        correctItems++;
      } else {
        onRecordMistake({
          topic: q.topic,
          prompt: q.prompt,
          correct: `${q.correctValue}${q.unit ? ` ${q.unit}` : ""}`,
          explanation: q.explanation,
        });
      }
    });

    onGainXp(Math.max(25, correctItems * 10), "dt-4");
  };

  // ==================== VIEW 1: EXAM STRUCTURE & SAMPLE EXAMS HUB ====================
  if (!activeExam) {
    return (
      <div className="space-y-6">
        {/* Hero Banner */}
        <div
          className={`relative overflow-hidden rounded-[26px] border p-5 sm:p-7 ${
            dark
              ? "bg-gradient-to-br from-[#131F38] via-[#172546] to-[#0F182E] border-[#263A63] text-[#F8FAFC]"
              : "bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFF] to-[#FFF7ED] border-[#DCE4F7] text-[#141D42]"
          }`}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-sky-300 text-[11px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cấu trúc đề thi THPTQG mới • Bộ GD&amp;ĐT (2025+)</span>
              </span>
              <h1 className="font-notebook-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                Hiểu rõ cấu trúc đề thi,{" "}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#0EA5A4] to-[#10B981] bg-clip-text text-transparent">
                  luyện đề mẫu chạm đỉnh 9+
                </span>
              </h1>
              <p className={`text-xs sm:text-sm leading-relaxed max-w-2xl font-medium ${mutedText}`}>
                Nắm chắc quy tắc tính điểm lũy tiến Phần II, chiến thuật chia 50 phút chuẩn xác và thực chiến ngay bộ đề mẫu có lời giải chi tiết từng câu của Thầy Huy.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => startExam(SAMPLE_EXAMS[0], false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-extrabold shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Làm ngay Đề Mẫu #01</span>
                </button>
                <button
                  type="button"
                  onClick={() => startExam(SAMPLE_EXAMS[0], true)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-full border text-xs sm:text-sm font-extrabold active:scale-95 transition-all cursor-pointer ${
                    dark
                      ? "bg-[#1B2845] border-[#2E426E] text-[#E2E8F0] hover:bg-[#233458]"
                      : "bg-white border-[#CBD5E1] text-[#1B234A] hover:bg-slate-50"
                  }`}
                >
                  <Eye className="w-4 h-4 text-[#0EA5A4]" />
                  <span>Xem mẫu đề &amp; lời giải</span>
                </button>
              </div>
            </div>

            {/* Right Quick Specs Box */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              {[
                { label: "Thời gian làm bài", value: "50 phút", icon: Clock, color: "text-blue-500" },
                { label: "Tổng số lệnh hỏi", value: "28 câu", icon: FileText, color: "text-indigo-500" },
                { label: "Định dạng câu hỏi", value: "3 Phần", icon: Target, color: "text-amber-500" },
                { label: "Thang điểm chuẩn", value: "10,0 điểm", icon: Award, color: "text-emerald-500" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className={`rounded-2xl border p-3 sm:p-3.5 ${
                      dark
                        ? "bg-[#0E172A]/85 border-[#243659]"
                        : "bg-white/90 border-white shadow-xs"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${s.color} mb-1.5`} />
                    <div className="font-notebook-display text-base sm:text-lg font-extrabold leading-none">
                      {s.value}
                    </div>
                    <div className={`text-[10.5px] font-semibold mt-1 ${mutedText}`}>
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECTION 1: 3-PART STRUCTURE BREAKDOWN */}
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold">
                1. Cấu trúc đề thi chuẩn 2025+ (3 Phần)
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                Tỉ trọng điểm: Phần I (45%) • Phần II (40%) • Phần III (15%)
              </p>
            </div>
            <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
              ⏱️ Chiến thuật: 15p → 20p → 12p + 3p soát bài
            </span>
          </div>

          {/* Visual 10-point distribution bar */}
          <div className={`rounded-2xl border p-3.5 sm:p-4 space-y-2 ${cardBg}`}>
            <div className="h-3.5 w-full rounded-full overflow-hidden flex gap-1">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-l-full"
                style={{ width: "45%" }}
                title="Phần I: 4,5 điểm (45%)"
              />
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                style={{ width: "40%" }}
                title="Phần II: 4,0 điểm (40%)"
              />
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-r-full"
                style={{ width: "15%" }}
                title="Phần III: 1,5 điểm (15%)"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
              <span className="text-indigo-600 dark:text-indigo-300">● Phần I: 4,5đ (18 câu)</span>
              <span className="text-amber-600 dark:text-amber-300">● Phần II: 4,0đ (4 câu Đ/S)</span>
              <span className="text-emerald-600 dark:text-emerald-300">● Phần III: 1,5đ (6 câu điền số)</span>
            </div>
          </div>

          {/* 3 Detailed Part Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {STRUCTURE_PARTS.map((p) => (
              <div
                key={p.code}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 ${cardBg}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-extrabold ${p.pillBg}`}
                    >
                      {p.code} • {p.count}
                    </span>
                    <span className="font-notebook-display text-sm font-extrabold">
                      {p.points}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base leading-snug">
                    {p.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    {p.desc}
                  </p>
                </div>

                <div
                  className={`pt-2.5 border-t flex items-center justify-between text-[11px] font-bold ${
                    dark ? "border-[#1E2D4A]" : "border-slate-100"
                  }`}
                >
                  <span className={mutedText}>{p.perItem}</span>
                  <span className="text-[#2563EB] dark:text-sky-300">{p.timeTip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: SAMPLE EXAMS GALLERY */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold">
                2. Kho Đề Mẫu Học Sinh Xem &amp; Luyện Ngay
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                Chọn <strong>Xem mẫu</strong> để đọc đề kèm lời giải, hoặc <strong>Làm bài</strong> để bấm giờ &amp; chấm điểm tự động.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {SAMPLE_EXAMS.map((exam) => {
              const p2Statements = exam.part2.reduce(
                (acc, q) => acc + q.statements.length,
                0
              );
              return (
                <div
                  key={exam.id}
                  className={`rounded-[22px] border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 ${cardBg}`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold tracking-wide text-[#2563EB] dark:text-sky-300">
                        {exam.code}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${exam.levelColor}`}
                      >
                        {exam.level}
                      </span>
                    </div>

                    <h3 className="font-notebook-display text-base font-extrabold leading-snug">
                      {exam.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>
                      {exam.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold ${subCardBg}`}>
                        ⏱️ {exam.durationMin} phút
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold ${subCardBg}`}>
                        P.I: {exam.part1.length} câu
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold ${subCardBg}`}>
                        P.II: {p2Statements} ý Đ/S
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold ${subCardBg}`}>
                        P.III: {exam.part3.length} câu số
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => startExam(exam, true)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-extrabold cursor-pointer transition-colors ${
                        dark
                          ? "bg-[#182540] border-[#293D66] text-[#E2E8F0] hover:bg-[#1F3052]"
                          : "bg-slate-50 border-slate-200 text-[#1B234A] hover:bg-slate-100"
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#0EA5A4]" />
                      <span>Xem mẫu</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startExam(exam, false)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-extrabold shadow-xs cursor-pointer transition-colors"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>Làm bài</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==================== VIEW 2: INTERACTIVE SAMPLE EXAM RUNNER ====================
  const answeredCount =
    Object.keys(p1Ans).length +
    Object.keys(p2Ans).length +
    Object.values(p3Ans).filter((v) => v.trim().length > 0).length;
  const totalInteractiveItems =
    activeExam.part1.length +
    activeExam.part2.reduce((s, q) => s + q.statements.length, 0) +
    activeExam.part3.length;

  return (
    <div className="space-y-5">
      {/* Top Sticky Exam Runner Bar */}
      <div
        className={`sticky top-[56px] lg:top-2 z-20 rounded-2xl border p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5 backdrop-blur-md ${
          dark
            ? "bg-[#111A2E]/95 border-[#243659] text-[#F1F5F9]"
            : "bg-white/95 border-[#E2E8F0] text-[#1B234A] shadow-sm"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setActiveExamId(null)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer shrink-0 ${
              dark
                ? "bg-[#182540] border-[#293D66] text-[#E2E8F0]"
                : "bg-slate-50 border-slate-200 text-[#1B234A]"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Kho đề</span>
          </button>
          <div className="min-w-0">
            <div className="text-[10.5px] font-extrabold text-[#2563EB] dark:text-sky-300 uppercase">
              {activeExam.code} • {previewSolutions ? "Chế độ Xem mẫu & Lời giải" : "Chế độ Làm bài"}
            </div>
            <div className="text-xs sm:text-sm font-extrabold truncate">
              {activeExam.title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!previewSolutions && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-mono text-xs font-extrabold ${
                secondsLeft < 300
                  ? "bg-rose-500/15 text-rose-500"
                  : dark
                  ? "bg-[#182540] text-sky-300"
                  : "bg-indigo-50 text-indigo-700"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {formatTimer(secondsLeft)}
            </span>
          )}
          <span className={`text-[11px] font-bold hidden sm:inline ${mutedText}`}>
            Đã chọn: {answeredCount}/{totalInteractiveItems}
          </span>
          {submitted ? (
            <button
              type="button"
              onClick={resetExam}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Nộp bài</span>
            </button>
          )}
        </div>
      </div>

      {/* Part Filter Pills (Super helpful on Mobile!) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {(
          [
            ["all", "Tất cả 3 phần"],
            ["p1", `Phần I (${activeExam.part1.length} câu)`],
            ["p2", `Phần II (${activeExam.part2.length} câu Đ/S)`],
            ["p3", `Phần III (${activeExam.part3.length} câu số)`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setPartFilter(id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shrink-0 cursor-pointer transition-colors ${
              partFilter === id
                ? "bg-[#2563EB] text-white shadow-xs"
                : dark
                ? "bg-[#111A2E] border border-[#243659] text-[#CBD5E1]"
                : "bg-white border border-[#E2E8F0] text-[#4A5578]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Score Result Banner (when submitted & not preview) */}
      {submitted && !previewSolutions && scoreSummary && (
        <div className="rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0EA5A4] text-white p-5 flex flex-wrap items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-blue-100">
              🏆 Kết quả chấm điểm chuẩn 2025+
            </div>
            <div className="font-notebook-display text-2xl sm:text-3xl font-extrabold">
              {scoreSummary.scale10} / 10 điểm
            </div>
            <div className="text-xs font-semibold text-blue-50 flex flex-wrap gap-3">
              <span>Phần I: {scoreSummary.p1Correct}/{scoreSummary.p1Total} câu</span>
              <span>•</span>
              <span>Phần II: {scoreSummary.p2RightStatements}/{scoreSummary.p2TotalStatements} ý ({scoreSummary.p2Score}đ)</span>
              <span>•</span>
              <span>Phần III: {scoreSummary.p3Correct}/{scoreSummary.p3Total} câu</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetExam}
              className="px-4 py-2 rounded-xl bg-white text-[#1D4ED8] text-xs font-extrabold cursor-pointer"
            >
              Làm lại đề này
            </button>
            <button
              type="button"
              onClick={() => setActiveExamId(null)}
              className="px-4 py-2 rounded-xl bg-white/15 border border-white/30 text-white text-xs font-extrabold cursor-pointer"
            >
              Chọn đề khác
            </button>
          </div>
        </div>
      )}

      {/* PART I: 4-Option Multiple Choice */}
      {(partFilter === "all" || partFilter === "p1") && (
        <div className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${cardBg}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/20">
            <h2 className="font-extrabold text-sm sm:text-base">
              PHẦN I. Trắc nghiệm nhiều phương án lựa chọn
            </h2>
            <span className="text-xs font-extrabold text-indigo-500 dark:text-sky-300 shrink-0">
              {activeExam.part1.length} câu
            </span>
          </div>

          <div className="space-y-5">
            {activeExam.part1.map((q, qi) => {
              const chosen = p1Ans[q.id];
              return (
                <div key={q.id} className="space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-500/12 text-indigo-600 dark:text-sky-300">
                      {q.topic}
                    </span>
                    <p className="text-sm font-bold leading-relaxed">
                      Câu {qi + 1}. {q.prompt}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oi) => {
                      const isPicked = chosen === oi;
                      const isRight = oi === q.correctIndex;
                      let cls = dark
                        ? "bg-[#16223B] border-[#243659] text-[#E2E8F0] hover:border-sky-400"
                        : "bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400";
                      if (submitted) {
                        if (isRight) {
                          cls =
                            "bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300";
                        } else if (isPicked) {
                          cls =
                            "bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300";
                        }
                      } else if (isPicked) {
                        cls =
                          "bg-[#2563EB] border-[#2563EB] text-white shadow-xs";
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setP1Ans((prev) => ({ ...prev, [q.id]: oi }))
                          }
                          className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-all cursor-pointer ${cls}`}
                        >
                          <span>
                            <strong>{String.fromCharCode(65 + oi)}. </strong>
                            {opt}
                          </span>
                          {submitted && isRight && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {submitted && isPicked && !isRight && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p
                      className={`text-xs p-3 rounded-xl leading-relaxed ${
                        dark
                          ? "bg-[#16223B] text-[#CBD5E1] border border-[#243659]"
                          : "bg-indigo-50/75 text-slate-700"
                      }`}
                    >
                      <strong className="text-indigo-500 dark:text-sky-300">
                        Lời giải chi tiết:{" "}
                      </strong>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PART II: True / False 4 Statements */}
      {(partFilter === "all" || partFilter === "p2") && (
        <div className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${cardBg}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/20">
            <h2 className="font-extrabold text-sm sm:text-base">
              PHẦN II. Trắc nghiệm Đúng / Sai (4 ý a, b, c, d)
            </h2>
            <span className="text-xs font-extrabold text-amber-500 shrink-0">
              Điểm lũy tiến
            </span>
          </div>

          {activeExam.part2.map((q, qi) => (
            <div key={q.id} className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-300">
                  {q.topic}
                </span>
                <p className="text-sm font-bold leading-relaxed">
                  Câu {qi + 1}. {q.stem}
                </p>
              </div>
              <div className="space-y-2.5">
                {q.statements.map((st) => {
                  const key = `${q.id}-${st.label}`;
                  const picked = p2Ans[key];
                  const ok = submitted ? picked === st.isTrue : null;
                  return (
                    <div
                      key={st.label}
                      className={`p-3.5 rounded-xl border space-y-2.5 ${subCardBg}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <span className="text-xs sm:text-sm leading-relaxed">
                          <strong className="text-indigo-500 dark:text-sky-300">
                            {st.label}){" "}
                          </strong>
                          {st.text}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          {[true, false].map((val) => {
                            const selected = picked === val;
                            const isCorrectAns = submitted && st.isTrue === val;
                            return (
                              <button
                                key={String(val)}
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setP2Ans((prev) => ({ ...prev, [key]: val }))
                                }
                                className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                                  isCorrectAns
                                    ? "bg-emerald-600 border-emerald-600 text-white"
                                    : selected
                                    ? "bg-[#2563EB] border-[#2563EB] text-white"
                                    : dark
                                    ? "bg-[#111A2E] border-[#293D66] text-[#CBD5E1]"
                                    : "bg-white border-slate-200 text-slate-600"
                                }`}
                              >
                                {val ? "Đúng" : "Sai"}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      {submitted && (
                        <div
                          className={`text-xs font-medium leading-relaxed ${
                            previewSolutions
                              ? "text-emerald-600 dark:text-emerald-300"
                              : ok
                              ? "text-emerald-600 dark:text-emerald-300"
                              : "text-rose-500 dark:text-rose-300"
                          }`}
                        >
                          {previewSolutions
                            ? `Đáp án: ${st.isTrue ? "Đúng" : "Sai"} — `
                            : ok
                            ? "✓ Chính xác — "
                            : `✗ Đáp án đúng là ${st.isTrue ? "Đúng" : "Sai"} — `}
                          {st.reason}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PART III: Short Answer */}
      {(partFilter === "all" || partFilter === "p3") && (
        <div className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${cardBg}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/20">
            <h2 className="font-extrabold text-sm sm:text-base">
              PHẦN III. Trắc nghiệm Trả lời ngắn (Điền đáp số)
            </h2>
            <span className="text-xs font-extrabold text-emerald-500 shrink-0">
              {activeExam.part3.length} câu
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {activeExam.part3.map((q, qi) => {
              const val = p3Ans[q.id] || "";
              const ok =
                submitted && val.trim().replace(",", ".") === q.correctValue;
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border space-y-3 ${subCardBg}`}
                >
                  <div className="space-y-1">
                    <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                      {q.topic}
                    </span>
                    <p className="text-xs sm:text-sm font-bold leading-relaxed">
                      Câu {qi + 1}. {q.prompt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={submitted}
                      value={previewSolutions ? q.correctValue : val}
                      onChange={(e) =>
                        setP3Ans((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Nhập đáp số..."
                      className={`w-36 px-3.5 py-2 rounded-xl border text-sm font-mono font-bold focus:outline-none focus:border-[#2563EB] ${
                        dark
                          ? "bg-[#111A2E] border-[#293D66] text-white"
                          : "bg-white border-slate-300 text-slate-900"
                      }`}
                    />
                    {q.unit && (
                      <span className={`text-xs font-semibold ${mutedText}`}>
                        {q.unit}
                      </span>
                    )}
                  </div>
                  {submitted && (
                    <div
                      className={`text-xs leading-relaxed ${
                        previewSolutions || ok
                          ? "text-emerald-600 dark:text-emerald-300"
                          : "text-rose-500 dark:text-rose-300"
                      }`}
                    >
                      <strong>
                        {previewSolutions
                          ? `Đáp số mẫu: ${q.correctValue}. `
                          : ok
                          ? "✓ Chính xác! "
                          : `✗ Đáp số đúng: ${q.correctValue}. `}
                      </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Submit Action */}
      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-sm shadow-lg transition-all cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Nộp bài &amp; Chấm điểm 3 phần</span>
          </button>
        </div>
      )}
    </div>
  );
}
