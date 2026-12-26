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
];

export const PRECIPITATE_NOTES: PrecipitateNote[] = [
  { formula: "BaSO₄", nameIupac: "Barium sulfate", colorName: "Trắng (không tan trong acid)", colorHex: "#F1F5F9", note: "Thuốc thử nhận biết ion SO₄²⁻" },
  { formula: "AgCl", nameIupac: "Silver chloride", colorName: "Trắng (hóa đen ngoài ánh sáng)", colorHex: "#E2E8F0", note: "Nhận biết ion Cl⁻" },
  { formula: "AgBr / AgI", nameIupac: "Silver bromide / iodide", colorName: "Vàng nhạt / Vàng đậm", colorHex: "#FDE047", note: "Nhận biết ion Br⁻ và I⁻" },
  { formula: "Cu(OH)₂", nameIupac: "Copper(II) hydroxide", colorName: "Xanh lam", colorHex: "#38BDF8", note: "Tạo phức xanh lam đậm với glycerol/glucose" },
  { formula: "Fe(OH)₃", nameIupac: "Iron(III) hydroxide", colorName: "Nâu đỏ", colorHex: "#B45309", note: "Đặc trưng nhận biết ion Fe³⁺" },
  { formula: "Fe(OH)₂", nameIupac: "Iron(II) hydroxide", colorName: "Trắng xanh → hóa nâu đỏ", colorHex: "#86EFAC", note: "Dễ bị oxi hóa trong không khí ẩm" },
  { formula: "CuS / PbS", nameIupac: "Copper(II) / Lead(II) sulfide", colorName: "Đen", colorHex: "#334155", note: "Không tan trong acid loãng" },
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
];
