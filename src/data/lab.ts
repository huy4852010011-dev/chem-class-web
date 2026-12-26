export type LabTopicId =
  | "acid-base"
  | "precipitate"
  | "kinetics"
  | "organic-life";

export interface LabTopic {
  id: LabTopicId;
  title: string;
  subtitle: string;
  badgeBg: string;
  accentText: string;
  borderCls: string;
}

export interface LabExperimentStep {
  label: string;
  actionText: string;
  liquidColor: string;
  liquidHeightPct?: number;
  hasBubbles?: boolean;
  precipitateColor?: string;
  silverMirror?: boolean;
  temperature: string;
  ph: string;
  observation: string;
}

export interface LabExperiment {
  id: string;
  topicId: LabTopicId;
  title: string;
  grade: string;
  difficulty: "Cơ bản" | "Thú vị" | "Trọng tâm thi";
  objective: string;
  equation: string;
  safetyNote: string;
  explanation: string;
  conclusion: string;
  steps: LabExperimentStep[];
  question: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const LAB_TOPICS: LabTopic[] = [
  {
    id: "acid-base",
    title: "Sắc màu Acid – Base & Chỉ thị",
    subtitle: "Đổi màu kỳ diệu theo pH & chuẩn độ",
    badgeBg: "bg-[#FCE7F3]",
    accentText: "text-[#BE185D]",
    borderCls: "border-[#F5B8D0]",
  },
  {
    id: "precipitate",
    title: "Vũ điệu Kết tủa & Phức chất",
    subtitle: "Màu sắc kết tủa & phản ứng nhận biết ion",
    badgeBg: "bg-[#E6F1FE]",
    accentText: "text-[#1D4ED8]",
    borderCls: "border-[#BBD8F3]",
  },
  {
    id: "kinetics",
    title: "Tốc độ Phản ứng & Khí sủi bọt",
    subtitle: "Nồng độ, nhiệt độ & bề mặt tiếp xúc",
    badgeBg: "bg-[#FEF3C7]",
    accentText: "text-[#B45309]",
    borderCls: "border-[#FCD34D]",
  },
  {
    id: "organic-life",
    title: "Hóa học Hữu cơ & Đời sống",
    subtitle: "Tráng gương bạc Glucose & Xà phòng hóa",
    badgeBg: "bg-[#ECFDF5]",
    accentText: "text-[#047857]",
    borderCls: "border-[#A7F3D0]",
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "exp-red-cabbage-ph",
    topicId: "acid-base",
    title: "Cầu vồng pH từ bắp cải tím",
    grade: "Lớp 10 – 11",
    difficulty: "Thú vị",
    objective:
      "Quan sát sự đổi màu sắc tố Anthocyanin tự nhiên trong bắp cải tím khi thay đổi môi trường từ trung tính sang acid và base.",
    equation:
      "Anthocyanin (Tím, pH≈7) + H⁺ → Đỏ hồng (pH<7)   |   + OH⁻ → Xanh ngọc / Vàng (pH>7)",
    safetyNote:
      "Thí nghiệm rất an toàn; trong phòng lab thực tế vẫn luôn đeo kính bảo hộ khi rót dung dịch acid hoặc kiềm loãng.",
    explanation:
      "Anthocyanin là hợp chất tự nhiên nhạy cảm với nồng độ ion H⁺. Khi pH thay đổi, cấu trúc vòng thơm liên hợp bị proton hóa hoặc khử proton làm thay đổi bước sóng ánh sáng hấp thụ.",
    conclusion:
      "Chất chỉ thị tự nhiên từ bắp cải tím giúp nhận biết nhanh môi trường acid (đỏ hồng), trung tính (tím) và base (xanh lam – vàng lục).",
    steps: [
      {
        label: "Bước 1: Chiết dịch bắp cải tím",
        actionText: "Rót 80 mL nước chiết bắp cải tím (trung tính)",
        liquidColor: "#9333EA",
        liquidHeightPct: 56,
        temperature: "25 °C",
        ph: "7.0",
        observation: "Dung dịch có màu tím violet trong suốt, rất bắt mắt.",
      },
      {
        label: "Bước 2: Nhỏ dung dịch chanh / HCl loãng",
        actionText: "Nhỏ 5 giọt dung dịch acid loãng vào cốc",
        liquidColor: "#F43F5E",
        liquidHeightPct: 64,
        temperature: "25 °C",
        ph: "2.6",
        observation:
          "Dung dịch lập tức chuyển sang màu đỏ hồng tươi rực rỡ do môi trường acid mạnh.",
      },
      {
        label: "Bước 3: Thêm dung dịch NaOH / Baking Soda",
        actionText: "Trung hòa rồi thêm dư dung dịch kiềm loãng",
        liquidColor: "#10B981",
        liquidHeightPct: 74,
        temperature: "26 °C",
        ph: "10.8",
        observation:
          "Màu chuyển mượt qua tím rồi sang xanh ngọc lục bảo đặc trưng của môi trường base!",
      },
    ],
    question: {
      prompt:
        "Khi nhỏ nước cốt chanh (môi trường acid, pH ≈ 2.5) vào nước chiết bắp cải tím, dung dịch chuyển sang màu nào?",
      options: ["Màu đỏ hồng", "Màu xanh ngọc", "Màu vàng chanh", "Không đổi màu"],
      correctIndex: 0,
      explanation:
        "Trong môi trường acid (pH < 7), sắc tố anthocyanin chuyển sang màu đỏ hồng đặc trưng.",
    },
  },
  {
    id: "exp-titration-hcl-naoh",
    topicId: "acid-base",
    title: "Chuẩn độ Acid – Base với Phenolphthalein",
    grade: "Lớp 11",
    difficulty: "Trọng tâm thi",
    objective:
      "Xác định điểm tương đương khi chuẩn độ dung dịch HCl bằng dung dịch NaOH chuẩn có mặt chỉ thị phenolphthalein.",
    equation: "HCl + NaOH → NaCl + H₂O",
    safetyNote:
      "Rót NaOH từ từ qua buret, lắc đều bình tam giác và tránh để dung dịch kiềm dính lên da.",
    explanation:
      "Phenolphthalein không màu ở pH < 8.2 và chuyển sang hồng cánh sen khi pH > 8.2. Tại điểm tương đương, chỉ cần dư 1 giọt NaOH là dung dịch chuyển hồng nhạt bền trong 30 giây.",
    conclusion:
      "Chuẩn độ giúp xác định chính xác nồng độ chưa biết của dung dịch acid hoặc base dựa vào công thức C₁·V₁ = C₂·V₂.",
    steps: [
      {
        label: "Bước 1: Chuẩn bị bình HCl + Phenolphthalein",
        actionText: "Lấy 20 mL HCl loãng + 2 giọt phenolphthalein",
        liquidColor: "#E0F2FE",
        liquidHeightPct: 48,
        temperature: "25 °C",
        ph: "1.2",
        observation: "Dung dịch trong suốt hoàn toàn không màu.",
      },
      {
        label: "Bước 2: Nhỏ từng giọt NaOH đến điểm tương đương",
        actionText: "Mở khóa buret nhỏ từ từ NaOH và lắc đều",
        liquidColor: "#FBCFE8",
        liquidHeightPct: 64,
        temperature: "27 °C",
        ph: "8.4",
        observation:
          "Dung dịch vừa xuất hiện màu hồng phấn rất nhạt bền trong 30 giây — đã đạt điểm tương đương!",
      },
      {
        label: "Bước 3: Nếu nhỏ quá tay (dư NaOH)",
        actionText: "Thêm dư tiếp 5 mL NaOH",
        liquidColor: "#EC4899",
        liquidHeightPct: 74,
        temperature: "27 °C",
        ph: "12.1",
        observation:
          "Dung dịch chuyển sang màu hồng đậm cánh sen (vượt quá điểm tương đương).",
      },
    ],
    question: {
      prompt:
        "Dấu hiệu dừng chuẩn độ dung dịch HCl bằng NaOH (dùng chỉ thị phenolphthalein) là gì?",
      options: [
        "Dung dịch xuất hiện kết tủa trắng",
        "Dung dịch chuyển sang màu hồng nhạt bền khoảng 30 giây",
        "Dung dịch sủi bọt khí mạnh",
        "Dung dịch chuyển sang màu xanh lam đậm",
      ],
      correctIndex: 1,
      explanation:
        "Tại điểm tương đương, dư nhẹ 1 giọt NaOH làm pH vượt 8.2 khiến phenolphthalein chuyển hồng nhạt bền 30 giây.",
    },
  },
  {
    id: "exp-baso4-precipitate",
    topicId: "precipitate",
    title: "Mưa kết tủa trắng BaSO₄",
    grade: "Lớp 10 – 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Thực hành phản ứng trao đổi ion nhận biết gốc sulfate (SO₄²⁻) bằng dung dịch muối Barium (Ba²⁺).",
    equation: "BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄↓ (trắng) + 2NaCl(aq)",
    safetyNote:
      "Muối Barium tan có độc tính nhẹ; tuyệt đối không nếm hóa chất và rửa tay sạch sau thí nghiệm thực tế.",
    explanation:
      "Ion Ba²⁺ kết hợp với SO₄²⁻ tạo thành muối BaSO₄ có tích số tan cực nhỏ, kết tinh thành kết tủa trắng mịn không tan cả trong nước lẫn trong acid mạnh HCl, HNO₃.",
    conclusion:
      "Thuốc thử đặc trưng để nhận biết ion SO₄²⁻ là dung dịch chứa ion Ba²⁺ (như BaCl₂ hoặc Ba(OH)₂).",
    steps: [
      {
        label: "Bước 1: Chuẩn bị dung dịch Na₂SO₄",
        actionText: "Rót 60 mL dung dịch Na₂SO₄ trong suốt vào cốc",
        liquidColor: "#EFF6FF",
        liquidHeightPct: 50,
        temperature: "25 °C",
        ph: "7.0",
        observation: "Dung dịch trong suốt không màu.",
      },
      {
        label: "Bước 2: Nhỏ dung dịch BaCl₂",
        actionText: "Nhỏ từ từ 30 mL dung dịch BaCl₂ vào cốc",
        liquidColor: "#E2E8F0",
        liquidHeightPct: 68,
        precipitateColor: "#FFFFFF",
        temperature: "25 °C",
        ph: "7.0",
        observation:
          "Xuất hiện ngay vẩn đục trắng dày đặc rồi lắng dần xuống đáy cốc thành lớp kết tủa trắng BaSO₄.",
      },
      {
        label: "Bước 3: Thử độ bền với HCl loãng",
        actionText: "Thêm vài giọt HCl loãng để kiểm tra kết tủa",
        liquidColor: "#E2E8F0",
        liquidHeightPct: 74,
        precipitateColor: "#FFFFFF",
        temperature: "25 °C",
        ph: "2.0",
        observation:
          "Kết tủa trắng BaSO₄ hoàn toàn KHÔNG tan và không sủi bọt khí — phân biệt rõ với BaCO₃!",
      },
    ],
    question: {
      prompt:
        "Điểm khác biệt quan trọng giúp phân biệt kết tủa BaSO₄ và BaCO₃ khi nhỏ thêm dung dịch HCl là gì?",
      options: [
        "BaSO₄ tan và sủi bọt khí, còn BaCO₃ không tan",
        "BaSO₄ không tan trong HCl, còn BaCO₃ tan và sủi bọt khí CO₂",
        "Cả hai đều không tan trong HCl",
        "BaSO₄ có màu vàng, còn BaCO₃ màu trắng",
      ],
      correctIndex: 1,
      explanation:
        "BaSO₄ bền không tan trong acid mạnh, còn BaCO₃ + 2HCl → BaCl₂ + CO₂↑ + H₂O.",
    },
  },
  {
    id: "exp-cu-complex",
    topicId: "precipitate",
    title: "Kết tủa xanh lam Cu(OH)₂ & Phức chất xanh thẫm",
    grade: "Lớp 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Quan sát sự tạo thành kết tủa Cu(OH)₂ và hiện tượng kết tủa tan trong dung dịch NH₃ dư tạo phức chất đồng(II) xanh lam thẫm.",
    equation:
      "CuSO₄ + 2NH₃ + 2H₂O → Cu(OH)₂↓ (xanh lam) + (NH₄)₂SO₄  →  [Cu(NH₃)₄(H₂O)₂](OH)₂ (xanh thẫm)",
    safetyNote:
      "Dung dịch NH₃ có mùi khai nồng; thực hiện thí nghiệm thực tế trong tủ hút hoặc nơi thoáng khí.",
    explanation:
      "Ban đầu NH₃ tạo môi trường kiềm kết tủa Cu(OH)₂ màu xanh lam. Khi thêm dư NH₃, các phối tử NH₃ thay thế phối tử H₂O tạo ion phức [Cu(NH₃)₄(H₂O)₂]²⁺ tan màu xanh lam thẫm đặc trưng.",
    conclusion:
      "Phản ứng tạo phức xanh lam thẫm là thí nghiệm kinh điển chương Kim loại chuyển tiếp & Phức chất Hóa 12 GDPT 2018.",
    steps: [
      {
        label: "Bước 1: Dung dịch CuSO₄ ban đầu",
        actionText: "Rót 60 mL dung dịch CuSO₄ màu xanh da trời",
        liquidColor: "#60A5FA",
        liquidHeightPct: 52,
        temperature: "25 °C",
        ph: "5.2",
        observation: "Dung dịch trong suốt màu xanh lam nhạt đặc trưng của ion [Cu(H₂O)₆]²⁺.",
      },
      {
        label: "Bước 2: Nhỏ từng giọt dung dịch NH₃",
        actionText: "Nhỏ vài giọt NH₃ loãng vào cốc CuSO₄",
        liquidColor: "#93C5FD",
        liquidHeightPct: 62,
        precipitateColor: "#2563EB",
        temperature: "25 °C",
        ph: "8.5",
        observation: "Xuất hiện kết tủa keo màu xanh lam Cu(OH)₂ lắng xuống đáy.",
      },
      {
        label: "Bước 3: Thêm tiếp NH₃ đến dư",
        actionText: "Rót thêm dung dịch NH₃ dư và khuấy nhẹ",
        liquidColor: "#1D4ED8",
        liquidHeightPct: 74,
        temperature: "25 °C",
        ph: "10.6",
        observation:
          "Kết tủa Cu(OH)₂ tan hết, tạo dung dịch đồng nhất màu xanh lam thẫm tuyệt đẹp!",
      },
    ],
    question: {
      prompt:
        "Khi nhỏ từ từ dung dịch NH₃ đến dư vào dung dịch CuSO₄, hiện tượng quan sát được là:",
      options: [
        "Chỉ có kết tủa xanh lam không tan",
        "Có kết tủa xanh lam, sau đó kết tủa tan tạo dung dịch màu xanh lam thẫm",
        "Xuất hiện kết tủa nâu đỏ",
        "Không có hiện tượng gì",
      ],
      correctIndex: 1,
      explanation:
        "Ban đầu tạo kết tủa Cu(OH)₂ xanh lam, sau đó tan trong NH₃ dư tạo phức [Cu(NH₃)₄(H₂O)₂]²⁺ xanh lam thẫm.",
    },
  },
  {
    id: "exp-zn-hcl-rate",
    topicId: "kinetics",
    title: "Tốc độ phản ứng Zn + HCl (Sủi bọt khí H₂)",
    grade: "Lớp 10",
    difficulty: "Cơ bản",
    objective:
      "Khảo sát ảnh hưởng của nồng độ acid và nhiệt độ đến tốc độ giải phóng khí Hydrogen (H₂).",
    equation: "Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂↑",
    safetyNote:
      "Khí H₂ dễ cháy khi có tia lửa; tuyệt đối không đưa que đóm đang cháy lại gần miệng cốc đang sủi bọt mạnh.",
    explanation:
      "Khi tăng nồng độ HCl hoặc đun nóng, số va chạm có hiệu quả giữa ion H⁺ và bề mặt hạt kẽm tăng mạnh theo lý thuyết va chạm, làm tốc độ phản ứng tăng rõ rệt.",
    conclusion:
      "Tốc độ phản ứng tăng khi tăng nồng độ chất phản ứng, tăng nhiệt độ hoặc tăng diện tích bề mặt tiếp xúc.",
    steps: [
      {
        label: "Bước 1: Kẽm hạt + HCl loãng (0.5M)",
        actionText: "Thả viên Zn vào dung dịch HCl 0.5M ở 25 °C",
        liquidColor: "#DBEAFE",
        liquidHeightPct: 58,
        hasBubbles: true,
        precipitateColor: "#94A3B8",
        temperature: "25 °C",
        ph: "1.3",
        observation: "Bọt khí H₂ không màu bắt đầu nổi lên nhẹ nhàng trên bề mặt viên kẽm.",
      },
      {
        label: "Bước 2: Tăng nồng độ lên HCl 2.0M & Đun nhẹ",
        actionText: "Thay bằng HCl 2.0M và làm ấm lên 45 °C",
        liquidColor: "#BAE6FD",
        liquidHeightPct: 68,
        hasBubbles: true,
        precipitateColor: "#CBD5E1",
        temperature: "45 °C",
        ph: "0.4",
        observation:
          "Khí H₂ sủi bọt mãnh liệt gấp nhiều lần, viên kẽm tan nhanh hơn rõ rệt!",
      },
      {
        label: "Bước 3: Kết thúc phản ứng",
        actionText: "Viên kẽm tan hoàn toàn trong acid dư",
        liquidColor: "#F0F9FF",
        liquidHeightPct: 66,
        temperature: "34 °C",
        ph: "1.1",
        observation: "Dung dịch trở lại trong suốt chứa muối ZnCl₂, hết sủi bọt khí.",
      },
    ],
    question: {
      prompt:
        "Cách nào sau đây làm TĂNG tốc độ phản ứng giữa kẽm (Zn) và dung dịch HCl?",
      options: [
        "Pha loãng dung dịch HCl bằng nước cất",
        "Đưa cốc phản ứng vào chậu nước đá lạnh",
        "Nghiền nhỏ viên kẽm thành bột kẽm và đun ấm nhẹ",
        "Giảm nồng độ HCl xuống một nửa",
      ],
      correctIndex: 2,
      explanation:
        "Nghiền nhỏ tăng diện tích bề mặt tiếp xúc và đun ấm tăng động năng phân tử, cả hai đều làm tăng tốc độ phản ứng.",
    },
  },
  {
    id: "exp-tollens-silver-mirror",
    topicId: "organic-life",
    title: "Phản ứng Tráng Bạc Glucose (Thuốc thử Tollens)",
    grade: "Lớp 11 – 12",
    difficulty: "Thú vị",
    objective:
      "Nhận biết nhóm chức aldehyde (-CHO) trong phân tử Glucose qua phản ứng tạo lớp bạc kim loại sáng bóng như gương.",
    equation:
      "HOCH₂[CHOH]₄CHO + 2[Ag(NH₃)₂]OH —(t°)→ HOCH₂[CHOH]₄COONH₄ + 2Ag↓ + 3NH₃ + H₂O",
    safetyNote:
      "Không lắc mạnh ống nghiệm khi đang đun cách thủy để lớp bạc bám đều và sáng bóng đẹp mắt.",
    explanation:
      "Glucose có nhóm -CHO dễ bị oxi hóa bởi ion phức bạc [Ag(NH₃)₂]⁺ tạo thành muối ammonium gluconate và giải phóng bạc kim loại bám chặt vào thành thủy tinh sạch.",
    conclusion:
      "Phản ứng tráng bạc được ứng dụng thực tế trong công nghệ tráng gương soi và ruột phích giữ nhiệt.",
    steps: [
      {
        label: "Bước 1: Chuẩn bị thuốc thử Tollens",
        actionText: "Cho AgNO₃ + nhỏ NH₃ vừa đủ tan kết tủa",
        liquidColor: "#F1F5F9",
        liquidHeightPct: 50,
        temperature: "25 °C",
        ph: "9.5",
        observation: "Thu được dung dịch thuốc thử Tollens trong suốt không màu.",
      },
      {
        label: "Bước 2: Thêm dung dịch Glucose & Đun cách thủy",
        actionText: "Nhỏ 2 mL Glucose 5% rồi ngâm nước ấm 65 °C",
        liquidColor: "#CBD5E1",
        liquidHeightPct: 64,
        silverMirror: true,
        temperature: "65 °C",
        ph: "9.2",
        observation:
          "Dung dịch sẫm dần rồi xuất hiện lớp kim loại Bạc (Ag) sáng bóng ánh gương bám lấp lánh quanh thành cốc!",
      },
    ],
    question: {
      prompt:
        "Trong phản ứng tráng bạc với thuốc thử Tollens, Glucose đóng vai trò là chất gì?",
      options: [
        "Chất khử (bị oxi hóa)",
        "Chất oxi hóa (bị khử)",
        "Chất xúc tác",
        "Môi trường trung hòa",
      ],
      correctIndex: 0,
      explanation:
        "Glucose khử Ag⁺ (+1) xuống Ag (0) nên Glucose đóng vai trò là chất khử.",
    },
  },
  {
    id: "exp-saponification",
    topicId: "organic-life",
    title: "Phản ứng Xà phòng hóa Chất béo",
    grade: "Lớp 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Quan sát quá trình thủy phân chất béo (dầu thực vật) trong dung dịch NaOH đun nóng và cách tách bánh xà phòng bằng NaCl bão hòa.",
    equation:
      "(RCOO)₃C₃H₅ + 3NaOH —(t°)→ 3RCOONa (Xà phòng) + C₃H₅(OH)₃ (Glycerol)",
    safetyNote:
      "Khi đun nóng dung dịch NaOH đặc cần khuấy nhẹ liên tục và bổ sung ít nước cất tránh cạn hỗn hợp.",
    explanation:
      "Chất béo không tan trong nước nên ban đầu tách 2 lớp. Khi đun sôi với NaOH xảy ra phản ứng xà phòng hóa tạo muối sodium của acid béo. Thêm NaCl bão hòa làm giảm độ tan xà phòng khiến xà phòng kết tinh nổi lên trên.",
    conclusion:
      "Phản ứng xà phòng hóa là phản ứng một chiều, tạo ra muối sodium/potassium của acid béo và glycerol.",
    steps: [
      {
        label: "Bước 1: Hỗn hợp dầu thực vật + NaOH",
        actionText: "Cho dầu ăn và dung dịch NaOH 40% vào cốc",
        liquidColor: "#FEF08A",
        liquidHeightPct: 54,
        temperature: "25 °C",
        ph: "13.0",
        observation:
          "Chất lỏng tách thành 2 lớp rõ rệt: dầu thực vật màu vàng nhẹ nổi lên trên dung dịch NaOH.",
      },
      {
        label: "Bước 2: Đun nóng & khuấy đều",
        actionText: "Đun nhẹ 80 °C và khuấy liên tục trong 10 phút",
        liquidColor: "#FDE68A",
        liquidHeightPct: 60,
        hasBubbles: true,
        temperature: "80 °C",
        ph: "12.2",
        observation:
          "Hai lớp hòa quyện dần thành hỗn hợp đồng nhất, sánh đặc màu kem ấm.",
      },
      {
        label: "Bước 3: Thêm dung dịch NaCl bão hòa",
        actionText: "Rót NaCl bão hòa vào rồi để nguội",
        liquidColor: "#FEF9C3",
        liquidHeightPct: 74,
        precipitateColor: "#FFFBEB",
        temperature: "35 °C",
        ph: "10.5",
        observation:
          "Lớp chất rắn trắng kem (xà phòng RCOONa) tách riêng nổi lên rõ rệt, bên dưới là dung dịch chứa glycerol và NaCl!",
      },
    ],
    question: {
      prompt:
        "Mục đích của việc thêm dung dịch NaCl bão hòa ở bước cuối phản ứng xà phòng hóa là gì?",
      options: [
        "Để làm tăng tốc độ phản ứng xà phòng hóa",
        "Để tách muối sodium của acid béo (xà phòng) nổi lên khỏi hỗn hợp",
        "Để hòa tan hoàn toàn xà phòng vào nước",
        "Để trung hòa glycerol",
      ],
      correctIndex: 1,
      explanation:
        "Dung dịch NaCl bão hòa có khối lượng riêng lớn hơn và làm giảm độ tan của xà phòng (hiệu ứng muối hóa), giúp xà phòng tách lớp nổi lên trên.",
    },
  },
];
