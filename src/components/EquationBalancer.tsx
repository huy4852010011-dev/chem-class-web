"use client";

import React, { useState } from "react";
import { Scale, CheckCircle2, AlertCircle } from "lucide-react";
import { balanceChemicalEquation, BalanceResult } from "@/lib/chemistry";

const PRESETS = [
  "Fe + O2 -> Fe3O4",
  "Al + HCl -> AlCl3 + H2",
  "Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O",
  "C2H5OH + O2 -> CO2 + H2O",
  "KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O",
];

export function EquationBalancer() {
  const [input, setInput] = useState("Fe + O2 -> Fe3O4");
  const [result, setResult] = useState<BalanceResult>(() =>
    balanceChemicalEquation("Fe + O2 -> Fe3O4")
  );

  const handleBalance = (eq: string) => {
    setInput(eq);
    setResult(balanceChemicalEquation(eq));
  };

  return (
    <div className="floral-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="space-y-2">
        <span className="text-xs uppercase tracking-[0.22em] text-[#FFC48C] inline-flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5" />
          Công cụ Cân bằng Phương trình Hóa học
        </span>
        <h3 className="font-editorial text-3xl text-[#F5EFE2]">
          Bảo toàn Nguyên tử & Giải thích từng bước
        </h3>
        <p className="text-sm text-[#B8AEC9]">
          Nhập phương trình chưa cân bằng (dùng <code className="text-[#DCC8FF]">-&gt;</code> hoặc{" "}
          <code className="text-[#DCC8FF]">=</code>). Hệ thống tự động kiểm tra tính hợp lệ và
          tìm bộ hệ số nguyên dương tối giản.
        </p>
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setResult(balanceChemicalEquation(input));
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ví dụ: Fe + O2 -> Fe3O4"
          className="flex-1 px-5 py-3.5 rounded-2xl bg-[#09070D] border border-[#DCC8FF]/25 text-[#F5EFE2] text-base focus:outline-none focus:border-[#B49AE8]"
        />
        <button
          type="submit"
          className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#7656C8] to-[#D8466E] text-[#F5EFE2] font-medium text-sm hover:brightness-110 transition-all cursor-pointer"
        >
          Cân bằng ngay
        </button>
      </form>

      {/* Preset examples */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => handleBalance(p)}
            className="px-3 py-1.5 rounded-full bg-[#0E0B13] border border-[#DCC8FF]/15 text-xs text-[#B8AEC9] hover:text-[#DCC8FF] hover:border-[#B49AE8]/40 transition-colors cursor-pointer"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Output */}
      {result.ok ? (
        <div className="space-y-5 pt-2">
          <div className="p-5 rounded-2xl bg-[#09070D] border border-emerald-400/35 space-y-2">
            <div className="flex items-center gap-2 text-xs text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              <span>Phương trình đã cân bằng</span>
            </div>
            <div className="font-editorial text-2xl sm:text-3xl text-[#F5EFE2] chem-formula tracking-wide">
              {result.balanced}
            </div>
          </div>

          {/* Atom conservation table */}
          {result.atomAudit && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {result.atomAudit.map((a) => (
                <div
                  key={a.element}
                  className="p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/12 text-center"
                >
                  <div className="text-xs text-[#B8AEC9]">Nguyên tố {a.element}</div>
                  <div className="text-sm font-semibold text-[#FFC48C] mt-1">
                    {a.left} = {a.right}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step-by-step explanation */}
          {result.steps && (
            <div className="p-5 rounded-2xl bg-[#15101D] border border-[#DCC8FF]/12 space-y-2">
              <h4 className="text-xs uppercase tracking-[0.18em] text-[#DCC8FF]">
                Giải thích từng bước
              </h4>
              <ul className="space-y-2 text-sm text-[#B8AEC9]">
                {result.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-[#D8466E]/15 border border-[#D8466E]/45 text-sm text-[#FF9FC5] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{result.error}</span>
        </div>
      )}
    </div>
  );
}
