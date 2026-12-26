"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";

type ElementGroup = "metal" | "nonmetal" | "noble";

interface ChemElement {
  z: number;
  symbol: string;
  name: string;
  mass: string;
  group: ElementGroup;
  valence: string;
  note: string;
}

const ELEMENTS: ChemElement[] = [
  { z: 1, symbol: "H", name: "Hiđro", mass: "1", group: "nonmetal", valence: "I", note: "Nguyên tố nhẹ nhất, có mặt trong nước (H₂O) và mọi hợp chất hữu cơ." },
  { z: 2, symbol: "He", name: "Heli", mass: "4", group: "noble", valence: "0", note: "Khí hiếm trơ, không cháy, dùng bơm bóng bay và làm lạnh." },
  { z: 6, symbol: "C", name: "Cacbon", mass: "12", group: "nonmetal", valence: "II, IV", note: "Bộ khung của toàn bộ Hóa học hữu cơ (than chì, kim cương, este...)." },
  { z: 7, symbol: "N", name: "Nitơ", mass: "14", group: "nonmetal", valence: "III, V", note: "Chiếm ~78% không khí, tạo nên amoniac (NH₃) và protein." },
  { z: 8, symbol: "O", name: "Oxi", mass: "16", group: "nonmetal", valence: "II", note: "Duy trì sự sống và sự cháy, rất hay dùng bảo toàn nguyên tố O." },
  { z: 9, symbol: "F", name: "Flo", mass: "19", group: "nonmetal", valence: "I", note: "Phi kim mạnh nhất, độ âm điện lớn nhất trong bảng tuần hoàn." },
  { z: 10, symbol: "Ne", name: "Neon", mass: "20", group: "noble", valence: "0", note: "Khí hiếm phát ánh sáng cam-đỏ rực rỡ trong đèn quảng cáo." },
  { z: 11, symbol: "Na", name: "Natri", mass: "23", group: "metal", valence: "I", note: "Kim loại kiềm mềm, tan mạnh trong nước tạo NaOH + H₂↑." },
  { z: 12, symbol: "Mg", name: "Magiê", mass: "24", group: "metal", valence: "II", note: "Kim loại nhẹ, cháy sáng chói, đứng trước H trong dãy hoạt động." },
  { z: 13, symbol: "Al", name: "Nhôm", mass: "27", group: "metal", valence: "III", note: "Kim loại phổ biến nhất vỏ Trái Đất, có lớp oxit Al₂O₃ bảo vệ." },
  { z: 15, symbol: "P", name: "Photpho", mass: "31", group: "nonmetal", valence: "III, V", note: "Thành phần diêm an toàn và phân lân cho cây trồng." },
  { z: 16, symbol: "S", name: "Lưu huỳnh", mass: "32", group: "nonmetal", valence: "II, IV, VI", note: "Chất rắn màu vàng, tạo axit sunfuric (H₂SO₄)." },
  { z: 17, symbol: "Cl", name: "Clo", mass: "35.5", group: "nonmetal", valence: "I", note: "Khí màu vàng lục, khử trùng nước sạch và tạo muối ăn NaCl." },
  { z: 19, symbol: "K", name: "Kali", mass: "39", group: "metal", valence: "I", note: "Kim loại kiềm hoạt động rất mạnh, tạo dung dịch kiềm KOH." },
  { z: 20, symbol: "Ca", name: "Canxi", mass: "40", group: "metal", valence: "II", note: "Tạo xương, răng và đá vôi CaCO₃." },
  { z: 26, symbol: "Fe", name: "Sắt", mass: "56", group: "metal", valence: "II, III", note: "Trọng tâm Hóa vô cơ 12: sắt tác dụng HCl tạo muối Fe(II), với HNO₃ tạo Fe(III)." },
  { z: 29, symbol: "Cu", name: "Đồng", mass: "64", group: "metal", valence: "II", note: "Màu đỏ đặc trưng, dẫn điện tốt, không tan trong HCl loãng." },
  { z: 30, symbol: "Zn", name: "Kẽm", mass: "65", group: "metal", valence: "II", note: "Dùng mạ thép chống gỉ và làm pin." },
  { z: 35, symbol: "Br", name: "Brom", mass: "80", group: "nonmetal", valence: "I", note: "Dung dịch Br₂ màu nâu đỏ dùng nhận biết anken/ankin (mất màu)." },
  { z: 47, symbol: "Ag", name: "Bạc", mass: "108", group: "metal", valence: "I", note: "Tạo kết tủa AgCl trắng và phản ứng tráng gương với anđehit." },
  { z: 56, symbol: "Ba", name: "Bari", mass: "137", group: "metal", valence: "II", note: "Dùng nhận biết gốc SO₄²⁻ qua kết tủa trắng BaSO₄ không tan trong axit." },
];

const GROUP_META: Record<ElementGroup, { label: string; card: string; badge: string }> = {
  metal: {
    label: "Kim loại",
    card: "bg-cyan-50/90 text-cyan-950 ring-cyan-200 hover:ring-cyan-400",
    badge: "bg-cyan-100 text-cyan-900",
  },
  nonmetal: {
    label: "Phi kim",
    card: "bg-emerald-50/90 text-emerald-950 ring-emerald-200 hover:ring-emerald-400",
    badge: "bg-emerald-100 text-emerald-900",
  },
  noble: {
    label: "Khí hiếm",
    card: "bg-teal-50/90 text-teal-950 ring-teal-200 hover:ring-teal-400",
    badge: "bg-teal-100 text-teal-900",
  },
};

export function MiniPeriodicTable() {
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<"all" | ElementGroup>("all");
  const [selected, setSelected] = useState<ChemElement>(ELEMENTS[15]); // Fe default

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ELEMENTS.filter((el) => {
      const matchGroup = groupFilter === "all" || el.group === groupFilter;
      const matchQuery =
        !q ||
        el.symbol.toLowerCase().includes(q) ||
        el.name.toLowerCase().includes(q) ||
        String(el.z) === q;
      return matchGroup && matchQuery;
    });
  }, [query, groupFilter]);

  return (
    <div className="space-y-4">
      {/* Search & Group Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo ký hiệu (Fe, Na...) hoặc tên..."
            className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2 text-xs sm:text-sm outline-none focus:border-[#256fe5]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", label: "Tất cả" },
            { id: "metal", label: "Kim loại" },
            { id: "nonmetal", label: "Phi kim" },
            { id: "noble", label: "Khí hiếm" },
          ].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id as "all" | ElementGroup)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                groupFilter === g.id
                  ? "bg-[#10243f] text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Grid of Elements */}
        <div className="lg:col-span-8 grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
          {filtered.map((el) => {
            const isSelected = selected.z === el.z;
            return (
              <button
                key={el.z}
                type="button"
                onClick={() => setSelected(el)}
                className={`rounded-2xl p-3 text-left ring-1 transition hover:-translate-y-0.5 cursor-pointer ${
                  GROUP_META[el.group].card
                } ${isSelected ? "ring-2 ring-[#10243f] shadow-md" : ""}`}
              >
                <p className="text-[10px] font-bold opacity-70">Z = {el.z}</p>
                <p className="text-xl font-extrabold leading-tight">{el.symbol}</p>
                <p className="truncate text-[11px] font-semibold opacity-90">{el.name}</p>
                <p className="text-[10px] opacity-70">M = {el.mass}</p>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl bg-white p-6 text-center text-sm text-slate-500 ring-1 ring-slate-200">
              Không tìm thấy nguyên tố khớp từ khóa.
            </div>
          )}
        </div>

        {/* Selected Element Detail Card */}
        <div className="lg:col-span-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80 space-y-3 h-fit">
          <div className="flex items-start justify-between">
            <div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  GROUP_META[selected.group].badge
                }`}
              >
                {GROUP_META[selected.group].label}
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-[#10243f]">
                {selected.name}{" "}
                <span className="text-[#256fe5]">({selected.symbol})</span>
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#10B981] text-lg font-extrabold text-white shadow-sm">
              {selected.symbol}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="text-[10px] font-bold text-slate-400">Số hiệu</p>
              <p className="text-sm font-extrabold text-[#10243f]">Z = {selected.z}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="text-[10px] font-bold text-slate-400">Nguyên tử khối</p>
              <p className="text-sm font-extrabold text-[#10243f]">{selected.mass}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="text-[10px] font-bold text-slate-400">Hóa trị</p>
              <p className="text-sm font-extrabold text-[#10243f]">{selected.valence}</p>
            </div>
          </div>

          <p className="rounded-2xl bg-gradient-to-r from-cyan-50/80 to-emerald-50/70 p-3.5 text-xs sm:text-sm leading-relaxed text-[#0D2B38] ring-1 ring-teal-200/70">
            💡 {selected.note}
          </p>
        </div>
      </div>
    </div>
  );
}
