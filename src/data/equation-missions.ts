export interface EquationDrillItem {
  id: string;
  promptVi: string;
  condition?: string;
  answer: string; // canonical form using -> and ASCII formulas
  displayAnswer: string; // pretty subscripts
  hint: string;
  explanation: string;
}

export interface EquationLessonMission {
  id: string;
  grade: 10 | 11 | 12;
  chapterTitle: string;
  lessonTitle: string;
  xpReward: number;
  equations: EquationDrillItem[];
}

export const EQUATION_MISSIONS: EquationLessonMission[] = [
  // ===================== LỚP 10 =====================
  {
    id: "eq-10-c4-b1",
    grade: 10,
    chapterTitle: "Chương 4: Phản ứng Oxi hóa – Khử",
    lessonTitle: "Nhiệm vụ 1: Oxi hóa – Khử cơ bản",
    xpReward: 25,
    equations: [
      {
        id: "e10-1",
        promptVi: "Cho đinh sắt (Fe) vào dung dịch đồng(II) sulfate (CuSO₄):",
        answer: "Fe + CuSO4 -> FeSO4 + Cu",
        displayAnswer: "Fe + CuSO₄ → FeSO₄ + Cu",
        hint: "Fe mạnh hơn Cu nên đẩy Cu ra khỏi dung dịch muối, tạo FeSO₄ và Cu màu đỏ.",
        explanation: "Fe nhường 2e lên Fe²⁺, ion Cu²⁺ nhận 2e tạo kim loại Cu bám ngoài đinh sắt.",
      },
      {
        id: "e10-2",
        promptVi: "Magnesium (Mg) tác dụng với dung dịch HCl loãng giải phóng khí H₂:",
        answer: "Mg + 2HCl -> MgCl2 + H2",
        displayAnswer: "Mg + 2HCl → MgCl₂ + H₂↑",
        hint: "Mg hóa trị II nên tạo MgCl₂, nhớ cân bằng hệ số 2 trước HCl.",
        explanation: "Mg + 2H⁺ → Mg²⁺ + H₂↑ (phản ứng oxi hóa – khử kèm sủi bọt khí không màu).",
      },
      {
        id: "e10-3",
        promptVi: "Đốt cháy dây sắt (Fe) trong bình chứa khí Chlorine (Cl₂) dư:",
        condition: "t°",
        answer: "2Fe + 3Cl2 -> 2FeCl3",
        displayAnswer: "2Fe + 3Cl₂ —(t°)→ 2FeCl₃",
        hint: "Cl₂ có tính oxi hóa rất mạnh, đưa Fe lên số oxi hóa cao nhất +3 (FeCl₃).",
        explanation: "Hệ số thăng bằng e: 2Fe (nhường 6e) và 3Cl₂ (nhận 6e) → 2FeCl₃ (khói màu nâu đỏ).",
      },
    ],
  },
  {
    id: "eq-10-c4-b2",
    grade: 10,
    chapterTitle: "Chương 4: Phản ứng Oxi hóa – Khử",
    lessonTitle: "Nhiệm vụ 2: Thăng bằng Electron nâng cao",
    xpReward: 30,
    equations: [
      {
        id: "e10-4",
        promptVi: "Đồng (Cu) tác dụng với dung dịch HNO₃ đặc tạo khí NO₂ màu nâu đỏ:",
        answer: "Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O",
        displayAnswer: "Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O",
        hint: "Cu nhường 2e, N⁺⁵ nhận 1e xuống N⁺⁴ (NO₂) ⇒ hệ số 2 trước NO₂, 4 trước HNO₃.",
        explanation: "Dung dịch chuyển sang màu xanh lam (Cu²⁺) kèm khí NO₂ màu nâu đỏ.",
      },
      {
        id: "e10-5",
        promptVi: "Điều chế khí Cl₂ trong phòng thí nghiệm từ MnO₂ và HCl đặc đun nóng:",
        condition: "t°",
        answer: "MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O",
        displayAnswer: "MnO₂ + 4HCl(đặc) —(t°)→ MnCl₂ + Cl₂↑ + 2H₂O",
        hint: "Mn⁺⁴ nhận 2e xuống Mn⁺², 2Cl⁻ nhường 2e tạo Cl₂; cộng thêm 2HCl tạo muối MnCl₂.",
        explanation: "Tổng cần 4 phân tử HCl (2 làm chất khử, 2 làm môi trường tạo muối).",
      },
    ],
  },
  {
    id: "eq-10-c7-b1",
    grade: 10,
    chapterTitle: "Chương 7: Nhóm Halogen",
    lessonTitle: "Nhiệm vụ 3: Nước Javel & Nhận biết Halide",
    xpReward: 25,
    equations: [
      {
        id: "e10-6",
        promptVi: "Điều chế nước Javel bằng cách sục khí Cl₂ vào dung dịch NaOH ở nhiệt độ thường:",
        answer: "Cl2 + 2NaOH -> NaCl + NaClO + H2O",
        displayAnswer: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O",
        hint: "Cl₂ tự oxi hóa – khử tạo hỗn hợp 2 muối NaCl và NaClO (nước Javel).",
        explanation: "NaClO có tính oxi hóa mạnh giúp tẩy trắng và sát trùng hiệu quả.",
      },
      {
        id: "e10-7",
        promptVi: "Nhận biết ion Cl⁻ bằng dung dịch AgNO₃ tạo kết tủa trắng:",
        answer: "AgNO3 + NaCl -> AgCl + NaNO3",
        displayAnswer: "AgNO₃ + NaCl → AgCl↓ (trắng) + NaNO₃",
        hint: "Phản ứng trao đổi ion tạo kết tủa trắng AgCl không tan trong HNO₃.",
        explanation: "Ag⁺ + Cl⁻ → AgCl↓ trắng.",
      },
    ],
  },

  // ===================== LỚP 11 =====================
  {
    id: "eq-11-c2-b1",
    grade: 11,
    chapterTitle: "Chương 2: Nitrogen & Sulfur",
    lessonTitle: "Nhiệm vụ 1: Tổng hợp NH₃ & Sulfuric Acid",
    xpReward: 25,
    equations: [
      {
        id: "e11-1",
        promptVi: "Tổng hợp khí Ammonia (NH₃) từ N₂ và H₂ theo quy trình Haber:",
        condition: "t°, p, xt Fe",
        answer: "N2 + 3H2 -> 2NH3",
        displayAnswer: "N₂ + 3H₂ ⇌ 2NH₃",
        hint: "Tỉ lệ mol kinh điển 1 : 3 → 2.",
        explanation: "Phản ứng tỏa nhiệt (ΔrH < 0) và làm giảm số mol khí (4 mol → 2 mol).",
      },
      {
        id: "e11-2",
        promptVi: "Đồng (Cu) tác dụng với H₂SO₄ đặc nóng giải phóng khí SO₂ mùi hắc:",
        condition: "t°",
        answer: "Cu + 2H2SO4 -> CuSO4 + SO2 + 2H2O",
        displayAnswer: "Cu + 2H₂SO₄(đặc) —(t°)→ CuSO₄ + SO₂↑ + 2H₂O",
        hint: "Cu không tan trong H₂SO₄ loãng nhưng tan trong H₂SO₄ đặc nóng sinh SO₂.",
        explanation: "Cu nhường 2e, S⁺⁶ nhận 2e xuống S⁺⁴ (SO₂); cần thêm 1 H₂SO₄ tạo muối CuSO₄.",
      },
    ],
  },
  {
    id: "eq-11-c4-b1",
    grade: 11,
    chapterTitle: "Chương 4–6: Hóa học Hữu cơ 11",
    lessonTitle: "Nhiệm vụ 2: Hydrocarbon & Ester hóa",
    xpReward: 30,
    equations: [
      {
        id: "e11-3",
        promptVi: "Phản ứng cộng dung dịch Bromine (Br₂) vào Ethylene (C₂H₄):",
        answer: "C2H4 + Br2 -> C2H4Br2",
        displayAnswer: "C₂H₄ + Br₂ → C₂H₄Br₂",
        hint: "Liên kết π bị phá vỡ, 2 nguyên tử Br cộng vào 2 nguyên tử C nối đôi.",
        explanation: "Hiện tượng: Làm mất màu nâu đỏ của dung dịch nước Bromine.",
      },
      {
        id: "e11-4",
        promptVi: "Phản ứng Ester hóa giữa Acetic acid (CH₃COOH) và Ethanol (C₂H₅OH):",
        condition: "H₂SO₄ đặc, t°",
        answer: "CH3COOH + C2H5OH -> CH3COOC2H5 + H2O",
        displayAnswer: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",
        hint: "Nhóm –OH của acid kết hợp H của alcohol tạo H₂O, thu được Ethyl acetate.",
        explanation: "H₂SO₄ đặc vừa là chất xúc tác vừa hút nước giúp cân bằng chuyển dịch chiều thuận.",
      },
    ],
  },

  // ===================== LỚP 12 =====================
  {
    id: "eq-12-c1-b1",
    grade: 12,
    chapterTitle: "Chương 1: Ester – Lipid",
    lessonTitle: "Nhiệm vụ 1: Xà phòng hóa Ester",
    xpReward: 25,
    equations: [
      {
        id: "e12-1",
        promptVi: "Xà phòng hóa Ethyl acetate (CH₃COOC₂H₅) bằng dung dịch NaOH đun nóng:",
        condition: "t°",
        answer: "CH3COOC2H5 + NaOH -> CH3COONa + C2H5OH",
        displayAnswer: "CH₃COOC₂H₅ + NaOH —(t°)→ CH₃COONa + C₂H₅OH",
        hint: "Cắt liên kết COO–C₂H₅: phần acid gắn Na tạo CH₃COONa, phần sau tạo C₂H₅OH.",
        explanation: "Phản ứng xà phòng hóa là phản ứng một chiều hoàn toàn.",
      },
      {
        id: "e12-2",
        promptVi: "Xà phòng hóa Methyl formate (HCOOCH₃) bằng dung dịch NaOH đun nóng:",
        condition: "t°",
        answer: "HCOOCH3 + NaOH -> HCOONa + CH3OH",
        displayAnswer: "HCOOCH₃ + NaOH —(t°)→ HCOONa + CH₃OH",
        hint: "Tạo muối Sodium formate (HCOONa) và Methanol (CH₃OH).",
        explanation: "Lưu ý HCOOCH₃ vẫn có phản ứng tráng bạc vì chứa nhóm HCOO–.",
      },
    ],
  },
  {
    id: "eq-12-c2-b1",
    grade: 12,
    chapterTitle: "Chương 2–3: Carbohydrate & Amine",
    lessonTitle: "Nhiệm vụ 2: Lên men Glucose & Amine",
    xpReward: 30,
    equations: [
      {
        id: "e12-3",
        promptVi: "Lên men rượu Glucose (C₆H₁₂O₆) tạo Ethanol (C₂H₅OH) và khí CO₂:",
        condition: "Enzyme",
        answer: "C6H12O6 -> 2C2H5OH + 2CO2",
        displayAnswer: "C₆H₁₂O₆ —(enzyme)→ 2C₂H₅OH + 2CO₂↑",
        hint: "1 phân tử Glucose tách thành 2 phân tử C₂H₅OH và 2 phân tử CO₂.",
        explanation: "Phản ứng cốt lõi trong sản xuất cồn sinh học và lên men rượu truyền thống.",
      },
      {
        id: "e12-4",
        promptVi: "Methylamine (CH₃NH₂) tác dụng với dung dịch HCl tạo muối tan:",
        answer: "CH3NH2 + HCl -> CH3NH3Cl",
        displayAnswer: "CH₃NH₂ + HCl → CH₃NH₃Cl",
        hint: "Amine có tính base nên nhận H⁺ từ HCl tạo muối Methylammonium chloride.",
        explanation: "Hiện tượng khói trắng khi mở gần lọ HCl đặc và CH₃NH₂.",
      },
    ],
  },
  {
    id: "eq-12-c5-b1",
    grade: 12,
    chapterTitle: "Chương 5–6: Điện phân & Kim loại",
    lessonTitle: "Nhiệm vụ 3: Điện phân dung dịch & Kim loại kiềm",
    xpReward: 30,
    equations: [
      {
        id: "e12-5",
        promptVi: "Điện phân dung dịch CuSO₄ với điện cực trơ (thu được Cu, O₂ và H₂SO₄):",
        condition: "đpdd",
        answer: "2CuSO4 + 2H2O -> 2Cu + O2 + 2H2SO4",
        displayAnswer: "2CuSO₄ + 2H₂O —(đpdd)→ 2Cu + O₂↑ + 2H₂SO₄",
        hint: "Cathode: Cu²⁺ → Cu; Anode: H₂O → O₂ + H⁺ ⇒ dung dịch sau điện phân có pH giảm.",
        explanation: "Hệ số chuẩn 2 : 2 → 2 : 1 : 2.",
      },
      {
        id: "e12-6",
        promptVi: "Kim loại Sodium (Na) tác dụng mãnh liệt với nước (H₂O):",
        answer: "2Na + 2H2O -> 2NaOH + H2",
        displayAnswer: "2Na + 2H₂O → 2NaOH + H₂↑",
        hint: "Tạo dung dịch kiềm NaOH (làm phenolphthalein hóa hồng) và khí H₂.",
        explanation: "Mẩu Na nóng chảy thành giọt tròn chạy nhanh trên mặt nước kèm tiếng xèo xèo.",
      },
    ],
  },
];
