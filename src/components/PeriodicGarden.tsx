"use client";

import React, { useMemo, useState } from "react";
import { Search, Sparkles, Atom, X } from "lucide-react";
import { CATEGORY_LABELS, ELEMENTS } from "@/data/elements";
import { ChemicalElement, ElementCategory } from "@/lib/types";

interface PeriodicGardenProps {
  compact?: boolean;
}

export function PeriodicGarden({ compact = false }: PeriodicGardenProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | "all">("all");
  const [selectedElement, setSelectedElement] = useState<ChemicalElement>(ELEMENTS[5]); // Carbon default

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ELEMENTS.filter((el) => {
      const matchesCat =
        selectedCategory === "all" || el.category === selectedCategory;
      const matchesQuery =
        !q ||
        el.symbol.toLowerCase().includes(q) ||
        el.nameVi.toLowerCase().includes(q) ||
        el.nameEn.toLowerCase().includes(q) ||
        String(el.number) === q;
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  const displayed = compact ? filtered.slice(0, 18) : filtered;
  const catMeta = CATEGORY_LABELS[selectedElement.category];

  return (
    <div className="space-y-6">
      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#B8AEC9] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên, ký hiệu (H, C, Au) hoặc số hiệu..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-[#15101D] border border-[#DCC8FF]/20 text-sm text-[#F5EFE2] placeholder:text-[#B8AEC9]/60 focus:outline-none focus:border-[#B49AE8]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#B8AEC9] hover:text-[#F5EFE2]"
              aria-label="Xóa tìm kiếm"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#B49AE8] text-[#09070D] font-semibold"
                : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15 hover:border-[#B49AE8]/40"
            }`}
          >
            Tất cả
          </button>
          {(
            [
              "nonmetal",
              "alkali-metal",
              "alkaline-earth",
              "transition-metal",
              "halogen",
              "noble-gas",
              "metalloid",
            ] as ElementCategory[]
          ).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#D8466E] text-[#F5EFE2] font-medium"
                  : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15 hover:border-[#DCC8FF]/35"
              }`}
            >
              {CATEGORY_LABELS[cat].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Element Tiles + Detailed Botanical Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 xl:col-span-8">
          {displayed.length === 0 ? (
            <div className="floral-card rounded-2xl p-10 text-center text-[#B8AEC9]">
              Không tìm thấy nguyên tố phù hợp với từ khóa &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
              {displayed.map((el) => {
                const meta = CATEGORY_LABELS[el.category];
                const isSelected = selectedElement.number === el.number;
                return (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    style={{
                      backgroundColor: isSelected ? "rgba(180, 154, 232, 0.22)" : meta.bg,
                      borderColor: isSelected ? "#FFC48C" : "rgba(220, 200, 255, 0.16)",
                    }}
                    className={`group text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${
                      isSelected ? "ring-1 ring-[#FFC48C]/60" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-[#B8AEC9]">
                      <span>{el.number}</span>
                      <span className="opacity-75">C{el.period}</span>
                    </div>
                    <div
                      className="font-editorial text-2xl sm:text-3xl font-semibold mt-0.5 leading-none"
                      style={{ color: meta.color }}
                    >
                      {el.symbol}
                    </div>
                    <div className="text-[11px] text-[#F5EFE2]/90 truncate mt-1.5">
                      {el.nameEn}
                    </div>
                    <div className="text-[10px] text-[#B8AEC9]/80">
                      {el.atomicMass}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Element Scientific Detail Card */}
        <div className="lg:col-span-5 xl:col-span-4 floral-card rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span
                className="inline-block text-[11px] px-2.5 py-1 rounded-full mb-2"
                style={{ backgroundColor: catMeta.bg, color: catMeta.color }}
              >
                {catMeta.label}
              </span>
              <h3 className="font-editorial text-3xl text-[#F5EFE2]">
                {selectedElement.nameVi}
              </h3>
              <p className="text-xs text-[#B8AEC9] mt-0.5">
                Chu kỳ {selectedElement.period} • Nhóm {selectedElement.group} • Trạng thái:{" "}
                {selectedElement.stateAtRoom}
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-[#0E0B13] border border-[#DCC8FF]/25 flex flex-col items-center justify-center shrink-0">
              <span className="text-[10px] text-[#B8AEC9]">
                {selectedElement.number}
              </span>
              <span
                className="font-editorial text-3xl font-semibold leading-none"
                style={{ color: catMeta.color }}
              >
                {selectedElement.symbol}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#0E0B13]/80 border border-[#DCC8FF]/10">
              <span className="text-[#B8AEC9] block">Nguyên tử khối</span>
              <span className="text-[#F5EFE2] font-medium text-sm">
                {selectedElement.atomicMass} amu
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#0E0B13]/80 border border-[#DCC8FF]/10">
              <span className="text-[#B8AEC9] block">Cấu hình electron</span>
              <span className="text-[#DCC8FF] font-medium text-sm">
                {selectedElement.electronConfig}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#FFC48C] flex items-center gap-1.5">
              <Atom className="w-3.5 h-3.5" />
              Tính chất nổi bật
            </h4>
            <ul className="space-y-1.5 text-sm text-[#F5EFE2]/85">
              {selectedElement.properties.map((p, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-[#B49AE8]">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#FF9FC5]">
              Ứng dụng thực tiễn
            </h4>
            <ul className="space-y-1.5 text-sm text-[#F5EFE2]/85">
              {selectedElement.applications.map((a, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-[#D8466E]">•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-[#4E2860]/25 border border-[#B49AE8]/25 text-xs text-[#F5EFE2]/90 leading-relaxed">
            <span className="inline-flex items-center gap-1 text-[#FFC48C] font-medium mr-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Điều thú vị:
            </span>
            {selectedElement.funFact}
          </div>
        </div>
      </div>
    </div>
  );
}
