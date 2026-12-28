"use client";

import React, { useMemo, useState } from "react";
import {
  GitCompare,
  LayoutGrid,
  Search,
  Sparkles,
  Table2,
  Thermometer,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  CATEGORY_META,
  Element118,
  ElementCategory,
  ELEMENTS_118,
  getStateAtTemperature,
} from "@/data/periodic-118";
import { ElementInspectorModal } from "./ElementInspectorModal";

interface FullPeriodicTableProps {
  dark?: boolean;
  onGainXp?: (amount: number) => void;
}

export function FullPeriodicTable({
  dark = false,
  onGainXp,
}: FullPeriodicTableProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ElementCategory | "all"
  >("all");
  const [tempC, setTempC] = useState(25);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [inspected, setInspected] = useState<Element118 | null>(null);
  const [mobileView, setMobileView] = useState<"cards" | "grid">("cards");
  const [mobilePeriod, setMobilePeriod] = useState<number | "all">("all");
  const [mobileTempOpen, setMobileTempOpen] = useState(false);

  // Compare 2 elements feature
  const [comparePair, setComparePair] = useState<Element118[]>([]);

  // Interactive Periodic Table Quiz Mode
  const [quizTarget, setQuizTarget] = useState<Element118 | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizMsg, setQuizMsg] = useState<string | null>(null);

  const speakIupac = (text: string, slow = false) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = slow ? 0.7 : 0.98;
    window.speechSynthesis.speak(u);
  };

  const startQuizRound = () => {
    const pool = ELEMENTS_118.slice(0, 36); // First 36 high-school core elements
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setQuizTarget(pick);
    setQuizMsg(null);
    if (autoSpeak) speakIupac(pick.name);
  };

  const handleTileClick = (el: Element118) => {
    if (autoSpeak) speakIupac(el.name);

    if (quizTarget) {
      if (el.z === quizTarget.z) {
        setQuizScore((s) => s + 1);
        setQuizMsg(`🎉 Chính xác! Đó là ${el.name} (${el.symbol}, Z = ${el.z})! +10 XP`);
        if (onGainXp) onGainXp(10);
        window.setTimeout(() => startQuizRound(), 1300);
      } else {
        setQuizMsg(
          `Chưa đúng rồi! Em vừa bấm ${el.name} (${el.symbol}). Gợi ý: Chu kỳ ${quizTarget.period}, Nhóm ${quizTarget.group}!`
        );
      }
      return;
    }

    setInspected(el);
  };

  const handleAddCompare = (el: Element118) => {
    setComparePair((prev) => {
      if (prev.some((x) => x.z === el.z)) return prev;
      if (prev.length >= 2) return [prev[1], el];
      return [...prev, el];
    });
    setInspected(null);
  };

  const matchesFilter = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (el: Element118) => {
      if (selectedCategory !== "all" && el.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.z) === q
      );
    };
  }, [query, selectedCategory]);

  const mobileFilteredElements = useMemo(() => {
    return ELEMENTS_118.filter((el) => {
      if (!matchesFilter(el)) return false;
      if (mobilePeriod !== "all" && el.period !== mobilePeriod) return false;
      return true;
    });
  }, [matchesFilter, mobilePeriod]);

  const cardBg = dark
    ? "bg-[#111A2E] border-2 border-[#243659] text-[#F1F5F9] shadow-[0_4px_0_rgba(0,0,0,0.35)]"
    : "bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[#201F1B] shadow-[0_4px_0_rgba(32,31,27,0.08)]";

  return (
    <div className="space-y-4 md:space-y-5 font-notebook-body">
      {/* MOBILE-ONLY COMPACT CHUNKY NOTEBOOK HEADER & CONTROLS (< md) */}
      <div className={`md:hidden rounded-[26px] p-4 space-y-3.5 ${cardBg}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-notebook-display text-[20px] font-extrabold leading-tight truncate">
              ⚛️ Bảng Tuần Hoàn
            </h2>
            <p className="text-[12.5px] font-bold opacity-75 truncate">
              118 nguyên tố • Chạm xem 3D &amp; phát âm
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoSpeak((v) => !v)}
              aria-label="Bật tắt phát âm"
              className={`p-2 rounded-xl border cursor-pointer ${
                autoSpeak
                  ? "bg-[#EFF6FF] border-[#93C5FD] text-[#1D4ED8]"
                  : "bg-slate-100 border-slate-300 text-slate-500"
              }`}
            >
              {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileTempOpen((v) => !v)}
              aria-label="Chỉnh nhiệt độ mô phỏng"
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border text-[11px] font-extrabold cursor-pointer ${
                mobileTempOpen || tempC !== 25
                  ? "bg-rose-50 border-rose-300 text-rose-600"
                  : dark
                  ? "bg-[#23211D] border-[#3E3A33] text-[#CFC9BC]"
                  : "bg-slate-50 border-slate-200 text-slate-600"
              }`}
            >
              <Thermometer className="w-3.5 h-3.5" />
              <span>{tempC}°C</span>
            </button>
            <button
              type="button"
              onClick={() => (quizTarget ? setQuizTarget(null) : startQuizRound())}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                quizTarget
                  ? "bg-rose-500 text-white"
                  : "bg-[#2563EB] text-white shadow-xs"
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>{quizTarget ? "Thoát" : "Đố vui"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Search + Mode Switcher */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm Fe, Iron hoặc Z=26..."
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs font-semibold focus:outline-none focus:border-[#2563EB] ${
                dark
                  ? "bg-[#23211D] border-[#3E3A33] text-white"
                  : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]"
              }`}
            />
          </div>

          <div
            className={`inline-flex p-0.5 rounded-xl border shrink-0 ${
              dark ? "bg-[#23211D] border-[#3E3A33]" : "bg-[#F1F5F9] border-[#E2E8F0]"
            }`}
          >
            <button
              type="button"
              onClick={() => setMobileView("cards")}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                mobileView === "cards"
                  ? "bg-white text-[#1D4ED8] shadow-xs"
                  : "text-[#64748B]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Thẻ</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView("grid")}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                mobileView === "grid"
                  ? "bg-white text-[#1D4ED8] shadow-xs"
                  : "text-[#64748B]"
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>18 cột</span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Temperature Slider */}
        {mobileTempOpen && (
          <div
            className={`rounded-xl border px-3 py-2.5 space-y-2 ${
              dark ? "bg-[#23211D] border-[#3E3A33]" : "bg-[#F8FBFF] border-[#DCE7F5]"
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-extrabold">
              <span>Nhiệt độ mô phỏng: {tempC} °C</span>
              <div className="flex items-center gap-1">
                {[
                  { label: "25°C", val: 25 },
                  { label: "1000°C", val: 1000 },
                  { label: "3500°C", val: 3500 },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setTempC(p.val)}
                    className="px-2 py-0.5 rounded-md bg-white border border-[#CBD5E1] text-[#334155] text-[10px] font-extrabold cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min={-273}
              max={6000}
              step={10}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full accent-[#2563EB] cursor-pointer"
            />
          </div>
        )}

        {/* Mobile Period Quick Filter (for Card mode) */}
        {mobileView === "cards" && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setMobilePeriod("all")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 cursor-pointer ${
                mobilePeriod === "all"
                  ? "bg-[#2563EB] text-white"
                  : dark
                  ? "bg-[#23211D] text-[#CFC9BC]"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Mọi chu kỳ
            </button>
            {[1, 2, 3, 4, 5, 6, 7].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setMobilePeriod(mobilePeriod === p ? "all" : p)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 cursor-pointer ${
                  mobilePeriod === p
                    ? "bg-[#2563EB] text-white"
                    : dark
                    ? "bg-[#23211D] text-[#CFC9BC]"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                CK {p}
              </button>
            ))}
          </div>
        )}

        {/* Mobile Horizontal Scrollable Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#0F172A] text-white"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            Tất cả 118
          </button>
          {(Object.keys(CATEGORY_META) as ElementCategory[]).map((cat) => {
            const m = CATEGORY_META[cat];
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(active ? "all" : cat)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-extrabold shrink-0 cursor-pointer ${
                  active
                    ? `${m.bg} ${m.border} ${m.text} ring-2 ring-[#2563EB]/40`
                    : `${m.bg} ${m.border} ${m.text} opacity-85`
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${m.badge}`} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP HEADER & CONTROLS CARD (md+ UNCHANGED) */}
      <div className={`hidden md:block rounded-[24px] border-2 p-5 sm:p-6 space-y-4 shadow-xs ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Đầy đủ 118 nguyên tố chuẩn IUPAC (GDPT 2018)</span>
            </span>
            <h2 className="font-notebook-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              Bảng Tuần Hoàn Tương Tác 3D
            </h2>
            <p className="text-xs sm:text-sm font-semibold opacity-75 mt-0.5">
              Bấm vào bất kỳ nguyên tố nào để nghe phát âm IUPAC chuẩn, phóng to xem chuyển động Electron quanh hạt nhân & mô hình Phân tử 3D!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoSpeak((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${
                autoSpeak
                  ? "bg-[#EFF6FF] border-[#93C5FD] text-[#1D4ED8]"
                  : "bg-slate-100 border-slate-300 text-slate-500"
              }`}
            >
              {autoSpeak ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span>{autoSpeak ? "Tự phát âm: BẬT" : "Tự phát âm: TẮT"}</span>
            </button>

            <button
              type="button"
              onClick={() => (quizTarget ? setQuizTarget(null) : startQuizRound())}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                quizTarget
                  ? "bg-rose-500 text-white hover:bg-rose-600"
                  : "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-xs"
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>
                {quizTarget ? "Thoát Đố vui" : "Đố vui tìm nguyên tố"}
              </span>
            </button>
          </div>
        </div>

        {/* Search + Interactive Temperature Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên IUPAC (Iron), ký hiệu (Fe) hoặc Z (26)..."
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#2563EB] ${
                dark
                  ? "bg-[#23211D] border-[#3E3A33] text-white"
                  : "bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]"
              }`}
            />
          </div>

          <div
            className={`lg:col-span-7 rounded-xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 ${
              dark
                ? "bg-[#23211D] border-[#3E3A33]"
                : "bg-[#F8FBFF] border-[#DCE7F5]"
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <Thermometer className="w-4 h-4 text-rose-500" />
              <span>Nhiệt độ mô phỏng:</span>
              <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 font-mono">
                {tempC} °C
              </span>
            </div>
            <input
              type="range"
              min={-273}
              max={6000}
              step={10}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="flex-1 min-w-[140px] accent-[#2563EB] cursor-pointer"
            />
            <div className="flex items-center gap-1">
              {[
                { label: "Phòng", val: 25 },
                { label: "1000°C", val: 1000 },
                { label: "3500°C", val: 3500 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setTempC(p.val)}
                  className="px-2 py-1 rounded-lg bg-white border border-[#CBD5E1] text-[#334155] text-[10px] font-extrabold hover:bg-[#EFF6FF] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#0F172A] text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Tất cả 118
          </button>
          {(Object.keys(CATEGORY_META) as ElementCategory[]).map((cat) => {
            const m = CATEGORY_META[cat];
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(active ? "all" : cat)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-extrabold cursor-pointer transition-all ${
                  active
                    ? `${m.bg} ${m.border} ${m.text} ring-2 ring-[#2563EB]/40`
                    : `${m.bg} ${m.border} ${m.text} opacity-85 hover:opacity-100`
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${m.badge}`} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Quiz Mode Banner */}
      {quizTarget && (
        <div className="rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-md">
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-blue-100">
              🎯 Đố vui Bảng tuần hoàn • Điểm hiện tại: {quizScore}
            </div>
            <div className="text-base sm:text-lg font-extrabold">
              Hãy bấm vào ô của nguyên tố:{" "}
              <span className="underline decoration-amber-300">
                {quizTarget.name}
              </span>{" "}
              (Z = {quizTarget.z}, {CATEGORY_META[quizTarget.category].label})
            </div>
            {quizMsg && (
              <div className="text-xs font-bold text-amber-200">{quizMsg}</div>
            )}
          </div>
          <button
            type="button"
            onClick={() => speakIupac(quizTarget.name)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#1D4ED8] text-xs font-extrabold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Nghe lại phát âm</span>
          </button>
        </div>
      )}

      {/* Side-by-Side 2-Element Comparison Card */}
      {comparePair.length > 0 && (
        <div className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 ${cardBg}`}>
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1D4ED8]">
              <GitCompare className="w-4 h-4" />
              <span>So sánh nhanh 2 nguyên tố ({comparePair.length}/2)</span>
            </div>
            <button
              type="button"
              onClick={() => setComparePair([])}
              className="text-xs font-bold text-rose-600 hover:underline cursor-pointer inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Xóa so sánh</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {comparePair.map((el) => (
              <div
                key={el.z}
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${CATEGORY_META[el.category].bg} ${CATEGORY_META[el.category].border}`}
              >
                <div>
                  <div className="text-base font-extrabold text-[#0F172A]">
                    {el.symbol} — {el.name} (Z={el.z})
                  </div>
                  <div className="text-xs font-semibold text-[#475569]">
                    Khối lượng: {el.mass} • Độ âm điện:{" "}
                    {el.electronegativity ?? "—"} • Lớp e: [{el.shells.join(",")}]
                  </div>
                  <div className="text-xs font-mono font-bold text-[#1E293B] mt-0.5">
                    {el.config}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakIupac(el.name)}
                  className="p-2 rounded-lg bg-white/90 text-[#1D4ED8] cursor-pointer shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE-ONLY TOUCH-FRIENDLY CARD GRID (when mobileView === "cards") */}
      {mobileView === "cards" && (
        <div className="md:hidden space-y-2.5">
          <div className="flex items-center justify-between px-1 text-[11px] font-bold opacity-75">
            <span>Hiển thị {mobileFilteredElements.length} nguyên tố</span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-600" /> Rắn
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" /> Lỏng
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Khí
              </span>
            </span>
          </div>

          {mobileFilteredElements.length === 0 ? (
            <div className={`rounded-2xl border p-8 text-center text-xs font-bold opacity-75 ${cardBg}`}>
              Không tìm thấy nguyên tố phù hợp. Thử xóa bộ lọc nhé!
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {mobileFilteredElements.map((el) => {
                const meta = CATEGORY_META[el.category];
                const stateNow = getStateAtTemperature(el, tempC);
                const stateDot =
                  stateNow === "Khí"
                    ? "bg-rose-500"
                    : stateNow === "Lỏng"
                    ? "bg-sky-500"
                    : stateNow === "Rắn"
                    ? "bg-slate-600"
                    : "bg-slate-300";

                return (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => handleTileClick(el)}
                    className={`rounded-2xl border-2 p-2.5 text-left shadow-[0_3px_0_rgba(32,31,27,0.07)] active:translate-y-0.5 transition-all cursor-pointer ${meta.bg} ${meta.border}`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-extrabold text-[#475569]">
                      <span>{el.z}</span>
                      <span className={`w-2 h-2 rounded-full ${stateDot}`} />
                    </div>
                    <div
                      className={`font-notebook-display text-[22px] font-extrabold leading-tight mt-0.5 ${meta.text}`}
                    >
                      {el.symbol}
                    </div>
                    <div className="text-[12px] font-extrabold text-[#1E293B] truncate mt-0.5">
                      {el.name}
                    </div>
                    <div className="text-[10.5px] font-bold text-[#64748B] mt-0.5">
                      {el.mass} • CK {el.period}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Mobile Swipe Hint for 18-column Periodic Table (only when mobileView === "grid") */}
      {mobileView === "grid" && (
        <div className="md:hidden flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#EFF6FF] dark:bg-sky-950/40 border border-[#BFDBFE] dark:border-sky-800/60 text-[11px] font-bold text-[#1D4ED8] dark:text-sky-300">
          <span>👆 Vuốt ngang để xem đủ 18 nhóm • Chạm nguyên tố để phóng to 3D</span>
        </div>
      )}

      {/* FULL 18-COLUMN PERIODIC TABLE GRID (118 ELEMENTS — always visible on md+, toggled on mobile) */}
      <div
        className={`${
          mobileView === "grid" ? "block" : "hidden md:block"
        } rounded-[24px] border-2 p-3 sm:p-5 overflow-x-auto shadow-xs ${cardBg}`}
      >
        <div
          className="grid gap-1 sm:gap-1.5 min-w-[960px]"
          style={{
            gridTemplateColumns: "repeat(18, minmax(0, 1fr))",
          }}
        >
          {/* Main 118 Element Tiles */}
          {ELEMENTS_118.map((el) => {
            const meta = CATEGORY_META[el.category];
            const visible = matchesFilter(el);
            const stateNow = getStateAtTemperature(el, tempC);
            const stateDot =
              stateNow === "Khí"
                ? "bg-rose-500"
                : stateNow === "Lỏng"
                ? "bg-sky-500"
                : stateNow === "Rắn"
                ? "bg-slate-600"
                : "bg-slate-300";

            return (
              <button
                key={el.z}
                type="button"
                onClick={() => handleTileClick(el)}
                style={{
                  gridRow: el.gridRow,
                  gridColumn: el.gridCol,
                }}
                title={`${el.z}. ${el.name} (${el.symbol}) — ${el.mass} amu • ${stateNow}`}
                className={`group relative rounded-lg sm:rounded-xl border p-1 sm:p-1.5 text-left transition-all duration-150 cursor-pointer select-none ${
                  meta.bg
                } ${meta.border} ${
                  visible
                    ? "opacity-100 hover:scale-110 hover:z-20 hover:shadow-lg"
                    : "opacity-20 hover:opacity-60"
                }`}
              >
                <div className="flex items-center justify-between text-[8.5px] sm:text-[9.5px] font-extrabold text-[#475569] leading-none">
                  <span>{el.z}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${stateDot}`}
                    title={`Trạng thái ở ${tempC}°C: ${stateNow}`}
                  />
                </div>
                <div
                  className={`font-notebook-display text-sm sm:text-base font-extrabold leading-tight mt-0.5 ${meta.text}`}
                >
                  {el.symbol}
                </div>
                <div className="text-[7.5px] sm:text-[8.5px] font-bold text-[#334155] truncate leading-tight">
                  {el.name}
                </div>
              </button>
            );
          })}

          {/* Lanthanides & Actinides Row Labels */}
          <div
            style={{ gridRow: 9, gridColumn: "1 / span 3" }}
            className="flex items-center justify-end pr-2 text-[10px] font-extrabold text-[#9D174D]"
          >
            57–71 Lanthanide →
          </div>
          <div
            style={{ gridRow: 10, gridColumn: "1 / span 3" }}
            className="flex items-center justify-end pr-2 text-[10px] font-extrabold text-[#881337]"
          >
            89–103 Actinide →
          </div>
        </div>

        {/* Legend for State Dots */}
        <div className="flex flex-wrap items-center justify-end gap-4 mt-4 pt-3 border-t border-dashed border-[#DCE7F5] text-[11px] font-bold opacity-80">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-600" /> Rắn (Solid)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-500" /> Lỏng (Liquid)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" /> Khí (Gas)
          </span>
        </div>
      </div>

      {/* Zoomed Element Inspector Modal */}
      <ElementInspectorModal
        element={inspected}
        tempC={tempC}
        onClose={() => setInspected(null)}
        onSpeak={speakIupac}
        onAddCompare={handleAddCompare}
        onGainXp={onGainXp}
      />
    </div>
  );
}
