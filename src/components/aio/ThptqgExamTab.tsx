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
  durationMin: number;
  paperTint: string;
  badgeCls: string;
  tapeColor: string;
  part1: ExamPart1Q[];
  part2: ExamPart2Q[];
  part3: ExamPart3Q[];
}

const SAMPLE_EXAMS: SampleExam[] = [
  {
    id: "de-01",
    code: "ĐỀ MẪU #01",
    title: "Đề Minh Họa Tổng Hợp 2025+",
    subtitle: "Đầy đủ Hóa 10–11–12: Ester, Pin Galvani, Tốc độ phản ứng & Hiệu suất.",
    level: "Mục tiêu 8+ → 9+",
    durationMin: 50,
    paperTint: "bg-[#F4F8FF] border-[#C9DFFA]",
    badgeCls: "bg-[#DBEAFE] text-[#1D4ED8]",
    tapeColor: "bg-[#93C5FD]",
    part1: EXAM_PART_1,
    part2: EXAM_PART_2,
    part3: EXAM_PART_3,
  },
  {
    id: "de-02",
    code: "ĐỀ MẪU #02",
    title: "Hữu Cơ 12: Ester – Carbohydrate – Amine",
    subtitle: "Xà phòng hóa, lên men glucose, aniline và bài toán hiệu suất trọng tâm.",
    level: "Dễ ăn điểm",
    durationMin: 30,
    paperTint: "bg-[#F0FBF5] border-[#BBE9CE]",
    badgeCls: "bg-[#D1FAE5] text-[#047857]",
    tapeColor: "bg-[#6EE7B7]",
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
    title: "Vô Cơ & Điện Hóa: Pin Galvani – Điện Phân",
    subtitle: "Ôn chắc câu phân hóa 8,5 → 9,5 điểm về thế điện cực chuẩn & phức chất.",
    level: "Vận dụng 8.5+",
    durationMin: 35,
    paperTint: "bg-[#FFF8EB] border-[#F5D9A6]",
    badgeCls: "bg-[#FEF3C7] text-[#B45309]",
    tapeColor: "bg-[#FCD34D]",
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
    emoji: "📝",
    title: "Trắc nghiệm 4 lựa chọn",
    count: "18 câu",
    points: "4,5 điểm",
    perItem: "0,25 đ / câu",
    timeTip: "~15 phút",
    lightCard: "bg-[#EFF6FF] border-[#BFDBFE]",
    badge: "bg-[#2563EB] text-white",
    desc: "Chọn 1 đáp án đúng (A, B, C, D). Tập trung nền tảng lý thuyết, danh pháp và bài tập cơ bản.",
  },
  {
    code: "PHẦN II",
    emoji: "⚖️",
    title: "Trắc nghiệm Đúng / Sai",
    count: "4 câu (16 ý)",
    points: "4,0 điểm",
    perItem: "0,1 → 1,0 đ / câu",
    timeTip: "~20 phút",
    lightCard: "bg-[#FFF7E6] border-[#FDE0A6]",
    badge: "bg-[#EA580C] text-white",
    desc: "Mỗi câu gồm 4 ý a, b, c, d.",
    bullets: [
      "Đúng 1 ý = 0,1 điểm",
      "Đúng 2 ý = 0,25 điểm",
      "Đúng 3 ý = 0,5 điểm",
      "Đúng cả 4 ý = 1,0 điểm",
    ],
  },
  {
    code: "PHẦN III",
    emoji: "🔢",
    title: "Trả lời ngắn (Điền số)",
    count: "6 câu",
    points: "1,5 điểm",
    perItem: "0,25 đ / câu",
    timeTip: "~12 phút",
    lightCard: "bg-[#ECFDF5] border-[#A7F3D0]",
    badge: "bg-[#059669] text-white",
    desc: "Điền trực tiếp đáp số (tối đa 4 ký tự). Kiểm tra tính toán thực tiễn & làm tròn số.",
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

  // Notebook / Scrapbook tokens matching AioJourneyDashboard
  const notebookCard = dark
    ? "bg-[#111A2E] border-2 border-[#243659] text-[#F1F5F9] shadow-[0_4px_0_rgba(0,0,0,0.35)]"
    : "bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[#201F1B] shadow-[0_4px_0_rgba(32,31,27,0.08)]";
  const subBox = dark
    ? "bg-[#16223B] border-2 border-[#243659]"
    : "bg-[#F6F3EB] border-2 border-[#E8E1D3]";
  const mutedText = dark ? "text-[#94A3B8]" : "text-[#5C574D]";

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

  // ==================== VIEW 1: NOTEBOOK EXAM HUB (STRUCTURE + SAMPLE EXAMS) ====================
  if (!activeExam) {
    return (
      <div className="space-y-6 font-notebook-body">
        {/* Scrapbook Hero Card matching /app Home */}
        <div
          className={`relative rounded-[28px] p-5 sm:p-7 ${notebookCard}`}
          style={
            dark
              ? undefined
              : {
                  backgroundImage:
                    "radial-gradient(rgba(180,165,140,0.16) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }
          }
        >
          <span className="hidden sm:block absolute -top-2.5 left-8 w-16 h-4 rounded-sm bg-[#FCD34D] opacity-90 -rotate-2" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-[13px] font-extrabold">
                <span>🎯</span>
                <span>Cấu trúc đề thi THPTQG 2025+ (Bộ GD&amp;ĐT)</span>
              </span>

              <h1 className="font-notebook-display text-[26px] sm:text-[34px] font-extrabold leading-tight tracking-tight">
                Đề Thi THPT Quốc Gia Môn Hóa
              </h1>

              <p className={`text-[15px] sm:text-base font-bold leading-relaxed ${mutedText}`}>
                Nắm gọn cấu trúc 3 phần mới, xem đề mẫu có lời giải chi tiết từng câu và bấm giờ luyện thi ngay trong sổ tay.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => startExam(SAMPLE_EXAMS[0], false)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-extrabold shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Làm Đề Mẫu #01</span>
                </button>

                <button
                  type="button"
                  onClick={() => startExam(SAMPLE_EXAMS[0], true)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl border-2 text-[15px] font-extrabold active:translate-y-0.5 transition-all cursor-pointer ${
                    dark
                      ? "bg-[#182540] border-[#2E426E] text-[#F1F5F9]"
                      : "bg-white border-[#D8D0C0] text-[#201F1B] shadow-[0_3px_0_rgba(32,31,27,0.08)] hover:bg-[#FAF7F0]"
                  }`}
                >
                  <Eye className="w-4 h-4 text-[#0EA5A4]" />
                  <span>Xem mẫu &amp; lời giải</span>
                </button>
              </div>
            </div>

            {/* 4 Chunky Notebook Stat Tiles */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                { label: "Thời gian", value: "50 phút", icon: Clock, bg: "bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]" },
                { label: "Tổng số câu", value: "28 câu", icon: FileText, bg: "bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]" },
                { label: "Định dạng", value: "3 Phần", icon: Target, bg: "bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]" },
                { label: "Thang điểm", value: "10 điểm", icon: Award, bg: "bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className={`rounded-2xl border-2 p-3.5 sm:p-4 ${
                      dark ? "bg-[#16223B] border-[#243659]" : s.bg
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1.5" />
                    <div className="font-notebook-display text-xl sm:text-2xl font-extrabold leading-none">
                      {s.value}
                    </div>
                    <div className={`text-[13px] font-bold mt-1 ${dark ? "text-[#94A3B8]" : "opacity-80"}`}>
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECTION 1: STRUCTURE BREAKDOWN */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold">
              📌 1. Cấu trúc đề thi chuẩn 2025+
            </h2>
            <span className="px-3.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-[13px] font-extrabold">
              ⏱️ Chia giờ: 15p → 20p → 12p + 3p soát
            </span>
          </div>

          {/* Visual 10-Point Bar */}
          <div className={`rounded-[24px] p-4 sm:p-5 space-y-3 ${notebookCard}`}>
            <div className="h-4 w-full rounded-full overflow-hidden flex gap-1.5">
              <div className="h-full bg-[#2563EB] rounded-l-full" style={{ width: "45%" }} />
              <div className="h-full bg-[#EA580C]" style={{ width: "40%" }} />
              <div className="h-full bg-[#059669] rounded-r-full" style={{ width: "15%" }} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] font-extrabold">
              <span className="text-[#2563EB] dark:text-sky-300">● Phần I: 4,5đ (18 câu)</span>
              <span className="text-[#EA580C] dark:text-amber-300">● Phần II: 4,0đ (4 câu Đ/S)</span>
              <span className="text-[#059669] dark:text-emerald-300">● Phần III: 1,5đ (6 câu số)</span>
            </div>
          </div>

          {/* 3 Notebook Part Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STRUCTURE_PARTS.map((p) => (
              <div
                key={p.code}
                className={`rounded-[24px] border-2 p-5 flex flex-col justify-between gap-3.5 shadow-[0_4px_0_rgba(32,31,27,0.06)] ${
                  dark ? "bg-[#111A2E] border-[#243659] text-[#F1F5F9]" : p.lightCard
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-full text-[13px] font-extrabold ${p.badge}`}>
                      {p.emoji} {p.code} • {p.count}
                    </span>
                    <span className="font-notebook-display text-lg font-extrabold">
                      {p.points}
                    </span>
                  </div>

                  <h3 className="font-notebook-display text-lg font-extrabold leading-snug">
                    {p.title}
                  </h3>

                  <p className={`text-[14.5px] font-semibold leading-relaxed ${mutedText}`}>
                    {p.desc}
                  </p>
                  {"bullets" in p && p.bullets && (
                    <ul className={`space-y-1 text-[14px] font-bold ${mutedText}`}>
                      {p.bullets.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div
                  className={`pt-3 border-t-2 border-dashed flex items-center justify-between text-[13.5px] font-extrabold ${
                    dark ? "border-[#243659]" : "border-black/10"
                  }`}
                >
                  <span>{p.perItem}</span>
                  <span className="text-[#2563EB] dark:text-sky-300">{p.timeTip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: SAMPLE EXAMS GALLERY */}
        <div className="space-y-4">
          <div className="px-1">
            <h2 className="font-notebook-display text-xl sm:text-2xl font-extrabold">
              📚 2. Kho Đề Mẫu Cho Học Sinh Xem &amp; Luyện
            </h2>
            <p className={`text-[14.5px] font-bold mt-0.5 ${mutedText}`}>
              Bấm <strong>Xem mẫu</strong> để đọc đề &amp; lời giải ngay, hoặc bấm <strong>Làm bài</strong> để tự bấm giờ chấm điểm.
            </p>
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
                  className={`relative rounded-[26px] border-2 p-5 flex flex-col justify-between gap-4 shadow-[0_4px_0_rgba(32,31,27,0.08)] transition-transform hover:-translate-y-0.5 ${
                    dark ? "bg-[#111A2E] border-[#243659] text-[#F1F5F9]" : exam.paperTint
                  }`}
                >
                  <span className={`absolute -top-2 left-6 w-12 h-3.5 rounded-sm ${exam.tapeColor} opacity-85`} />

                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-extrabold text-[#2563EB] dark:text-sky-300">
                        {exam.code}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-[12px] font-extrabold ${exam.badgeCls}`}>
                        {exam.level}
                      </span>
                    </div>

                    <h3 className="font-notebook-display text-lg sm:text-[19px] font-extrabold leading-snug">
                      {exam.title}
                    </h3>

                    <p className={`text-[14.5px] font-semibold leading-relaxed ${mutedText}`}>
                      {exam.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className={`px-3 py-1 rounded-xl text-[13px] font-extrabold ${subBox}`}>
                        ⏱️ {exam.durationMin} phút
                      </span>
                      <span className={`px-3 py-1 rounded-xl text-[13px] font-extrabold ${subBox}`}>
                        P.I: {exam.part1.length} câu
                      </span>
                      <span className={`px-3 py-1 rounded-xl text-[13px] font-extrabold ${subBox}`}>
                        P.II: {p2Statements} ý
                      </span>
                      <span className={`px-3 py-1 rounded-xl text-[13px] font-extrabold ${subBox}`}>
                        P.III: {exam.part3.length} câu
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => startExam(exam, true)}
                      className={`inline-flex items-center justify-center gap-1.5 py-3 rounded-2xl border-2 text-[14px] font-extrabold cursor-pointer transition-all active:translate-y-0.5 ${
                        dark
                          ? "bg-[#182540] border-[#2E426E] text-[#F1F5F9]"
                          : "bg-white border-[#D8D0C0] text-[#201F1B] shadow-[0_3px_0_rgba(32,31,27,0.08)]"
                      }`}
                    >
                      <BookOpen className="w-4 h-4 text-[#0EA5A4]" />
                      <span>Xem mẫu</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startExam(exam, false)}
                      className="inline-flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-extrabold shadow-[0_3px_0_#1E40AF] active:translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Flame className="w-4 h-4" />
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

  // ==================== VIEW 2: NOTEBOOK INTERACTIVE EXAM RUNNER ====================
  const answeredCount =
    Object.keys(p1Ans).length +
    Object.keys(p2Ans).length +
    Object.values(p3Ans).filter((v) => v.trim().length > 0).length;
  const totalInteractiveItems =
    activeExam.part1.length +
    activeExam.part2.reduce((s, q) => s + q.statements.length, 0) +
    activeExam.part3.length;

  return (
    <div className="space-y-5 font-notebook-body">
      {/* Top Sticky Notebook Bar */}
      <div
        className={`sticky top-[56px] lg:top-2 z-20 rounded-[22px] border-2 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 backdrop-blur-md ${
          dark
            ? "bg-[#111A2E]/96 border-[#243659] text-[#F1F5F9]"
            : "bg-[#FFFDF8]/96 border-[#E4DCCB] text-[#201F1B] shadow-[0_4px_0_rgba(32,31,27,0.08)]"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setActiveExamId(null)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 text-[13.5px] font-extrabold cursor-pointer shrink-0 ${
              dark
                ? "bg-[#182540] border-[#2E426E] text-[#F1F5F9]"
                : "bg-white border-[#D8D0C0] text-[#201F1B]"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kho đề</span>
          </button>
          <div className="min-w-0">
            <div className="text-[12px] font-extrabold text-[#2563EB] dark:text-sky-300">
              {activeExam.code} • {previewSolutions ? "Xem mẫu & Lời giải" : "Đang làm bài"}
            </div>
            <div className="text-[15px] sm:text-base font-extrabold truncate">
              {activeExam.title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {!previewSolutions && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-[14px] font-extrabold ${
                secondsLeft < 300
                  ? "bg-rose-500/15 text-rose-500"
                  : dark
                  ? "bg-[#182540] text-sky-300"
                  : "bg-[#EFF6FF] text-[#1D4ED8]"
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </span>
          )}
          <span className={`text-[13px] font-extrabold hidden sm:inline ${mutedText}`}>
            {answeredCount}/{totalInteractiveItems} mục
          </span>
          {submitted ? (
            <button
              type="button"
              onClick={resetExam}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-[13.5px] font-extrabold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-[13.5px] font-extrabold cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Nộp bài</span>
            </button>
          )}
        </div>
      </div>

      {/* Big Friendly Part Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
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
            className={`px-4 py-2 rounded-2xl text-[14px] font-extrabold shrink-0 cursor-pointer border-2 transition-colors ${
              partFilter === id
                ? "bg-[#2563EB] border-[#2563EB] text-white"
                : dark
                ? "bg-[#111A2E] border-[#243659] text-[#CBD5E1]"
                : "bg-[#FFFDF8] border-[#E4DCCB] text-[#3B3831]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Score Banner */}
      {submitted && !previewSolutions && scoreSummary && (
        <div className="rounded-[26px] bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0EA5A4] text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1.5">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-100">
              🏆 Kết quả chấm điểm chuẩn 2025+
            </div>
            <div className="font-notebook-display text-3xl sm:text-4xl font-extrabold">
              {scoreSummary.scale10} / 10 điểm
            </div>
            <div className="text-[14px] font-bold text-blue-50 flex flex-wrap gap-3">
              <span>Phần I: {scoreSummary.p1Correct}/{scoreSummary.p1Total} câu</span>
              <span>•</span>
              <span>Phần II: {scoreSummary.p2RightStatements}/{scoreSummary.p2TotalStatements} ý ({scoreSummary.p2Score}đ)</span>
              <span>•</span>
              <span>Phần III: {scoreSummary.p3Correct}/{scoreSummary.p3Total} câu</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={resetExam}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#1D4ED8] text-[14px] font-extrabold cursor-pointer"
            >
              Làm lại đề
            </button>
            <button
              type="button"
              onClick={() => setActiveExamId(null)}
              className="px-4 py-2.5 rounded-2xl bg-white/15 border-2 border-white/30 text-white text-[14px] font-extrabold cursor-pointer"
            >
              Chọn đề khác
            </button>
          </div>
        </div>
      )}

      {/* PART I */}
      {(partFilter === "all" || partFilter === "p1") && (
        <div className={`rounded-[26px] p-5 sm:p-6 space-y-6 ${notebookCard}`}>
          <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-black/10 dark:border-[#243659]">
            <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold">
              📝 PHẦN I. Trắc nghiệm nhiều lựa chọn
            </h2>
            <span className="px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[13px] font-extrabold shrink-0">
              {activeExam.part1.length} câu
            </span>
          </div>

          <div className="space-y-6">
            {activeExam.part1.map((q, qi) => {
              const chosen = p1Ans[q.id];
              return (
                <div key={q.id} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <span className="inline-block text-[12px] font-extrabold px-2.5 py-0.5 rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                      {q.topic}
                    </span>
                    <p className="text-[16px] sm:text-[17px] font-extrabold leading-relaxed">
                      Câu {qi + 1}. {q.prompt}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((opt, oi) => {
                      const isPicked = chosen === oi;
                      const isRight = oi === q.correctIndex;
                      let cls = dark
                        ? "bg-[#16223B] border-[#243659] text-[#F1F5F9] hover:border-sky-400"
                        : "bg-[#FAF8F2] border-[#E4DCCB] text-[#201F1B] hover:border-[#2563EB]";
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
                          "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]";
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setP1Ans((prev) => ({ ...prev, [q.id]: oi }))
                          }
                          className={`p-3.5 sm:p-4 rounded-2xl border-2 text-left text-[15px] font-bold flex items-center justify-between gap-2 transition-all cursor-pointer ${cls}`}
                        >
                          <span>
                            <strong className="mr-1">{String.fromCharCode(65 + oi)}.</strong>
                            {opt}
                          </span>
                          {submitted && isRight && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          )}
                          {submitted && isPicked && !isRight && (
                            <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div
                      className={`text-[14.5px] font-semibold p-4 rounded-2xl leading-relaxed ${
                        dark
                          ? "bg-[#16223B] text-[#CBD5E1] border-2 border-[#243659]"
                          : "bg-[#EFF6FF] text-[#1E3A8A] border-2 border-[#BFDBFE]"
                      }`}
                    >
                      <strong>💡 Lời giải: </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PART II */}
      {(partFilter === "all" || partFilter === "p2") && (
        <div className={`rounded-[26px] p-5 sm:p-6 space-y-6 ${notebookCard}`}>
          <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-black/10 dark:border-[#243659]">
            <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold">
              ⚖️ PHẦN II. Trắc nghiệm Đúng / Sai
            </h2>
            <span className="px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[13px] font-extrabold shrink-0">
              Điểm lũy tiến
            </span>
          </div>

          {activeExam.part2.map((q, qi) => (
            <div key={q.id} className="space-y-4">
              <div className="space-y-1.5">
                <span className="inline-block text-[12px] font-extrabold px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] text-[#B45309]">
                  {q.topic}
                </span>
                <p className="text-[16px] sm:text-[17px] font-extrabold leading-relaxed">
                  Câu {qi + 1}. {q.stem}
                </p>
              </div>
              <div className="space-y-3">
                {q.statements.map((st) => {
                  const key = `${q.id}-${st.label}`;
                  const picked = p2Ans[key];
                  const ok = submitted ? picked === st.isTrue : null;
                  return (
                    <div
                      key={st.label}
                      className={`p-4 rounded-2xl space-y-3 ${subBox}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <span className="text-[15px] font-bold leading-relaxed">
                          <strong className="text-[#2563EB] dark:text-sky-300">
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
                                className={`flex-1 sm:flex-none px-5 py-2 rounded-xl text-[14px] font-extrabold border-2 transition-all cursor-pointer ${
                                  isCorrectAns
                                    ? "bg-[#059669] border-[#059669] text-white"
                                    : selected
                                    ? "bg-[#2563EB] border-[#2563EB] text-white"
                                    : dark
                                    ? "bg-[#111A2E] border-[#293D66] text-[#CBD5E1]"
                                    : "bg-white border-[#D8D0C0] text-[#3B3831]"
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
                          className={`text-[14px] font-bold leading-relaxed ${
                            previewSolutions || ok
                              ? "text-[#059669] dark:text-emerald-300"
                              : "text-rose-600 dark:text-rose-300"
                          }`}
                        >
                          {previewSolutions
                            ? `✓ Đáp án: ${st.isTrue ? "Đúng" : "Sai"} — `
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

      {/* PART III */}
      {(partFilter === "all" || partFilter === "p3") && (
        <div className={`rounded-[26px] p-5 sm:p-6 space-y-6 ${notebookCard}`}>
          <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-black/10 dark:border-[#243659]">
            <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold">
              🔢 PHẦN III. Trả lời ngắn (Điền đáp số)
            </h2>
            <span className="px-3 py-1 rounded-full bg-[#D1FAE5] text-[#047857] text-[13px] font-extrabold shrink-0">
              {activeExam.part3.length} câu
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeExam.part3.map((q, qi) => {
              const val = p3Ans[q.id] || "";
              const ok =
                submitted && val.trim().replace(",", ".") === q.correctValue;
              return (
                <div
                  key={q.id}
                  className={`p-4 sm:p-5 rounded-2xl space-y-3.5 ${subBox}`}
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-[12px] font-extrabold px-2.5 py-0.5 rounded-lg bg-[#D1FAE5] text-[#047857]">
                      {q.topic}
                    </span>
                    <p className="text-[15.5px] font-extrabold leading-relaxed">
                      Câu {qi + 1}. {q.prompt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={submitted}
                      value={previewSolutions ? q.correctValue : val}
                      onChange={(e) =>
                        setP3Ans((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Nhập đáp số..."
                      className={`w-40 px-4 py-2.5 rounded-xl border-2 text-base font-mono font-extrabold focus:outline-none focus:border-[#2563EB] ${
                        dark
                          ? "bg-[#111A2E] border-[#293D66] text-white"
                          : "bg-white border-[#D8D0C0] text-[#201F1B]"
                      }`}
                    />
                    {q.unit && (
                      <span className={`text-[14px] font-bold ${mutedText}`}>
                        {q.unit}
                      </span>
                    )}
                  </div>
                  {submitted && (
                    <div
                      className={`text-[14px] font-bold leading-relaxed ${
                        previewSolutions || ok
                          ? "text-[#059669] dark:text-emerald-300"
                          : "text-rose-600 dark:text-rose-300"
                      }`}
                    >
                      <strong>
                        {previewSolutions
                          ? `✓ Đáp số mẫu: ${q.correctValue}. `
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

      {/* Bottom Submit Button */}
      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-base shadow-[0_4px_0_#1E40AF] active:translate-y-0.5 transition-all cursor-pointer"
          >
            <FileCheck2 className="w-5 h-5" />
            <span>Nộp bài &amp; Chấm điểm 3 phần</span>
          </button>
        </div>
      )}
    </div>
  );
}
