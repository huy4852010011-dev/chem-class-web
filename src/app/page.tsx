"use client";

import React from "react";
import { PastelChemistryHero } from "@/components/PastelChemistryHero";
import { AboutThayHuy } from "@/components/AboutThayHuy";

export default function HomePage() {
  return (
    <div className="bg-[#F1FAFC] text-[#0D2B38]">
      {/* Section 1: Pastel Sky & Mascots Hero */}
      <PastelChemistryHero />

      {/* Section 2: About Thầy Huy + Confetti & Hearts */}
      <AboutThayHuy />
    </div>
  );
}
