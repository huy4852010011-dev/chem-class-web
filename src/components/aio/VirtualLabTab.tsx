"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Droplets,
  FlaskConical,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Thermometer,
  XCircle,
} from "lucide-react";
import { LAB_EXPERIMENTS, LAB_TOPICS, LabTopicId } from "@/data/lab";

interface VirtualLabTabProps {
  dark?: boolean;
  onGainXp?: (amount: number) => void;
}

export function VirtualLabTab({ dark = false, onGainXp }: VirtualLabTabProps) {
  const [activeTopic, setActiveTopic] = useState<LabTopicId | "all">("all");
  const [selectedId, setSelectedId] = useState(LAB_EXPERIMENTS[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const visibleExperiments = useMemo(() => {
    if (activeTopic === "all") return LAB_EXPERIMENTS;
    return LAB_EXPERIMENTS.filter((e) => e.topicId === activeTopic);
  }, [activeTopic]);

  const exp =
    LAB_EXPERIMENTS.find((e) => e.id === selectedId) || LAB_EXPERIMENTS[0];
  const topicMeta =
    LAB_TOPICS.find((t) => t.id === exp.topicId) || LAB_TOPICS[0];
  const currentStep = exp.steps[stepIdx] || exp.steps[0];

  const selectExperiment = (id: string) => {
    setSelectedId(id);
    setStepIdx(0);
    setQuizChoice(null);
  };

  const handleSelectTopic = (topicId: LabTopicId | "all") => {
    setActiveTopic(topicId);
    const list =
      topicId === "all"
        ? LAB_EXPERIMENTS
        : LAB_EXPERIMENTS.filter((e) => e.topicId === topicId);
    if (list.length > 0 && !list.some((e) => e.id === selectedId)) {
      selectExperiment(list[0].id);
    }
  };

  const handleAnswerQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === exp.question.correctIndex && !completedIds.includes(exp.id)) {
      setCompletedIds((prev) => [...prev, exp.id]);
      if (onGainXp) onGainXp(15);
    }
  };

  const cardBg = dark
    ? "bg-[#2A2722] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#FDFCF9] border-[#D6E4F0] text-[#201F1B]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#64748B]";

  return (
    <div className="space-y-6 pb-10">
      {/* Header Notebook Banner */}
      <div
        className={`rounded-[26px] border-2 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${cardBg} ${
          dark ? "" : "shadow-[0_6px_0_#C7DDF3]"
        }`}
      >
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] text-xs font-extrabold">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Phòng Thí Nghiệm Ảo • Lớp Hóa Thầy Huy</span>
          </span>
          <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold">
            Khám phá Hóa học qua Thí nghiệm Trực quan
          </h1>
          <p className={`text-xs sm:text-sm font-semibold max-w-2xl ${mutedText}`}>
            Sắp xếp logic theo 4 chủ đề thú vị chuẩn GDPT 2018 — bấm từng bước để quan sát đổi màu pH, mưa kết tủa, phức chất xanh thẫm, sủi bọt khí và tráng gương bạc!
          </p>
        </div>

        <div
          className={`rounded-2xl border px-4 py-3 text-center shrink-0 ${
            dark
              ? "bg-[#23211D] border-[#3E3A33]"
              : "bg-[#EFF6FF] border-[#BFDBFE]"
          }`}
        >
          <div className="font-notebook-display text-2xl font-extrabold text-[#2563EB]">
            {completedIds.length}/{LAB_EXPERIMENTS.length}
          </div>
          <div className={`text-[11px] font-bold ${mutedText}`}>
            Thí nghiệm hoàn thành
          </div>
        </div>
      </div>

      {/* 4 Logical Topic Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => handleSelectTopic("all")}
          className={`text-left rounded-2xl border-2 p-3.5 transition-all cursor-pointer ${
            activeTopic === "all"
              ? "bg-[#2563EB] border-[#2563EB] text-white shadow-sm"
              : dark
              ? "bg-[#2A2722] border-[#3E3A33] text-[#F4F1EA]"
              : "bg-white border-[#DCE7F5] text-[#1E293B] hover:border-[#93C5FD]"
          }`}
        >
          <div className="text-xs font-extrabold">✨ Tất cả chủ đề</div>
          <div
            className={`text-[11px] font-semibold mt-0.5 ${
              activeTopic === "all" ? "text-blue-100" : mutedText
            }`}
          >
            {LAB_EXPERIMENTS.length} thí nghiệm chọn lọc
          </div>
        </button>

        {LAB_TOPICS.map((topic) => {
          const active = activeTopic === topic.id;
          const count = LAB_EXPERIMENTS.filter(
            (e) => e.topicId === topic.id
          ).length;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => handleSelectTopic(topic.id)}
              className={`text-left rounded-2xl border-2 p-3.5 transition-all cursor-pointer ${
                active
                  ? `${topic.badgeBg} ${topic.borderCls} ring-2 ring-[#2563EB]/30 shadow-sm`
                  : dark
                  ? "bg-[#2A2722] border-[#3E3A33] text-[#F4F1EA]"
                  : "bg-white border-[#E5DFD2] hover:border-[#93C5FD]"
              }`}
            >
              <div
                className={`text-xs font-extrabold leading-snug ${
                  dark && !active ? "text-[#F4F1EA]" : topic.accentText
                }`}
              >
                {topic.title} ({count})
              </div>
              <div className={`text-[11px] font-semibold mt-0.5 line-clamp-1 ${mutedText}`}>
                {topic.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Lab Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Organized Experiment List */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className={`text-xs font-extrabold uppercase tracking-wider px-1 ${mutedText}`}>
            Danh sách thí nghiệm ({visibleExperiments.length})
          </div>
          {visibleExperiments.map((item) => {
            const tMeta =
              LAB_TOPICS.find((t) => t.id === item.topicId) || LAB_TOPICS[0];
            const isSelected = item.id === exp.id;
            const isDone = completedIds.includes(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectExperiment(item.id)}
                className={`w-full text-left rounded-2xl border-2 p-4 transition-all cursor-pointer ${
                  isSelected
                    ? dark
                      ? "bg-[#312D27] border-[#60A5FA]"
                      : "bg-white border-[#2563EB] shadow-[0_6px_18px_-8px_rgba(37,99,235,0.28)]"
                    : dark
                    ? "bg-[#2A2722] border-[#3E3A33] hover:bg-[#322E28]"
                    : "bg-[#FDFCF9] border-[#E5DFD2] hover:border-[#93C5FD] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${tMeta.badgeBg} ${tMeta.accentText}`}
                  >
                    {item.grade} • {item.difficulty}
                  </span>
                  {isDone && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                </div>
                <div className="text-sm font-extrabold leading-snug">
                  {item.title}
                </div>
                <div className={`text-xs font-semibold line-clamp-2 mt-1 ${mutedText}`}>
                  {item.objective}
                </div>
              </button>
            );
          })}

          <div
            className={`rounded-2xl border p-4 flex items-start gap-2.5 text-xs ${
              dark
                ? "bg-amber-950/30 border-amber-800/50 text-amber-200"
                : "bg-[#FFFBEB] border-[#FDE68A] text-[#78350F]"
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <div>
              <strong>An toàn thí nghiệm: </strong>
              {exp.safetyNote}
            </div>
          </div>
        </div>

        {/* Right: Interactive Glassware Workbench */}
        <div className="lg:col-span-8 space-y-5">
          <div
            className={`rounded-[26px] border-2 p-5 sm:p-7 space-y-5 ${
              dark
                ? "bg-[#2A2722] border-[#3E3A33] text-[#F4F1EA]"
                : "bg-white border-[#D6E4F0] text-[#0F172A] shadow-[0_6px_0_#D6E4F0]"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${topicMeta.badgeBg} ${topicMeta.accentText}`}
                >
                  {topicMeta.title}
                </span>
                <h2 className="font-notebook-display text-2xl font-extrabold mt-1">
                  {exp.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStepIdx(0);
                  setQuizChoice(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                  dark
                    ? "bg-[#38342D] text-[#F4F1EA] hover:bg-[#464138]"
                    : "bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]"
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            </div>

            {/* Bright Daylight Glassware Bench */}
            <div
              className="relative h-72 sm:h-80 rounded-3xl border-2 border-[#DCE7F5] flex items-center justify-center overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, #F0F7FF 0%, #FAF8F3 72%, #E9E2D3 72.5%, #DDD5C4 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-35 transition-colors duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 60%, ${currentStep.liquidColor}, transparent 58%)`,
                }}
              />

              {/* Top Live Sensor Readouts */}
              <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs font-extrabold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#DCE7F5] text-[#0F172A] shadow-2xs">
                  <Thermometer className="w-3.5 h-3.5 text-rose-500" />
                  <span>{currentStep.temperature}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#DCE7F5] text-[#1D4ED8] shadow-2xs">
                  <Droplets className="w-3.5 h-3.5 text-sky-500" />
                  <span>pH {currentStep.ph}</span>
                </span>
              </div>

              {/* Realistic Animated Lab Beaker */}
              <div
                className={`relative w-44 h-52 border-x-[3px] border-b-[3px] border-[#94A3B8]/80 rounded-b-[28px] overflow-hidden backdrop-blur-[2px] shadow-[0_14px_24px_rgba(30,41,59,0.16)] ${
                  currentStep.silverMirror
                    ? "bg-gradient-to-r from-[#CBD5E1]/90 via-[#FFFFFF]/95 to-[#94A3B8]/90"
                    : "bg-white/45"
                }`}
              >
                <div className="absolute top-0 inset-x-0 h-2 bg-white/70 border-b border-[#CBD5E1]" />
                <div className="pointer-events-none absolute top-4 bottom-4 left-2.5 w-2.5 rounded-full bg-white/55 z-30" />

                <div className="absolute right-2 top-8 bottom-8 flex flex-col justify-between text-[9px] font-bold text-[#475569]/75 z-30">
                  <span>150 mL —</span>
                  <span>100 mL —</span>
                  <span>50 mL —</span>
                </div>

                <motion.div
                  animate={{
                    height: `${currentStep.liquidHeightPct || 62}%`,
                    backgroundColor: currentStep.liquidColor,
                  }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute bottom-0 left-0 right-0 opacity-90"
                >
                  <div className="w-full h-2.5 bg-white/35 rounded-full -mt-1" />

                  {currentStep.hasBubbles && (
                    <div className="absolute inset-0 overflow-hidden">
                      {[16, 30, 48, 64, 78, 86].map((left, i) => (
                        <motion.span
                          key={i}
                          style={{ left: `${left}%` }}
                          animate={{
                            y: [110, -10],
                            opacity: [0, 0.9, 0],
                            scale: [0.6, 1.15, 0.8],
                          }}
                          transition={{
                            duration: 1.1 + (i % 3) * 0.35,
                            delay: i * 0.18,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                          className="absolute bottom-2 w-2.5 h-2.5 rounded-full bg-white/80 border border-white"
                        />
                      ))}
                    </div>
                  )}

                  {currentStep.precipitateColor && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 26, opacity: 0.96 }}
                      transition={{ duration: 0.8 }}
                      style={{ backgroundColor: currentStep.precipitateColor }}
                      className="absolute bottom-0 inset-x-0 rounded-t-xl border-t border-black/5 shadow-inner"
                    />
                  )}
                </motion.div>
              </div>
            </div>

            {/* Step Action Buttons */}
            <div className="space-y-2.5">
              <div className={`text-xs font-extrabold ${mutedText}`}>
                Chọn từng bước thực hiện thí nghiệm:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {exp.steps.map((st, idx) => (
                  <button
                    key={st.label}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                      idx === stepIdx
                        ? "bg-[#EFF6FF] border-[#2563EB] text-[#1E3A8A] shadow-xs"
                        : dark
                        ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC]"
                        : "bg-[#FAF8F2] border-[#E5DFD2] text-[#475569] hover:border-[#93C5FD]"
                    }`}
                  >
                    <div className="text-xs font-extrabold">{st.label}</div>
                    <div className="text-[11px] font-semibold opacity-80 mt-0.5">
                      {st.actionText}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Observation & Chemical Equation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div
                className={`rounded-2xl border p-4 space-y-1 ${
                  dark
                    ? "bg-pink-950/25 border-pink-800/50 text-pink-100"
                    : "bg-[#FFF5F8] border-[#F8C8DC] text-[#4A142D]"
                }`}
              >
                <div className="text-xs font-extrabold text-[#BE185D] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Hiện tượng quan sát được</span>
                </div>
                <p className="text-sm font-semibold leading-relaxed">
                  {currentStep.observation}
                </p>
              </div>

              <div
                className={`rounded-2xl border p-4 space-y-1 ${
                  dark
                    ? "bg-blue-950/25 border-blue-800/50 text-blue-100"
                    : "bg-[#F4F9FF] border-[#CFE3F8] text-[#0F172A]"
                }`}
              >
                <div className="text-xs font-extrabold text-[#1D4ED8]">
                  Phương trình hóa học
                </div>
                <p className="text-xs sm:text-sm font-mono font-bold leading-relaxed">
                  {exp.equation}
                </p>
              </div>
            </div>

            {/* Explanation & Conclusion */}
            <div
              className={`rounded-2xl border p-4 space-y-2 text-xs sm:text-sm ${
                dark
                  ? "bg-[#23211D] border-[#3E3A33]"
                  : "bg-[#FAF8F2] border-[#E5DFD2]"
              }`}
            >
              <p>
                <strong>Giải thích bản chất: </strong>
                {exp.explanation}
              </p>
              <p className="text-emerald-600 font-bold">
                <strong>Kết luận: </strong>
                {exp.conclusion}
              </p>
            </div>
          </div>

          {/* Quick Understanding Check */}
          <div
            className={`rounded-[24px] border-2 p-5 sm:p-6 space-y-4 ${
              dark
                ? "bg-[#2A2722] border-[#3E3A33]"
                : "bg-white border-[#F8C8DC] shadow-[0_5px_0_#F8C8DC]"
            }`}
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#BE185D]">
              🎯 Câu hỏi kiểm tra sau thí nghiệm (+15 XP)
            </div>
            <p className="text-sm sm:text-base font-extrabold">
              {exp.question.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {exp.question.options.map((opt, idx) => {
                const picked = quizChoice === idx;
                const isCorrect = idx === exp.question.correctIndex;
                let cls = dark
                  ? "bg-[#23211D] border-[#3E3A33] text-[#F4F1EA]"
                  : "bg-[#FFF8FA] border-[#F5CFE0] text-[#3B1628] hover:border-[#EC4899]";
                if (quizChoice !== null) {
                  if (isCorrect)
                    cls =
                      "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold";
                  else if (picked)
                    cls =
                      "bg-rose-50 border-rose-400 text-rose-900 font-extrabold";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={quizChoice !== null}
                    onClick={() => handleAnswerQuiz(idx)}
                    className={`text-left px-4 py-3 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                  >
                    <span>{opt}</span>
                    {quizChoice !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {quizChoice !== null && picked && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {quizChoice !== null && (
              <div
                className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold ${
                  dark
                    ? "bg-pink-950/30 text-pink-100 border border-pink-800/40"
                    : "bg-[#FFF0F6] border border-[#F5BDD4] text-[#7A1C46]"
                }`}
              >
                <strong>Giải thích: </strong>
                {exp.question.explanation}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
