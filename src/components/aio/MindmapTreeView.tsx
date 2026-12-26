"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  GitBranch,
  Sparkles,
} from "lucide-react";
import {
  CHAPTER_MINDMAP_TREES,
  MindmapBranch,
} from "@/data/mindmap-trees";

interface MindmapTreeViewProps {
  dark: boolean;
  defaultGrade?: 10 | 11 | 12;
  onGainXp: (xp: number) => void;
}

const BRANCH_STYLES: Record<
  MindmapBranch["color"],
  {
    nodeBg: string;
    nodeBorder: string;
    nodeText: string;
    leafBorder: string;
    dot: string;
    stroke: string;
  }
> = {
  blue: {
    nodeBg: "bg-[#E8F2FE]",
    nodeBorder: "border-[#93C5FD]",
    nodeText: "text-[#1D4ED8]",
    leafBorder: "border-[#BFDBFE]",
    dot: "bg-[#2563EB]",
    stroke: "#60A5FA",
  },
  pink: {
    nodeBg: "bg-[#FCE7F3]",
    nodeBorder: "border-[#F9A8D4]",
    nodeText: "text-[#BE185D]",
    leafBorder: "border-[#FBCFE8]",
    dot: "bg-[#EC4899]",
    stroke: "#F472B6",
  },
  emerald: {
    nodeBg: "bg-[#ECFDF5]",
    nodeBorder: "border-[#6EE7B7]",
    nodeText: "text-[#047857]",
    leafBorder: "border-[#A7F3D0]",
    dot: "bg-[#10B981]",
    stroke: "#34D399",
  },
  amber: {
    nodeBg: "bg-[#FEF3C7]",
    nodeBorder: "border-[#FCD34D]",
    nodeText: "text-[#B45309]",
    leafBorder: "border-[#FDE68A]",
    dot: "bg-[#F59E0B]",
    stroke: "#FBBF24",
  },
  violet: {
    nodeBg: "bg-[#F3E8FF]",
    nodeBorder: "border-[#D8B4FE]",
    nodeText: "text-[#7E22CE]",
    leafBorder: "border-[#E9D5FF]",
    dot: "bg-[#9333EA]",
    stroke: "#C084FC",
  },
};

export function MindmapTreeView({
  dark,
  defaultGrade = 10,
  onGainXp,
}: MindmapTreeViewProps) {
  const [grade, setGrade] = useState<10 | 11 | 12>(defaultGrade);
  const gradeTrees = useMemo(
    () => CHAPTER_MINDMAP_TREES.filter((t) => t.grade === grade),
    [grade]
  );

  const [selectedTreeId, setSelectedTreeId] = useState<string>(
    gradeTrees[0]?.id || CHAPTER_MINDMAP_TREES[0].id
  );
  const [collapsedBranches, setCollapsedBranches] = useState<string[]>([]);
  const [quizHideMode, setQuizHideMode] = useState(false);
  const [revealedLeaves, setRevealedLeaves] = useState<string[]>([]);
  const [reviewedLeaves, setReviewedLeaves] = useState<string[]>([]);

  useEffect(() => {
    if (gradeTrees.length > 0 && !gradeTrees.some((t) => t.id === selectedTreeId)) {
      setSelectedTreeId(gradeTrees[0].id);
      setCollapsedBranches([]);
      setRevealedLeaves([]);
    }
  }, [gradeTrees, selectedTreeId]);

  const tree =
    gradeTrees.find((t) => t.id === selectedTreeId) || gradeTrees[0];

  const allLeafIds = useMemo(
    () => tree.branches.flatMap((b) => b.leaves.map((l) => `${tree.id}-${b.id}-${l.id}`)),
    [tree]
  );

  const reviewedCount = allLeafIds.filter((id) =>
    reviewedLeaves.includes(id)
  ).length;

  const toggleBranch = (bId: string) => {
    setCollapsedBranches((prev) =>
      prev.includes(bId) ? prev.filter((x) => x !== bId) : [...prev, bId]
    );
  };

  const handleLeafClick = (fullLeafId: string) => {
    if (quizHideMode && !revealedLeaves.includes(fullLeafId)) {
      setRevealedLeaves((prev) => [...prev, fullLeafId]);
    }
    if (!reviewedLeaves.includes(fullLeafId)) {
      setReviewedLeaves((prev) => [...prev, fullLeafId]);
      onGainXp(5);
    }
  };

  const cardBg = dark
    ? "bg-[#2A2722]/95 border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#FDFCF9]/95 border-[#E4DEC9] text-[#201F1B]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#64748B]";

  return (
    <div className="space-y-6">
      {/* Top Selector Card: Grade + Chapters + Interactive Tools */}
      <div className={`rounded-[26px] border-2 p-5 sm:p-6 space-y-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              <GitBranch className="w-3.5 h-3.5" />
              <span>Sơ đồ Tư duy Cái Cây • Chuẩn GDPT 2018</span>
            </span>
            <h2 className="font-notebook-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              Cây Kiến Thức Từng Chương
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQuizHideMode((v) => !v);
                setRevealedLeaves([]);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-extrabold cursor-pointer transition-colors ${
                quizHideMode
                  ? "bg-[#EC4899] border-[#EC4899] text-white shadow-xs"
                  : dark
                  ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC]"
                  : "bg-white border-[#DCE7F5] text-[#475569] hover:bg-[#FFF0F6]"
              }`}
            >
              {quizHideMode ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Đang ẩn lá để tự ôn</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Chế độ Ẩn lá tự kiểm tra</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                setCollapsedBranches((prev) =>
                  prev.length > 0 ? [] : tree.branches.map((b) => b.id)
                )
              }
              className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${
                dark
                  ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC]"
                  : "bg-white border-[#DCE7F5] text-[#1D4ED8] hover:bg-[#EFF6FF]"
              }`}
            >
              {collapsedBranches.length > 0 ? "Mở tất cả nhánh" : "Thu gọn nhánh"}
            </button>
          </div>
        </div>

        {/* Grade Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {([10, 11, 12] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(g)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                grade === g
                  ? "bg-[#10B981] text-white shadow-sm"
                  : dark
                  ? "bg-[#23211D] border border-[#3E3A33] text-[#CFC9BC]"
                  : "bg-white border border-[#DCE7F5] text-[#475569] hover:bg-[#ECFDF5]"
              }`}
            >
              🌳 Hóa Lớp {g}
            </button>
          ))}
        </div>

        {/* Chapter Pills for Selected Grade */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {gradeTrees.map((ch) => {
            const active = ch.id === tree.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSelectedTreeId(ch.id);
                  setCollapsedBranches([]);
                  setRevealedLeaves([]);
                }}
                className={`px-3.5 py-2 rounded-2xl border text-xs font-extrabold cursor-pointer transition-all ${
                  active
                    ? "bg-[#1E3A8A] border-[#1E3A8A] text-white shadow-xs"
                    : dark
                    ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC] hover:bg-[#343029]"
                    : "bg-white border-[#E4DEC9] text-[#334155] hover:border-[#93C5FD]"
                }`}
              >
                Chương {ch.chapterNum}: {ch.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* INTERACTIVE BOTANICAL TREE MINDMAP CANVAS                         */}
      {/* ================================================================= */}
      <div
        className={`relative rounded-[28px] border-2 p-5 sm:p-8 overflow-x-auto ${cardBg}`}
        style={
          dark
            ? undefined
            : {
                backgroundImage:
                  "radial-gradient(circle, rgba(148,163,184,0.18) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }
        }
      >
        {/* Top Tree Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div className={`text-xs font-bold ${mutedText}`}>
            Bấm vào từng <strong>Nhánh chính</strong> để đóng/mở • Bấm vào từng{" "}
            <strong>Lá kiến thức</strong> để đánh dấu đã ôn (+5 XP)
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            Đã ôn: {reviewedCount}/{allLeafIds.length} lá kiến thức
          </span>
        </div>

        {/* Tree Layout: Root Trunk (Left) === Curved Branches ==> Branch Nodes ==> Leaf Cards (Right) */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-6 lg:gap-0 min-w-0">
          {/* ROOT TRUNK NODE */}
          <div className="lg:w-[240px] shrink-0 flex flex-col items-center lg:items-start">
            <motion.div
              key={tree.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full rounded-[24px] bg-gradient-to-br from-[#059669] via-[#10B981] to-[#14B8A6] text-white p-5 shadow-[0_12px_28px_-8px_rgba(16,185,129,0.5)] border-2 border-emerald-300/60"
            >
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-extrabold mb-2">
                <Sparkles className="w-3 h-3" />
                <span>
                  Lớp {tree.grade} • Chương {tree.chapterNum}
                </span>
              </div>
              <h3 className="font-notebook-display text-xl sm:text-2xl font-extrabold leading-snug">
                {tree.title}
              </h3>
              <p className="text-xs font-semibold text-emerald-50/90 mt-1.5 leading-relaxed">
                {tree.summary}
              </p>
            </motion.div>
          </div>

          {/* BRANCHING CONNECTOR TREE SPINE (Desktop) */}
          <div className="flex-1 flex flex-col gap-5 lg:pl-8 relative">
            {/* Vertical Trunk Spine Line on Desktop */}
            <div
              aria-hidden="true"
              className={`hidden lg:block absolute left-3 top-10 bottom-10 w-[3px] rounded-full ${
                dark ? "bg-emerald-700/60" : "bg-emerald-400/70"
              }`}
            />
            {/* Horizontal stem from Root to Vertical Spine */}
            <div
              aria-hidden="true"
              className={`hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-3 h-[3px] ${
                dark ? "bg-emerald-700/60" : "bg-emerald-400/70"
              }`}
            />

            {tree.branches.map((branch) => {
              const st = BRANCH_STYLES[branch.color];
              const isCollapsed = collapsedBranches.includes(branch.id);

              return (
                <div
                  key={branch.id}
                  className="relative flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-0"
                >
                  {/* Curved horizontal twig from Spine to Main Branch */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute -left-5 top-1/2 -translate-y-1/2 w-5 h-[3px] rounded-r-full ${
                      dark ? "bg-emerald-700/60" : "bg-emerald-400/70"
                    }`}
                  />

                  {/* MAIN BRANCH NODE */}
                  <button
                    type="button"
                    onClick={() => toggleBranch(branch.id)}
                    className={`md:w-[210px] shrink-0 rounded-2xl border-2 px-4 py-3.5 text-left flex items-center justify-between gap-2 cursor-pointer transition-all hover:scale-[1.02] shadow-xs ${
                      dark
                        ? "bg-[#23211D] border-[#4A453D] text-[#F4F1EA]"
                        : `${st.nodeBg} ${st.nodeBorder} ${st.nodeText}`
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${st.dot}`}
                      />
                      <span className="font-notebook-display text-sm sm:text-[15px] font-extrabold leading-snug">
                        {branch.title}
                      </span>
                    </div>
                    {isCollapsed ? (
                      <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 opacity-70" />
                    )}
                  </button>

                  {/* LEAF NODES LIST */}
                  <AnimatePresence initial={false}>
                    {!isCollapsed && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                        className="flex-1 md:pl-7 relative space-y-2.5"
                      >
                        {/* Branch-to-leaves vertical connector */}
                        <div
                          aria-hidden="true"
                          style={{ backgroundColor: st.stroke }}
                          className="hidden md:block absolute left-3 top-5 bottom-5 w-[2.5px] rounded-full opacity-65"
                        />
                        <div
                          aria-hidden="true"
                          style={{ backgroundColor: st.stroke }}
                          className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-3 h-[2.5px] opacity-65"
                        />

                        {branch.leaves.map((leaf) => {
                          const fullId = `${tree.id}-${branch.id}-${leaf.id}`;
                          const isReviewed = reviewedLeaves.includes(fullId);
                          const isHidden =
                            quizHideMode && !revealedLeaves.includes(fullId);

                          return (
                            <button
                              key={leaf.id}
                              type="button"
                              onClick={() => handleLeafClick(fullId)}
                              className={`relative w-full text-left rounded-2xl border-2 px-4 py-3 transition-all cursor-pointer group ${
                                isReviewed
                                  ? dark
                                    ? "bg-emerald-950/30 border-emerald-700/60"
                                    : "bg-[#F3FDF7] border-[#86EFAC]"
                                  : dark
                                  ? "bg-[#23211D] border-[#3E3A33] hover:border-[#64748B]"
                                  : `bg-white ${st.leafBorder} hover:shadow-sm`
                              }`}
                            >
                              {/* Small twig connecting to leaf */}
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: st.stroke }}
                                className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-4 h-[2px] opacity-65"
                              />

                              <div className="flex items-start justify-between gap-2">
                                <div className="space-y-0.5">
                                  <div className="text-xs sm:text-[13.5px] font-extrabold flex items-center gap-1.5">
                                    <span
                                      className={`w-2 h-2 rounded-full ${st.dot}`}
                                    />
                                    <span>{leaf.label}</span>
                                  </div>
                                  {isHidden ? (
                                    <div className="text-xs italic font-bold text-[#EC4899] pt-0.5">
                                      Bấm để lật xem kiến thức tự kiểm tra…
                                    </div>
                                  ) : (
                                    <p
                                      className={`text-xs sm:text-[13px] font-semibold leading-relaxed ${mutedText}`}
                                    >
                                      {leaf.detail}
                                    </p>
                                  )}
                                </div>

                                {isReviewed && (
                                  <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                                    <Check className="w-3 h-3 stroke-[3]" />
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
