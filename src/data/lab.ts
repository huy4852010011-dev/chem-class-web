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
  {
    id: "exp-cu-nh3-complex",
    topicId: "precipitate",
    title: "Tạo phức xanh lam thẫm [Cu(NH₃)₄(H₂O)₂]²⁺",
    grade: "Lớp 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Quan sát hiện tượng tạo kết tủa Cu(OH)₂ xanh lam rồi hòa tan hoàn toàn tạo dung dịch phức chất xanh lam thẫm khi nhỏ dư dung dịch NH₃.",
    equation:
      "CuSO₄ + 2NH₃ + 2H₂O → Cu(OH)₂↓ + (NH₄)₂SO₄   |   Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄(H₂O)₂](OH)₂",
    safetyNote:
      "Dung dịch NH₃ có mùi khai nồng; thực hiện ở nơi thoáng khí và tránh hít trực tiếp khí bay lên.",
    explanation:
      "Ban đầu ion OH⁻ từ dung dịch NH₃ tạo kết tủa xanh lam Cu(OH)₂. Khi thêm dư NH₃, 4 phối tử NH₃ thế chỗ phối tử nước quanh ion trung tâm Cu²⁺ tạo phức tan [Cu(NH₃)₄(H₂O)₂]²⁺ có màu xanh lam thẫm cực kỳ nổi bật.",
    conclusion:
      "Đây là phản ứng thế phối tử đặc trưng của phức chất kim loại chuyển tiếp trong chương trình Hóa 12 GDPT 2018.",
    steps: [
      {
        label: "Bước 1: Dung dịch CuSO₄ ban đầu",
        actionText: "Rót 30 mL dung dịch CuSO₄ 0,1 M vào cốc",
        liquidColor: "#60A5FA",
        liquidHeightPct: 50,
        temperature: "25 °C",
        ph: "5.4",
        observation:
          "Dung dịch có màu xanh lam nhạt trong suốt do sự có mặt của ion phức aqua [Cu(H₂O)₆]²⁺.",
      },
      {
        label: "Bước 2: Nhỏ từng giọt dung dịch NH₃",
        actionText: "Nhỏ 5 giọt dung dịch NH₃ loãng vào cốc",
        liquidColor: "#93C5FD",
        liquidHeightPct: 58,
        precipitateColor: "#38BDF8",
        temperature: "25 °C",
        ph: "8.2",
        observation:
          "Xuất hiện ngay kết tủa dạng keo màu xanh lam nhạt Cu(OH)₂ lắng xuống đáy cốc.",
      },
      {
        label: "Bước 3: Thêm dư dung dịch NH₃ đặc",
        actionText: "Nhỏ tiếp dung dịch NH₃ đến dư và lắc nhẹ",
        liquidColor: "#1E40AF",
        liquidHeightPct: 72,
        temperature: "26 °C",
        ph: "11.0",
        observation:
          "Kết tủa Cu(OH)₂ tan hoàn toàn, biến cả cốc thành dung dịch màu xanh lam thẫm trong suốt tuyệt đẹp!",
      },
    ],
    question: {
      prompt:
        "Phức chất tan có màu xanh lam thẫm hình thành khi cho NH₃ dư vào dung dịch CuSO₄ có công thức là:",
      options: [
        "[Cu(H₂O)₆]²⁺",
        "[Cu(NH₃)₄(H₂O)₂]²⁺",
        "[CuCl₄]²⁻",
        "[Ag(NH₃)₂]⁺",
      ],
      correctIndex: 1,
      explanation:
        "Bốn phối tử NH₃ thế chỗ H₂O quanh Cu²⁺ tạo phức bát diện [Cu(NH₃)₄(H₂O)₂]²⁺ màu xanh lam thẫm.",
    },
  },
  {
    id: "exp-starch-iodine",
    topicId: "organic-life",
    title: "Vũ điệu Xanh tím: Hồ tinh bột & Iodine (I₂)",
    grade: "Lớp 12",
    difficulty: "Thú vị",
    objective:
      "Quan sát phản ứng màu xanh tím đặc trưng của hồ tinh bột với dung dịch I₂ và hiện tượng mất màu – hồi màu thuận nghịch theo nhiệt độ.",
    equation:
      "Amylose (xoắn lò xo) + I₂ ⇌ Phức hấp phụ màu xanh tím",
    safetyNote:
      "Dung dịch Iodine dễ bám màu nâu vàng lên da và áo blouse, nhớ nhỏ cẩn thận bằng ống nhỏ giọt.",
    explanation:
      "Phân tử amylose trong tinh bột có cấu trúc xoắn lò xo rỗng ở giữa, hấp phụ vừa khít các phân tử I₂ tạo hợp chất màu xanh tím. Khi đun nóng, mạch xoắn duỗi ra giải phóng I₂ (mất màu); khi để nguội, mạch xoắn lại hấp phụ I₂ nên màu xanh tím quay trở lại.",
    conclusion:
      "Dung dịch I₂ là thuốc thử nhạy nhất để nhận biết tinh bột và ngược lại, hồ tinh bột dùng để nhận biết I₂.",
    steps: [
      {
        label: "Bước 1: Chuẩn bị dung dịch hồ tinh bột",
        actionText: "Rót 40 mL hồ tinh bột 1% vào ống nghiệm",
        liquidColor: "#F8FAFC",
        liquidHeightPct: 52,
        temperature: "25 °C",
        ph: "7.0",
        observation: "Dung dịch hồ tinh bột hơi trắng đục, đồng nhất.",
      },
      {
        label: "Bước 2: Nhỏ 3 giọt dung dịch I₂",
        actionText: "Nhỏ dung dịch I₂ màu nâu vàng vào hồ tinh bột",
        liquidColor: "#312E81",
        liquidHeightPct: 58,
        temperature: "25 °C",
        ph: "6.8",
        observation:
          "Dung dịch lập tức chuyển sang màu xanh tím đậm cực kỳ đặc trưng!",
      },
      {
        label: "Bước 3: Đun nóng nhẹ 70 °C rồi để nguội",
        actionText: "Đun nhẹ trên đèn cồn (mất màu) rồi nhúng vào nước mát",
        liquidColor: "#4338CA",
        liquidHeightPct: 60,
        hasBubbles: true,
        temperature: "30 °C",
        ph: "6.8",
        observation:
          "Khi đun nóng màu xanh tím nhạt dần rồi biến mất; vừa để nguội màu xanh tím kỳ diệu lại xuất hiện trở lại!",
      },
    ],
    question: {
      prompt:
        "Vì sao khi đun nóng dung dịch hồ tinh bột – I₂ thì màu xanh tím biến mất, nhưng để nguội lại xuất hiện màu xanh tím?",
      options: [
        "Vì tinh bột bị phân hủy thành than ở 70 °C",
        "Vì cấu trúc xoắn lò xo của amylose bị duỗi ra khi nóng (giải phóng I₂) và xoắn lại khi nguội",
        "Vì I₂ phản ứng tạo thành muối NaI",
        "Vì nước bay hơi hết",
      ],
      correctIndex: 1,
      explanation:
        "Sự tương tác giữa amylose và I₂ là quá trình hấp phụ thuận nghịch phụ thuộc vào cấu trúc xoắn lò xo của amylose.",
    },
  },
  {
    id: "exp-biuret-protein",
    topicId: "organic-life",
    title: "Phản ứng màu Biuret với Lòng trắng trứng",
    grade: "Lớp 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Nhận biết liên kết peptide trong protein (albumin lòng trắng trứng) bằng thuốc thử Cu(OH)₂ trong môi trường kiềm.",
    equation:
      "Protein / Peptide (≥ 2 liên kết peptide) + Cu(OH)₂ / OH⁻ → Phức màu TÍM Biuret",
    safetyNote:
      "Tránh để dung dịch NaOH 10% dính vào tay; rửa ngay dưới vòi nước sạch nếu bị dính.",
    explanation:
      "Các phân tử từ tripeptide trở lên và protein có từ 2 liên kết peptide (–CO–NH–) trở lên tạo phức chất phối trí bền với ion Cu²⁺ trong môi trường kiềm, cho màu tím đặc trưng.",
    conclusion:
      "Phản ứng màu Biuret dùng để nhận biết protein và phân biệt dipeptide (không phản ứng) với tripeptide trở lên.",
    steps: [
      {
        label: "Bước 1: Tạo kết tủa Cu(OH)₂ mới điều chế",
        actionText: "Cho 2 mL NaOH 10% + 5 giọt CuSO₄ 2%",
        liquidColor: "#BFDBFE",
        liquidHeightPct: 48,
        precipitateColor: "#38BDF8",
        temperature: "25 °C",
        ph: "13.0",
        observation: "Xuất hiện kết tủa xanh lam lơ lửng của Cu(OH)₂.",
      },
      {
        label: "Bước 2: Thêm dung dịch lòng trắng trứng (Albumin)",
        actionText: "Rót 3 mL dung dịch lòng trắng trứng và lắc đều",
        liquidColor: "#7C3AED",
        liquidHeightPct: 68,
        temperature: "25 °C",
        ph: "12.5",
        observation:
          "Kết tủa xanh lam tan ra, toàn bộ dung dịch chuyển sang màu TÍM HUẾ rực rỡ đặc trưng của phản ứng Biuret!",
      },
    ],
    question: {
      prompt:
        "Trong các chất sau, chất nào KHÔNG tạo màu tím đặc trưng khi thực hiện phản ứng màu Biuret?",
      options: [
        "Lòng trắng trứng (Albumin)",
        "Tripeptide Gly-Ala-Val",
        "Dipeptide Gly-Ala",
        "Tetrapeptide Ala-Gly-Gly-Val",
      ],
      correctIndex: 2,
      explanation:
        "Dipeptide Gly-Ala chỉ có 1 liên kết peptide nên không tham gia phản ứng màu Biuret.",
    },
  },
  {
    id: "exp-halide-agno3",
    topicId: "precipitate",
    title: "Nhận biết ion Cl⁻, Br⁻, I⁻ bằng AgNO₃",
    grade: "Lớp 10",
    difficulty: "Cơ bản",
    objective:
      "So sánh sắc độ kết tủa bạc halide (AgCl trắng, AgBr vàng nhạt, AgI vàng đậm) khi nhỏ dung dịch AgNO₃.",
    equation:
      "Ag⁺ + Cl⁻ → AgCl↓ (trắng)  |  Ag⁺ + Br⁻ → AgBr↓ (vàng nhạt)  |  Ag⁺ + I⁻ → AgI↓ (vàng đậm)",
    safetyNote:
      "Dung dịch AgNO₃ có thể tạo vết đen trên da khi gặp ánh sáng; đeo găng tay khi thao tác.",
    explanation:
      "Độ phân cực của liên kết Ag–X tăng dần từ AgCl đến AgI khiến độ tan giảm mạnh và màu sắc kết tủa đậm dần từ trắng → vàng nhạt → vàng đậm (riêng AgF tan hoàn toàn).",
    conclusion:
      "Dung dịch AgNO₃ là thuốc thử kinh điển giúp nhận biết nhanh 4 dung dịch muối halide NaF, NaCl, NaBr, NaI.",
    steps: [
      {
        label: "Bước 1: Nhỏ AgNO₃ vào NaCl",
        actionText: "Nhỏ 3 giọt AgNO₃ vào ống nghiệm chứa NaCl",
        liquidColor: "#F1F5F9",
        liquidHeightPct: 52,
        precipitateColor: "#FFFFFF",
        temperature: "25 °C",
        ph: "7.0",
        observation: "Lập tức xuất hiện kết tủa trắng đục AgCl lắng xuống.",
      },
      {
        label: "Bước 2: Nhỏ AgNO₃ vào NaBr",
        actionText: "Chuyển sang ống nghiệm chứa NaBr + AgNO₃",
        liquidColor: "#FEF9C3",
        liquidHeightPct: 58,
        precipitateColor: "#FEF08A",
        temperature: "25 °C",
        ph: "7.0",
        observation: "Xuất hiện kết tủa màu vàng nhạt AgBr rất rõ nét.",
      },
      {
        label: "Bước 3: Nhỏ AgNO₃ vào NaI",
        actionText: "Chuyển sang ống nghiệm chứa NaI + AgNO₃",
        liquidColor: "#FEF08A",
        liquidHeightPct: 64,
        precipitateColor: "#EAB308",
        temperature: "25 °C",
        ph: "7.0",
        observation:
          "Xuất hiện kết tủa màu vàng đậm AgI đậm màu nhất trong dãy halide!",
      },
    ],
    question: {
      prompt:
        "Khi nhỏ dung dịch AgNO₃ vào dung dịch NaF (sodium fluoride), hiện tượng quan sát được là gì?",
      options: [
        "Kết tủa trắng",
        "Kết tủa vàng đậm",
        "Không có kết tủa (vì AgF tan trong nước)",
        "Sủi bọt khí không màu",
      ],
      correctIndex: 2,
      explanation:
        "Khác với AgCl, AgBr, AgI không tan, muối AgF tan tốt trong nước nên không tạo kết tủa.",
    },
  },
  {
    id: "exp-flame-test-ia-iia",
    topicId: "precipitate",
    title: "Thử màu ngọn lửa kim loại kiềm & kiềm thổ (IA – IIA)",
    grade: "Lớp 12",
    difficulty: "Thú vị",
    objective:
      "Nhận biết nhanh các ion kim loại nhóm IA – IIA (Na⁺, K⁺, Ca²⁺, Ba²⁺) qua màu sắc ngọn lửa đặc trưng khi đốt trên đèn khí.",
    equation:
      "Na⁺ (Vàng tươi)  |  K⁺ (Tím nhạt)  |  Ca²⁺ (Đỏ cam)  |  Ba²⁺ (Lục vàng)",
    safetyNote:
      "Cầm que đốt bằng dây Pt/Nichrome đã rửa sạch bằng HCl loãng; giữ khoảng cách an toàn với ngọn lửa đèn cồn/đèn khí.",
    explanation:
      "Khi bị đốt nóng, electron hóa trị của các nguyên tử/ion kim loại hấp thụ năng lượng nhảy lên mức kích thích rồi trở về mức cơ bản và phát ra bức xạ ánh sáng có bước sóng (màu sắc) đặc trưng cho từng nguyên tố.",
    conclusion:
      "Phản ứng màu ngọn lửa là phương pháp vật lí nhanh và nhạy giúp phân biệt muối của Na, K, Li, Ca, Ba (và ứng dụng tạo màu pháo hoa!).",
    steps: [
      {
        label: "Bước 1: Đốt muối Sodium chloride (NaCl)",
        actionText: "Đưa đầu que tẩm dung dịch NaCl vào ngọn lửa không màu",
        liquidColor: "#FACC15",
        liquidHeightPct: 50,
        temperature: "900 °C",
        ph: "7.0",
        observation:
          "Ngọn lửa bùng lên màu VÀNG TƯƠI rực rỡ đặc trưng của ion Na⁺.",
      },
      {
        label: "Bước 2: Đốt muối Potassium chloride (KCl)",
        actionText: "Rửa sạch que và thử với muối KCl",
        liquidColor: "#C084FC",
        liquidHeightPct: 54,
        temperature: "900 °C",
        ph: "7.0",
        observation:
          "Ngọn lửa chuyển sang màu TÍM NHẠT dịu mắt đặc trưng của ion K⁺.",
      },
      {
        label: "Bước 3: Đốt muối Calcium chloride (CaCl₂)",
        actionText: "Thử tiếp với dung dịch muối CaCl₂",
        liquidColor: "#FB923C",
        liquidHeightPct: 58,
        temperature: "900 °C",
        ph: "7.0",
        observation:
          "Ngọn lửa rực sáng màu ĐỎ CAM đặc trưng của ion Ca²⁺!",
      },
    ],
    question: {
      prompt:
        "Khi đốt muối của kim loại nào sau đây trên ngọn lửa đèn khí sẽ thu được ngọn lửa màu VÀNG TƯƠI?",
      options: ["Potassium (K)", "Sodium (Na)", "Calcium (Ca)", "Barium (Ba)"],
      correctIndex: 1,
      explanation:
        "Ion Na⁺ phát xạ vạch quang phổ màu vàng tươi đặc trưng (589 nm).",
    },
  },
  {
    id: "exp-fe2-kmno4-titration",
    topicId: "acid-base",
    title: "Chuẩn độ FeSO₄ bằng KMnO₄ trong H₂SO₄ loãng",
    grade: "Lớp 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Thực hành phép chuẩn độ oxi hóa – khử tự chỉ thị kinh điển trong chương Kim loại chuyển tiếp Hóa 12.",
    equation:
      "10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + K₂SO₄ + 2MnSO₄ + 8H₂O",
    safetyNote:
      "KMnO₄ có tính oxi hóa mạnh và gây vết nâu trên da; luôn acid hóa bằng H₂SO₄ loãng (không dùng HCl).",
    explanation:
      "Ion MnO₄⁻ màu tím đậm oxi hóa Fe²⁺ lên Fe³⁺ và bị khử thành Mn²⁺ gần như không màu. Khi vừa dư 1 giọt KMnO₄ tại điểm tương đương, dung dịch chuyển sang màu hồng nhạt bền.",
    conclusion:
      "Tại điểm tương đương: n(Fe²⁺) = 5 · n(KMnO₄), từ đó xác định chính xác nồng độ dung dịch muối sắt(II).",
    steps: [
      {
        label: "Bước 1: Chuẩn bị bình tam giác chứa FeSO₄ + H₂SO₄ loãng",
        actionText: "Lấy 10 mL dung dịch FeSO₄ và thêm 5 mL H₂SO₄ 2 M",
        liquidColor: "#ECFDF5",
        liquidHeightPct: 48,
        temperature: "25 °C",
        ph: "1.2",
        observation: "Dung dịch gần như không màu (lục rất nhạt) trong suốt.",
      },
      {
        label: "Bước 2: Nhỏ từng giọt KMnO₄ 0,02 M từ burette",
        actionText: "Mở khóa burette nhỏ từ từ KMnO₄ và lắc đều",
        liquidColor: "#FEF3C7",
        liquidHeightPct: 58,
        temperature: "25 °C",
        ph: "1.5",
        observation:
          "Màu tím của mỗi giọt KMnO₄ biến mất ngay lập tức do phản ứng với Fe²⁺; dung dịch ngả vàng cực nhạt của Fe³⁺.",
      },
      {
        label: "Bước 3: Đạt điểm tương đương",
        actionText: "Nhỏ thêm 1 giọt KMnO₄ cuối cùng và lắc",
        liquidColor: "#F9A8D4",
        liquidHeightPct: 62,
        temperature: "25 °C",
        ph: "1.6",
        observation:
          "Dung dịch chuyển sang màu HỒNG NHẠT bền trong 20 giây — dừng khóa burette và đọc thể tích KMnO₄!",
      },
    ],
    question: {
      prompt:
        "Trong phép chuẩn độ FeSO₄ bằng KMnO₄, tỉ lệ mol n(FeSO₄) : n(KMnO₄) tại điểm tương đương là:",
      options: ["1 : 1", "2 : 1", "5 : 1", "1 : 5"],
      correctIndex: 2,
      explanation:
        "Fe²⁺ nhường 1e lên Fe³⁺, còn Mn⁺⁷ nhận 5e xuống Mn²⁺ ⇒ n(Fe²⁺) = 5 · n(KMnO₄).",
    },
  },
  {
    id: "exp-esterification-ethyl-acetate",
    topicId: "organic-life",
    title: "Điều chế Ester Ethyl acetate & tách lớp NaCl bão hòa",
    grade: "Lớp 12",
    difficulty: "Trọng tâm thi",
    objective:
      "Thực hành phản ứng ester hóa thuận nghịch giữa acetic acid và ethanol (xt H₂SO₄ đặc) và quan sát lớp ester thơm nổi lên trên.",
    equation:
      "CH₃COOH + C₂H₅OH ⇌ (H₂SO₄ đặc, t°) CH₃COOC₂H₅ (mùi thơm) + H₂O",
    safetyNote:
      "Rót từ từ H₂SO₄ đặc dọc thành ống nghiệm, không đun sôi quá mạnh để tránh hỗn hợp trào sang ống hứng.",
    explanation:
      "H₂SO₄ đặc đóng vai trò kép: vừa xúc tác phản ứng vừa hút nước làm chuyển dịch cân bằng theo chiều thuận. Dung dịch NaCl bão hòa làm tăng tỉ trọng lớp nước và giảm độ tan ester nên ethyl acetate nổi tách thành lớp trong suốt ở trên.",
    conclusion:
      "Ester ethyl acetate nhẹ hơn nước, ít tan trong nước và có mùi thơm dễ chịu đặc trưng.",
    steps: [
      {
        label: "Bước 1: Trộn CH₃COOH, C₂H₅OH và H₂SO₄ đặc",
        actionText: "Cho 2 mL ethanol + 2 mL acetic acid + 1 mL H₂SO₄ đặc",
        liquidColor: "#F8FAFC",
        liquidHeightPct: 48,
        temperature: "28 °C",
        ph: "1.0",
        observation: "Hỗn hợp chất lỏng đồng nhất, không màu, hơi ấm lên.",
      },
      {
        label: "Bước 2: Đun cách thủy 65 – 70 °C trong 5 phút",
        actionText: "Đun nóng nhẹ hỗn hợp và lắc đều",
        liquidColor: "#FEF9C3",
        liquidHeightPct: 52,
        hasBubbles: true,
        temperature: "70 °C",
        ph: "1.2",
        observation:
          "Phản ứng ester hóa xảy ra, bắt đầu tỏa mùi thơm nhẹ đặc trưng của ethyl acetate.",
      },
      {
        label: "Bước 3: Làm lạnh và thêm dung dịch NaCl bão hòa",
        actionText: "Rót 2 mL dung dịch NaCl bão hòa vào ống nghiệm",
        liquidColor: "#FDE68A",
        liquidHeightPct: 68,
        temperature: "25 °C",
        ph: "2.5",
        observation:
          "Chất lỏng tách thành 2 lớp rõ rệt: lớp chất lỏng không màu, mùi thơm nhẹ nổi ở phía trên chính là Ethyl acetate!",
      },
    ],
    question: {
      prompt:
        "Trong thí nghiệm điều chế ethyl acetate, thêm dung dịch NaCl bão hòa vào cuối thí nghiệm nhằm mục đích gì?",
      options: [
        "Làm chất xúc tác cho phản ứng",
        "Giúp ester dễ tách lớp nổi lên trên do giảm độ tan và tăng khối lượng riêng lớp nước",
        "Hòa tan hoàn toàn ester vào nước",
        "Đổi màu dung dịch cho dễ quan sát",
      ],
      correctIndex: 1,
      explanation:
        "Dung dịch NaCl bão hòa làm giảm độ tan của ethyl acetate và có khối lượng riêng lớn nên đẩy lớp ester nổi hẳn lên trên.",
    },
  },
  {
    id: "exp-cu-hno3-red-gas",
    topicId: "kinetics",
    title: "Đồng (Cu) tác dụng HNO₃ đặc sinh khí NO₂ nâu đỏ",
    grade: "Lớp 11",
    difficulty: "Trọng tâm thi",
    objective:
      "Quan sát tính oxi hóa cực mạnh của HNO₃ đặc với kim loại đứng sau Hydrogen (Cu) và sự hình thành dung dịch xanh lam kèm khí nâu đỏ.",
    equation:
      "Cu + 4HNO₃(đặc) → Cu(NO₃)₂ (xanh lam) + 2NO₂↑ (nâu đỏ) + 2H₂O",
    safetyNote:
      "Khí NO₂ rất độc! Thí nghiệm thật BẮT BUỘC làm trong tủ hút và nút bông tẩm dung dịch NaOH để hấp thụ khí NO₂ thoát ra.",
    explanation:
      "Dù Cu đứng sau H trong dãy hoạt động hóa học (không tan trong HCl/H₂SO₄ loãng), HNO₃ đặc có ion NO₃⁻ trong môi trường H⁺ là chất oxi hóa mạnh nên hòa tan mãnh liệt Cu tạo Cu²⁺ và khí NO₂ màu nâu đỏ.",
    conclusion:
      "HNO₃ oxi hóa hầu hết kim loại (trừ Au, Pt) và KHÔNG giải phóng khí H₂.",
    steps: [
      {
        label: "Bước 1: Cho lá đồng nhỏ vào ống nghiệm",
        actionText: "Đặt 1 mảnh dây đồng sạch vào ống nghiệm khô",
        liquidColor: "#F8FAFC",
        liquidHeightPct: 20,
        precipitateColor: "#D97706",
        temperature: "25 °C",
        ph: "7.0",
        observation: "Mảnh đồng màu đỏ cam ánh kim nằm ở đáy ống nghiệm.",
      },
      {
        label: "Bước 2: Rót 2 mL HNO₃ đặc",
        actionText: "Thêm từ từ dung dịch HNO₃ đặc vào ống nghiệm",
        liquidColor: "#0EA5E9",
        liquidHeightPct: 55,
        hasBubbles: true,
        temperature: "48 °C",
        ph: "0.3",
        observation:
          "Phản ứng xảy ra mãnh liệt, tỏa nhiệt, sủi bọt khí màu NÂU ĐỎ (NO₂) đặc trưng và dung dịch chuyển sang màu XANH LAM của Cu(NO₃)₂!",
      },
    ],
    question: {
      prompt:
        "Khi làm thí nghiệm Cu tác dụng HNO₃ đặc, người ta đặt một miếng bông tẩm dung dịch NaOH ở miệng ống nghiệm nhằm mục đích:",
      options: [
        "Ngăn không cho nước bay hơi",
        "Hấp thụ khí độc NO₂ không cho thoát ra môi trường",
        "Làm tăng tốc độ phản ứng",
        "Tạo kết tủa Cu(OH)₂",
      ],
      correctIndex: 1,
      explanation:
        "2NO₂ + 2NaOH → NaNO₃ + NaNO₂ + H₂O giúp giữ lại khí độc NO₂ an toàn.",
    },
  },
];
