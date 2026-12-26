import type { LessonDetailData } from "./lesson-details";

const MEET_12 = "https://meet.google.com/new";
const SCHED_12 = "Thứ 4 & Chủ nhật • 19:30 – 21:30 • Phòng Hóa 12 – THPTQG Thầy Huy";
const WORD_URL = "https://docs.google.com/document/u/0/";
const PDF_URL = "https://drive.google.com/";

export const LESSONS_GRADE_12_EXTRA: Record<string, LessonDetailData> = {
  "l12-c1-2": {
    id: "l12-c1-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 1,
    chapterTitle: "Ester – Lipid & Xà phòng hóa",
    title: "Phản ứng thủy phân Ester trong môi trường acid (1)",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C1_ThuyPhanEster_Acid.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C1_ThuyPhanEster_Acid.pdf",
    objectives: [
      "Phân biệt đặc điểm thuận nghịch của thủy phân ester trong acid (H₂SO₄ loãng, t°) với thủy phân trong kiềm.",
      "Nhận diện sản phẩm tạo aldehyde/ketone khi thủy phân ester không no (vinyl acetate, isopropenyl acetate).",
    ],
    theorySections: [
      {
        heading: "1. Thủy phân Ester trong môi trường Acid",
        bullets: [
          "Phương trình tổng quát: RCOOR' + H₂O ⇌ (H₂SO₄ loãng, t°) RCOOH + R'OH (phản ứng THUẬN NGHỊCH).",
          "Trường hợp đặc biệt: Ester của vinyl (RCOOCH=CH₂) thủy phân tạo ALDEHYDE (CH₃CHO); ester có nối đôi ở C gắn –O– tạo KETONE.",
        ],
        formulaBox: "CH₃COOC₂H₅ + H₂O ⇌ (H⁺, t°) CH₃COOH + C₂H₅OH",
      },
    ],
    workedExample: {
      prompt: "Viết phương trình thủy phân vinyl acetate (CH₃COOCH=CH₂) trong môi trường acid.",
      steps: [
        "Gốc CH₂=CH–OH không bền tự chuyển vị thành acetaldehyde CH₃CHO.",
        "CH₃COOCH=CH₂ + H₂O —H⁺, t°→ CH₃COOH + CH₃CHO.",
      ],
      answer: "Thu được acetic acid và acetaldehyde (không thu được alcohol).",
    },
    onlineExercises: [
      {
        id: "l12-c1-2-q1",
        question: "Đặc điểm quan trọng nhất của phản ứng thủy phân ester trong môi trường acid là:",
        options: ["Phản ứng một chiều", "Phản ứng thuận nghịch", "Luôn tạo ra muối", "Không cần đun nóng"],
        correctIndex: 1,
        explanation: "Thủy phân ester trong môi trường acid là phản ứng thuận nghịch (còn trong môi trường kiềm là một chiều).",
      },
    ],
  },

  "l12-c1-3": {
    id: "l12-c1-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 1,
    chapterTitle: "Ester – Lipid & Xà phòng hóa",
    title: "Phản ứng xà phòng hóa Ester (2)",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C1_XaPhongHoa_Ester.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C1_XaPhongHoa_Ester.pdf",
    objectives: [
      "Viết phương trình xà phòng hóa (một chiều) và phân biệt ester của alcohol (tỉ lệ 1:1 NaOH) với ester của phenol (tỉ lệ 1:2 NaOH, tạo 2 muối + H₂O).",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng xà phòng hóa & Bẫy Ester của Phenol",
        bullets: [
          "Ester thường: RCOOR' + NaOH —t°→ RCOONa + R'OH (tỉ lệ 1 : 1, phản ứng MỘT CHIỀU).",
          "Ester của phenol (RCOOC₆H₅): tác dụng với NaOH theo tỉ lệ 1 : 2 tạo HAI MUỐI và NƯỚC: RCOOC₆H₅ + 2NaOH —t°→ RCOONa + C₆H₅ONa + H₂O.",
          "Bảo toàn khối lượng: m(ester) + m(NaOH pư) = m(muối) + m(alcohol/H₂O).",
        ],
        formulaBox: "RCOOC₆H₅ + 2NaOH —t°→ RCOONa + C₆H₅ONa + H₂O",
      },
    ],
    workedExample: {
      prompt: "Đun nóng 8,8 gam ethyl acetate (CH₃COOC₂H₅) với dung dịch NaOH dư. Tính khối lượng muối CH₃COONa thu được.",
      steps: [
        "n(ester) = 8,8 / 88 = 0,1 mol ⇒ n(CH₃COONa) = 0,1 mol.",
        "m(muối) = 0,1 × 82 = 8,2 gam.",
      ],
      answer: "8,2 gam CH₃COONa.",
    },
    onlineExercises: [
      {
        id: "l12-c1-3-q1",
        question: "Ester nào sau đây khi đun nóng với dung dịch NaOH dư phản ứng theo tỉ lệ mol 1 : 2 và thu được 2 muối?",
        options: ["Benzyl acetate (CH₃COOCH₂C₆H₅)", "Phenyl acetate (CH₃COOC₆H₅)", "Ethyl acetate", "Methyl formate"],
        correctIndex: 1,
        explanation: "Phenyl acetate là ester của phenol nên phản ứng với 2NaOH tạo CH₃COONa, C₆H₅ONa và H₂O.",
      },
    ],
  },

  "l12-c1-4": {
    id: "l12-c1-4",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 1,
    chapterTitle: "Ester – Lipid & Xà phòng hóa",
    title: "Xà phòng hóa Chất béo (Triglyceride) (3)",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C1_XaPhongHoa_ChatBeo.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C1_XaPhongHoa_ChatBeo.pdf",
    objectives: [
      "Thuộc 4 gốc acid béo kinh điển (Palmitic, Stearic, Oleic, Linoleic) và giải nhanh bài toán xà phòng hóa chất béo bằng BTKL.",
    ],
    theorySections: [
      {
        heading: "1. Bốn chất béo kinh điển & Công thức BTKL",
        bullets: [
          "Tripalmitin: (C₁₅H₃₁COO)₃C₃H₅ (M = 806, no, rắn).",
          "Tristearin: (C₁₇H₃₅COO)₃C₃H₅ (M = 890, no, rắn).",
          "Triolein: (C₁₇H₃₃COO)₃C₃H₅ (M = 884, 3 nối đôi C=C ở gốc, lỏng, cộng 3H₂ → tristearin).",
          "Trilinolein: (C₁₇H₃₁COO)₃C₃H₅ (M = 878, 6 nối đôi C=C ở gốc, lỏng).",
          "Xà phòng hóa: (RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa + C₃H₅(OH)₃ (glycerol, M = 92).",
        ],
        formulaBox: "m(chất béo) + 3·40·n = m(xà phòng) + 92·n   ⇒   m(muối) = m(chất béo) + 28·n",
      },
    ],
    workedExample: {
      prompt: "Xà phòng hóa hoàn toàn 17,8 gam tristearin bằng dung dịch NaOH vừa đủ. Tính khối lượng muối sodium stearate thu được.",
      steps: [
        "n(tristearin) = 17,8 / 890 = 0,02 mol.",
        "Dùng công thức nhanh: m(muối) = 17,8 + 28 × 0,02 = 18,36 gam.",
      ],
      answer: "18,36 gam muối.",
    },
    onlineExercises: [
      {
        id: "l12-c1-4-q1",
        question: "Hydrogen hóa hoàn toàn triolein (xúc tác Ni, t°) thu được chất béo rắn là:",
        options: ["Tripalmitin", "Tristearin", "Trilinolein", "Glycerol"],
        correctIndex: 1,
        explanation: "(C₁₇H₃₃COO)₃C₃H₅ + 3H₂ —Ni, t°→ (C₁₇H₃₅COO)₃C₃H₅ (tristearin).",
      },
    ],
  },

  "l12-c1-5": {
    id: "l12-c1-5",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 1,
    chapterTitle: "Ester – Lipid & Xà phòng hóa",
    title: "Chất béo, Xà phòng & Chất giặt rửa tổng hợp",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C1_XaPhong_ChatGiatRua.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C1_XaPhong_ChatGiatRua.pdf",
    objectives: [
      "Hiểu cơ chế giặt rửa (đầu ưa nước – đuôi kị nước) và so sánh ưu/nhược điểm giữa xà phòng và chất giặt rửa tổng hợp trong nước cứng.",
    ],
    theorySections: [
      {
        heading: "1. So sánh Xà phòng & Chất giặt rửa tổng hợp",
        bullets: [
          "Xà phòng (RCOONa/RCOOK): thân thiện môi trường (dễ phân hủy sinh học), NHƯNG mất tác dụng trong nước cứng vì tạo kết tủa muối Ca²⁺/Mg²⁺ bám lên vải.",
          "Chất giặt rửa tổng hợp (R–SO₃Na, R–OSO₃Na): giặt sạch được cả trong NƯỚC CỨNG, NHƯNG gốc hydrocarbon phân nhánh khó phân hủy sinh học gây ô nhiễm nước.",
          "Vai trò của dung dịch NaCl bão hòa trong điều chế xà phòng: làm giảm độ tan của xà phòng để xà phòng tách lớp rắn nổi lên trên.",
        ],
      },
    ],
    workedExample: {
      prompt: "Giải thích vì sao không nên dùng xà phòng thông thường để giặt quần áo bằng nước giếng khoan có nhiều Ca²⁺, Mg²⁺.",
      steps: [
        "Ion RCOO⁻ của xà phòng kết hợp với Ca²⁺, Mg²⁺ tạo kết tủa (RCOO)₂Ca, (RCOO)₂Mg không tan.",
        "Hậu quả: tốn xà phòng, ít bọt và cặn kết tủa bám làm ố vàng, mục vải.",
      ],
      answer: "Do tạo kết tủa muối calcium/magnesium của acid béo.",
    },
    onlineExercises: [
      {
        id: "l12-c1-5-q1",
        question: "Trong thí nghiệm điều chế xà phòng từ dầu ăn và NaOH, thêm dung dịch NaCl bão hòa vào cuối thí nghiệm nhằm mục đích:",
        options: [
          "Làm chất xúc tác cho phản ứng",
          "Tách xà phòng ra khỏi hỗn hợp (giảm độ tan để xà phòng nổi lên)",
          "Tạo hương thơm cho xà phòng",
          "Trung hòa lượng NaOH dư",
        ],
        correctIndex: 1,
        explanation: "Xà phòng không tan trong dung dịch NaCl bão hòa và nhẹ hơn nên kết tinh nổi thành lớp rắn phía trên.",
      },
    ],
  },

  "l12-c1-6": {
    id: "l12-c1-6",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 1,
    chapterTitle: "Ester – Lipid & Xà phòng hóa",
    title: "Phát âm Ethyl acetate, Methyl formate, Tristearin",
    duration: "35 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C1_DanhPhap_Ester_MuiThom.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C1_DanhPhap_Ester_MuiThom.pdf",
    objectives: [
      "Gọi đúng tên IUPAC các ester phổ biến và ghi nhớ mùi hương hoa quả đặc trưng hay ra thi.",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc gọi tên Ester & Mùi hương đặc trưng",
        bullets: [
          "Tên Ester = Tên gốc R' (từ alcohol) + Tên gốc acid RCOO– (đổi đuôi -ic thành -ate).",
          "Isoamyl acetate (CH₃COOCH₂CH₂CH(CH₃)₂): mùi CHUỐI CHÍN.",
          "Ethyl butyrate (C₃H₇COOC₂H₅) / Ethyl propionate: mùi DỨA CHÍN.",
          "Benzyl acetate (CH₃COOCH₂C₆H₅): mùi HOA NHÀI.",
          "Geranyl acetate: mùi HOA HỒNG.",
        ],
        formulaBox: "Isoamyl acetate (chuối)  |  Ethyl butyrate (dứa)  |  Benzyl acetate (hoa nhài)",
      },
    ],
    workedExample: {
      prompt: "Viết công thức cấu tạo của methyl methacrylate (monomer sản xuất thủy tinh hữu cơ Plexiglas) và isoamyl acetate.",
      steps: [
        "Methyl methacrylate: CH₂=C(CH₃)–COOCH₃.",
        "Isoamyl acetate: CH₃COOCH₂CH₂CH(CH₃)₂.",
      ],
      answer: "CH₂=C(CH₃)COOCH₃ và CH₃COOCH₂CH₂CH(CH₃)₂.",
    },
    onlineExercises: [
      {
        id: "l12-c1-6-q1",
        question: "Ester nào sau đây có mùi thơm đặc trưng của chuối chín?",
        options: ["Ethyl acetate", "Isoamyl acetate", "Benzyl acetate", "Methyl formate"],
        correctIndex: 1,
        explanation: "Isoamyl acetate (3-methylbutyl acetate) là hương liệu tạo mùi chuối chín.",
      },
    ],
  },

  "l12-c1-7": {
    id: "l12-c1-7",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 1,
    chapterTitle: "Ester – Lipid & Xà phòng hóa",
    title: "Mini-đề 3 phần Chương Ester – Lipid",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C1_MiniDe_Ester_Lipid.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C1_MiniDe_Ester_Lipid.pdf",
    objectives: [
      "Luyện đề tổng hợp 3 phần Chương 1 chuẩn cấu trúc THPTQG 2025+ (đồng phân, xà phòng hóa, chỉ số acid/xà phòng hóa).",
    ],
    theorySections: [
      {
        heading: "1. Bảng số đồng phân Ester no đơn chức mạch hở (CₙH₂ₙO₂)",
        bullets: [
          "C₂H₄O₂: 1 ester (HCOOCH₃).",
          "C₃H₆O₂: 2 ester (HCOOC₂H₅, CH₃COOCH₃).",
          "C₄H₈O₂: 4 ester (rất hay hỏi thi!).",
          "C₅H₁₀O₂: 9 ester (công thức nhanh 2^(n-2) chỉ đúng cho n = 2, 3, 4).",
        ],
        formulaBox: "Số đồng phân ester CₙH₂ₙO₂: C₂(1) | C₃(2) | C₄(4) | C₅(9)",
      },
    ],
    workedExample: {
      prompt: "Ứng với công thức phân tử C₄H₈O₂ có bao nhiêu ester đồng phân cấu tạo? Trong đó có mấy ester tráng bạc?",
      steps: [
        "Tổng 4 ester: HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂, CH₃COOC₂H₅, C₂H₅COOCH₃.",
        "Ester tráng bạc phải có dạng HCOOR' ⇒ có 2 đồng phân.",
      ],
      answer: "4 ester, trong đó có 2 ester tráng bạc.",
    },
    onlineExercises: [
      {
        id: "l12-c1-7-q1",
        question: "Số đồng phân cấu tạo là ester ứng với công thức phân tử C₄H₈O₂ là:",
        options: ["2", "3", "4", "6"],
        correctIndex: 2,
        explanation: "Gồm 2 ester formate, 1 ethyl acetate và 1 methyl propionate (tổng 4 đồng phân).",
      },
    ],
  },

  "l12-c2-2": {
    id: "l12-c2-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 2,
    chapterTitle: "Carbohydrate (Glucose – Tinh bột)",
    title: "Glucose tác dụng Cu(OH)₂ & Thuốc thử Tollens",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C2_Glucose_CuOH2_Tollens.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C2_Glucose_CuOH2_Tollens.pdf",
    objectives: [
      "Phân biệt phản ứng của Glucose với Cu(OH)₂ ở nhiệt độ thường (phức xanh lam) vs đun nóng (kết tủa đỏ gạch Cu₂O).",
      "Phân biệt Glucose với Fructose bằng nước Bromine (chỉ Glucose làm mất màu Br₂).",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng nhận diện Glucose & Fructose",
        bullets: [
          "Cả Glucose và Fructose đều hòa tan Cu(OH)₂ tạo dung dịch XANH LAM (nhiều nhóm –OH liền kề) và đều TRÁNG BẠC tạo 2Ag (vì trong môi trường kiềm Fructose chuyển hóa thành Glucose).",
          "Đun nóng với Cu(OH)₂/OH⁻: tạo kết tủa ĐỎ GẠCH Cu₂O.",
          "CHỈ GLUCOSE làm mất màu nước BROMINE (tạo gluconic acid); Fructose KHÔNG làm mất màu nước Br₂ ⇒ thuốc thử duy nhất phân biệt Glucose và Fructose là nước Bromine!",
        ],
        formulaBox: "Phân biệt Glucose vs Fructose → Nước Br₂ (chỉ Glucose mất màu)",
      },
    ],
    workedExample: {
      prompt: "Lên men 36 gam glucose (hiệu suất 75%) thu được V lít khí CO₂ (đkc). Tính V.",
      steps: [
        "C₆H₁₂O₆ —enzyme→ 2C₂H₅OH + 2CO₂.",
        "n(glucose) = 36 / 180 = 0,2 mol ⇒ n(CO₂) = 2 × 0,2 × 75% = 0,3 mol.",
        "V(CO₂) = 0,3 × 24,79 = 7,437 lít.",
      ],
      answer: "7,437 lít CO₂ (đkc).",
    },
    onlineExercises: [
      {
        id: "l12-c2-2-q1",
        question: "Thuốc thử dùng để phân biệt dung dịch glucose và dung dịch fructose là:",
        options: ["Thuốc thử Tollens", "Cu(OH)₂ ở nhiệt độ thường", "Nước bromine", "Dung dịch NaOH"],
        correctIndex: 2,
        explanation: "Glucose có nhóm –CHO nên làm mất màu nước Br₂, còn fructose không làm mất màu nước Br₂.",
      },
    ],
  },

  "l12-c2-3": {
    id: "l12-c2-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 2,
    chapterTitle: "Carbohydrate (Glucose – Tinh bột)",
    title: "Thủy phân Tinh bột & Cellulose",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C2_ThuyPhan_TinhBot_Cellulose.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C2_ThuyPhan_TinhBot_Cellulose.pdf",
    objectives: [
      "So sánh cấu trúc amylose (không nhánh, α-1,4) – amylopectin (phân nhánh, α-1,4 & α-1,6) – cellulose (không nhánh, β-1,4).",
      "Giải bài tập thủy phân tinh bột/cellulose và điều chế cellulose trinitrate (thuốc súng không khói).",
    ],
    theorySections: [
      {
        heading: "1. Tinh bột vs Cellulose (Mắt xích C₆H₁₀O₅, M = 162)",
        bullets: [
          "Thủy phân hoàn toàn cả tinh bột và cellulose (acid/enzyme) đều thu được GLUCOSE (C₆H₁₂O₆, M = 180).",
          "Nhận biết tinh bột: nhỏ dung dịch I₂ tạo màu XANH TÍM đặc trưng (mất màu khi đun nóng, xuất hiện lại khi để nguội).",
          "Cellulose có 3 nhóm –OH tự do mỗi mắt xích: [C₆H₇O₂(OH)₃]ₙ + 3nHNO₃ —H₂SO₄đ, t°→ [C₆H₇O₂(ONO₂)₃]ₙ (M = 297, thuốc súng không khói) + 3nH₂O.",
          "Cellulose tan trong nước Schweizer ([Cu(NH₃)₄](OH)₂).",
        ],
        formulaBox: "M(mắt xích) = 162  |  M(glucose) = 180  |  M(cellulose trinitrate) = 297",
      },
    ],
    workedExample: {
      prompt: "Từ 16,2 kg cellulose tác dụng với HNO₃ đặc dư (H = 80%) thu được bao nhiêu kg cellulose trinitrate?",
      steps: [
        "n(mắt xích) = 16,2 / 162 = 0,1 kmol ⇒ n(sp) = 0,1 × 80% = 0,08 kmol.",
        "m = 0,08 × 297 = 23,76 kg.",
      ],
      answer: "23,76 kg cellulose trinitrate.",
    },
    onlineExercises: [
      {
        id: "l12-c2-3-q1",
        question: "Thành phần nào trong tinh bột có cấu trúc mạch PHÂN NHÁNH?",
        options: ["Amylose", "Amylopectin", "Cellulose", "Saccharose"],
        correctIndex: 1,
        explanation: "Amylopectin chiếm 70–80% tinh bột (nhiều trong gạo nếp), có cấu trúc mạch phân nhánh nhờ liên kết α-1,6-glycoside.",
      },
    ],
  },

  "l12-c2-4": {
    id: "l12-c2-4",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 2,
    chapterTitle: "Carbohydrate (Glucose – Tinh bột)",
    title: "Mini-đề Carbohydrate chuẩn THPTQG",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C2_MiniDe_Carbohydrate.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C2_MiniDe_Carbohydrate.pdf",
    objectives: [
      "Tổng ôn toàn diện 5 đại diện: Glucose, Fructose, Saccharose, Maltose, Tinh bột, Cellulose.",
    ],
    theorySections: [
      {
        heading: "1. Bảng so sánh siêu tốc 6 Carbohydrate",
        bullets: [
          "Tráng bạc được: Glucose, Fructose, Maltose (Saccharose, Tinh bột, Cellulose KHÔNG tráng bạc, nhưng sản phẩm thủy phân của chúng thì CÓ!).",
          "Hòa tan Cu(OH)₂ tạo phức xanh lam: Glucose, Fructose, Saccharose, Maltose.",
          "Thủy phân trong acid: Saccharose (→ Glu + Fru), Maltose (→ 2 Glu), Tinh bột & Cellulose (→ n Glu).",
        ],
      },
    ],
    workedExample: {
      prompt: "Thủy phân hoàn toàn 34,2 gam saccharose rồi cho toàn bộ sản phẩm tráng bạc dư. Tính khối lượng Ag thu được.",
      steps: [
        "n(saccharose) = 34,2 / 342 = 0,1 mol → tạo 0,1 mol glucose + 0,1 mol fructose.",
        "Cả 2 đều tráng bạc tạo 2Ag ⇒ n(Ag) = 4 × 0,1 = 0,4 mol ⇒ m(Ag) = 43,2 gam.",
      ],
      answer: "43,2 gam Ag.",
    },
    onlineExercises: [
      {
        id: "l12-c2-4-q1",
        question: "Carbohydrate nào sau đây KHÔNG tham gia phản ứng thủy phân?",
        options: ["Saccharose", "Fructose", "Tinh bột", "Cellulose"],
        correctIndex: 1,
        explanation: "Glucose và Fructose là monosaccharide (đường đơn) nên không bị thủy phân.",
      },
    ],
  },

  "l12-c3-2": {
    id: "l12-c3-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 3,
    chapterTitle: "Amine, Amino acid, Peptide & Protein",
    title: "Đọc tên Glycine, Alanine, Valine, Lysine, Glutamic acid",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C3_5AminoAcid_KinhDien.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C3_5AminoAcid_KinhDien.pdf",
    objectives: [
      "Thuộc làu công thức, phân tử khối M và màu quỳ tím của 5 α-amino acid kinh điển trong mọi đề thi THPTQG.",
    ],
    theorySections: [
      {
        heading: "1. Bảng 5 Amino Acid BẮT BUỘC THUỘC",
        bullets: [
          "Glycine (Gly): H₂N–CH₂–COOH (C₂H₅NO₂, M = 75) → 1 NH₂, 1 COOH → quỳ tím KHÔNG đổi màu.",
          "Alanine (Ala): CH₃–CH(NH₂)–COOH (C₃H₇NO₂, M = 89) → quỳ tím KHÔNG đổi màu.",
          "Valine (Val): (CH₃)₂CH–CH(NH₂)–COOH (C₅H₁₁NO₂, M = 117) → quỳ tím KHÔNG đổi màu.",
          "Lysine (Lys): H₂N–(CH₂)₄–CH(NH₂)–COOH (C₆H₁₄N₂O₂, M = 146) → 2 NH₂, 1 COOH → quỳ tím hóa XANH.",
          "Glutamic acid (Glu): HOOC–(CH₂)₂–CH(NH₂)–COOH (C₅H₉NO₄, M = 147) → 1 NH₂, 2 COOH → quỳ tím hóa ĐỎ (muối monosodium glutamate là mì chính/bột ngọt).",
        ],
        formulaBox: "Gly (75) | Ala (89) | Val (117) | Lys (146, xanh quỳ) | Glu (147, đỏ quỳ)",
      },
    ],
    workedExample: {
      prompt: "Phân biệt 3 dung dịch: Glycine, Lysine, Glutamic acid chỉ bằng giấy quỳ tím.",
      steps: [
        "Quỳ tím không đổi màu → Glycine.",
        "Quỳ tím hóa xanh → Lysine (2 nhóm –NH₂ > 1 nhóm –COOH).",
        "Quỳ tím hóa đỏ → Glutamic acid (2 nhóm –COOH > 1 nhóm –NH₂).",
      ],
      answer: "Chỉ cần dùng giấy quỳ tím.",
    },
    onlineExercises: [
      {
        id: "l12-c3-2-q1",
        question: "Dung dịch amino acid nào sau đây làm giấy quỳ tím chuyển sang màu XANH?",
        options: ["Glycine", "Alanine", "Lysine", "Glutamic acid"],
        correctIndex: 2,
        explanation: "Lysine có 2 nhóm –NH₂ và 1 nhóm –COOH nên môi trường có tính base yếu làm xanh quỳ tím.",
      },
    ],
  },

  "l12-c3-4": {
    id: "l12-c3-4",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 3,
    chapterTitle: "Amine, Amino acid, Peptide & Protein",
    title: "Phản ứng màu Biuret của Peptide & Protein",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C3_Biuret_Peptide_Protein.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C3_Biuret_Peptide_Protein.pdf",
    objectives: [
      "Nhận biết điều kiện phản ứng màu Biuret (từ tripeptide trở lên, tức có ≥ 2 liên kết peptide –CO–NH–) tạo phức màu TÍM với Cu(OH)₂.",
      "Hiểu sự đông tụ protein bởi nhiệt, acid, base, muối kim loại nặng và phản ứng với HNO₃ đặc (màu vàng).",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng màu Biuret & Tính chất Protein",
        bullets: [
          "Peptide có từ 2 liên kết peptide trở lên (tripeptide: Gly–Ala–Val, tetrapeptide, polypeptide, protein như lòng trắng trứng) phản ứng với Cu(OH)₂/OH⁻ tạo phức màu TÍM đặc trưng (phản ứng Biuret).",
          "Lưu ý bẫy: Dipeptide (chỉ có 1 liên kết peptide, ví dụ Gly–Ala) KHÔNG có phản ứng màu Biuret!",
          "Tính M(peptide) nhanh: M(n-peptide) = Σ M(amino acid) − 18 × (n − 1).",
        ],
        formulaBox: "Tripeptide trở lên (≥ 2 LK peptide) + Cu(OH)₂ → Màu TÍM (Biuret)",
      },
    ],
    workedExample: {
      prompt: "Tính phân tử khối của tripeptide Gly–Ala–Val và cho biết nó có phản ứng màu Biuret không.",
      steps: [
        "M(Gly–Ala–Val) = 75 + 89 + 117 - 18×2 = 245.",
        "Có 2 liên kết peptide ⇒ CÓ phản ứng màu Biuret (tạo màu tím).",
      ],
      answer: "M = 245; có phản ứng màu Biuret.",
    },
    onlineExercises: [
      {
        id: "l12-c3-4-q1",
        question: "Chất nào sau đây KHÔNG có phản ứng màu Biuret với Cu(OH)₂ trong môi trường kiềm?",
        options: ["Gly–Ala–Gly", "Albumin (lòng trắng trứng)", "Gly–Ala", "Val–Gly–Ala–Val"],
        correctIndex: 2,
        explanation: "Gly–Ala là dipeptide (chỉ có 1 liên kết peptide) nên không tạo phức màu tím Biuret.",
      },
    ],
  },

  "l12-c3-5": {
    id: "l12-c3-5",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 3,
    chapterTitle: "Amine, Amino acid, Peptide & Protein",
    title: "Mini-đề Hợp chất chứa Nitrogen",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C3_MiniDe_HopChatNitrogen.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C3_MiniDe_HopChatNitrogen.pdf",
    objectives: [
      "Tổng ôn bài toán điện di (di chuyển của amino acid theo pH), so sánh lực base amine và thủy phân peptide.",
    ],
    theorySections: [
      {
        heading: "1. Kỹ thuật giải câu Điện di Amino acid (Mới trong GDPT 2018)",
        bullets: [
          "Ở pH thấp (môi trường acid, pH < pI): amino acid nhận H⁺ tạo CATION (+) → di chuyển về cực ÂM (cathode).",
          "Ở pH cao (môi trường base, pH > pI): amino acid nhường H⁺ tạo ANION (−) → di chuyển về cực DƯƠNG (anode).",
          "Tại pH ≈ pI (điểm đẳng điện: Gly/Ala ≈ 6; Glu ≈ 3,2; Lys ≈ 9,7): tồn tại dạng ion lưỡng cực (tổng điện tích = 0) → hầu như KHÔNG di chuyển.",
        ],
        formulaBox: "pH < pI → Cation (+) về cực ÂM   |   pH > pI → Anion (−) về cực DƯƠNG",
      },
    ],
    workedExample: {
      prompt: "Đặt hỗn hợp Gly (pI = 6), Lys (pI = 9,7), Glu (pI = 3,2) vào điện trường ở pH = 6. Xác định chiều di chuyển của mỗi chất.",
      steps: [
        "Gly (pI = 6 = pH): đứng yên ở giữa.",
        "Lys (pH = 6 < 9,7): tích điện dương (+) → về cực âm (cathode).",
        "Glu (pH = 6 > 3,2): tích điện âm (−) → về cực dương (anode).",
      ],
      answer: "Gly đứng yên; Lys về cực âm; Glu về cực dương.",
    },
    onlineExercises: [
      {
        id: "l12-c3-5-q1",
        question: "Ở pH = 6, khi đặt dung dịch hỗn hợp Glycine, Lysine và Glutamic acid vào điện trường, chất di chuyển về cực DƯƠNG là:",
        options: ["Glycine", "Lysine", "Glutamic acid", "Cả ba đều đứng yên"],
        correctIndex: 2,
        explanation: "Glutamic acid có pI ≈ 3,2 < 6 nên ở pH = 6 nó tồn tại dạng anion (mang điện âm) và chạy về cực dương.",
      },
    ],
  },

  "l12-c4-2": {
    id: "l12-c4-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 4,
    chapterTitle: "Polymer & Vật liệu Polymer",
    title: "Điều chế PE, PVC, Tơ nylon-6,6 & Cao su buna",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C4_DieuChe_Polymer_To_CaoSu.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C4_DieuChe_Polymer_To_CaoSu.pdf",
    objectives: [
      "Phân loại chính xác polymer trùng hợp (PE, PP, PVC, PS, PMMA, cao su buna, tơ nitron) vs trùng ngưng (nylon-6,6, tơ lapsan PET).",
      "Phân biệt tơ thiên nhiên, tơ bán tổng hợp (visco, cellulose acetate) và tơ tổng hợp.",
    ],
    theorySections: [
      {
        heading: "1. Bảng phân loại Polymer hay thi THPTQG",
        bullets: [
          "Trùng hợp: PE (ethylene), PP (propylene), PVC (vinyl chloride), PS (styrene), PMMA (methyl methacrylate), Tơ nitron/olon (acrylonitrile CH₂=CH–CN), Cao su buna (buta-1,3-diene).",
          "Trùng ngưng: Nylon-6,6 (hexamethylenediamine + adipic acid), Tơ lapsan/nhựa PET (ethylene glycol + terephthalic acid).",
          "Tơ bán tổng hợp (nhân tạo): Tơ visco, tơ cellulose acetate (xuất phát từ cellulose tự nhiên).",
        ],
        formulaBox: "Tơ bán tổng hợp = Visco + Cellulose acetate   |   Trùng ngưng = Nylon-6,6 + PET",
      },
    ],
    workedExample: {
      prompt: "Tính hệ số polymer hóa (n) của một đoạn mạch PVC (–CH₂–CHCl–)ₙ có phân tử khối trung bình là 125.000.",
      steps: [
        "M(mắt xích C₂H₃Cl) = 24 + 3 + 35,5 = 62,5.",
        "n = 125.000 / 62,5 = 2.000 mắt xích.",
      ],
      answer: "n = 2.000.",
    },
    onlineExercises: [
      {
        id: "l12-c4-2-q1",
        question: "Loại tơ nào sau đây thuộc nhóm tơ bán tổng hợp (nhân tạo)?",
        options: ["Tơ tằm", "Tơ nylon-6,6", "Tơ visco", "Tơ nitron"],
        correctIndex: 2,
        explanation: "Tơ visco và tơ cellulose acetate được chế biến hóa học từ polymer thiên nhiên (cellulose) nên gọi là tơ bán tổng hợp.",
      },
    ],
  },

  "l12-c4-3": {
    id: "l12-c4-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 4,
    chapterTitle: "Polymer & Vật liệu Polymer",
    title: "Mini-đề Polymer",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C4_MiniDe_Polymer.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C4_MiniDe_Polymer.pdf",
    objectives: [
      "Nhận diện cấu trúc mạch polymer (không nhánh, phân nhánh, mạng không gian) và giải pháp giảm thiểu rác thải nhựa (3R).",
    ],
    theorySections: [
      {
        heading: "1. Ba dạng mạch Polymer",
        bullets: [
          "Mạng không gian (khâu mạch): CAO SU LƯU HÓA, nhựa BAKELITE (nhựa rezit).",
          "Mạch phân nhánh: AMYLOPECTIN, GLYCOGEN.",
          "Mạch không nhánh: hầu hết các polymer còn lại (PE, PVC, tinh bột amylose, cellulose, nylon-6,6...).",
        ],
      },
    ],
    workedExample: {
      prompt: "Vì sao không nên đốt rác thải nhựa PVC ngoài trời?",
      steps: [
        "PVC chứa nguyên tố Chlorine (–CH₂–CHCl–)ₙ.",
        "Khi đốt cháy sinh ra khí HCl độc hại và các hợp chất dioxin cực độc gây ung thư và ô nhiễm không khí.",
      ],
      answer: "Vì sinh khí HCl và dioxin cực độc.",
    },
    onlineExercises: [
      {
        id: "l12-c4-3-q1",
        question: "Polymer nào sau đây có cấu trúc mạch mạng không gian?",
        options: ["Polyethylene (PE)", "Amylopectin", "Cao su lưu hóa", "PVC"],
        correctIndex: 2,
        explanation: "Cao su lưu hóa có các cầu nối disulfide (–S–S–) khâu mạch tạo mạng không gian 3 chiều bền và đàn hồi.",
      },
    ],
  },

  "l12-c5-2": {
    id: "l12-c5-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 5,
    chapterTitle: "Pin điện hóa & Điện phân",
    title: "Viết quá trình Anode – Cathode khi điện phân",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C5_Anode_Cathode_DienPhan.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C5_Anode_Cathode_DienPhan.pdf",
    objectives: [
      "Ghi nhớ câu thần chú bất biến: Anode luôn Oxi hóa – Cathode luôn Khử (cả trong Pin điện và Bình điện phân!).",
      "Xác định chính xác thứ tự điện phân các ion tại Cathode (−) và Anode (+).",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc thứ tự Điện phân dung dịch (điện cực trơ)",
        bullets: [
          "Tại Cathode (cực âm −, xảy ra sự KHỬ): cation có tính oxi hóa mạnh hơn bị khử trước: Ag⁺ > Fe³⁺ > Cu²⁺ > H⁺(acid) > H₂O (2H₂O + 2e → H₂↑ + 2OH⁻). Các ion Na⁺, K⁺, Ca²⁺, Mg²⁺, Al³⁺ KHÔNG bị điện phân trong dung dịch!",
          "Tại Anode (cực dương +, xảy ra sự OXI HÓA): anion không có oxygen (Cl⁻, Br⁻, I⁻) bị oxi hóa trước (2Cl⁻ → Cl₂ + 2e); các anion có oxygen (SO₄²⁻, NO₃⁻, CO₃²⁻) KHÔNG bị điện phân mà H₂O bị oxi hóa (2H₂O → O₂↑ + 4H⁺ + 4e).",
          "Định luật Faraday: n(e trao đổi) = (I · t) / F   (với F = 96500 C/mol).",
        ],
        formulaBox: "n(e) = I·t / 96500   |   Cathode (−): Khử   |   Anode (+): Oxi hóa",
      },
    ],
    workedExample: {
      prompt: "Điện phân dung dịch CuSO₄ với điện cực trơ bằng dòng điện I = 5 A trong 1930 giây. Tính khối lượng Cu bám ở cathode.",
      steps: [
        "n(e) = (5 × 1930) / 96500 = 0,1 mol.",
        "Tại cathode: Cu²⁺ + 2e → Cu ⇒ n(Cu) = 0,1 / 2 = 0,05 mol.",
        "m(Cu) = 0,05 × 64 = 3,2 gam.",
      ],
      answer: "3,2 gam Cu.",
    },
    onlineExercises: [
      {
        id: "l12-c5-2-q1",
        question: "Khi điện phân dung dịch NaCl (điện cực trơ, có màng ngăn), chất khí thoát ra ở cực ÂM (cathode) là:",
        options: ["Cl₂", "O₂", "H₂", "HCl"],
        correctIndex: 2,
        explanation: "Na⁺ không bị điện phân trong dung dịch nên H₂O bị khử tại cathode: 2H₂O + 2e → H₂↑ + 2OH⁻.",
      },
    ],
  },

  "l12-c5-4": {
    id: "l12-c5-4",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 5,
    chapterTitle: "Pin điện hóa & Điện phân",
    title: "Mini-đề Pin điện & Điện phân",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C5_MiniDe_PinDien_DienPhan.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C5_MiniDe_PinDien_DienPhan.pdf",
    objectives: [
      "Tính nhanh sức điện động chuẩn E°(pin) = E°(cathode) − E°(anode) và dự đoán chiều phản ứng theo quy tắc alpha.",
    ],
    theorySections: [
      {
        heading: "1. Công thức Pin Galvani chuẩn GDPT 2018",
        bullets: [
          "E°(pin) = E°(cực dương/cathode) − E°(cực âm/anode) > 0.",
          "Trong pin Zn–Cu: E°(Zn²⁺/Zn) = -0,76 V (anode, cực âm, bị ăn mòn) và E°(Cu²⁺/Cu) = +0,34 V (cathode, cực dương, Cu bám vào).",
          "E°(pin Zn–Cu) = 0,34 − (−0,76) = 1,10 V. Electron chạy từ Anode (Zn) sang Cathode (Cu) qua dây dẫn ngoài.",
        ],
        formulaBox: "E°(pin) = E°(cathode) − E°(anode)   |   Dòng e: Anode (−) → Cathode (+)",
      },
    ],
    workedExample: {
      prompt: "Cho E°(Mg²⁺/Mg) = -2,36 V và E°(Ag⁺/Ag) = +0,80 V. Tính sức điện động chuẩn của pin Galvani Mg–Ag.",
      steps: [
        "Mg có thế điện cực nhỏ hơn → Anode (−); Ag có thế lớn hơn → Cathode (+).",
        "E°(pin) = 0,80 − (−2,36) = 3,16 V.",
      ],
      answer: "E°(pin) = 3,16 V.",
    },
    onlineExercises: [
      {
        id: "l12-c5-4-q1",
        question: "Trong pin điện hóa Zn – Cu, quá trình xảy ra ở cực ÂM (anode) là:",
        options: ["Cu²⁺ + 2e → Cu", "Zn → Zn²⁺ + 2e", "Zn²⁺ + 2e → Zn", "Cu → Cu²⁺ + 2e"],
        correctIndex: 1,
        explanation: "Tại anode (−) luôn xảy ra sự oxi hóa kim loại mạnh hơn: Zn → Zn²⁺ + 2e.",
      },
    ],
  },

  "l12-c6-1": {
    id: "l12-c6-1",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 6,
    chapterTitle: "Đại cương về Kim loại",
    title: "Dãy hoạt động hóa học kim loại chuẩn IUPAC",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C6_DayHoatDong_KimLoai.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C6_DayHoatDong_KimLoai.pdf",
    objectives: [
      "Thuộc 4 tính chất vật lí chung của kim loại (dẻo, dẫn điện, dẫn nhiệt, ánh kim) do electron tự do gây ra và 4 kỉ lục kim loại.",
      "Nắm 3 phương pháp tách kim loại (điện phân nóng chảy, nhiệt luyện, thủy luyện).",
    ],
    theorySections: [
      {
        heading: "1. Kỉ lục Kim loại & 3 Phương pháp tách kim loại",
        bullets: [
          "Dẫn điện & dẫn nhiệt tốt nhất: Ag > Cu > Au > Al > Fe. Dẻo nhất: Au. Cứng nhất: Cr. Nóng chảy cao nhất: W (Tungsten). Nóng chảy thấp nhất: Hg (lỏng). Nhẹ nhất: Li. Nặng nhất: Os.",
          "Điện phân nóng chảy: tách kim loại MẠNH (K, Na, Ca, Mg, Al: điện phân Al₂O₃ nóng chảy có cryolite Na₃AlF₆).",
          "Nhiệt luyện (dùng CO, H₂, C, Al khử oxide ở t° cao) & Thủy luyện (dùng kim loại mạnh đẩy yếu): tách kim loại TRUNG BÌNH & YẾU (sau Al như Zn, Fe, Cu, Ag).",
        ],
        formulaBox: "K→Al: Điện phân nóng chảy   |   Sau Al (Zn→Au): Nhiệt luyện / Thủy luyện / Đpdd",
      },
    ],
    workedExample: {
      prompt: "Vì sao trong công nghiệp sản xuất nhôm (Al) từ quặng bauxite (Al₂O₃), người ta phải trộn thêm cryolite (Na₃AlF₆)?",
      steps: [
        "1. Hạ nhiệt độ nóng chảy của Al₂O₃ từ ~2050 °C xuống ~900 °C giúp tiết kiệm điện năng.",
        "2. Tăng độ dẫn điện của hỗn hợp nóng chảy và tạo lớp xỉ nổi lên trên ngăn Al nóng chảy bị O₂ không khí oxi hóa.",
      ],
      answer: "Hạ t° nóng chảy, tăng độ dẫn điện và bảo vệ Al nóng chảy.",
    },
    onlineExercises: [
      {
        id: "l12-c6-1-q1",
        question: "Phương pháp duy nhất để điều chế kim loại Aluminium (Al) từ Al₂O₃ trong công nghiệp là:",
        options: ["Nhiệt luyện bằng CO", "Thủy luyện", "Điện phân nóng chảy", "Điện phân dung dịch"],
        correctIndex: 2,
        explanation: "Al là kim loại hoạt động mạnh nên chỉ tách được bằng điện phân nóng chảy Al₂O₃ (có mặt cryolite).",
      },
    ],
  },

  "l12-c6-2": {
    id: "l12-c6-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 6,
    chapterTitle: "Đại cương về Kim loại",
    title: "Kim loại tác dụng Acid & Dung dịch muối",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C6_KimLoai_Acid_Muoi.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C6_KimLoai_Acid_Muoi.pdf",
    objectives: [
      "Áp dụng quy tắc Alpha (cặp Fe³⁺/Fe²⁺ nằm giữa Cu²⁺/Cu và Ag⁺/Ag) để viết đúng phản ứng của Fe, Cu với dung dịch muối.",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc Alpha & Bộ ba kinh điển Cu²⁺/Cu — Fe³⁺/Fe²⁺ — Ag⁺/Ag",
        bullets: [
          "Cu tan được trong dung dịch FeCl₃: Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺ (dù Cu đứng sau Fe trong dãy hoạt động!).",
          "Fe tác dụng với AgNO₃ DƯ tạo muối Fe³⁺: Fe + 2Ag⁺ → Fe²⁺ + 2Ag; sau đó Fe²⁺ + Ag⁺(dư) → Fe³⁺ + Ag↓.",
          "Khối lượng muối chloride khi KL + HCl: m(muối) = m(KL) + 71·n(H₂); muối sulfate (H₂SO₄ loãng): m(muối) = m(KL) + 96·n(H₂).",
        ],
        formulaBox: "Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺   |   m(muối Cl⁻) = m(KL) + 71·n(H₂)",
      },
    ],
    workedExample: {
      prompt: "Cho 10 gam hỗn hợp Mg và Fe tác dụng hoàn toàn với HCl dư thu được 0,3 mol H₂. Tính khối lượng muối chloride khan thu được.",
      steps: [
        "n(HCl) = 2·n(H₂) = 0,6 mol ⇒ n(Cl⁻ trong muối) = 0,6 mol.",
        "m(muối) = 10 + 71 × 0,3 = 31,3 gam.",
      ],
      answer: "31,3 gam muối.",
    },
    onlineExercises: [
      {
        id: "l12-c6-2-q1",
        question: "Dung dịch muối nào sau đây hòa tan được kim loại đồng (Cu)?",
        options: ["FeCl₂", "ZnSO₄", "FeCl₃", "MgCl₂"],
        correctIndex: 2,
        explanation: "Theo quy tắc alpha, Cu + 2FeCl₃ → CuCl₂ + 2FeCl₂.",
      },
    ],
  },

  "l12-c6-3": {
    id: "l12-c6-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 6,
    chapterTitle: "Đại cương về Kim loại",
    title: "Ăn mòn điện hóa & Phương pháp bảo vệ kim loại",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C6_AnMonDienHoa_BaoVeKimLoai.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C6_AnMonDienHoa_BaoVeKimLoai.pdf",
    objectives: [
      "Nhận diện đủ 3 điều kiện xảy ra ăn mòn điện hóa và giải thích phương pháp bảo vệ điện hóa (gắn tấm kẽm Zn vào vỏ tàu biển bằng thép).",
    ],
    theorySections: [
      {
        heading: "1. Ba điều kiện Ăn mòn điện hóa & Phương pháp bảo vệ",
        bullets: [
          "Điều kiện ĐỒNG THỜI: (1) 2 điện cực khác bản chất (2 kim loại hoặc kim loại – phi kim như Fe–C trong gang/thép); (2) Tiếp xúc trực tiếp hoặc qua dây dẫn; (3) Cùng tiếp xúc với dung dịch chất điện li.",
          "Kim loại MẠNH hơn làm cực âm (anode) và BỊ ĂN MÒN.",
          "Bảo vệ vỏ tàu biển bằng thép (Fe): gắn các tấm Kẽm (Zn) ở phần chìm dưới nước biển → Zn mạnh hơn Fe nên Zn bị ăn mòn thay cho vỏ thép (phương pháp điện hóa / anode hi sinh).",
        ],
        formulaBox: "Ăn mòn điện hóa: Kim loại MẠNH hơn = Anode (−) = Bị ăn mòn",
      },
    ],
    workedExample: {
      prompt: "Nhúng thanh sắt (Fe) có gắn thêm vài giọt dung dịch CuSO₄ vào dung dịch H₂SO₄ loãng thấy bọt khí H₂ thoát ra nhanh hơn rất nhiều. Giải thích.",
      steps: [
        "Fe đẩy Cu tạo lớp Cu bám trực tiếp lên thanh Fe ⇒ xuất hiện cặp điện cực Fe–Cu cùng nhúng trong dung dịch điện li H₂SO₄.",
        "Xảy ra ăn mòn điện hóa (Fe làm anode bị ăn mòn nhanh, H₂ thoát ra trên bề mặt Cu).",
      ],
      answer: "Do xảy ra ăn mòn điện hóa giữa cặp điện cực Fe – Cu.",
    },
    onlineExercises: [
      {
        id: "l12-c6-3-q1",
        question: "Để bảo vệ vỏ tàu biển làm bằng thép theo phương pháp điện hóa, người ta thường gắn vào mặt ngoài vỏ tàu những tấm kim loại nào?",
        options: ["Đồng (Cu)", "Kẽm (Zn)", "Chì (Pb)", "Bạc (Ag)"],
        correctIndex: 1,
        explanation: "Zn có tính khử mạnh hơn Fe nên Zn đóng vai trò anode bị ăn mòn thay cho vỏ tàu bằng thép.",
      },
    ],
  },

  "l12-c6-4": {
    id: "l12-c6-4",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 6,
    chapterTitle: "Đại cương về Kim loại",
    title: "Mini-đề Đại cương Kim loại",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C6_MiniDe_DaiCuongKimLoai.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C6_MiniDe_DaiCuongKimLoai.pdf",
    objectives: [
      "Tổng ôn bài toán tăng giảm khối lượng thanh kim loại nhúng vào dung dịch muối và hợp kim phổ biến.",
    ],
    theorySections: [
      {
        heading: "1. Tăng giảm khối lượng khi nhúng thanh kim loại vào muối",
        bullets: [
          "Δm(thanh kim loại) = m(kim loại bám vào) − m(kim loại tan ra).",
          "Hợp kim quan trọng: Gang (Fe–C, 2–5% C), Thép (Fe–C, <2% C), Inox (Fe–Cr–Ni chống gỉ), Duralumin (Al–Cu–Mg nhẹ bền dùng làm vỏ máy bay).",
        ],
        formulaBox: "Δm(tăng) = m(KL bám) − m(KL tan)",
      },
    ],
    workedExample: {
      prompt: "Nhúng thanh Fe vào dung dịch CuSO₄, sau phản ứng khối lượng thanh Fe tăng 0,8 gam. Tính số mol Fe đã phản ứng.",
      steps: [
        "Fe + CuSO₄ → FeSO₄ + Cu (cứ 1 mol Fe tan ra 56g thì 1 mol Cu bám vào 64g → tăng 8g).",
        "n(Fe pư) = 0,8 / (64 - 56) = 0,1 mol.",
      ],
      answer: "0,1 mol Fe.",
    },
    onlineExercises: [
      {
        id: "l12-c6-4-q1",
        question: "Thành phần chính của thép không gỉ (Inox) ngoài sắt và carbon còn có hai kim loại quan trọng là:",
        options: ["Cu và Zn", "Cr và Ni", "Al và Mg", "Pb và Sn"],
        correctIndex: 1,
        explanation: "Chromium (Cr) và Nickel (Ni) tạo lớp màng oxide bền bảo vệ thép không bị gỉ sét.",
      },
    ],
  },

  "l12-c7-1": {
    id: "l12-c7-1",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 7,
    chapterTitle: "Nguyên tố nhóm IA & IIA",
    title: "Kim loại kiềm, NaHCO₃, Na₂CO₃ & Quy trình Solvay",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C7_Kiem_Solvay_NaHCO3.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C7_Kiem_Solvay_NaHCO3.pdf",
    objectives: [
      "Nắm màu ngọn lửa đặc trưng của nhóm IA–IIA (Li đỏ tía, Na vàng, K tím, Ca đỏ cam, Ba lục vàng).",
      "Hiểu nguyên lí quy trình Solvay sản xuất soda (Na₂CO₃) và tính chất lưỡng tính của baking soda (NaHCO₃).",
    ],
    theorySections: [
      {
        heading: "1. Quy trình Solvay & Màu ngọn lửa IA – IIA",
        bullets: [
          "Màu ngọn lửa (rất hay thi): Na⁺ (vàng tươi), K⁺ (tím nhạt), Li⁺ (đỏ tía), Ca²⁺ (đỏ cam), Sr²⁺ (đỏ son), Ba²⁺ (vàng lục).",
          "Quy trình Solvay: NaCl + NH₃ + CO₂ + H₂O ⇌ NaHCO₃↓(ít tan) + NH₄Cl; sau đó nung 2NaHCO₃ —t°→ Na₂CO₃ + CO₂ + H₂O (thu hồi CO₂ và NH₃ tái sử dụng).",
          "NaHCO₃ (baking soda): chất lưỡng tính (tác dụng cả HCl và NaOH), dùng làm bột nở bánh, thuốc giảm đau dạ dày (trung hòa HCl dư).",
        ],
        formulaBox: "Na⁺ (Vàng) | K⁺ (Tím) | Ca²⁺ (Đỏ cam) | Ba²⁺ (Lục vàng)",
      },
    ],
    workedExample: {
      prompt: "Vì sao người bị đau dạ dày do dư acid HCl thường được khuyên dùng thuốc có chứa NaHCO₃?",
      steps: [
        "NaHCO₃ phản ứng nhẹ nhàng trung hòa HCl dư trong dịch vị: NaHCO₃ + HCl → NaCl + CO₂↑ + H₂O.",
      ],
      answer: "Trung hòa lượng acid HCl dư trong dạ dày.",
    },
    onlineExercises: [
      {
        id: "l12-c7-1-q1",
        question: "Khi đốt nóng muối của kim loại Sodium (Na) trên ngọn lửa đèn khí không màu, ngọn lửa chuyển sang màu gì?",
        options: ["Đỏ cam", "Vàng", "Tím", "Xanh lục"],
        correctIndex: 1,
        explanation: "Ion Na⁺ cháy cho ngọn lửa màu vàng tươi rất đặc trưng.",
      },
    ],
  },

  "l12-c7-3": {
    id: "l12-c7-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 7,
    chapterTitle: "Nguyên tố nhóm IA & IIA",
    title: "Mini-đề Nhóm IA – IIA",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C7_MiniDe_NhomIA_IIA.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C7_MiniDe_NhomIA_IIA.pdf",
    objectives: [
      "Tổng ôn phân loại nước cứng (tạm thời, vĩnh cửu, toàn phần) và chọn đúng hóa chất làm mềm nước cứng.",
    ],
    theorySections: [
      {
        heading: "1. Bảng chọn hóa chất làm mềm Nước cứng",
        bullets: [
          "Nước cứng tạm thời (chứa HCO₃⁻): làm mềm bằng ĐUN SÔI, Ca(OH)₂ vừa đủ, NaOH, Na₂CO₃, Na₃PO₄.",
          "Nước cứng vĩnh cửu (chứa Cl⁻, SO₄²⁻) & Toàn phần: chỉ dùng Na₂CO₃ (soda), Na₃PO₄ hoặc phương pháp trao đổi ion (KHÔNG đun sôi được!).",
          "Thạch cao sống: CaSO₄·2H₂O; Thạch cao nung (bó bột, đúc tượng): CaSO₄·0,5H₂O (hoặc CaSO₄·H₂O).",
        ],
        formulaBox: "Làm mềm mọi loại nước cứng → Na₂CO₃ hoặc Na₃PO₄ hoặc Trao đổi ion",
      },
    ],
    workedExample: {
      prompt: "Viết phương trình xảy ra khi đun sôi nước cứng tạm thời chứa Ca(HCO₃)₂.",
      steps: [
        "Ca(HCO₃)₂ —t°→ CaCO₃↓ + CO₂↑ + H₂O (tạo lớp cặn trắng đóng dưới đáy ấm đun nước).",
      ],
      answer: "Tạo kết tủa CaCO₃ lắng xuống, loại bỏ ion Ca²⁺ khỏi nước.",
    },
    onlineExercises: [
      {
        id: "l12-c7-3-q1",
        question: "Hóa chất nào sau đây làm mềm được CẢ nước cứng tạm thời và nước cứng vĩnh cửu?",
        options: ["HCl", "NaCl", "Na₂CO₃", "Ca(OH)₂"],
        correctIndex: 2,
        explanation: "Ion CO₃²⁻ kết tủa hoàn toàn Ca²⁺ và Mg²⁺ trong mọi loại nước cứng (CaCO₃↓, MgCO₃↓).",
      },
    ],
  },

  "l12-c8-2": {
    id: "l12-c8-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 8,
    chapterTitle: "Kim loại chuyển tiếp & Phức chất",
    title: "Phản ứng tạo phức [Cu(NH₃)₄(H₂O)₂]²⁺ xanh lam thẫm",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C8_PhucChat_Cu_NH3.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C8_PhucChat_Cu_NH3.pdf",
    objectives: [
      "Giải thích hiện tượng nhỏ từ từ dung dịch NH₃ đến dư vào dung dịch CuSO₄ (kết tủa xanh nhạt tan dần tạo dung dịch xanh lam thẫm).",
      "Phân biệt phản ứng thế phối tử với HCl đặc ([CuCl₄]²⁻ màu vàng).",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng thế phối tử kinh điển của Phức chất Đồng(II)",
        bullets: [
          "Trong nước, ion Cu²⁺ tồn tại dạng phức aqua [Cu(H₂O)₆]²⁺ có màu XANH LAM NHẠT.",
          "Thêm vài giọt NH₃: xuất hiện kết tủa xanh nhạt Cu(OH)₂↓.",
          "Thêm tiếp NH₃ DƯ: kết tủa tan tạo dung dịch màu XANH LAM THẪM của phức [Cu(NH₃)₄(H₂O)₂]²⁺.",
          "Thêm HCl đặc dư vào [Cu(H₂O)₆]²⁺: 4 phối tử Cl⁻ thế H₂O tạo phức tứ diện [CuCl₄]²⁻ màu VÀNG (hoặc xanh lục khi pha trộn).",
        ],
        formulaBox: "[Cu(H₂O)₆]²⁺ (xanh nhạt) + 4NH₃ → [Cu(NH₃)₄(H₂O)₂]²⁺ (xanh lam thẫm) + 4H₂O",
      },
    ],
    workedExample: {
      prompt: "Xác định nguyên tử trung tâm, phối tử, số phối trí và điện tích của phức chất [Cu(NH₃)₄(H₂O)₂]²⁺.",
      steps: [
        "Nguyên tử trung tâm: Cu²⁺.",
        "Phối tử: 4 phân tử NH₃ và 2 phân tử H₂O.",
        "Số phối trí = 4 + 2 = 6 (dạng hình học bát diện); điện tích ion phức = +2.",
      ],
      answer: "Cu²⁺; phối tử NH₃ & H₂O; số phối trí 6; dạng bát diện.",
    },
    onlineExercises: [
      {
        id: "l12-c8-2-q1",
        question: "Nhỏ từ từ dung dịch NH₃ đến dư vào dung dịch CuSO₄ thấy hiện tượng nào?",
        options: [
          "Chỉ có kết tủa xanh không tan",
          "Ban đầu có kết tủa xanh nhạt, sau đó kết tủa tan tạo dung dịch màu xanh lam thẫm",
          "Xuất hiện kết tủa trắng keo",
          "Dung dịch chuyển sang màu đỏ máu",
        ],
        correctIndex: 1,
        explanation: "Tạo Cu(OH)₂↓ rồi tan trong NH₃ dư tạo phức [Cu(NH₃)₄(H₂O)₂]²⁺ màu xanh lam thẫm.",
      },
    ],
  },

  "l12-c8-3": {
    id: "l12-c8-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 8,
    chapterTitle: "Kim loại chuyển tiếp & Phức chất",
    title: "Mini-đề Phức chất & Kim loại chuyển tiếp",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C8_MiniDe_PhucChat.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C8_MiniDe_PhucChat.pdf",
    objectives: [
      "Tổng ôn kim loại chuyển tiếp dãy thứ nhất (Sc → Cu), chuẩn độ Fe²⁺ bằng KMnO₄ trong H₂SO₄ loãng và dạng hình học phức chất.",
    ],
    theorySections: [
      {
        heading: "1. Chuẩn độ Fe²⁺ bằng KMnO₄ (Rất hay ra thi THPTQG 2025+)",
        bullets: [
          "Phương trình: 10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + K₂SO₄ + 2MnSO₄ + 8H₂O.",
          "Tỉ lệ mol: n(Fe²⁺) = 5 · n(KMnO₄). Điểm tương đương: dung dịch chuyển sang màu HỒNG NHẠT bền trong 20 giây.",
          "Dạng hình học phức chất: số phối trí 4 → Tứ diện ([CuCl₄]²⁻) hoặc Vuông phẳng ([PtCl₂(NH₃)₂] – cisplatin trị ung thư); số phối trí 6 → Bát diện.",
        ],
        formulaBox: "Chuẩn độ Fe²⁺ / KMnO₄: n(Fe²⁺) = 5 · n(KMnO₄)",
      },
    ],
    workedExample: {
      prompt: "Chuẩn độ 25 mL dung dịch FeSO₄ trong H₂SO₄ loãng cần vừa đủ 15 mL dung dịch KMnO₄ 0,02 M. Tính nồng độ mol của FeSO₄.",
      steps: [
        "n(KMnO₄) = 0,015 × 0,02 = 3 × 10⁻⁴ mol.",
        "n(FeSO₄) = 5 × 3 × 10⁻⁴ = 1,5 × 10⁻³ mol ⇒ C_M = 1,5×10⁻³ / 0,025 = 0,06 M.",
      ],
      answer: "C_M(FeSO₄) = 0,06 M.",
    },
    onlineExercises: [
      {
        id: "l12-c8-3-q1",
        question: "Phức chất cisplatin [PtCl₂(NH₃)₂] được dùng trong y học điều trị ung thư có dạng hình học nào?",
        options: ["Tứ diện", "Vuông phẳng", "Bát diện", "Thẳng"],
        correctIndex: 1,
        explanation: "Cisplatin [PtCl₂(NH₃)₂] có số phối trí 4 với dạng hình học vuông phẳng (đồng phân cis).",
      },
    ],
  },

  "l12-c9-1": {
    id: "l12-c9-1",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 9,
    chapterTitle: "Tổng ôn màu sắc kết tủa & thí nghiệm",
    title: "Bảng màu kết tủa & khí trọng tâm thi THPTQG",
    duration: "40 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C9_BangMau_KetTua_Khi.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C9_BangMau_KetTua_Khi.pdf",
    objectives: [
      "Thuộc nhanh toàn bộ màu sắc kết tủa, dung dịch phức và khí đặc trưng trong đề thi THPTQG.",
    ],
    theorySections: [
      {
        heading: "1. Bản đồ màu sắc siêu nhớ (1 trang duy nhất)",
        bullets: [
          "Kết tủa TRẮNG: BaSO₄, AgCl, CaCO₃, Mg(OH)₂, Al(OH)₃ (keo trắng tan trong NaOH), 2,4,6-tribromophenol, 2,4,6-tribromoaniline.",
          "Kết tủa XANH / NÂU ĐỎ / ĐỎ GẠCH: Cu(OH)₂ (xanh lam), Fe(OH)₂ (trắng xanh hóa nâu đỏ ngoài không khí), Fe(OH)₃ (nâu đỏ), Cu₂O (đỏ gạch).",
          "Kết tủa VÀNG / ĐEN: AgBr (vàng nhạt), AgI (vàng đậm), CHI₃ (vàng), Ag₂C₂ (vàng nhạt), CuS/PbS/Ag₂S (đen).",
          "Dung dịch màu: Fe²⁺ (lục nhạt), Fe³⁺ (vàng nâu), Cu²⁺ (xanh lam), [Cu(NH₃)₄(H₂O)₂]²⁺ (xanh lam thẫm), Biuret (tím), I₂–tinh bột (xanh tím).",
        ],
      },
    ],
    workedExample: {
      prompt: "Nêu hiện tượng khi nhỏ dung dịch NaOH vào dung dịch FeCl₂ rồi để ngoài không khí.",
      steps: [
        "Ban đầu tạo kết tủa trắng xanh Fe(OH)₂.",
        "Để ngoài không khí bị O₂ và H₂O oxi hóa chuyển dần sang màu NÂU ĐỎ: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.",
      ],
      answer: "Kết tủa trắng xanh chuyển dần sang nâu đỏ.",
    },
    onlineExercises: [
      {
        id: "l12-c9-1-q1",
        question: "Cặp kết tủa nào sau đây đều có màu NÂU ĐỎ và ĐỎ GẠCH lần lượt?",
        options: ["Cu(OH)₂ và Fe(OH)₃", "Fe(OH)₃ và Cu₂O", "AgI và BaSO₄", "Fe(OH)₂ và CuS"],
        correctIndex: 1,
        explanation: "Fe(OH)₃ màu nâu đỏ, Cu₂O (tạo ra khi glucose/aldehyde + Cu(OH)₂ đun nóng) màu đỏ gạch.",
      },
    ],
  },

  "l12-c9-2": {
    id: "l12-c9-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 9,
    chapterTitle: "Tổng ôn màu sắc kết tủa & thí nghiệm",
    title: "Luyện tốc độ 20 phương trình thí nghiệm hay gặp",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C9_20PhuongTrinh_ThiNghiem.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C9_20PhuongTrinh_ThiNghiem.pdf",
    objectives: [
      "Viết nhanh và hiểu bản chất 20 phương trình thí nghiệm trọng tâm thường ra trong câu Đúng/Sai hình vẽ.",
    ],
    theorySections: [
      {
        heading: "1. Các thí nghiệm hình vẽ xác suất ra thi > 80%",
        bullets: [
          "Điều chế ethyl acetate (hứng trong ống nghiệm chứa nước lạnh hoặc NaCl bão hòa để tách lớp ester nổi lên trên).",
          "Xà phòng hóa dầu thực vật + NaOH (thêm nước cất giữ thể tích không cạn, cuối cùng thêm NaCl bão hòa tách xà phòng).",
          "Tráng bạc glucose bằng AgNO₃/NH₃ (đun cách thủy 60–70 °C, không lắc mạnh để lớp bạc bám đều thành gương).",
          "Lắp pin Galvani Zn–Cu có cầu muối KCl/KNO₃ để khép kín mạch và trung hòa điện tích hai bình.",
        ],
      },
    ],
    workedExample: {
      prompt: "Trong thí nghiệm điều chế ethyl acetate, vì sao ta thu được chất lỏng tách thành 2 lớp trong ống nghiệm hứng?",
      steps: [
        "Ethyl acetate nhẹ hơn nước (D ≈ 0,9 g/cm³) và rất ít tan trong nước/dung dịch NaCl bão hòa.",
        "Do đó ester nổi thành lớp chất lỏng không màu, mùi thơm ở phía trên.",
      ],
      answer: "Ester nhẹ hơn nước và ít tan nên nổi lên thành lớp trên.",
    },
    onlineExercises: [
      {
        id: "l12-c9-2-q1",
        question: "Trong thí nghiệm pin Galvani Zn – Cu, vai trò của cầu muối (chứa KCl bão hòa) là:",
        options: [
          "Cung cấp thêm ion Cu²⁺",
          "Khép kín mạch điện và duy trì tính trung hòa điện tích của 2 dung dịch điện li",
          "Ngăn không cho electron chạy qua dây dẫn",
          "Làm tăng nhiệt độ dung dịch",
        ],
        correctIndex: 1,
        explanation: "Ion K⁺, Cl⁻ trong cầu muối di chuyển vào 2 nửa pin giúp trung hòa điện tích và khép kín mạch.",
      },
    ],
  },

  "l12-c9-3": {
    id: "l12-c9-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 9,
    chapterTitle: "Tổng ôn màu sắc kết tủa & thí nghiệm",
    title: "Mini-đề Câu hỏi thực nghiệm & hình vẽ",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C9_MiniDe_ThucNghiem.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C9_MiniDe_ThucNghiem.pdf",
    objectives: [
      "Xử lí gọn gàng các câu hỏi mô tả quy trình thí nghiệm nhiều bước (Bước 1, Bước 2, Bước 3).",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc đọc nhanh câu hỏi thí nghiệm 3 bước",
        bullets: [
          "Kiểm tra điều kiện nhiệt độ: đun sôi (thủy phân tinh bột, tráng bạc, Cu(OH)₂ tạo đỏ gạch) vs nhiệt độ thường (Cu(OH)₂ tạo xanh lam, Biuret).",
          "Kiểm tra trung hòa acid trước khi tráng bạc: sau khi thủy phân saccharose/tinh bột bằng H₂SO₄ loãng, BẮT BUỘC phải trung hòa acid dư bằng NaHCO₃/NaOH trước khi cho thuốc thử Tollens!",
        ],
      },
    ],
    workedExample: {
      prompt: "Sau bước thủy phân tinh bột bằng H₂SO₄ loãng, vì sao phải cho NaHCO₃ rắn vào trước khi thử với Cu(OH)₂/NaOH hoặc Tollens?",
      steps: [
        "Nếu còn H₂SO₄ dư sẽ hòa tan ngay Cu(OH)₂ hoặc phá hủy phức [Ag(NH₃)₂]OH làm thí nghiệm thất bại.",
        "NaHCO₃ trung hòa hết H₂SO₄ dư (hết sủi bọt khí CO₂ là vừa đủ).",
      ],
      answer: "Để trung hòa hết H₂SO₄ dư trước khi tiến hành phản ứng trong môi trường kiềm.",
    },
    onlineExercises: [
      {
        id: "l12-c9-3-q1",
        question: "Trong thí nghiệm thủy phân saccharose bằng H₂SO₄ loãng rồi thử sản phẩm bằng Cu(OH)₂, vai trò của NaHCO₃ ở bước trung gian là:",
        options: ["Làm chất xúc tác", "Trung hòa lượng H₂SO₄ dư", "Tạo kết tủa đỏ gạch", "Tăng tốc độ thủy phân"],
        correctIndex: 1,
        explanation: "Cần trung hòa H₂SO₄ dư để môi trường không còn acid trước khi cho tác dụng với Cu(OH)₂.",
      },
    ],
  },

  "l12-c10-1": {
    id: "l12-c10-1",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 10,
    chapterTitle: "Tổng ôn Hữu cơ 12 trọng tâm",
    title: "Sơ đồ tư duy toàn bộ Hữu cơ 12",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C10_TongOn_HuuCo12.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C10_TongOn_HuuCo12.pdf",
    objectives: [
      "Tổng hợp toàn bộ 4 chương Hữu cơ 12: Ester–Lipid, Carbohydrate, Amine–Amino acid–Peptide–Protein, Polymer.",
    ],
    theorySections: [
      {
        heading: "1. Tứ trụ Hữu cơ 12 (Chiếm ~50% điểm đề THPTQG)",
        bullets: [
          "Ester–Lipid: đồng phân, thủy phân acid/kiềm, ester phenol, xà phòng hóa chất béo.",
          "Carbohydrate: phân biệt 6 chất, tráng bạc, nước Br₂, thủy phân + lên men.",
          "Nitrogen hữu cơ: tính base amine, aniline + Br₂, 5 amino acid, điện di, phản ứng Biuret.",
          "Polymer: trùng hợp vs trùng ngưng, tơ bán tổng hợp, cao su lưu hóa.",
        ],
      },
    ],
    workedExample: {
      prompt: "Liệt kê các chất hữu cơ 12 phản ứng với nước Br₂ tạo kết tủa TRẮNG.",
      steps: [
        "Aniline (C₆H₅NH₂) + 3Br₂ → 2,4,6-tribromoaniline↓ trắng + 3HBr (tương tự phenol ở lớp 11).",
      ],
      answer: "Aniline (và phenol lớp 11).",
    },
    onlineExercises: [
      {
        id: "l12-c10-1-q1",
        question: "Dãy chất nào sau đây đều có phản ứng thủy phân trong môi trường acid đun nóng?",
        options: [
          "Ethyl acetate, saccharose, tinh bột, Gly–Ala",
          "Glucose, ethyl acetate, aniline, PVC",
          "Fructose, tinh bột, cellulose, alanine",
          "Saccharose, glucose, triolein, nylon-6,6",
        ],
        correctIndex: 0,
        explanation: "Ester, disaccharide/polysaccharide và peptide đều bị thủy phân trong môi trường acid.",
      },
    ],
  },

  "l12-c10-2": {
    id: "l12-c10-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 10,
    chapterTitle: "Tổng ôn Hữu cơ 12 trọng tâm",
    title: "Đề tổng hợp Hữu cơ 12 (3 phần)",
    duration: "50 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C10_DeTongHop_HuuCo12.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C10_DeTongHop_HuuCo12.pdf",
    objectives: [
      "Thực chiến đề 3 phần chuyên sâu Hữu cơ 12 để đảm bảo không sai bất kỳ câu lý thuyết cơ bản nào.",
    ],
    theorySections: [
      {
        heading: "1. Các lỗi sai hay mất điểm oan nhất ở Hữu cơ 12",
        bullets: [
          "Nhầm lẫn: Fructose KHÔNG làm mất màu nước Br₂ (chỉ Glucose làm mất màu).",
          "Nhầm lẫn: Dipeptide KHÔNG có phản ứng màu Biuret (phải từ tripeptide trở lên).",
          "Nhầm lẫn: Aniline KHÔNG làm xanh quỳ tím (tính base rất yếu).",
        ],
      },
    ],
    workedExample: {
      prompt: "Cho 0,1 mol hỗn hợp Glycine và Alanine tác dụng vừa đủ với HCl. Tính số mol HCl đã dùng.",
      steps: [
        "Cả Gly và Ala đều có 1 nhóm –NH₂ nên phản ứng với HCl tỉ lệ 1 : 1.",
        "n(HCl) = n(hỗn hợp) = 0,1 mol.",
      ],
      answer: "0,1 mol HCl.",
    },
    onlineExercises: [
      {
        id: "l12-c10-2-q1",
        question: "Chất nào sau đây làm đổi màu quỳ tím sang XANH?",
        options: ["Aniline", "Methylamine", "Glycine", "Phenol"],
        correctIndex: 1,
        explanation: "Các alkylamine (methylamine, ethylamine, dimethylamine...) có tính base mạnh hơn NH₃ nên làm xanh quỳ tím.",
      },
    ],
  },

  "l12-c11-1": {
    id: "l12-c11-1",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 11,
    chapterTitle: "Tổng ôn Vô cơ 12 trọng tâm",
    title: "Sơ đồ tư duy toàn bộ Vô cơ 12",
    duration: "45 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C11_TongOn_VoCo12.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C11_TongOn_VoCo12.pdf",
    objectives: [
      "Hệ thống hóa 4 chương Vô cơ 12: Pin điện & Điện phân, Đại cương Kim loại, Nhóm IA–IIA, Kim loại chuyển tiếp & Phức chất.",
    ],
    theorySections: [
      {
        heading: "1. Tứ trụ Vô cơ 12 chuẩn GDPT 2018",
        bullets: [
          "Pin điện & Điện phân: E°(pin) = E°(cathode) − E°(anode); Faraday n(e) = It/96500.",
          "Đại cương Kim loại: 3 phương pháp tách kim loại, ăn mòn điện hóa, bảo vệ anode hi sinh.",
          "Nhóm IA–IIA: màu ngọn lửa, Solvay (NaHCO₃/Na₂CO₃), nước cứng & làm mềm nước cứng.",
          "Kim loại chuyển tiếp & Phức chất: số phối trí, hình học phức, [Cu(NH₃)₄(H₂O)₂]²⁺, chuẩn độ Fe²⁺/KMnO₄.",
        ],
      },
    ],
    workedExample: {
      prompt: "So sánh vai trò cực âm (anode) và cực dương (cathode) trong Pin điện hóa vs Bình điện phân.",
      steps: [
        "Giống nhau: Anode LUÔN xảy ra sự oxi hóa; Cathode LUÔN xảy ra sự khử.",
        "Khác nhau về dấu cực: Trong Pin điện (Anode là cực ÂM, Cathode là cực DƯƠNG); trong Bình điện phân (Anode là cực DƯƠNG, Cathode là cực ÂM).",
      ],
      answer: "Anode luôn oxi hóa, Cathode luôn khử; chỉ ngược dấu (+/−) giữa Pin và Điện phân.",
    },
    onlineExercises: [
      {
        id: "l12-c11-1-q1",
        question: "Ở cả pin điện hóa và bình điện phân, quá trình luôn xảy ra tại cực ANODE là:",
        options: ["Sự khử", "Sự oxi hóa", "Sự trung hòa", "Sự thủy phân"],
        correctIndex: 1,
        explanation: "Quy tắc bất biến trong điện hóa: Anode – Oxi hóa, Cathode – Khử.",
      },
    ],
  },

  "l12-c11-2": {
    id: "l12-c11-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 11,
    chapterTitle: "Tổng ôn Vô cơ 12 trọng tâm",
    title: "Đề tổng hợp Vô cơ 12 (3 phần)",
    duration: "50 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C11_DeTongHop_VoCo12.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C11_DeTongHop_VoCo12.pdf",
    objectives: [
      "Luyện đề tổng hợp 3 phần Vô cơ 12 chuẩn tốc độ thi THPTQG.",
    ],
    theorySections: [
      {
        heading: "1. Công thức giải nhanh Vô cơ 12",
        bullets: [
          "Điện phân: n(e) = I·t / 96500.",
          "Chuẩn độ Fe²⁺ bằng KMnO₄ trong H₂SO₄: n(Fe²⁺) = 5 · n(KMnO₄).",
          "Kim loại kiềm/kiềm thổ + H₂O: n(OH⁻) = 2 · n(H₂).",
        ],
        formulaBox: "n(OH⁻) = 2·n(H₂)   |   n(Fe²⁺) = 5·n(KMnO₄)   |   n(e) = It/96500",
      },
    ],
    workedExample: {
      prompt: "Cho 4,6 gam Na tác dụng hoàn toàn với nước dư thu được dung dịch X. Tính số mol NaOH và thể tích H₂ (đkc).",
      steps: [
        "n(Na) = 4,6 / 23 = 0,2 mol ⇒ n(NaOH) = 0,2 mol; n(H₂) = 0,1 mol.",
        "V(H₂) = 0,1 × 24,79 = 2,479 lít.",
      ],
      answer: "0,2 mol NaOH và 2,479 lít H₂.",
    },
    onlineExercises: [
      {
        id: "l12-c11-2-q1",
        question: "Kim loại nào sau đây tác dụng mãnh liệt với nước ngay ở nhiệt độ thường tạo dung dịch kiềm?",
        options: ["Fe", "Cu", "K", "Ag"],
        correctIndex: 2,
        explanation: "Potassium (K, nhóm IA) phản ứng mãnh liệt với nước tạo KOH và khí H₂.",
      },
    ],
  },

  "l12-c12-1": {
    id: "l12-c12-1",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 12,
    chapterTitle: "Thực chiến đề THPTQG 2025+",
    title: "Đề minh họa THPTQG 2025 — Đề số 01",
    duration: "50 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C12_DeMinhHoa2025_So01.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C12_DeMinhHoa2025_So01.pdf",
    objectives: [
      "Làm quen cấu trúc đề thi tốt nghiệp THPT từ 2025: 50 phút — 18 câu Trắc nghiệm + 4 câu Đúng/Sai + 6 câu Trả lời ngắn.",
    ],
    theorySections: [
      {
        heading: "1. Phân bổ thời gian vàng cho 50 phút thi THPTQG 2025+",
        bullets: [
          "Phần I (18 câu × 0,25đ = 4,5đ): hoàn thành trong 15 phút đầu.",
          "Phần II (4 câu Đúng/Sai × 1,0đ = 4,0đ): dành 20 phút đọc thật kỹ từng ý a, b, c, d (vì đúng 3/4 ý chỉ được 0,5đ, đúng 4/4 ý mới trọn 1,0đ!).",
          "Phần III (6 câu Trả lời ngắn × 0,25đ = 1,5đ): dành 15 phút tính toán và làm tròn chính xác theo yêu cầu đề.",
        ],
        formulaBox: "Tổng 10 điểm = 4,5đ (P.I) + 4,0đ (P.II) + 1,5đ (P.III) trong 50 phút",
      },
    ],
    workedExample: {
      prompt: "Một bài toán Trả lời ngắn tính ra khối lượng kết tủa là 14,347 gam và đề yêu cầu 'làm tròn đến hàng phần mười'. Điền số nào vào phiếu?",
      steps: [
        "Hàng phần mười là chữ số đầu tiên sau dấu phẩy (số 3), chữ số kế tiếp là 4 < 5 ⇒ giữ nguyên 14,3.",
      ],
      answer: "14,3",
    },
    onlineExercises: [
      {
        id: "l12-c12-1-q1",
        question: "Trong cấu trúc đề thi tốt nghiệp THPT môn Hóa học từ năm 2025, Phần II (Đúng/Sai) chiếm tối đa bao nhiêu điểm?",
        options: ["2,0 điểm", "3,0 điểm", "4,0 điểm", "4,5 điểm"],
        correctIndex: 2,
        explanation: "Phần II gồm 4 câu hỏi (mỗi câu 4 ý a, b, c, d), mỗi câu tối đa 1,0 điểm ⇒ tổng 4,0 điểm.",
      },
    ],
  },

  "l12-c12-2": {
    id: "l12-c12-2",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 12,
    chapterTitle: "Thực chiến đề THPTQG 2025+",
    title: "Đề minh họa THPTQG 2025 — Đề số 02",
    duration: "50 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C12_DeMinhHoa2025_So02.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C12_DeMinhHoa2025_So02.pdf",
    objectives: [
      "Luyện đề thi thử số 02 tập trung các câu hỏi thực tiễn, môi trường, năng lượng và thí nghiệm.",
    ],
    theorySections: [
      {
        heading: "1. Xu hướng ra đề thực tiễn 2025+",
        bullets: [
          "Đề bài thường gắn với ngữ cảnh đời sống: nước mắm/mì chính (amino acid), xăng sinh học E5 (ethanol), pin xe điện, xử lí nước cứng, mưa acid, phân bón NPK.",
          "Đọc kỹ số liệu cho sẵn trong đề (đề thường cho sẵn khối lượng riêng, độ tinh khiết, hiệu suất từng giai đoạn).",
        ],
      },
    ],
    workedExample: {
      prompt: "Tính độ dinh dưỡng của phân đạm urea (NH₂)₂CO tinh khiết (M = 60).",
      steps: [
        "Độ dinh dưỡng phân đạm là %N: %N = (28 / 60) × 100% ≈ 46,67%.",
      ],
      answer: "46,7%.",
    },
    onlineExercises: [
      {
        id: "l12-c12-2-q1",
        question: "Xăng E5 chứa 5% thể tích chất nào sau đây?",
        options: ["Methanol", "Ethanol", "Benzene", "Ethyl acetate"],
        correctIndex: 1,
        explanation: "Xăng sinh học E5 gồm 5% ethanol nhiên liệu và 95% xăng khoáng không chì.",
      },
    ],
  },

  "l12-c12-3": {
    id: "l12-c12-3",
    stageCode: "L12",
    stageName: "Hóa học Lớp 12",
    chapterNum: 12,
    chapterTitle: "Thực chiến đề THPTQG 2025+",
    title: "Đề tổng duyệt 50 phút bấm giờ",
    duration: "50 phút",
    meetLink: MEET_12,
    meetSchedule: SCHED_12,
    wordLink: WORD_URL,
    wordFileName: "H12_C12_DeTongDuyet_50Phut.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H12_C12_DeTongDuyet_50Phut.pdf",
    objectives: [
      "Tổng duyệt toàn bộ kỹ năng giải nhanh, soát lỗi và phân bổ thời gian 50 phút trước kỳ thi thật.",
    ],
    theorySections: [
      {
        heading: "1. Checklist 5 phút cuối trước khi nộp bài",
        bullets: [
          "Rà lại câu hỏi có chữ 'KHÔNG', 'SAI', 'KHÔNG ĐÚNG' ở Phần I.",
          "Kiểm tra lại dấu phẩy, số chữ số sau dấu phẩy và dấu trừ (nếu có) ở Phần III Trả lời ngắn.",
          "Không để trống bất kỳ ô nào trên phiếu trả lời.",
        ],
      },
    ],
    workedExample: {
      prompt: "Một chuỗi phản ứng có 2 giai đoạn với hiệu suất lần lượt là 80% và 75%. Hiệu suất chung của cả quá trình là bao nhiêu?",
      steps: [
        "H(chung) = 80% × 75% = 0,8 × 0,75 = 0,6 = 60%.",
      ],
      answer: "60%.",
    },
    onlineExercises: [
      {
        id: "l12-c12-3-q1",
        question: "Ở điều kiện chuẩn (25 °C, 1 bar) theo SGK GDPT 2018, thể tích của 1 mol bất kỳ chất khí nào bằng:",
        options: ["22,4 lít", "24,0 lít", "24,79 lít", "25,0 lít"],
        correctIndex: 2,
        explanation: "Theo chuẩn mới GDPT 2018 (25 °C = 298,15 K, áp suất 1 bar), V_m = 24,79 L/mol.",
      },
    ],
  },
};
