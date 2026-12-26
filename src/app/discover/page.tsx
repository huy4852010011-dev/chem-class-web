"use client";

import React, { useState } from "react";
import { Atom, Scale, Sparkles } from "lucide-react";
import { PeriodicGarden } from "@/components/PeriodicGarden";
import { MolecularViewer3D } from "@/components/MolecularViewer3D";
import { EquationBalancer } from "@/components/EquationBalancer";

type TabId = "periodic" | "molecules" | "balancer";

export default function DiscoverPage() {
  const [tab, setTab] = useState<TabId>("periodic");

  return (
    <div className="min-h-screen bg-[#0E0B13] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs tracking-[0.28em] uppercase text-[#FFC48C]">
            Công cụ Khoa học Tương tác
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#F5EFE2]">
            Khu Vườn Khám Phá Hóa Học
          </h1>
          <p className="text-sm sm:text-base text-[#B8AEC9] leading-relaxed">
            Tra cứu Vườn Tuần Hoàn, xoay mô hình phân tử 3D và cân bằng phương
            trình hóa học kèm giải thích định luật bảo toàn nguyên tử.
          </p>
        </div>

        {/* Tool Tabs */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setTab("periodic")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all cursor-pointer ${
              tab === "periodic"
                ? "bg-[#B49AE8] text-[#09070D] font-semibold"
                : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15 hover:text-[#F5EFE2]"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Vườn Tuần Hoàn</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("molecules")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all cursor-pointer ${
              tab === "molecules"
                ? "bg-[#D8466E] text-[#F5EFE2] font-medium"
                : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15 hover:text-[#F5EFE2]"
            }`}
          >
            <Atom className="w-4 h-4" />
            <span>Mô hình Phân tử 3D</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("balancer")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all cursor-pointer ${
              tab === "balancer"
                ? "bg-[#F0A060] text-[#09070D] font-semibold"
                : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15 hover:text-[#F5EFE2]"
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Cân bằng Phương trình</span>
          </button>
        </div>

        {/* Active Tool */}
        <div>
          {tab === "periodic" && <PeriodicGarden />}
          {tab === "molecules" && <MolecularViewer3D />}
          {tab === "balancer" && <EquationBalancer />}
        </div>
      </div>
    </div>
  );
}
