// GDPT 2018 Chemistry 10-11-12 & THPTQG 2025+ Data for AIO Chemistry Workspace

export interface DailyTask {
  id: string;
  title: string;
  subtitle: string;
  xp: number;
  targetTab: "knowledge" | "typing" | "iupac" | "exam" | "mistakes";
  minutes: number;
  grade: 10 | 11 | 12;
}

export interface MindmapNode {
  id: string;
  grade: 10 | 11 | 12;
  chapter: string;
  summary: string;
  branches: {
    title: string;
    color: string;
    items: string[];
  }[];
  quickFormulas: { label: string; formula: string }[];
}

export interface PrecipitateNote {
  formula: string;
  nameIupac: string;
  colorName: string;
  colorHex: string;
  note: string;
}

export interface EquationDrill {
  id: string;
  grade: 10 | 11 | 12;
  topic: string;
  promptVi: string;
  // Tokens to display & fill: slots with `answer` are interactive inputs
  parts: {
    text?: string;
    answer?: string;
    placeholder?: string;
    hint?: string;
  }[];
  explanation: string;
  xp: number;
}

export interface ActivityMetal {
  symbol: string;
  nameIupac: string;
  ion: string;
  pronunciationHint: string;
  reactsWithWater: string;
  reactsWithAcid: string;
  reductionNote: string;
}

// THPTQG 2025+ 3-Part Exam Structure
export interface ExamPart1Question {
  id: string;
  grade: 10 | 11 | 12;
  topic: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface ExamPart2Question {
  id: string;
  grade: 10 | 11 | 12;
  topic: string;
  stem: string;
  statements: {
    label: "a" | "b" | "c" | "d";
    text: string;
    isTrue: boolean;
    reason: string;
  }[];
}

export interface ExamPart3Question {
  id: string;
  grade: 10 | 11 | 12;
  topic: string;
  prompt: string;
  correctValue: string; // e.g., "4" or "12.8"
  unit?: string;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  topic: string;
  front: string;
  back: string;
  hint?: string;
}

export const DAILY_TASKS: DailyTask[] = [
  {
    id: "dt-1",
    title: "Ôn Sơ đồ tư duy Ester – Lipid (GDPT 2018)",
    subtitle: "Nắm trọn phản ứng ester hóa, xà phòng hóa & danh pháp IUPAC",
    xp: 30,
    targetTab: "knowledge",
    minutes: 8,
    grade: 12,
  },
  {
    id: "dt-2",
    title: "Luyện gõ & cân bằng 5 phương trình trọng tâm",
    subtitle: "Chấm lỗi từng hệ số & công thức sản phẩm như Sentence Typing",
    xp: 45,
    targetTab: "typing",
    minutes: 10,
    grade: 11,
  },
  {
    id: "dt-3",
    title: "Nghe phát âm IUPAC & Dãy hoạt động kim loại",
    subtitle: "Thuộc chuẩn tên tiếng Anh GDPT 2018: Potassium, Iron, Copper...",
    xp: 25,
    targetTab: "iupac",
    minutes: 5,
    grade: 10,
  },
  {
    id: "dt-4",
    title: "Thực chiến Mini-Đề THPTQG 2025+ (3 phần)",
    subtitle: "Trắc nghiệm 4 lựa chọn + Đúng/Sai + Trả lời ngắn",
    xp: 60,
    targetTab: "exam",
    minutes: 15,
    grade: 12,
  },
];

export const MINDMAPS: MindmapNode[] = [
  {
    id: "mm-10-structure",
    grade: 10,
    chapter: "Hóa 10: Cấu tạo nguyên tử & Liên kết hóa học",
    summary: "Nền tảng đọc bảng tuần hoàn, orbital nguyên tử (AO) và bản chất liên kết.",
    branches: [
      {
        title: "Cấu tạo vỏ Electron",
        color: "#6366F1",
        items: [
          "Lớp K(1), L(2), M(3), N(4) — tối đa 2n² electron",
          "Phân lớp s(2e), p(6e), d(10e), f(14e)",
          "Quy tắc Hund & Nguyên lý vững bền (1s 2s 2p 3s 3p 4s 3d...)",
        ],
      },
      {
        title: "Liên kết Hóa học",
        color: "#0EA5E9",
        items: [
          "Liên kết ion: Δχ ≥ 1,7 (kim loại điển hình + phi kim điển hình)",
          "Cộng hóa trị có cực: 0,4 ≤ Δχ < 1,7 (HCl, H₂O, NH₃)",
          "Liên kết hydrogen: làm tăng mạnh nhiệt độ sôi (H₂O, HF, ancol)",
        ],
      },
      {
        title: "Phản ứng Oxi hóa – Khử",
        color: "#F59E0B",
        items: [
          "Chất khử: nhường e (số oxi hóa tăng) — Khử cho, O nhận",
          "Chất oxi hóa: nhận e (số oxi hóa giảm)",
          "Bảo toàn electron: Σ n_e nhường = Σ n_e nhận",
        ],
      },
    ],
    quickFormulas: [
      { label: "Tổng hạt cơ bản", formula: "S = 2Z + N (với 1 ≤ N/Z ≤ 1,5)" },
      { label: "Nguyên tử khối trung bình", formula: "Ā = (A₁·x₁ + A₂·x₂) / 100" },
    ],
  },
  {
    id: "mm-11-equilibrium",
    grade: 11,
    chapter: "Hóa 11: Cân bằng hóa học & Hợp chất Nitrogen – Sulfur",
    summary: "Trọng tâm thuyết Brønsted–Lowry, pH, chuẩn độ acid–base và chuỗi NH₃/HNO₃/H₂SO₄.",
    branches: [
      {
        title: "Cân bằng & Thuyết Brønsted–Lowry",
        color: "#10B981",
        items: [
          "Acid: chất cho proton (H⁺) | Base: chất nhận proton (H⁺)",
          "pH = -log[H⁺]; pH + pOH = 14 (ở 25 °C)",
          "Le Chatelier: tăng T dịch theo chiều thu nhiệt; tăng P dịch về phía ít mol khí",
        ],
      },
      {
        title: "Nitrogen & Ammonia (NH₃)",
        color: "#8B5CF6",
        items: [
          "N₂ trơ ở nhiệt độ thường do liên kết ba N≡N rất bền",
          "NH₃ có tính base yếu & tính khử (cháy trong O₂ tạo N₂ hoặc NO)",
          "Chuẩn độ acid – base: C_A · V_A = C_B · V_B (đơn chức)",
        ],
      },
      {
        title: "Sulfur & Sulfuric acid (H₂SO₄)",
        color: "#EC4899",
        items: [
          "H₂SO₄ loãng: tính acid mạnh; H₂SO₄ đặc: tính oxi hóa mạnh & háo nước",
          "Al, Fe, Cr bị thụ động hóa trong H₂SO₄ đặc nguội & HNO₃ đặc nguội",
          "Nhận biết ion SO₄²⁻ bằng dung dịch BaCl₂ → BaSO₄↓ trắng",
        ],
      },
    ],
    quickFormulas: [
      { label: "Hằng số cân bằng Kc", formula: "Kc = [C]^c·[D]^d / ([A]^a·[B]^b)" },
      { label: "Tính pH acid mạnh", formula: "pH = -log(C_H+)" },
    ],
  },
  {
    id: "mm-12-ester",
    grade: 12,
    chapter: "Hóa 12: Ester – Lipid, Carbohydrate & Amine (GDPT 2018)",
    summary: "Chuyên đề chiếm tỷ trọng cao nhất trong đề thi THPT Quốc Gia 2025+.",
    branches: [
      {
        title: "Ester & Lipid",
        color: "#F97316",
        items: [
          "Ester no, đơn chức, mạch hở: CₙH₂ₙO₂ (n ≥ 2)",
          "Ester hóa (thuận nghịch, H₂SO₄ đặc, t°) ↔ Xà phòng hóa (một chiều với NaOH/KOH)",
          "Chất béo: triester của glycerol với acid béo (palmitic C₁₅H₃₁COOH, stearic C₁₇H₃₅COOH, oleic C₁₇H₃₃COOH)",
        ],
      },
      {
        title: "Carbohydrate",
        color: "#3B82F6",
        items: [
          "Glucose & Fructose (C₆H₁₂O₆): đều tráng bạc với thuốc thử Tollens",
          "Saccharose (C₁₂H₂₂O₁₁): không tráng bạc, hòa tan Cu(OH)₂ tạo dung dịch xanh lam",
          "Tinh bột & Cellulose (C₆H₁₀O₅)ₙ: tinh bột hóa xanh tím với dung dịch I₂",
        ],
      },
      {
        title: "Amine – Amino acid – Peptide",
        color: "#8B5CF6",
        items: [
          "Aniline (C₆H₅NH₂) có tính base rất yếu, tạo kết tủa trắng 2,4,6-tribromoaniline với nước Br₂",
          "Amino acid có tính lưỡng tính (tác dụng cả acid mạnh & base mạnh)",
          "Phản ứng màu Biuret: từ tripeptide trở lên tạo phức màu tím với Cu(OH)₂/OH⁻",
        ],
      },
    ],
    quickFormulas: [
      { label: "Số đồng phân Ester CₙH₂ₙO₂", formula: "n=2: 1 | n=3: 2 | n=4: 4 | n=5: 9" },
      { label: "Bảo toàn khối lượng Xà phòng hóa", formula: "m_ester + m_NaOH = m_muối + m_alcohol" },
    ],
  },
  {
    id: "mm-10-halogen",
    grade: 10,
    chapter: "Hóa 10: Enthalpy, Tốc độ phản ứng & Nhóm Halogen",
    summary: "Chủ đề cốt lõi Học kì II Hóa 10 GDPT 2018: tính nhiệt phản ứng, quy tắc Van't Hoff và nhóm VIIA.",
    branches: [
      {
        title: "Năng lượng Hóa học (Enthalpy)",
        color: "#F59E0B",
        items: [
          "ΔrH°₂₉₈ < 0: phản ứng tỏa nhiệt | ΔrH°₂₉₈ > 0: phản ứng thu nhiệt",
          "Đơn chất ở trạng thái bền nhất (O₂, H₂, N₂, Fe...) có ΔfH°₂₉₈ = 0",
          "Nhiệt tạo thành: Sau − Trước | Năng lượng liên kết: Trước − Sau",
        ],
      },
      {
        title: "Tốc độ phản ứng",
        color: "#10B981",
        items: [
          "5 yếu tố: Nồng độ, Nhiệt độ, Áp suất (khí), Diện tích bề mặt, Chất xúc tác",
          "Chất xúc tác giảm năng lượng hoạt hóa và không bị tiêu hao sau phản ứng",
          "Quy tắc Van't Hoff: tăng 10 °C, tốc độ tăng γ lần (γ thường từ 2 đến 4)",
        ],
      },
      {
        title: "Nhóm Halogen (F₂, Cl₂, Br₂, I₂)",
        color: "#6366F1",
        items: [
          "Tính oxi hóa giảm dần từ F₂ > Cl₂ > Br₂ > I₂ (halogen mạnh đẩy yếu hơn khỏi muối)",
          "Nước Javel: Cl₂ + 2NaOH → NaCl + NaClO + H₂O (tẩy trắng, sát trùng)",
          "Nhận biết ion halide bằng AgNO₃: AgF (tan), AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm)",
        ],
      },
    ],
    quickFormulas: [
      { label: "Quy tắc Van't Hoff", formula: "v₂ / v₁ = γ^((T₂ − T₁) / 10)" },
      { label: "Enthalpy theo ΔfH°", formula: "ΔrH = ΣΔfH(sp) − ΣΔfH(cđ)" },
    ],
  },
  {
    id: "mm-11-organic",
    grade: 11,
    chapter: "Hóa 11: Hydrocarbon, Alcohol – Phenol & Carbonyl – Acid",
    summary: "Hệ thống hóa toàn bộ phản ứng trọng tâm hữu cơ lớp 11 kèm dấu hiệu phổ IR – MS.",
    branches: [
      {
        title: "Alkane – Alkene – Alkyne – Arene",
        color: "#0EA5E9",
        items: [
          "Alkane: phản ứng thế halogen (ánh sáng), cracking và reforming",
          "Alkene: cộng Br₂ mất màu, cộng HX theo quy tắc Markovnikov, đồng phân cis–trans",
          "Alk-1-yne: tạo kết tủa vàng nhạt với AgNO₃/NH₃ | Toluene: oxi hóa bằng KMnO₄ đun nóng",
        ],
      },
      {
        title: "Alcohol & Phenol",
        color: "#EC4899",
        items: [
          "Polyalcohol có –OH liền kề (ethylene glycol, glycerol) hòa tan Cu(OH)₂ tạo phức xanh lam",
          "Phenol (C₆H₅OH): tính acid yếu (không đổi màu quỳ), tác dụng NaOH và tạo kết tủa trắng với Br₂",
          "Tách nước alcohol ở 170 °C (H₂SO₄ đặc) tạo alkene theo quy tắc Zaitsev",
        ],
      },
      {
        title: "Aldehyde – Ketone & Carboxylic Acid",
        color: "#8B5CF6",
        items: [
          "Aldehyde (RCHO): tráng bạc với Tollens (1 RCHO → 2 Ag; riêng HCHO → 4 Ag)",
          "Nhóm CH₃CO– (acetaldehyde, acetone, ethanol): phản ứng tạo kết tủa vàng CHI₃ (iodoform)",
          "Carboxylic acid: làm quỳ hóa đỏ, tạo khí CO₂ với NaHCO₃, ester hóa với alcohol",
        ],
      },
    ],
    quickFormulas: [
      { label: "Độ bất bão hòa k", formula: "k = (2C + 2 − H + N) / 2" },
      { label: "Phổ IR đặc trưng", formula: "–OH: 3600–3200 cm⁻¹ | C=O: 1750–1670 cm⁻¹" },
    ],
  },
  {
    id: "mm-12-electro-metal",
    grade: 12,
    chapter: "Hóa 12: Pin Điện hóa, Điện phân, Nhóm IA–IIA & Phức chất",
    summary: "Trọng tâm Hóa Vô cơ 12 GDPT 2018: Pin Galvani, quy tắc điện phân, nước cứng và phức kim loại chuyển tiếp.",
    branches: [
      {
        title: "Pin Galvani & Điện phân",
        color: "#F97316",
        items: [
          "Pin Galvani: Anode (−) có E° nhỏ hơn (bị oxi hóa), Cathode (+) có E° lớn hơn (bị khử)",
          "Sức điện động chuẩn: E°_pin = E°_cathode − E°_anode (luôn > 0)",
          "Điện phân dd: Cathode khử cation có E° lớn trước; Anode oxi hóa Cl⁻/Br⁻ trước H₂O (SO₄²⁻, NO₃⁻ không bị điện phân)",
        ],
      },
      {
        title: "Nhóm IA – IIA & Nước cứng",
        color: "#10B981",
        items: [
          "Quy trình Solvay điều chế NaHCO₃ & Na₂CO₃ từ NaCl, NH₃, CO₂",
          "Nước cứng chứa nhiều Ca²⁺, Mg²⁺: tạm thời (HCO₃⁻), vĩnh cửu (Cl⁻, SO₄²⁻), toàn phần",
          "Làm mềm mọi loại nước cứng bằng Na₂CO₃, Na₃PO₄ hoặc nhựa trao đổi ion",
        ],
      },
      {
        title: "Kim loại chuyển tiếp & Phức chất",
        color: "#3B82F6",
        items: [
          "Phức chất gồm nguyên tử trung tâm (ion kim loại d) + phối tử (H₂O, NH₃, Cl⁻, OH⁻...)",
          "Ví dụ kinh điển: [Cu(H₂O)₆]²⁺ (xanh lam nhạt) → [Cu(NH₃)₄(H₂O)₂]²⁺ (xanh lam thẫm)",
          "Chuẩn độ Fe²⁺ bằng dung dịch KMnO₄ trong môi trường H₂SO₄ loãng (màu hồng nhạt bền)",
        ],
      },
    ],
    quickFormulas: [
      { label: "Sức điện động Pin", formula: "E°_pin = E°_cathode − E°_anode" },
      { label: "Định luật Faraday", formula: "m = (A · I · t) / (n · 96500)" },
    ],
  },
];

export const PRECIPITATE_NOTES: PrecipitateNote[] = [
  { formula: "BaSO₄", nameIupac: "Barium sulfate", colorName: "Trắng (không tan trong acid)", colorHex: "#F1F5F9", note: "Thuốc thử nhận biết ion SO₄²⁻" },
  { formula: "AgCl", nameIupac: "Silver chloride", colorName: "Trắng (hóa đen ngoài ánh sáng)", colorHex: "#E2E8F0", note: "Nhận biết ion Cl⁻" },
  { formula: "AgBr / AgI", nameIupac: "Silver bromide / iodide", colorName: "Vàng nhạt / Vàng đậm", colorHex: "#FDE047", note: "Nhận biết ion Br⁻ và I⁻" },
  { formula: "Cu(OH)₂", nameIupac: "Copper(II) hydroxide", colorName: "Xanh lam", colorHex: "#38BDF8", note: "Tạo phức xanh lam đậm với glycerol/glucose" },
  { formula: "Fe(OH)₃", nameIupac: "Iron(III) hydroxide", colorName: "Nâu đỏ", colorHex: "#B45309", note: "Đặc trưng nhận biết ion Fe³⁺" },
  { formula: "Fe(OH)₂", nameIupac: "Iron(II) hydroxide", colorName: "Trắng xanh → hóa nâu đỏ", colorHex: "#86EFAC", note: "Dễ bị oxi hóa trong không khí ẩm" },
  { formula: "CuS / PbS", nameIupac: "Copper(II) / Lead(II) sulfide", colorName: "Đen", colorHex: "#334155", note: "Không tan trong acid loãng" },
  { formula: "CaCO₃ / BaCO₃", nameIupac: "Calcium / Barium carbonate", colorName: "Trắng (tan trong acid, sủi khí CO₂)", colorHex: "#F8FAFC", note: "Tạo thành khi sục CO₂ vào nước vôi trong" },
  { formula: "Al(OH)₃", nameIupac: "Aluminium hydroxide", colorName: "Keo trắng (lưỡng tính)", colorHex: "#E0F2FE", note: "Tan được trong cả HCl và NaOH dư" },
  { formula: "Ag₃PO₄", nameIupac: "Silver phosphate", colorName: "Vàng tươi", colorHex: "#FACC15", note: "Nhận biết ion PO₄³⁻ (tan trong HNO₃)" },
  { formula: "CHI₃", nameIupac: "Triiodomethane (Iodoform)", colorName: "Vàng nhạt (mùi đặc trưng)", colorHex: "#FEF08A", note: "Nhận biết hợp chất có nhóm CH₃CO– hoặc CH₃CH(OH)–" },
  { formula: "[Cu(NH₃)₄(H₂O)₂]²⁺", nameIupac: "Tetraamminediaquacopper(II)", colorName: "Dung dịch xanh lam thẫm", colorHex: "#1D4ED8", note: "Hòa tan kết tủa Cu(OH)₂ trong dung dịch NH₃ dư" },
];

export const EQUATION_DRILLS: EquationDrill[] = [
  {
    id: "eq-1",
    grade: 10,
    topic: "Phản ứng Oxi hóa – Khử",
    promptVi: "Điền hệ số cân bằng cho phản ứng đốt cháy sắt (Iron) trong khí Oxygen tạo Fe₃O₄:",
    parts: [
      { answer: "3", placeholder: "?" },
      { text: "Fe  +  " },
      { answer: "2", placeholder: "?" },
      { text: "O₂  →  " },
      { text: "Fe₃O₄" },
    ],
    explanation: "Vế phải có 3 nguyên tử Fe và 4 nguyên tử O, nên đặt hệ số 3 trước Fe và 2 trước O₂ để bảo toàn nguyên tử.",
    xp: 20,
  },
  {
    id: "eq-2",
    grade: 11,
    topic: "Sulfuric acid đặc & Đồng",
    promptVi: "Điền hệ số và sản phẩm khí cho phản ứng giữa Copper (Cu) và H₂SO₄ đặc nóng:",
    parts: [
      { text: "Cu  +  " },
      { answer: "2", placeholder: "?" },
      { text: "H₂SO₄ (đặc, t°)  →  CuSO₄  +  " },
      { answer: "SO2", placeholder: "khí?" },
      { text: "↑  +  " },
      { answer: "2", placeholder: "?" },
      { text: "H₂O" },
    ],
    explanation: "Cu bị oxi hóa từ 0 lên +2 (nhường 2e); S từ +6 về +4 trong SO₂ (nhận 2e). Cần thêm 1 H₂SO₄ tạo muối → tổng 2 H₂SO₄ và 2 H₂O.",
    xp: 25,
  },
  {
    id: "eq-3",
    grade: 12,
    topic: "Xà phòng hóa Ester",
    promptVi: "Hoàn thành phản ứng thủy phân Ethyl acetate trong dung dịch NaOH đun nóng:",
    parts: [
      { text: "CH₃COOC₂H₅  +  NaOH  →  " },
      { answer: "CH3COONa", placeholder: "muối?" },
      { text: "  +  " },
      { answer: "C2H5OH", placeholder: "alcohol?" },
    ],
    explanation: "Phản ứng xà phòng hóa cắt liên kết ester tạo muối sodium acetate (CH₃COONa) và ethanol (C₂H₅OH).",
    xp: 25,
  },
  {
    id: "eq-4",
    grade: 10,
    topic: "Kim loại tác dụng Acid",
    promptVi: "Cân bằng phản ứng giữa Aluminium (Al) và dung dịch Hydrochloric acid (HCl):",
    parts: [
      { answer: "2", placeholder: "?" },
      { text: "Al  +  " },
      { answer: "6", placeholder: "?" },
      { text: "HCl  →  " },
      { answer: "2", placeholder: "?" },
      { text: "AlCl₃  +  " },
      { answer: "3", placeholder: "?" },
      { text: "H₂↑" },
    ],
    explanation: "Al hóa trị III nên mỗi 2 nguyên tử Al đẩy ra 3 phân tử H₂, tương ứng 6 phân tử HCl và 2 phân tử AlCl₃.",
    xp: 20,
  },
];

export const ACTIVITY_SERIES: ActivityMetal[] = [
  { symbol: "K", nameIupac: "Potassium", ion: "K⁺", pronunciationHint: "/pəˈtæs.i.əm/", reactsWithWater: "Mãnh liệt ở t° thường", reactsWithAcid: "Rất mạnh (tạo H₂)", reductionNote: "Tính khử mạnh nhất dãy phổ thông" },
  { symbol: "Na", nameIupac: "Sodium", ion: "Na⁺", pronunciationHint: "/ˈsoʊ.di.əm/", reactsWithWater: "Mạnh ở t° thường → NaOH + H₂", reactsWithAcid: "Rất mạnh", reductionNote: "Điều chế bằng điện phân nóng chảy" },
  { symbol: "Ca", nameIupac: "Calcium", ion: "Ca²⁺", pronunciationHint: "/ˈkæl.si.əm/", reactsWithWater: "Ở t° thường → Ca(OH)₂ + H₂", reactsWithAcid: "Mạnh", reductionNote: "Thành phần đá vôi CaCO₃" },
  { symbol: "Mg", nameIupac: "Magnesium", ion: "Mg²⁺", pronunciationHint: "/mæɡˈniː.zi.əm/", reactsWithWater: "Chậm với nước nóng", reactsWithAcid: "Mạnh → Mg²⁺ + H₂", reductionNote: "Tâm phân tử diệp lục Chlorophyll" },
  { symbol: "Al", nameIupac: "Aluminium", ion: "Al³⁺", pronunciationHint: "/ˌæl.jəˈmɪn.i.əm/", reactsWithWater: "Bền nhờ màng Al₂O₃", reactsWithAcid: "Tan trong HCl, H₂SO₄ loãng & NaOH", reductionNote: "Thụ động trong HNO₃, H₂SO₄ đặc nguội" },
  { symbol: "Zn", nameIupac: "Zinc", ion: "Zn²⁺", pronunciationHint: "/zɪŋk/", reactsWithWater: "Hơi nước ở t° cao", reactsWithAcid: "Tạo muối Zn²⁺ + H₂", reductionNote: "Oxide và hydroxide có tính lưỡng tính" },
  { symbol: "Fe", nameIupac: "Iron", ion: "Fe²⁺ / Fe³⁺", pronunciationHint: "/ˈaɪ.ərn/", reactsWithWater: "Hơi nước ở t° cao", reactsWithAcid: "Với HCl tạo Fe²⁺; với HNO₃ dư tạo Fe³⁺", reductionNote: "Thụ động trong HNO₃, H₂SO₄ đặc nguội" },
  { symbol: "H", nameIupac: "Hydrogen (Mốc)", ion: "H⁺", pronunciationHint: "/ˈhaɪ.drə.dʒən/", reactsWithWater: "—", reactsWithAcid: "Mốc phân tách phản ứng với HCl/H₂SO₄ loãng", reductionNote: "Kim loại đứng trước H đẩy được H₂ ra khỏi acid loãng" },
  { symbol: "Cu", nameIupac: "Copper", ion: "Cu²⁺", pronunciationHint: "/ˈkɒp.ər/", reactsWithWater: "Không phản ứng", reactsWithAcid: "Không tan trong HCl; tan trong HNO₃, H₂SO₄ đặc nóng", reductionNote: "Muối Cu²⁺ có màu xanh lam đặc trưng" },
  { symbol: "Ag", nameIupac: "Silver", ion: "Ag⁺", pronunciationHint: "/ˈsɪl.vər/", reactsWithWater: "Không phản ứng", reactsWithAcid: "Chỉ tan trong HNO₃, H₂SO₄ đặc nóng", reductionNote: "Dẫn điện tốt nhất trong các kim loại" },
  { symbol: "Au", nameIupac: "Gold", ion: "Au³⁺", pronunciationHint: "/ɡoʊld/", reactsWithWater: "Không phản ứng", reactsWithAcid: "Chỉ tan trong nước cường toan", reductionNote: "Tính khử yếu nhất, rất bền hóa học" },
];

export const EXAM_PART_1: ExamPart1Question[] = [
  {
    id: "p1-q1",
    grade: 12,
    topic: "Ester – Danh pháp IUPAC",
    prompt: "Tên gọi theo danh pháp quốc tế (GDPT 2018) của ester có công thức CH₃COOCH₃ là:",
    options: ["Ethyl formate", "Methyl acetate", "Methyl ethanoate / Methyl acetate", "Propyl acetate"],
    correctIndex: 2,
    explanation: "Gốc alcohol là CH₃– (methyl) và gốc acid là CH₃COO– (ethanoate hay acetate).",
  },
  {
    id: "p1-q2",
    grade: 11,
    topic: "Cân bằng hóa học",
    prompt: "Cho cân bằng: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) có ΔrH°₂₉₈ = -92 kJ. Yếu tố nào làm cân bằng chuyển dịch theo chiều thuận?",
    options: ["Tăng nhiệt độ", "Giảm áp suất", "Tăng áp suất chung của hệ", "Thêm chất xúc tác Fe"],
    correctIndex: 2,
    explanation: "Chiều thuận giảm số mol khí (4 mol → 2 mol), nên tăng áp suất sẽ đẩy cân bằng theo chiều thuận. Xúc tác không làm dịch chuyển cân bằng.",
  },
  {
    id: "p1-q3",
    grade: 12,
    topic: "Carbohydrate",
    prompt: "Chất nào sau đây KHÔNG tham gia phản ứng tráng bạc với thuốc thử Tollens?",
    options: ["Glucose", "Fructose", "Saccharose", "Maltose"],
    correctIndex: 2,
    explanation: "Phân tử Saccharose không còn nhóm –OH hemiacetal tự do nên không mở vòng tạo nhóm –CHO và không tham gia phản ứng tráng bạc.",
  },
  {
    id: "p1-q4",
    grade: 10,
    topic: "Cấu tạo nguyên tử",
    prompt: "Nguyên tử nguyên tố X có cấu hình electron là 1s² 2s² 2p⁶ 3s² 3p⁵. Vị trí của X trong bảng tuần hoàn là:",
    options: ["Chu kì 3, nhóm VA", "Chu kì 3, nhóm VIIA", "Chu kì 5, nhóm IIIA", "Chu kì 2, nhóm VIIA"],
    correctIndex: 1,
    explanation: "X có 3 lớp electron (chu kì 3) và 7 electron hóa trị ở phân lớp s, p (nhóm VIIA — Chlorine, Z = 17).",
  },
  {
    id: "p1-q5",
    grade: 10,
    topic: "Liên kết hóa học",
    prompt: "Giữa các phân tử chất nào sau đây KHÔNG hình thành được liên kết hydrogen?",
    options: ["H₂O", "NH₃", "HF", "CH₄"],
    correctIndex: 3,
    explanation: "Liên kết hydrogen hình thành khi H liên kết với nguyên tử có độ âm điện lớn (F, O, N). CH₄ không phân cực nên không có liên kết hydrogen.",
  },
  {
    id: "p1-q6",
    grade: 10,
    topic: "Năng lượng hóa học",
    prompt: "Phản ứng nhiệt phân đá vôi: CaCO₃(s) → CaO(s) + CO₂(g) có ΔrH°₂₉₈ = +179,2 kJ. Đây là phản ứng:",
    options: ["Tỏa nhiệt mạnh", "Thu nhiệt", "Không trao đổi nhiệt", "Tự xảy ra ở nhiệt độ thường"],
    correctIndex: 1,
    explanation: "Vì ΔrH°₂₉₈ > 0 nên phản ứng hấp thụ nhiệt từ môi trường (phản ứng thu nhiệt).",
  },
  {
    id: "p1-q7",
    grade: 10,
    topic: "Nhóm Halogen",
    prompt: "Thuốc thử dùng để phân biệt 3 dung dịch NaCl, NaBr và NaI là:",
    options: ["Dung dịch NaOH", "Dung dịch HCl", "Dung dịch AgNO₃", "Dung dịch BaCl₂"],
    correctIndex: 2,
    explanation: "AgNO₃ tạo kết tủa AgCl (trắng), AgBr (vàng nhạt) và AgI (vàng đậm).",
  },
  {
    id: "p1-q8",
    grade: 11,
    topic: "Thuyết Brønsted – Lowry",
    prompt: "Theo thuyết Brønsted – Lowry, trong phản ứng NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, chất đóng vai trò là base là:",
    options: ["H₂O", "NH₃", "NH₄⁺", "Cả NH₃ và H₂O"],
    correctIndex: 1,
    explanation: "NH₃ nhận proton (H⁺) từ H₂O để tạo thành NH₄⁺ nên NH₃ là base, H₂O là acid.",
  },
  {
    id: "p1-q9",
    grade: 11,
    topic: "Sulfur & H₂SO₄",
    prompt: "Kim loại nào sau đây bị thụ động hóa trong dung dịch H₂SO₄ đặc, nguội?",
    options: ["Cu", "Zn", "Mg", "Al"],
    correctIndex: 3,
    explanation: "Al, Fe và Cr tạo lớp màng oxide bền bảo vệ bề mặt nên bị thụ động hóa trong H₂SO₄ đặc nguội và HNO₃ đặc nguội.",
  },
  {
    id: "p1-q10",
    grade: 11,
    topic: "Phổ hồng ngoại IR",
    prompt: "Trên phổ hồng ngoại (IR) của hợp chất X xuất hiện mũi hấp thụ mạnh ở số sóng 1715 cm⁻¹ và dải rộng ở 3000 cm⁻¹. X có thể là:",
    options: ["Ethanol (C₂H₅OH)", "Acetic acid (CH₃COOH)", "Propane (C₃H₈)", "Diethyl ether"],
    correctIndex: 1,
    explanation: "Đỉnh 1715 cm⁻¹ là C=O kết hợp dải rộng 3300–2500 cm⁻¹ của –OH acid đặc trưng cho nhóm –COOH.",
  },
  {
    id: "p1-q11",
    grade: 11,
    topic: "Alcohol – Phenol",
    prompt: "Chất nào sau đây tác dụng được với dung dịch NaOH nhưng KHÔNG làm đổi màu quỳ tím?",
    options: ["Ethanol", "Acetic acid", "Phenol", "Glycerol"],
    correctIndex: 2,
    explanation: "Phenol (C₆H₅OH) có tính acid rất yếu: tác dụng được với NaOH tạo C₆H₅ONa nhưng không làm đổi màu quỳ tím.",
  },
  {
    id: "p1-q12",
    grade: 12,
    topic: "Lipid & Xà phòng",
    prompt: "Chất nào sau đây thuộc loại chất béo lỏng (chứa gốc acid béo không no) ở điều kiện thường?",
    options: ["Tristearin", "Tripalmitin", "Triolein", "Ethyl acetate"],
    correctIndex: 2,
    explanation: "Triolein (C₁₇H₃₃COO)₃C₃H₅ chứa gốc acid béo không no (có liên kết đôi C=C) nên ở trạng thái lỏng (dầu thực vật).",
  },
  {
    id: "p1-q13",
    grade: 12,
    topic: "Amine",
    prompt: "Amine nào sau đây ở điều kiện thường là chất lỏng, ít tan trong nước và tạo kết tủa trắng với nước Bromine?",
    options: ["Methylamine", "Dimethylamine", "Aniline", "Ethylamine"],
    correctIndex: 2,
    explanation: "Aniline (C₆H₅NH₂) là chất lỏng không màu, ít tan trong nước, phản ứng thế Br₂ tạo kết tủa trắng 2,4,6-tribromoaniline.",
  },
  {
    id: "p1-q14",
    grade: 12,
    topic: "Amino acid – Peptide",
    prompt: "Số liên kết peptide trong phân tử tetrapeptide Gly-Ala-Val-Gly là:",
    options: ["2", "3", "4", "5"],
    correctIndex: 1,
    explanation: "Tetrapeptide gồm 4 gốc α-amino acid nối với nhau bởi 4 − 1 = 3 liên kết peptide (–CO–NH–).",
  },
  {
    id: "p1-q15",
    grade: 12,
    topic: "Polymer",
    prompt: "Polymer nào sau đây được điều chế bằng phản ứng TRÙNG NGƯNG?",
    options: ["Polyethylene (PE)", "Poly(vinyl chloride) (PVC)", "Tơ nylon-6,6", "Polystyrene (PS)"],
    correctIndex: 2,
    explanation: "Tơ nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng hexamethylenediamine và adipic acid (tách phân tử H₂O).",
  },
  {
    id: "p1-q16",
    grade: 12,
    topic: "Pin điện hóa",
    prompt: "Cho E°(Mg²⁺/Mg) = -2,36 V và E°(Cu²⁺/Cu) = +0,34 V. Sức điện động chuẩn của pin Galvani Mg–Cu là:",
    options: ["2,02 V", "2,70 V", "-2,70 V", "1,35 V"],
    correctIndex: 1,
    explanation: "E°_pin = E°(Cu²⁺/Cu) − E°(Mg²⁺/Mg) = +0,34 − (-2,36) = 2,70 V.",
  },
  {
    id: "p1-q17",
    grade: 12,
    topic: "Kim loại IA – IIA",
    prompt: "Chất nào sau đây có thể dùng để làm mềm cả nước cứng tạm thời và nước cứng vĩnh cửu?",
    options: ["Na₂CO₃", "HCl", "NaCl", "Ca(OH)₂"],
    correctIndex: 0,
    explanation: "Ion CO₃²⁻ trong Na₂CO₃ kết tủa hoàn toàn Ca²⁺ và Mg²⁺ tạo CaCO₃↓ và MgCO₃↓ cho mọi loại nước cứng.",
  },
  {
    id: "p1-q18",
    grade: 12,
    topic: "Phức chất",
    prompt: "Khi nhỏ từ từ dung dịch NH₃ đến dư vào dung dịch CuSO₄, hiện tượng quan sát được là:",
    options: [
      "Chỉ xuất hiện kết tủa nâu đỏ không tan",
      "Xuất hiện kết tủa xanh lam, sau đó kết tủa tan tạo dung dịch xanh lam thẫm",
      "Không có hiện tượng gì xảy ra",
      "Sủi bọt khí màu nâu đỏ",
    ],
    correctIndex: 1,
    explanation: "Ban đầu tạo kết tủa Cu(OH)₂ xanh lam, sau đó NH₃ dư tạo phức tan [Cu(NH₃)₄(H₂O)₂]²⁺ có màu xanh lam thẫm.",
  },
];

export const EXAM_PART_2: ExamPart2Question[] = [
  {
    id: "p2-q1",
    grade: 12,
    topic: "Thí nghiệm Xà phòng hóa Ester",
    stem: "Tiến hành thí nghiệm đun nóng 2 mL ethyl acetate với 4 mL dung dịch NaOH 20% trong ống nghiệm khoảng 5 phút. Xét các nhận định sau:",
    statements: [
      {
        label: "a",
        text: "Trước khi đun nóng, chất lỏng trong ống nghiệm tách thành hai lớp rõ rệt.",
        isTrue: true,
        reason: "Ethyl acetate ít tan trong nước và nhẹ hơn nước nên nổi thành lớp riêng phía trên.",
      },
      {
        label: "b",
        text: "Sau khi đun nóng hoàn toàn, thu được dung dịch đồng nhất.",
        isTrue: true,
        reason: "Sản phẩm CH₃COONa và C₂H₅OH đều tan tốt trong nước tạo thành một pha đồng nhất.",
      },
      {
        label: "c",
        text: "Phản ứng xà phòng hóa ethyl acetate là phản ứng thuận nghịch.",
        isTrue: false,
        reason: "Sai! Thủy phân ester trong môi trường kiềm (xà phòng hóa) là phản ứng một chiều.",
      },
      {
        label: "d",
        text: "Thay dung dịch NaOH bằng dung dịch H₂SO₄ loãng thì phản ứng vẫn xảy ra một chiều.",
        isTrue: false,
        reason: "Sai! Thủy phân ester trong môi trường acid là phản ứng thuận nghịch.",
      },
    ],
  },
  {
    id: "p2-q2",
    grade: 11,
    topic: "Cân bằng Tổng hợp Ammonia (Quy trình Haber)",
    stem: "Trong công nghiệp, khí ammonia được tổng hợp theo phản ứng: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) với ΔrH°₂₉₈ = -91,8 kJ (xúc tác Fe, 400–450 °C, 150–200 bar). Xét các phát biểu sau:",
    statements: [
      {
        label: "a",
        text: "Phản ứng tổng hợp ammonia theo chiều thuận là phản ứng tỏa nhiệt.",
        isTrue: true,
        reason: "Đúng! ΔrH°₂₉₈ = -91,8 kJ < 0 nên chiều thuận tỏa nhiệt.",
      },
      {
        label: "b",
        text: "Khi tăng áp suất chung của hệ, cân bằng chuyển dịch theo chiều thuận.",
        isTrue: true,
        reason: "Đúng! Chiều thuận giảm số mol khí từ 4 mol (1 N₂ + 3 H₂) xuống 2 mol NH₃.",
      },
      {
        label: "c",
        text: "Chất xúc tác Fe làm tăng hiệu suất chuyển hóa N₂ thành NH₃ ở trạng thái cân bằng.",
        isTrue: false,
        reason: "Sai! Chất xúc tác chỉ giúp hệ nhanh đạt cân bằng hơn, không làm chuyển dịch cân bằng hay tăng hiệu suất cân bằng.",
      },
      {
        label: "d",
        text: "Nếu hạ nhiệt độ xuống quá thấp (ví dụ 25 °C) thì phản ứng xảy ra rất nhanh và hiệu suất đạt 100%.",
        isTrue: false,
        reason: "Sai! Ở nhiệt độ quá thấp, tuy cân bằng ưu tiên chiều thuận nhưng tốc độ phản ứng quá chậm nên thực tế vẫn phải chọn 400–450 °C.",
      },
    ],
  },
  {
    id: "p2-q3",
    grade: 12,
    topic: "Pin điện hóa Galvani Zn – Cu",
    stem: "Lắp ráp một pin điện hóa gồm thanh Zn nhúng trong dung dịch ZnSO₄ 1M và thanh Cu nhúng trong dung dịch CuSO₄ 1M, nối với nhau bằng cầu muối chứa KCl bão hòa. Biết E°(Zn²⁺/Zn) = -0,76 V và E°(Cu²⁺/Cu) = +0,34 V:",
    statements: [
      {
        label: "a",
        text: "Thanh Zn đóng vai trò là cực âm (Anode), thanh Cu đóng vai trò là cực dương (Cathode).",
        isTrue: true,
        reason: "Đúng! Vì E°(Zn²⁺/Zn) < E°(Cu²⁺/Cu) nên Zn là Anode (−) và Cu là Cathode (+).",
      },
      {
        label: "b",
        text: "Sức điện động chuẩn đo được trên vôn kế của pin này là 1,10 V.",
        isTrue: true,
        reason: "Đúng! E°_pin = +0,34 − (-0,76) = 1,10 V.",
      },
      {
        label: "c",
        text: "Trong quá trình pin hoạt động, khối lượng thanh Zn tăng dần còn khối lượng thanh Cu giảm dần.",
        isTrue: false,
        reason: "Sai! Thanh Zn bị oxi hóa tan dần (khối lượng giảm), còn Cu²⁺ bị khử bám lên thanh Cu (khối lượng tăng).",
      },
      {
        label: "d",
        text: "Nếu rút cầu muối ra khỏi hai cốc dung dịch, kim vôn kế lập tức trở về 0.",
        isTrue: true,
        reason: "Đúng! Không có cầu muối thì mạch điện bị hở và điện tích hai dung dịch không được trung hòa nên dòng điện ngừng chạy.",
      },
    ],
  },
  {
    id: "p2-q4",
    grade: 12,
    topic: "Thí nghiệm tính chất của Carbohydrate",
    stem: "Tiến hành các thí nghiệm kiểm tra tính chất hóa học của Glucose, Fructose, Saccharose và Tinh bột ở phòng thí nghiệm:",
    statements: [
      {
        label: "a",
        text: "Cả Glucose, Fructose và Saccharose đều hòa tan được Cu(OH)₂ ở nhiệt độ thường tạo dung dịch màu xanh lam.",
        isTrue: true,
        reason: "Đúng! Cả 3 chất đều có nhiều nhóm –OH kề nhau trong phân tử.",
      },
      {
        label: "b",
        text: "Nhỏ nước Bromine vào hai ống nghiệm đựng riêng biệt Glucose và Fructose thì cả hai đều làm mất màu nước Bromine.",
        isTrue: false,
        reason: "Sai! Chỉ Glucose làm mất màu nước Br₂; Fructose không làm mất màu nước Br₂.",
      },
      {
        label: "c",
        text: "Đun nóng dung dịch Saccharose với vài giọt H₂SO₄ loãng, trung hòa bằng NaHCO₃ rồi đun với thuốc thử Tollens thấy có lớp bạc sáng bám thành ống nghiệm.",
        isTrue: true,
        reason: "Đúng! Thủy phân Saccharose sinh ra Glucose và Fructose đều có phản ứng tráng bạc.",
      },
      {
        label: "d",
        text: "Nhỏ dung dịch I₂ vào hồ tinh bột thấy màu xanh tím; khi đun nóng màu biến mất và để nguội màu xanh tím xuất hiện trở lại.",
        isTrue: true,
        reason: "Đúng! Đun nóng làm duỗi xoắn amylose giải phóng I₂ (mất màu), để nguội mạch xoắn lại hấp phụ I₂ (xanh tím trở lại).",
      },
    ],
  },
];

export const EXAM_PART_3: ExamPart3Question[] = [
  {
    id: "p3-q1",
    grade: 12,
    topic: "Tính toán Ester (Trả lời ngắn)",
    prompt: "Số đồng phân cấu tạo ester ứng với công thức phân tử C₄H₈O₂ là bao nhiêu?",
    correctValue: "4",
    unit: "đồng phân",
    explanation: "Gồm 4 ester: HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂, CH₃COOC₂H₅ và C₂H₅COOCH₃.",
  },
  {
    id: "p3-q2",
    grade: 11,
    topic: "Tính pH dung dịch",
    prompt: "Dung dịch HCl có nồng độ 0,01 M ở 25 °C có giá trị pH bằng bao nhiêu?",
    correctValue: "2",
    explanation: "HCl là acid mạnh phân li hoàn toàn: [H⁺] = 0,01 = 10⁻² M ⇒ pH = -log(10⁻²) = 2.",
  },
  {
    id: "p3-q3",
    grade: 10,
    topic: "Nguyên tử khối trung bình",
    prompt: "Trong tự nhiên, nguyên tố Bromine có 2 đồng vị bền là ⁷⁹Br (50,7%) và ⁸¹Br (49,3%). Tính nguyên tử khối trung bình của Bromine (làm tròn đến hàng phần trăm).",
    correctValue: "79.99",
    unit: "amu",
    explanation: "Ā = (79 × 50,7 + 81 × 49,3) / 100 = (4005,3 + 3993,3) / 100 = 79,986 ≈ 79,99.",
  },
  {
    id: "p3-q4",
    grade: 12,
    topic: "Xà phòng hóa Ester",
    prompt: "Đun nóng hoàn toàn 8,8 gam Ethyl acetate (CH₃COOC₂H₅, M = 88) với lượng dư dung dịch NaOH. Khối lượng muối CH₃COONa (M = 82) thu được là bao nhiêu gam?",
    correctValue: "8.2",
    unit: "gam",
    explanation: "n_ester = 8,8 / 88 = 0,1 mol ⇒ n_CH₃COONa = 0,1 mol ⇒ m = 0,1 × 82 = 8,2 gam.",
  },
  {
    id: "p3-q5",
    grade: 12,
    topic: "Lên men Glucose sản xuất Ethanol",
    prompt: "Lên men 180 gam Glucose (C₆H₁₂O₆) thành Ethanol với hiệu suất 80%. Thể tích khí CO₂ (lít) thoát ra ở điều kiện chuẩn (25 °C, 1 bar, V_m = 24,79 L/mol) là bao nhiêu? (làm tròn 1 chữ số thập phân)",
    correctValue: "39.7",
    unit: "lít",
    explanation: "n_Glu = 180/180 = 1 mol ⇒ n_CO₂ = 2 × 1 × 80% = 1,6 mol ⇒ V = 1,6 × 24,79 = 39,664 ≈ 39,7 lít.",
  },
  {
    id: "p3-q6",
    grade: 12,
    topic: "Điện phân dung dịch CuSO₄ (Định luật Faraday)",
    prompt: "Điện phân dung dịch CuSO₄ dư bằng điện cực trơ với cường độ dòng điện I = 5 A trong thời gian t = 1930 giây. Khối lượng kim loại Cu (M = 64) bám trên Cathode là bao nhiêu gam?",
    correctValue: "3.2",
    unit: "gam",
    explanation: "n_e = (I·t)/96500 = (5 × 1930)/96500 = 0,1 mol ⇒ n_Cu = 0,1 / 2 = 0,05 mol ⇒ m_Cu = 0,05 × 64 = 3,2 gam.",
  },
];

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  {
    id: "fc-1",
    topic: "Ester – Lipid",
    front: "Isoamyl acetate có mùi thơm đặc trưng của loại quả nào?",
    back: "Mùi chuối chín — công thức CH₃COOCH₂CH₂CH(CH₃)₂",
    hint: "Loại quả màu vàng rất quen thuộc",
  },
  {
    id: "fc-2",
    topic: "Nhận biết chất",
    front: "Thuốc thử nhận biết hồ tinh bột và hiện tượng quan sát được?",
    back: "Dung dịch Iodine (I₂) → xuất hiện màu xanh tím đặc trưng.",
    hint: "Nguyên tố Halogen chu kỳ 5",
  },
  {
    id: "fc-3",
    topic: "Kim loại & Acid",
    front: "3 kim loại nào bị thụ động hóa trong H₂SO₄ đặc nguội và HNO₃ đặc nguội?",
    back: "Aluminium (Al), Iron (Fe) và Chromium (Cr).",
    hint: "Nhớ mẹo: Nhôm – Sắt – Crom",
  },
  {
    id: "fc-4",
    topic: "Amino acid – Peptide",
    front: "Điều kiện để một peptide có phản ứng màu Biuret (màu tím với Cu(OH)₂/OH⁻)?",
    back: "Phải có từ 2 liên kết peptide trở lên (tức là từ tripeptide trở lên; dipeptide không có phản ứng này).",
  },
  {
    id: "fc-5",
    topic: "Cấu tạo nguyên tử (Lớp 10)",
    front: "Hai nguyên tố chuyển tiếp có cấu hình electron bán bão hòa/bão hòa đặc biệt (Z ≤ 30)?",
    back: "Chromium (Cr, Z=24): [Ar]3d⁵4s¹ và Copper (Cu, Z=29): [Ar]3d¹⁰4s¹.",
    hint: "Nhảy 1e từ 4s sang 3d để bền hơn",
  },
  {
    id: "fc-6",
    topic: "Enthalpy (Lớp 10)",
    front: "Mẹo phân biệt công thức tính ΔrH°₂₉₈ theo nhiệt tạo thành (ΔfH°) và năng lượng liên kết (Eb)?",
    back: "Nhiệt tạo thành lấy SAU trừ TRƯỚC (Σsp − Σcđ); Năng lượng liên kết lấy TRƯỚC trừ SAU (Σcđ − Σsp).",
  },
  {
    id: "fc-7",
    topic: "Halogen (Lớp 10)",
    front: "Thứ tự màu kết tủa bạc halide: AgF, AgCl, AgBr, AgI?",
    back: "AgF: TAN (không kết tủa) • AgCl: Trắng • AgBr: Vàng nhạt • AgI: Vàng đậm.",
  },
  {
    id: "fc-8",
    topic: "Phổ hồng ngoại IR (Lớp 11)",
    front: "Hai vùng số sóng IR quan trọng nhất cần nhớ để nhận diện nhanh –OH (alcohol) và C=O?",
    back: "–OH (alcohol): đỉnh tù rộng 3600–3200 cm⁻¹ • C=O (carbonyl/acid/ester): đỉnh nhọn mạnh 1750–1670 cm⁻¹.",
  },
  {
    id: "fc-9",
    topic: "Carbohydrate (Lớp 12)",
    front: "Dùng thuốc thử nào để phân biệt trực tiếp dung dịch Glucose và Fructose?",
    back: "Nước Bromine (Br₂): Glucose làm mất màu nâu đỏ của Br₂, còn Fructose thì KHÔNG.",
    hint: "Đều tráng bạc được nên không dùng Tollens!",
  },
  {
    id: "fc-10",
    topic: "Ester – Lipid (Lớp 12)",
    front: "Ester của phenol (RCOOC₆H₅) tác dụng với NaOH theo tỉ lệ mol bao nhiêu và thu được gì?",
    back: "Tỉ lệ 1 : 2 (RCOOC₆H₅ + 2NaOH → RCOONa + C₆H₅ONa + H₂O) — thu được 2 MUỐI và NƯỚC (không tạo alcohol!).",
  },
  {
    id: "fc-11",
    topic: "Amino acid (Lớp 12)",
    front: "Nhớ nhanh phân tử khối (M) và màu quỳ tím của 5 α-amino acid kinh điển: Gly, Ala, Val, Lys, Glu?",
    back: "Gly (75, không đổi), Ala (89, không đổi), Val (117, không đổi), Lys (146, hóa XANH — 2 NH₂), Glu (147, hóa ĐỎ — 2 COOH).",
  },
  {
    id: "fc-12",
    topic: "Pin điện hóa (Lớp 12)",
    front: "Trong Pin Galvani, cực nào là Anode (−) và cực nào là Cathode (+)?",
    back: "Anode (−) là cặp có thế điện cực chuẩn E° NHỎ hơn (kim loại mạnh hơn, bị oxi hóa tan dần); Cathode (+) có E° LỚN hơn.",
  },
  {
    id: "fc-13",
    topic: "Nước cứng (Lớp 12)",
    front: "Hai hóa chất 'vạn năng' làm mềm được cả 3 loại nước cứng (tạm thời, vĩnh cửu, toàn phần)?",
    back: "Na₂CO₃ (soda) và Na₃PO₄ — vì CO₃²⁻ và PO₄³⁻ kết tủa trực tiếp Ca²⁺, Mg²⁺.",
  },
  {
    id: "fc-14",
    topic: "Polymer (Lớp 12)",
    front: "Phân biệt nhanh Tơ thiên nhiên, Tơ bán tổng hợp (nhân tạo) và Tơ tổng hợp?",
    back: "Thiên nhiên: bông, len, tơ tằm • Bán tổng hợp: tơ visco, tơ cellulose acetate • Tổng hợp: nylon-6,6, capron, olon (nitron).",
  },
  {
    id: "fc-15",
    topic: "Hợp chất Carbonyl (Lớp 11)",
    front: "Riêng Formaldehyde (HCHO) khi tráng bạc với thuốc thử Tollens tạo ra bao nhiêu mol Ag trên 1 mol HCHO?",
    back: "4 mol Ag! (Còn các aldehyde đơn chức khác RCHO chỉ tạo 2 mol Ag).",
  },
  {
    id: "fc-16",
    topic: "Phức chất (Lớp 12)",
    front: "Màu sắc của phức [Cu(H₂O)₆]²⁺ trước và sau khi thêm dung dịch NH₃ dư?",
    back: "[Cu(H₂O)₆]²⁺ có màu xanh lam nhạt → khi thêm NH₃ dư chuyển thành [Cu(NH₃)₄(H₂O)₂]²⁺ màu xanh lam thẫm.",
  },
];
