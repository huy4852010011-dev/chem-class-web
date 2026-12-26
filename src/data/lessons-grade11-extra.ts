import type { LessonDetailData } from "./lesson-details";

const MEET_11 = "https://meet.google.com/new";
const SCHED_11 = "Thứ 2 & Thứ 6 • 19:30 – 21:00 • Phòng Hóa 11 Thầy Huy";
const WORD_URL = "https://docs.google.com/document/u/0/";
const PDF_URL = "https://drive.google.com/";

export const LESSONS_GRADE_11_EXTRA: Record<string, LessonDetailData> = {
  "l11-c1-4": {
    id: "l11-c1-4",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 1,
    chapterTitle: "Cân bằng hóa học & Nguyên lí Le Chatelier",
    title: "Mini-đề Cân bằng hóa học",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C1_MiniDe_CanBangHoaHoc.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C1_MiniDe_CanBangHoaHoc.pdf",
    objectives: [
      "Vận dụng nguyên lí Le Chatelier dự đoán chiều chuyển dịch cân bằng khi thay đổi nhiệt độ, áp suất, nồng độ.",
      "Tính pH dung dịch acid mạnh, base mạnh và bài toán chuẩn độ acid – base.",
    ],
    theorySections: [
      {
        heading: "1. Tóm tắt Nguyên lí Le Chatelier & Công thức pH",
        bullets: [
          "Tăng nhiệt độ → cân bằng chuyển dịch theo chiều THU nhiệt (ΔrH > 0); giảm nhiệt độ → chiều TỎA nhiệt (ΔrH < 0).",
          "Tăng áp suất → chuyển dịch về phía có ÍT mol khí hơn. Chất xúc tác KHÔNG làm chuyển dịch cân bằng.",
          "pH = -lg[H⁺]; pOH = -lg[OH⁻]; ở 25 °C: pH + pOH = 14.",
          "Chuẩn độ acid – base mạnh (HCl + NaOH): C_A · V_A = C_B · V_B.",
        ],
        formulaBox: "pH = −lg[H⁺]   |   pH + pOH = 14   |   C_A·V_A = C_B·V_B",
      },
    ],
    workedExample: {
      prompt: "Chuẩn độ 20 mL dung dịch HCl chưa biết nồng độ cần dùng vừa hết 25 mL dung dịch NaOH 0,1 M (chỉ thị phenolphthalein). Tính nồng độ mol của HCl.",
      steps: [
        "Phương trình: HCl + NaOH → NaCl + H₂O (tỉ lệ 1 : 1).",
        "C(HCl) = (0,1 × 25) / 20 = 0,125 M.",
      ],
      answer: "C_M(HCl) = 0,125 M.",
    },
    onlineExercises: [
      {
        id: "l11-c1-4-q1",
        question: "Dung dịch Ba(OH)₂ 0,005 M ở 25 °C có giá trị pH bằng:",
        options: ["2", "11", "12", "13"],
        correctIndex: 2,
        explanation: "[OH⁻] = 2 × 0,005 = 0,01 = 10⁻² M ⇒ pOH = 2 ⇒ pH = 14 - 2 = 12.",
      },
      {
        id: "l11-c1-4-q2",
        question: "Yếu tố nào sau đây KHÔNG làm chuyển dịch cân bằng hóa học?",
        options: ["Nhiệt độ", "Áp suất", "Nồng độ", "Chất xúc tác"],
        correctIndex: 3,
        explanation: "Chất xúc tác làm tăng tốc độ phản ứng thuận và nghịch như nhau nên không làm chuyển dịch cân bằng.",
      },
    ],
  },

  "l11-c2-1": {
    id: "l11-c2-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 2,
    chapterTitle: "Nitrogen & Hợp chất Ammonia",
    title: "Phát âm Nitrogen, Ammonia, Ammonium",
    duration: "35 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C2_DanhPhap_Nitrogen_Ammonia.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C2_DanhPhap_Nitrogen_Ammonia.pdf",
    objectives: [
      "Đọc chuẩn IUPAC và giải thích tính trơ của phân tử N₂ (N≡N) ở nhiệt độ thường.",
      "Nhận biết ion NH₄⁺ bằng dung dịch kiềm đun nóng (khí NH₃ mùi khai làm xanh quỳ ẩm).",
    ],
    theorySections: [
      {
        heading: "1. Đơn chất Nitrogen (N₂) & Muối Ammonium (NH₄⁺)",
        bullets: [
          "Phân tử N₂ chứa liên kết ba bền vững (N≡N, Eb = 945 kJ/mol) ⇒ rất trơ ở nhiệt độ thường, dùng làm khí quyển trơ bảo quản thực phẩm, bơm lốp xe.",
          "Khi có tia lửa điện (sấm sét, ~3000 °C): N₂ + O₂ ⇌ 2NO (nguồn cung cấp đạm tự nhiên cho đất).",
          "Nhận biết muối ammonium (NH₄Cl, NH₄NO₃): đun với NaOH sinh khí NH₃ mùi khai, làm quỳ tím ẩm hóa xanh: NH₄⁺ + OH⁻ —t°→ NH₃↑ + H₂O.",
        ],
        formulaBox: "NH₄⁺ + OH⁻ —t°→ NH₃↑ (mùi khai, xanh quỳ ẩm) + H₂O",
      },
    ],
    workedExample: {
      prompt: "Giải thích câu ca dao: 'Lúa chiêm lấp ló đầu bờ / Hễ nghe tiếng sấm phất cờ mà lên'.",
      steps: [
        "Khi có sấm sét (tia lửa điện): N₂ + O₂ ⇌ 2NO.",
        "2NO + O₂ → 2NO₂; sau đó 4NO₂ + O₂ + 2H₂O → 4HNO₃ theo nước mưa xuống đất tạo muối nitrate (NO₃⁻) cung cấp đạm tự nhiên cho lúa.",
      ],
      answer: "Sấm sét giúp chuyển hóa N₂ trong không khí thành phân đạm nitrate (NO₃⁻).",
    },
    onlineExercises: [
      {
        id: "l11-c2-1-q1",
        question: "Thuốc thử dùng để nhận biết ion ammonium (NH₄⁺) trong dung dịch là:",
        options: ["Dung dịch HCl", "Dung dịch NaOH đun nóng", "Dung dịch NaCl", "Dung dịch BaCl₂"],
        correctIndex: 1,
        explanation: "NH₄⁺ + OH⁻ → NH₃↑ (mùi khai, làm xanh giấy quỳ tím ẩm) + H₂O.",
      },
    ],
  },

  "l11-c2-3": {
    id: "l11-c2-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 2,
    chapterTitle: "Nitrogen & Hợp chất Ammonia",
    title: "Phản ứng của HNO₃ với kim loại",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C2_HNO3_KimLoai.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C2_HNO3_KimLoai.pdf",
    objectives: [
      "Nắm vững tính oxi hóa mạnh của HNO₃ (đặc tạo NO₂ nâu đỏ, loãng tạo NO không màu hóa nâu ngoài không khí).",
      "Ghi nhớ 3 kim loại bị thụ động hóa trong HNO₃ đặc nguội: Al, Fe, Cr.",
    ],
    theorySections: [
      {
        heading: "1. Quy luật phản ứng của HNO₃ với kim loại",
        bullets: [
          "HNO₃ oxi hóa hầu hết kim loại (trừ Au, Pt) lên số oxi hóa CAO NHẤT và KHÔNG giải phóng H₂.",
          "Với HNO₃ đặc: sản phẩm khử chính là NO₂ (khí màu nâu đỏ). Với HNO₃ loãng: thường tạo NO (không màu, hóa nâu ngoài không khí), N₂O, N₂ hoặc NH₄NO₃ (với Mg, Zn, Al).",
          "Thụ động hóa: Al, Fe, Cr KHÔNG tác dụng với HNO₃ đặc, nguội (và H₂SO₄ đặc, nguội).",
          "Công thức tính nhanh số mol HNO₃ phản ứng: n(HNO₃) = 2n(NO₂) + 4n(NO) + 10n(N₂O) + 12n(N₂) + 10n(NH₄NO₃).",
        ],
        formulaBox: "Al, Fe, Cr thụ động trong HNO₃ đặc nguội   |   n(HNO₃) = 4n(NO) + 2n(NO₂)",
      },
    ],
    workedExample: {
      prompt: "Hòa tan hoàn toàn 12,8 gam Cu bằng HNO₃ đặc dư. Tính thể tích khí NO₂ (đkc) và số mol HNO₃ đã phản ứng.",
      steps: [
        "n(Cu) = 12,8 / 64 = 0,2 mol.",
        "Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O.",
        "n(NO₂) = 0,4 mol ⇒ V = 0,4 × 24,79 = 9,916 lít; n(HNO₃) = 0,8 mol.",
      ],
      answer: "V(NO₂) = 9,916 lít; n(HNO₃) = 0,8 mol.",
    },
    onlineExercises: [
      {
        id: "l11-c2-3-q1",
        question: "Kim loại nào sau đây bị thụ động hóa trong dung dịch HNO₃ đặc, nguội?",
        options: ["Cu", "Zn", "Al", "Mg"],
        correctIndex: 2,
        explanation: "Ba kim loại Al, Fe, Cr bị thụ động hóa trong HNO₃ đặc nguội và H₂SO₄ đặc nguội.",
      },
      {
        id: "l11-c2-3-q2",
        question: "Khí nào không màu nhưng lập tức hóa nâu đỏ khi tiếp xúc với không khí?",
        options: ["N₂", "NO", "N₂O", "NH₃"],
        correctIndex: 1,
        explanation: "2NO (không màu) + O₂ → 2NO₂ (màu nâu đỏ).",
      },
    ],
  },

  "l11-c2-4": {
    id: "l11-c2-4",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 2,
    chapterTitle: "Nitrogen & Hợp chất Ammonia",
    title: "Mini-đề Nitrogen",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C2_MiniDe_Nitrogen.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C2_MiniDe_Nitrogen.pdf",
    objectives: [
      "Tổng ôn hiện tượng phú dưỡng (eutrophication), mưa acid do NOₓ và bài tập hiệu suất tổng hợp NH₃.",
    ],
    theorySections: [
      {
        heading: "1. Hiện tượng phú dưỡng & Mưa acid",
        bullets: [
          "Phú dưỡng xảy ra khi nguồn nước ao hồ dư thừa ion dinh dưỡng (NO₃⁻, PO₄³⁻ từ phân bón, nước thải) làm tảo nở hoa, thiếu O₂ hòa tan khiến cá chết.",
          "Mưa acid có pH < 5,6 do khí thải SO₂ và NOₓ (NO, NO₂) bị oxi hóa và hòa tan trong nước mưa tạo H₂SO₄, HNO₃.",
        ],
      },
    ],
    workedExample: {
      prompt: "Thực hiện phản ứng tổng hợp NH₃ từ 1 mol N₂ và 3 mol H₂ với hiệu suất 25%. Tính số mol NH₃ thu được.",
      steps: [
        "N₂ + 3H₂ ⇌ 2NH₃.",
        "n(NH₃ lí thuyết) = 2 mol ⇒ n(NH₃ thực tế) = 2 × 25% = 0,5 mol.",
      ],
      answer: "0,5 mol NH₃.",
    },
    onlineExercises: [
      {
        id: "l11-c2-4-q1",
        question: "Nước mưa được gọi là mưa acid khi có giá trị pH:",
        options: ["Lớn hơn 7,0", "Bằng 7,0", "Nhỏ hơn 5,6", "Từ 6,0 đến 7,0"],
        correctIndex: 2,
        explanation: "Nước mưa tự nhiên có pH ≈ 5,6 do hòa tan CO₂; khi pH < 5,6 do H₂SO₄/HNO₃ gọi là mưa acid.",
      },
    ],
  },

  "l11-c3-1": {
    id: "l11-c3-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 3,
    chapterTitle: "Sulfur & Sulfuric acid",
    title: "Mưa acid & Khí thải SO₂",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C3_MuaAcid_SO2.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C3_MuaAcid_SO2.pdf",
    objectives: [
      "Hiểu tính chất lưỡng tính oxi hóa – khử của SO₂ (S⁺⁴ vừa tăng lên S⁺⁶, vừa giảm xuống S⁰).",
      "Biết cách xử lí khí thải SO₂ bằng đá vôi (CaCO₃) hoặc nước vôi trong (Ca(OH)₂).",
    ],
    theorySections: [
      {
        heading: "1. Tính chất đặc trưng của Sulfur dioxide (SO₂)",
        bullets: [
          "SO₂ là acidic oxide: tác dụng với nước tạo H₂SO₃, tác dụng dung dịch kiềm tạo muối sulfite/bisulfite.",
          "Tính khử (S⁺⁴ → S⁺⁶): làm mất màu nước bromine (SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr) và dung dịch KMnO₄.",
          "Tính oxi hóa (S⁺⁴ → S⁰): SO₂ + 2H₂S → 3S↓(vàng) + 2H₂O.",
        ],
        formulaBox: "SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr   |   SO₂ + 2H₂S → 3S↓ + 2H₂O",
      },
    ],
    workedExample: {
      prompt: "Vì sao dẫn khí thải chứa SO₂ qua dung dịch Ca(OH)₂ dư lại giảm thiểu được mưa acid?",
      steps: [
        "SO₂ bị giữ lại tạo kết tủa CaSO₃: SO₂ + Ca(OH)₂ → CaSO₃↓ + H₂O.",
        "Nhờ vậy ngăn không cho SO₂ thoát lên khí quyển tạo H₂SO₄ trong nước mưa.",
      ],
      answer: "Ca(OH)₂ hấp thụ SO₂ tạo muối kết tủa CaSO₃.",
    },
    onlineExercises: [
      {
        id: "l11-c3-1-q1",
        question: "Trong phản ứng SO₂ + 2H₂S → 3S + 2H₂O, SO₂ đóng vai trò là:",
        options: ["Chất khử", "Chất oxi hóa", "Môi trường", "Chất xúc tác"],
        correctIndex: 1,
        explanation: "Số oxi hóa của S trong SO₂ giảm từ +4 xuống 0 ⇒ SO₂ là chất oxi hóa.",
      },
    ],
  },

  "l11-c3-3": {
    id: "l11-c3-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 3,
    chapterTitle: "Sulfur & Sulfuric acid",
    title: "Mini-đề Sulfur – H₂SO₄",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C3_MiniDe_Sulfur_H2SO4.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C3_MiniDe_Sulfur_H2SO4.pdf",
    objectives: [
      "Nắm quy tắc pha loãng H₂SO₄ đặc an toàn, quy trình sản xuất H₂SO₄ (phương pháp tiếp xúc) và nhận biết ion SO₄²⁻.",
    ],
    theorySections: [
      {
        heading: "1. An toàn pha loãng H₂SO₄ & Nhận biết ion SO₄²⁻",
        bullets: [
          "Quy tắc an toàn: Rót TỪ TỪ acid đặc vào nước theo thành cốc và khuấy đều — TUYỆT ĐỐI không rót nước vào acid đặc (tỏa nhiệt mạnh làm sôi bắn acid gây bỏng).",
          "Nhận biết ion SO₄²⁻: dùng dung dịch BaCl₂ hoặc Ba(NO₃)₂ → tạo kết tủa trắng BaSO₄ KHÔNG tan trong acid mạnh.",
          "Sản xuất H₂SO₄ (3 giai đoạn): S/FeS₂ → SO₂ → SO₃ (xt V₂O₅, 450 °C) → Oleum (H₂SO₄·nSO₃) → H₂SO₄.",
        ],
        formulaBox: "Ba²⁺ + SO₄²⁻ → BaSO₄↓ (trắng, không tan trong acid)",
      },
    ],
    workedExample: {
      prompt: "Cho 0,1 mol hỗn hợp Fe và Cu tác dụng với H₂SO₄ loãng dư thu được 0,06 mol H₂. Tính khối lượng Cu trong hỗn hợp.",
      steps: [
        "Cu không tác dụng với H₂SO₄ loãng; chỉ có Fe + H₂SO₄ → FeSO₄ + H₂.",
        "n(Fe) = n(H₂) = 0,06 mol ⇒ n(Cu) = 0,1 - 0,06 = 0,04 mol.",
        "m(Cu) = 0,04 × 64 = 2,56 gam.",
      ],
      answer: "m(Cu) = 2,56 gam.",
    },
    onlineExercises: [
      {
        id: "l11-c3-3-q1",
        question: "Chất xúc tác được dùng trong giai đoạn oxi hóa SO₂ thành SO₃ trong công nghiệp sản xuất H₂SO₄ là:",
        options: ["Bột Fe", "V₂O₅", "MnO₂", "Ni"],
        correctIndex: 1,
        explanation: "2SO₂ + O₂ ⇌ 2SO₃ sử dụng xúc tác V₂O₅ ở khoảng 450 – 500 °C.",
      },
    ],
  },

  "l11-c4-2": {
    id: "l11-c4-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 4,
    chapterTitle: "Đại cương Hóa học hữu cơ",
    title: "Tách biệt & Tinh chế hợp chất hữu cơ",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C4_TachBiet_TinhChe_HuuCo.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C4_TachBiet_TinhChe_HuuCo.pdf",
    objectives: [
      "Chọn đúng phương pháp tách biệt & tinh chế (chưng cất, chiết, kết tinh, sắc kí cột) cho từng hỗn hợp thực tế.",
    ],
    theorySections: [
      {
        heading: "1. Bốn phương pháp tách biệt & tinh chế chuẩn SGK 11",
        bullets: [
          "Chưng cất: tách các chất LỎNG tan vào nhau dựa trên sự khác nhau về NHIỆT ĐỘ SÔI (ví dụ: nấu rượu ethanol từ nước).",
          "Chiết (lỏng–lỏng hoặc lỏng–rắn): dựa trên độ tan khác nhau trong 2 dung môi không trộn lẫn (ví dụ: ngâm rượu thuốc, chiết tinh dầu bưởi/sả bằng hexane).",
          "Kết tinh: tách chất RẮN dựa trên độ tan thay đổi theo nhiệt độ (ví dụ: làm đường cát từ nước mía, làm muối ăn).",
          "Sắc kí cột: dựa trên khả năng hấp phụ khác nhau lên pha tĩnh và độ hòa tan trong pha động (ví dụ: tách sắc tố lá cây).",
        ],
      },
    ],
    workedExample: {
      prompt: "Chọn phương pháp phù hợp để: (a) tách ethanol khỏi nước; (b) làm đường kết tinh từ mật mía; (c) ngâm hoa quả lấy tinh chất.",
      steps: [
        "(a) Ethanol (78,3 °C) và nước (100 °C) khác nhiệt độ sôi → Chưng cất.",
        "(b) Làm đường từ mật mía → Kết tinh.",
        "(c) Ngâm chiết tinh chất vào dung môi → Chiết lỏng – rắn.",
      ],
      answer: "(a) Chưng cất; (b) Kết tinh; (c) Chiết.",
    },
    onlineExercises: [
      {
        id: "l11-c4-2-q1",
        question: "Để tách hỗn hợp hai chất lỏng không tan vào nhau là dầu ăn và nước, phương pháp đơn giản nhất là:",
        options: ["Chưng cất", "Chiết lỏng – lỏng (dùng phễu chiết)", "Kết tinh", "Sắc kí cột"],
        correctIndex: 1,
        explanation: "Dầu ăn nhẹ hơn và không tan trong nước nên tách thành 2 lớp rõ rệt, dùng phễu chiết để tách.",
      },
    ],
  },

  "l11-c4-3": {
    id: "l11-c4-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 4,
    chapterTitle: "Đại cương Hóa học hữu cơ",
    title: "Mini-đề Đại cương Hữu cơ",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C4_MiniDe_DaiCuongHuuCo.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C4_MiniDe_DaiCuongHuuCo.pdf",
    objectives: [
      "Lập công thức đơn giản nhất, công thức phân tử từ % khối lượng + phổ MS và nhận diện nhóm chức qua phổ IR.",
    ],
    theorySections: [
      {
        heading: "1. Đọc nhanh phổ IR & phổ MS (Rất hay thi THPTQG 2025+)",
        bullets: [
          "Phổ MS (khối lượng): peak ion phân tử [M⁺] có giá trị m/z lớn nhất chính là Phân tử khối M của chất hữu cơ.",
          "Phổ IR (hồng ngoại): đỉnh tù rộng 3200–3600 cm⁻¹ là nhóm –OH; đỉnh nhọn mạnh ~1700–1750 cm⁻¹ là nhóm C=O (aldehyde, ketone, carboxylic acid, ester).",
        ],
        formulaBox: "x : y : z = (%C/12) : (%H/1) : (%O/16)   |   m/z(peak M⁺) = M",
      },
    ],
    workedExample: {
      prompt: "Chất hữu cơ X có %C = 54,55%, %H = 9,09%, %O = 36,36%. Trên phổ MS thấy peak ion phân tử M⁺ ở m/z = 88. Tìm CTPT của X.",
      steps: [
        "x : y : z = (54,55/12) : (9,09/1) : (36,36/16) = 4,545 : 9,09 : 2,272 = 2 : 4 : 1 ⇒ CTĐGN: C₂H₄O (M = 44).",
        "M(X) = 88 = 2 × 44 ⇒ CTPT là C₄H₈O₂.",
      ],
      answer: "C₄H₈O₂.",
    },
    onlineExercises: [
      {
        id: "l11-c4-3-q1",
        question: "Trên phổ hồng ngoại (IR), tín hiệu hấp thụ mạnh ở vùng số sóng khoảng 1715 cm⁻¹ đặc trưng cho liên kết nào?",
        options: ["O–H", "C=O", "C–H", "N–H"],
        correctIndex: 1,
        explanation: "Vùng 1670 – 1750 cm⁻¹ với mũi hấp thụ sắc nhọn mạnh là dấu hiệu kinh điển của nhóm carbonyl C=O.",
      },
    ],
  },

  "l11-c5-1": {
    id: "l11-c5-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 5,
    chapterTitle: "Alkane & Nguồn nhiên liệu",
    title: "Danh pháp thay thế Alkane (Meth – Dec)",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C5_DanhPhap_Alkane.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C5_DanhPhap_Alkane.pdf",
    objectives: [
      "Thuộc lòng 10 tiền tố mạch carbon (Meth, Eth, Prop, But, Pent, Hex, Hept, Oct, Non, Dec) và gọi tên đúng alkane mạch nhánh theo IUPAC.",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc gọi tên Alkane chuẩn IUPAC (CₙH₂ₙ₊₂)",
        bullets: [
          "Bước 1: Chọn mạch carbon DÀI NHẤT và có nhiều nhánh nhất làm mạch chính.",
          "Bước 2: Đánh số mạch chính từ đầu gần nhánh hơn sao cho tổng chỉ số vị trí nhánh nhỏ nhất.",
          "Bước 3: Đọc tên nhánh theo thứ tự chữ cái (ethyl trước methyl), dùng tiền tố di-, tri-, tetra- nếu có nhiều nhánh giống nhau + tên mạch chính + đuôi -ane.",
        ],
        formulaBox: "C₁ Meth | C₂ Eth | C₃ Prop | C₄ But | C₅ Pent | C₆ Hex | C₇ Hept | C₈ Oct | C₉ Non | C₁₀ Dec",
      },
    ],
    workedExample: {
      prompt: "Gọi tên thay thế của (CH₃)₂CH–CH₂–CH₃ và viết số đồng phân cấu tạo của C₅H₁₂.",
      steps: [
        "Mạch chính có 4C (butane), nhánh –CH₃ ở vị trí số 2 ⇒ 2-methylbutane.",
        "C₅H₁₂ có 3 đồng phân: pentane, 2-methylbutane (isopentane), 2,2-dimethylpropane (neopentane).",
      ],
      answer: "2-methylbutane; C₅H₁₂ có 3 đồng phân.",
    },
    onlineExercises: [
      {
        id: "l11-c5-1-q1",
        question: "Tên thay thế của hợp chất CH₃–CH(CH₃)–CH(CH₃)–CH₃ là:",
        options: ["2,3-dimethylbutane", "2-ethylbutane", "hexane", "2,2-dimethylbutane"],
        correctIndex: 0,
        explanation: "Mạch chính 4C (butane), hai nhánh methyl ở C số 2 và C số 3 ⇒ 2,3-dimethylbutane.",
      },
    ],
  },

  "l11-c5-2": {
    id: "l11-c5-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 5,
    chapterTitle: "Alkane & Nguồn nhiên liệu",
    title: "Phản ứng thế halogen & Cracking",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C5_TheHalogen_Cracking.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C5_TheHalogen_Cracking.pdf",
    objectives: [
      "Xác định sản phẩm chính khi thế halogen (Cl₂, Br₂ / ánh sáng) ưu tiên vào carbon bậc cao hơn.",
      "Hiểu bản chất phản ứng cracking và reforming trong công nghiệp lọc dầu.",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng đặc trưng của Alkane",
        bullets: [
          "Phản ứng thế halogen (ánh sáng/t°): ưu tiên thế H ở nguyên tử carbon có BẬC CAO HƠN (bậc III > bậc II > bậc I).",
          "Phản ứng cracking (bẻ gãy mạch dài thành alkane + alkene mạch ngắn hơn để tăng sản lượng xăng): CₙH₂ₙ₊₂ → CₐH₂ₐ₊₂ + C_bH₂_b.",
          "Phản ứng reforming: chuyển alkane mạch không nhánh thành mạch nhánh hoặc vòng thơm để tăng chỉ số octane của xăng.",
        ],
        formulaBox: "Đốt cháy alkane: n(H₂O) > n(CO₂)   |   n(alkane) = n(H₂O) − n(CO₂)",
      },
    ],
    workedExample: {
      prompt: "Cho propane (CH₃–CH₂–CH₃) tác dụng với Cl₂ tỉ lệ 1:1 có ánh sáng. Xác định sản phẩm thế chính.",
      steps: [
        "C ở giữa là carbon bậc II (liên kết 2C), hai C đầu là bậc I.",
        "Ưu tiên thế vào C bậc II ⇒ sản phẩm chính là 2-chloropropane (CH₃–CHCl–CH₃).",
      ],
      answer: "2-chloropropane.",
    },
    onlineExercises: [
      {
        id: "l11-c5-2-q1",
        question: "Đốt cháy hoàn toàn một alkane X thu được 0,3 mol CO₂ và 0,4 mol H₂O. Công thức phân tử của X là:",
        options: ["CH₄", "C₂H₆", "C₃H₈", "C₄H₁₀"],
        correctIndex: 2,
        explanation: "n(alkane) = n(H₂O) - n(CO₂) = 0,4 - 0,3 = 0,1 mol ⇒ số C = 0,3 / 0,1 = 3 ⇒ C₃H₈.",
      },
    ],
  },

  "l11-c5-3": {
    id: "l11-c5-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 5,
    chapterTitle: "Alkane & Nguồn nhiên liệu",
    title: "Mini-đề Alkane",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C5_MiniDe_Alkane.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C5_MiniDe_Alkane.pdf",
    objectives: [
      "Luyện giải bài tập đếm sản phẩm monoclo hóa, đốt cháy alkane và tính nhiệt lượng nhiên liệu.",
    ],
    theorySections: [
      {
        heading: "1. Đếm số sản phẩm dẫn xuất monochloro",
        bullets: [
          "Số dẫn xuất monochloro = số vị trí nguyên tử H KHÔNG tương đương nhau về mặt đối xứng.",
          "Ví dụ: neopentane C(CH₃)₄ có 12 H hoàn toàn đối xứng → chỉ cho DUY NHẤT 1 sản phẩm monochloro!",
        ],
      },
    ],
    workedExample: {
      prompt: "Alkane X có CTPT C₅H₁₂, khi tác dụng với Cl₂ (1:1, ánh sáng) chỉ thu được duy nhất 1 sản phẩm monochloro. Xác định tên của X.",
      steps: [
        "Trong 3 đồng phân của C₅H₁₂: pentane cho 3 sp, 2-methylbutane cho 4 sp, 2,2-dimethylpropane (neopentane) cho duy nhất 1 sp.",
      ],
      answer: "2,2-dimethylpropane (neopentane).",
    },
    onlineExercises: [
      {
        id: "l11-c5-3-q1",
        question: "Thành phần chính của khí thiên nhiên và khí biogas là:",
        options: ["Ethane", "Methane (CH₄)", "Propane", "Butane"],
        correctIndex: 1,
        explanation: "Methane (CH₄) chiếm khoảng 80–95% khí thiên nhiên và là thành phần chính của khí biogas.",
      },
    ],
  },

  "l11-c6-2": {
    id: "l11-c6-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 6,
    chapterTitle: "Hydrocarbon không no (Alkene – Alkyne)",
    title: "Quy tắc cộng Markovnikov & Trùng hợp",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C6_Markovnikov_TrungHop.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C6_Markovnikov_TrungHop.pdf",
    objectives: [
      "Áp dụng quy tắc Markovnikov viết sản phẩm chính của phản ứng cộng HX (HBr, H₂O) vào alkene bất đối xứng.",
      "Viết phương trình trùng hợp tạo PE, PP và nhận biết alkene bằng nước Br₂ / KMnO₄.",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc Markovnikov ('Giàu càng giàu')",
        bullets: [
          "Khi cộng tác nhân bất đối xứng HX (H–Br, H–OH) vào liên kết đôi bất đối xứng: nguyên tử H ưu tiên cộng vào C bậc thấp hơn (C có NHIỀU H hơn), còn X (–Br, –OH) cộng vào C bậc cao hơn (C có ít H hơn).",
          "Phản ứng làm mất màu nước bromine (Br₂) và dung dịch thuốc tím (KMnO₄) ngay ở nhiệt độ thường → dùng để phân biệt alkene với alkane.",
        ],
        formulaBox: "CH₂=CH–CH₃ + HBr → CH₃–CHBr–CH₃ (sản phẩm chính: 2-bromopropane)",
      },
    ],
    workedExample: {
      prompt: "Cho propene (CH₂=CH–CH₃) cộng H₂O (xúc tác H⁺, t°). Viết công thức sản phẩm chính.",
      steps: [
        "C1 có 2H, C2 có 1H ⇒ H⁺ cộng vào C1, –OH cộng vào C2.",
        "Sản phẩm chính: CH₃–CH(OH)–CH₃ (propan-2-ol).",
      ],
      answer: "CH₃–CH(OH)–CH₃ (propan-2-ol).",
    },
    onlineExercises: [
      {
        id: "l11-c6-2-q1",
        question: "Sản phẩm chính khi cho but-1-ene (CH₂=CH–CH₂–CH₃) tác dụng với HBr là:",
        options: ["1-bromobutane", "2-bromobutane", "1,2-dibromobutane", "2,2-dibromobutane"],
        correctIndex: 1,
        explanation: "Theo quy tắc Markovnikov, H vào C1 (2H) và Br vào C2 (1H) ⇒ 2-bromobutane.",
      },
    ],
  },

  "l11-c6-3": {
    id: "l11-c6-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 6,
    chapterTitle: "Hydrocarbon không no (Alkene – Alkyne)",
    title: "Phản ứng Alkyne với AgNO₃/NH₃",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C6_Alkyne_AgNO3_NH3.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C6_Alkyne_AgNO3_NH3.pdf",
    objectives: [
      "Nhận biết alk-1-yne (có liên kết ba ở đầu mạch –C≡CH) bằng dung dịch AgNO₃/NH₃ tạo kết tủa vàng nhạt.",
      "Phân biệt phản ứng cộng H₂ dùng xúc tác Ni (tạo alkane) vs xúc tác Lindlar (dừng ở alkene).",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng thế ion kim loại của Alk-1-yne",
        bullets: [
          "Chỉ các alk-1-yne (R–C≡CH) mới phản ứng với AgNO₃/NH₃ tạo kết tủa màu VÀNG NHẠT (R–C≡CAg↓).",
          "Đặc biệt acetylene (HC≡CH) có 2 nguyên tử H đầu mạch nên thế cả 2 Ag: HC≡CH + 2AgNO₃ + 2NH₃ → AgC≡CAg↓ (vàng nhạt, M = 240) + 2NH₄NO₃.",
          "Cộng H₂O vào acetylene (xt HgSO₄/H₂SO₄, 80 °C) tạo ethanal (CH₃CHO).",
        ],
        formulaBox: "HC≡CH + 2[Ag(NH₃)₂]OH → AgC≡CAg↓ (vàng nhạt) + 4NH₃ + 2H₂O",
      },
    ],
    workedExample: {
      prompt: "Dẫn 0,1 mol hỗn hợp gồm propyne (CH₃–C≡CH) và but-2-yne (CH₃–C≡C–CH₃) qua dung dịch AgNO₃/NH₃ dư thu được 14,7 gam kết tủa vàng nhạt. Tính số mol mỗi chất.",
      steps: [
        "Chỉ có propyne (alk-1-yne) tạo kết tủa CH₃–C≡CAg (M = 147); but-2-yne không phản ứng.",
        "n(propyne) = 14,7 / 147 = 0,1 mol? Nếu tổng 0,1 mol và kết tủa 14,7g ⇒ 0,1 mol propyne (và 0 mol but-2-yne); tổng quát n(alk-1-yne) = m(↓) / M(↓).",
      ],
      answer: "n(propyne) = 14,7 / 147 = 0,1 mol.",
    },
    onlineExercises: [
      {
        id: "l11-c6-3-q1",
        question: "Chất nào sau đây KHÔNG phản ứng với dung dịch AgNO₃ trong NH₃?",
        options: ["Acetylene (ethyne)", "Propyne", "But-1-yne", "But-2-yne"],
        correctIndex: 3,
        explanation: "But-2-yne (CH₃–C≡C–CH₃) không có nguyên tử H gắn trực tiếp với C mang nối ba nên không phản ứng.",
      },
    ],
  },

  "l11-c6-4": {
    id: "l11-c6-4",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 6,
    chapterTitle: "Hydrocarbon không no (Alkene – Alkyne)",
    title: "Mini-đề Alkene – Alkyne",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C6_MiniDe_Alkene_Alkyne.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C6_MiniDe_Alkene_Alkyne.pdf",
    objectives: [
      "Tổng ôn bài toán đốt cháy & cộng H₂, Br₂ của hỗn hợp hydrocarbon không no.",
    ],
    theorySections: [
      {
        heading: "1. Công thức đốt cháy & Bảo toàn liên kết π",
        bullets: [
          "Đốt alkene (CₙH₂ₙ): n(CO₂) = n(H₂O).",
          "Đốt alkyne/alkadiene (CₙH₂ₙ₋₂): n(CO₂) − n(H₂O) = n(alkyne).",
          "Bảo toàn liên kết π khi cộng H₂ và Br₂: n(π ban đầu) = n(H₂ phản ứng) + n(Br₂ phản ứng).",
        ],
        formulaBox: "n(π) = n(H₂ pư) + n(Br₂ pư)   |   Đốt alkene: n(CO₂) = n(H₂O)",
      },
    ],
    workedExample: {
      prompt: "Dẫn 0,2 mol C₂H₄ đi qua bình đựng dung dịch Br₂ dư. Tính khối lượng bình Br₂ tăng thêm.",
      steps: [
        "C₂H₄ bị hấp thụ hoàn toàn bởi Br₂ (C₂H₄ + Br₂ → C₂H₄Br₂).",
        "m(bình tăng) = m(C₂H₄) = 0,2 × 28 = 5,6 gam.",
      ],
      answer: "5,6 gam.",
    },
    onlineExercises: [
      {
        id: "l11-c6-4-q1",
        question: "Để chuyển hóa alkyne thành alkene mà không bị cộng tiếp thành alkane, người ta dùng xúc tác:",
        options: ["Ni, t°", "Pd/PbCO₃ (xúc tác Lindlar), t°", "H₂SO₄ đặc", "AlCl₃"],
        correctIndex: 1,
        explanation: "Xúc tác Lindlar (Pd/PbCO₃ hoặc Pd/BaSO₄) làm dừng phản ứng cộng H₂ ở giai đoạn alkene.",
      },
    ],
  },

  "l11-c7-1": {
    id: "l11-c7-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 7,
    chapterTitle: "Arene (Hydrocarbon thơm)",
    title: "Cấu trúc vòng Benzene & Quy tắc thế",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C7_Benzene_QuyTacThe.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C7_Benzene_QuyTacThe.pdf",
    objectives: [
      "Hiểu cấu trúc hệ liên hợp bền vững của vòng benzene (dễ thế, khó cộng, bền với chất oxi hóa).",
      "Áp dụng quy tắc định hướng thế vào vòng benzene (nhóm đẩy e thế ortho/para; nhóm hút e thế meta).",
    ],
    theorySections: [
      {
        heading: "1. Quy tắc thế vòng thơm (Rất hay thi)",
        bullets: [
          "Nhóm đẩy electron (loại I: –CH₃, –OH, –NH₂, –OCH₃): làm vòng dễ thế hơn và định hướng vào vị trí ortho (o-) và para (p-).",
          "Nhóm hút electron (loại II: –NO₂, –COOH, –CHO, –SO₃H): làm vòng khó thế hơn và định hướng vào vị trí meta (m-).",
          "Benzene KHÔNG làm mất màu nước Br₂ và dung dịch KMnO₄ ở điều kiện thường.",
        ],
        formulaBox: "Loại I (–CH₃, –OH, –NH₂) → ortho, para   |   Loại II (–NO₂, –COOH) → meta",
      },
    ],
    workedExample: {
      prompt: "So sánh khả năng phản ứng với Br₂ (xt FeBr₃, t°) của benzene và toluene.",
      steps: [
        "Toluene có nhóm –CH₃ đẩy electron vào vòng benzene làm tăng mật độ electron ở vị trí ortho và para.",
        "Do đó toluene dễ thế hơn benzene và tạo hỗn hợp 2-bromotoluene (o-) và 4-bromotoluene (p-).",
      ],
      answer: "Toluene dễ thế hơn benzene, ưu tiên vị trí ortho và para.",
    },
    onlineExercises: [
      {
        id: "l11-c7-1-q1",
        question: "Chất nào sau đây làm mất màu dung dịch KMnO₄ ngay ở nhiệt độ thường?",
        options: ["Benzene", "Toluene", "Styrene (C₆H₅–CH=CH₂)", "o-Xylene"],
        correctIndex: 2,
        explanation: "Styrene có liên kết đôi C=C ở nhánh nên làm mất màu KMnO₄ ngay ở nhiệt độ thường; toluene cần đun nóng; benzene không phản ứng.",
      },
    ],
  },

  "l11-c7-2": {
    id: "l11-c7-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 7,
    chapterTitle: "Arene (Hydrocarbon thơm)",
    title: "Nitro hóa & Oxi hóa nhánh Toluene",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C7_NitroHoa_Toluene.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C7_NitroHoa_Toluene.pdf",
    objectives: [
      "Viết phương trình nitro hóa benzene/toluene (HNO₃ đặc / H₂SO₄ đặc) và oxi hóa toluene bằng KMnO₄ đun nóng.",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng Nitro hóa & Oxi hóa nhánh alkyl",
        bullets: [
          "Benzene + HNO₃(đặc) —H₂SO₄ đặc, t°→ C₆H₅NO₂ (nitrobenzene, chất lỏng vàng nhạt mùi hạnh nhân) + H₂O.",
          "Toluene + 3HNO₃(đặc) —H₂SO₄ đặc, t°→ 2,4,6-trinitrotoluene (TNT) + 3H₂O.",
          "Oxi hóa nhánh alkyl: C₆H₅CH₃ + 2KMnO₄ —t°→ C₆H₅COOK + 2MnO₂↓(nâu đen) + KOH + H₂O (dùng phân biệt toluene với benzene).",
        ],
        formulaBox: "C₆H₅CH₃ + 2KMnO₄ —t°→ C₆H₅COOK + 2MnO₂↓ + KOH + H₂O",
      },
    ],
    workedExample: {
      prompt: "Phân biệt 3 chất lỏng mất nhãn: benzene, toluene, styrene chỉ bằng dung dịch KMnO₄.",
      steps: [
        "Nhỏ KMnO₄ ở nhiệt độ thường: chất làm mất màu ngay là styrene.",
        "Đun nóng 2 mẫu còn lại với KMnO₄: chất làm mất màu tím và xuất hiện kết tủa nâu đen MnO₂ là toluene; không hiện tượng là benzene.",
      ],
      answer: "Dùng KMnO₄ ở nhiệt độ thường (nhận styrene) rồi đun nóng (nhận toluene).",
    },
    onlineExercises: [
      {
        id: "l11-c7-2-q1",
        question: "Thuốc thử đơn giản nhất để phân biệt benzene và toluene là:",
        options: ["Nước bromine", "Dung dịch KMnO₄ đun nóng", "Dung dịch NaOH", "Quỳ tím"],
        correctIndex: 1,
        explanation: "Toluene làm mất màu dung dịch KMnO₄ khi đun nóng, còn benzene không phản ứng.",
      },
    ],
  },

  "l11-c7-3": {
    id: "l11-c7-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 7,
    chapterTitle: "Arene (Hydrocarbon thơm)",
    title: "Mini-đề Arene",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C7_MiniDe_Arene.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C7_MiniDe_Arene.pdf",
    objectives: [
      "Đếm số đồng phân thơm của C₈H₁₀ và tính hiệu suất phản ứng nitro hóa benzene.",
    ],
    theorySections: [
      {
        heading: "1. Các đồng phân thơm của C₈H₁₀",
        bullets: [
          "C₈H₁₀ có 4 đồng phân chứa vòng benzene: ethylbenzene (1), o-xylene (2), m-xylene (3), p-xylene (4).",
        ],
      },
    ],
    workedExample: {
      prompt: "Từ 78 gam benzene điều chế nitrobenzene với hiệu suất 80%. Tính khối lượng nitrobenzene thu được.",
      steps: [
        "n(benzene) = 78 / 78 = 1 mol ⇒ n(C₆H₅NO₂) = 1 × 80% = 0,8 mol.",
        "m = 0,8 × 123 = 98,4 gam.",
      ],
      answer: "98,4 gam nitrobenzene.",
    },
    onlineExercises: [
      {
        id: "l11-c7-3-q1",
        question: "Số đồng phân hydrocarbon thơm ứng với công thức phân tử C₈H₁₀ là:",
        options: ["2", "3", "4", "5"],
        correctIndex: 2,
        explanation: "Gồm ethylbenzene, o-xylene, m-xylene và p-xylene (4 đồng phân).",
      },
    ],
  },

  "l11-c8-1": {
    id: "l11-c8-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 8,
    chapterTitle: "Dẫn xuất Halogen",
    title: "Phản ứng thủy phân & Tách theo Zaitsev",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C8_ThuyPhan_Zaitsev.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C8_ThuyPhan_Zaitsev.pdf",
    objectives: [
      "Phân biệt 2 điều kiện phản ứng của dẫn xuất halogen với NaOH/KOH: môi trường nước (thế –OH tạo alcohol) vs môi trường ethanol (tách HX tạo alkene).",
      "Áp dụng quy tắc Zaitsev xác định alkene sản phẩm chính.",
    ],
    theorySections: [
      {
        heading: "1. Thế (NaOH/H₂O) vs Tách (KOH/C₂H₅OH) & Quy tắc Zaitsev",
        bullets: [
          "Thủy phân (NaOH loãng, t°): R–X + NaOH —t°→ R–OH + NaX.",
          "Tách HX (KOH/C₂H₅OH, t°): tách nguyên tử X cùng nguyên tử H ở carbon bên cạnh tạo alkene.",
          "Quy tắc Zaitsev ('Nghèo càng nghèo'): khi tách HX, nguyên tử H ưu tiên bị tách ở nguyên tử carbon bậc cao hơn (carbon có ÍT H hơn) để tạo alkene bền hơn.",
        ],
        formulaBox: "CH₃–CHBr–CH₂–CH₃ + KOH/EtOH —t°→ CH₃–CH=CH–CH₃ (but-2-ene, chính)",
      },
    ],
    workedExample: {
      prompt: "Đun nóng 2-bromobutane với KOH trong dung dịch ethanol. Xác định sản phẩm hữu cơ chính.",
      steps: [
        "Br gắn ở C2; hai carbon bên cạnh là C1 (có 3H) và C3 (có 2H).",
        "Theo Zaitsev, H tách ưu tiên ở C3 (ít H hơn) ⇒ sản phẩm chính là but-2-ene.",
      ],
      answer: "But-2-ene (CH₃–CH=CH–CH₃).",
    },
    onlineExercises: [
      {
        id: "l11-c8-1-q1",
        question: "Đun nóng ethyl bromide (C₂H₅Br) với dung dịch NaOH loãng thu được sản phẩm hữu cơ là:",
        options: ["Ethylene", "Ethanol", "Diethyl ether", "Acetaldehyde"],
        correctIndex: 1,
        explanation: "Trong môi trường nước (NaOH/H₂O, t°), xảy ra phản ứng thủy phân tạo C₂H₅OH.",
      },
    ],
  },

  "l11-c8-2": {
    id: "l11-c8-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 8,
    chapterTitle: "Dẫn xuất Halogen",
    title: "Mini-đề Dẫn xuất Halogen",
    duration: "35 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C8_MiniDe_DanXuatHalogen.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C8_MiniDe_DanXuatHalogen.pdf",
    objectives: [
      "Nhận biết ứng dụng & tác hại của CFC (phá hủy tầng ozone), chloroform và PVC.",
    ],
    theorySections: [
      {
        heading: "1. Ứng dụng thực tế & Môi trường",
        bullets: [
          "CFC (chlorofluorocarbon) từng dùng làm chất sinh hàn nhưng phá hủy tầng ozone nên đã bị cấm thay thế bằng HFC/hydrocarbon thân thiện hơn.",
          "Vinyl chloride (CH₂=CHCl) trùng hợp tạo nhựa PVC; Tetrafluoroethylene (CF₂=CF₂) tạo Teflon chống dính.",
        ],
      },
    ],
    workedExample: {
      prompt: "Vì sao dẫn xuất halogen gắn trực tiếp vào vòng thơm như chlorobenzene (C₆H₅Cl) khó bị thủy phân bằng NaOH loãng?",
      steps: [
        "Liên kết C–Cl trong C₆H₅Cl bền hơn nhiều so với dẫn xuất no do hiệu ứng liên hợp giữa cặp e của Cl với vòng thơm.",
        "Cần điều kiện nhiệt độ cao (~300 °C) và áp suất cao mới thủy phân tạo C₆H₅ONa.",
      ],
      answer: "Do liên kết C(sp²)–Cl rất bền nên cần nhiệt độ, áp suất cao.",
    },
    onlineExercises: [
      {
        id: "l11-c8-2-q1",
        question: "Nguyên nhân chính khiến các hợp chất CFC bị hạn chế và cấm sử dụng là do chúng:",
        options: [
          "Gây mưa acid",
          "Phá hủy tầng ozone trong khí quyển",
          "Không cháy được",
          "Quá đắt tiền",
        ],
        correctIndex: 1,
        explanation: "CFC giải phóng gốc tự do Cl· dưới tia UV làm phân hủy mạnh phân tử O₃ ở tầng bình lưu.",
      },
    ],
  },

  "l11-c9-1": {
    id: "l11-c9-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 9,
    chapterTitle: "Alcohol & Phenol",
    title: "Gọi tên Alcohol & Polyalcohol",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C9_DanhPhap_Alcohol_Polyalcohol.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C9_DanhPhap_Alcohol_Polyalcohol.pdf",
    objectives: [
      "Gọi đúng tên thay thế alcohol (tên hydrocarbon + vị trí + ol) và nhận biết polyalcohol có nhóm –OH liền kề bằng Cu(OH)₂.",
    ],
    theorySections: [
      {
        heading: "1. Danh pháp & Tính chất đặc trưng của Polyalcohol",
        bullets: [
          "Bậc của alcohol = bậc của nguyên tử carbon liên kết trực tiếp với nhóm –OH.",
          "Polyalcohol có từ 2 nhóm –OH LIỀN KỀ trở lên (ethylene glycol C₂H₄(OH)₂, glycerol C₃H₅(OH)₃) hòa tan Cu(OH)₂ ở nhiệt độ thường tạo dung dịch phức màu XANH LAM đậm.",
          "Độ cồn (độ rượu) = (V_ethanol nguyên chất / V_dung dịch rượu) × 100.",
        ],
        formulaBox: "Độ rượu = (V_C₂H₅OH / V_dd) × 100   |   Glycerol + Cu(OH)₂ → Phức xanh lam",
      },
    ],
    workedExample: {
      prompt: "Trong 500 mL dung dịch cồn 70° có chứa bao nhiêu mL ethanol nguyên chất?",
      steps: [
        "V(ethanol) = 500 × 70 / 100 = 350 mL.",
      ],
      answer: "350 mL ethanol nguyên chất.",
    },
    onlineExercises: [
      {
        id: "l11-c9-1-q1",
        question: "Chất nào sau đây hòa tan được kết tủa Cu(OH)₂ ở nhiệt độ thường tạo dung dịch màu xanh lam?",
        options: ["Ethanol", "Propan-1,3-diol", "Glycerol (propan-1,2,3-triol)", "Phenol"],
        correctIndex: 2,
        explanation: "Glycerol có 3 nhóm –OH gắn ở 3 carbon liền kề nên hòa tan Cu(OH)₂ tạo phức xanh lam.",
      },
    ],
  },

  "l11-c9-2": {
    id: "l11-c9-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 9,
    chapterTitle: "Alcohol & Phenol",
    title: "Phản ứng thế H linh động & Tách nước",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C9_TheH_TachNuoc_Alcohol.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C9_TheH_TachNuoc_Alcohol.pdf",
    objectives: [
      "Viết phương trình alcohol + Na (tính nhanh số nhóm –OH), tách nước ở 140 °C (ether) vs 170 °C (alkene) và oxi hóa bằng CuO.",
    ],
    theorySections: [
      {
        heading: "1. Ba phản ứng cốt lõi của Alcohol",
        bullets: [
          "Tác dụng Na: R(OH)ₙ + nNa → R(ONa)ₙ + (n/2)H₂↑ ⇒ Số nhóm –OH = 2·n(H₂) / n(alcohol).",
          "Tách nước (H₂SO₄ đặc): ở 140 °C tạo ETHER (2C₂H₅OH → C₂H₅OC₂H₅ + H₂O); ở 170 °C tạo ALKENE (C₂H₅OH → C₂H₄ + H₂O).",
          "Oxi hóa không hoàn toàn bằng CuO (t°): Alcohol bậc I → Aldehyde; Alcohol bậc II → Ketone; Alcohol bậc III không bị oxi hóa.",
        ],
        formulaBox: "140 °C → Ether  |  170 °C → Alkene  |  Bậc I + CuO → Aldehyde  |  Bậc II + CuO → Ketone",
      },
    ],
    workedExample: {
      prompt: "Cho 9,2 gam ethanol tác dụng hết với Na dư. Tính thể tích khí H₂ (đkc) thu được.",
      steps: [
        "n(C₂H₅OH) = 9,2 / 46 = 0,2 mol ⇒ n(H₂) = 0,1 mol.",
        "V(H₂) = 0,1 × 24,79 = 2,479 lít.",
      ],
      answer: "2,479 lít H₂ (đkc).",
    },
    onlineExercises: [
      {
        id: "l11-c9-2-q1",
        question: "Oxi hóa propan-2-ol (CH₃–CH(OH)–CH₃) bằng CuO đun nóng thu được sản phẩm hữu cơ là:",
        options: ["Propanal", "Acetone (propanone)", "Propanoic acid", "Propene"],
        correctIndex: 1,
        explanation: "Propan-2-ol là alcohol bậc II nên bị CuO oxi hóa thành ketone (CH₃–CO–CH₃, acetone).",
      },
    ],
  },

  "l11-c9-3": {
    id: "l11-c9-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 9,
    chapterTitle: "Alcohol & Phenol",
    title: "Phenol tác dụng nước Bromine tạo kết tủa trắng",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C9_Phenol_NuocBromine.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C9_Phenol_NuocBromine.pdf",
    objectives: [
      "Hiểu ảnh hưởng qua lại giữa nhóm –OH và vòng benzene trong phân tử phenol (C₆H₅OH).",
      "Phân biệt phenol với ethanol và carboxylic acid.",
    ],
    theorySections: [
      {
        heading: "1. Tính chất đặc trưng của Phenol (C₆H₅OH)",
        bullets: [
          "Tính acid yếu: tác dụng với Na và NaOH (C₆H₅OH + NaOH → C₆H₅ONa + H₂O), nhưng KHÔNG làm đổi màu quỳ tím và KHÔNG tác dụng với NaHCO₃ (yếu hơn H₂CO₃).",
          "Phản ứng thế vòng thơm cực dễ: C₆H₅OH + 3Br₂(dd) → C₆H₂Br₃OH↓ (2,4,6-tribromophenol, KẾT TỦA TRẮNG) + 3HBr.",
          "Tác dụng HNO₃ đặc / H₂SO₄ đặc tạo 2,4,6-trinitrophenol (picric acid, màu vàng).",
        ],
        formulaBox: "C₆H₅OH + 3Br₂ → 2,4,6-tribromophenol↓ (trắng) + 3HBr",
      },
    ],
    workedExample: {
      prompt: "Sục khí CO₂ dư vào dung dịch sodium phenolate (C₆H₅ONa) thấy dung dịch bị vẩn đục. Giải thích.",
      steps: [
        "Do H₂CO₃ có tính acid mạnh hơn phenol: C₆H₅ONa + CO₂ + H₂O → C₆H₅OH↓(vẩn đục) + NaHCO₃.",
      ],
      answer: "Tạo ra phenol ít tan trong nước lạnh nên dung dịch bị vẩn đục.",
    },
    onlineExercises: [
      {
        id: "l11-c9-3-q1",
        question: "Chất nào sau đây tác dụng được với dung dịch NaOH và tạo kết tủa trắng với nước bromine?",
        options: ["Ethanol", "Benzene", "Phenol", "Acetic acid"],
        correctIndex: 2,
        explanation: "Phenol vừa có tính acid yếu (tác dụng NaOH) vừa thế dễ dàng với nước Br₂ tạo kết tủa trắng 2,4,6-tribromophenol.",
      },
    ],
  },

  "l11-c9-4": {
    id: "l11-c9-4",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 9,
    chapterTitle: "Alcohol & Phenol",
    title: "Mini-đề Alcohol – Phenol",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C9_MiniDe_Alcohol_Phenol.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C9_MiniDe_Alcohol_Phenol.pdf",
    objectives: [
      "Tổng ôn phân biệt ethanol, glycerol, phenol và bài toán hỗn hợp alcohol + phenol tác dụng Na, NaOH.",
    ],
    theorySections: [
      {
        heading: "1. Bảng nhận biết nhanh Alcohol – Polyalcohol – Phenol",
        bullets: [
          "Dùng nước Br₂: kết tủa trắng → Phenol.",
          "Dùng Cu(OH)₂: hòa tan tạo dung dịch xanh lam → Glycerol / Ethylene glycol.",
          "Dùng Na: sủi bọt khí H₂ → Ethanol.",
        ],
      },
    ],
    workedExample: {
      prompt: "Cho 14 gam hỗn hợp ethanol và phenol tác dụng với NaOH dư cần 100 mL dung dịch NaOH 1 M. Tính khối lượng ethanol.",
      steps: [
        "Chỉ phenol tác dụng NaOH: n(phenol) = n(NaOH) = 0,1 mol ⇒ m(phenol) = 0,1 × 94 = 9,4 gam.",
        "m(ethanol) = 14 - 9,4 = 4,6 gam.",
      ],
      answer: "4,6 gam ethanol.",
    },
    onlineExercises: [
      {
        id: "l11-c9-4-q1",
        question: "Sắp xếp theo chiều tăng dần tính acid của 3 chất: C₂H₅OH, C₆H₅OH, H₂CO₃:",
        options: [
          "C₂H₅OH < C₆H₅OH < H₂CO₃",
          "C₆H₅OH < C₂H₅OH < H₂CO₃",
          "H₂CO₃ < C₆H₅OH < C₂H₅OH",
          "C₂H₅OH < H₂CO₃ < C₆H₅OH",
        ],
        correctIndex: 0,
        explanation: "Ethanol không tác dụng NaOH; phenol tác dụng NaOH nhưng yếu hơn H₂CO₃.",
      },
    ],
  },

  "l11-c10-2": {
    id: "l11-c10-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 10,
    chapterTitle: "Hợp chất Carbonyl (Aldehyde – Ketone)",
    title: "Phản ứng tạo iodoform nhận biết CH₃CO–",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C10_PhanUng_Iodoform.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C10_PhanUng_Iodoform.pdf",
    objectives: [
      "Nhận diện nhóm CH₃–CO– (acetaldehyde, methyl ketone) qua phản ứng tạo kết tủa vàng iodoform (CHI₃) với I₂/NaOH.",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng tạo Iodoform (CHI₃↓ màu vàng)",
        bullets: [
          "Điều kiện: hợp chất carbonyl có chứa nhóm CH₃–C(=O)– (như CH₃CHO, CH₃COCH₃, CH₃COC₂H₅) phản ứng với I₂ trong dung dịch NaOH tạo kết tủa màu VÀNG nhạt CHI₃ (iodoform) có mùi đặc trưng.",
          "Ví dụ: CH₃COCH₃ + 3I₂ + 4NaOH → CH₃COONa + CHI₃↓(vàng) + 3NaI + 3H₂O.",
          "Dùng phản ứng Tollens để phân biệt aldehyde (tráng bạc) với ketone (không tráng bạc); dùng I₂/NaOH để phân biệt methyl ketone với các ketone khác.",
        ],
        formulaBox: "R–CO–CH₃ + 3I₂ + 4NaOH → R–COONa + CHI₃↓ (vàng) + 3NaI + 3H₂O",
      },
    ],
    workedExample: {
      prompt: "Phân biệt 3 chất: propanal (CH₃CH₂CHO), acetone (CH₃COCH₃) và pentan-3-one (C₂H₅COC₂H₅).",
      steps: [
        "Dùng thuốc thử Tollens (AgNO₃/NH₃, t°): có lớp bạc sáng → propanal.",
        "Dùng I₂/NaOH với 2 ketone còn lại: có kết tủa vàng CHI₃ → acetone; không hiện tượng → pentan-3-one.",
      ],
      answer: "Dùng Tollens rồi đến I₂/NaOH.",
    },
    onlineExercises: [
      {
        id: "l11-c10-2-q1",
        question: "Chất nào sau đây KHÔNG cho kết tủa vàng CHI₃ khi tác dụng với I₂ trong dung dịch NaOH?",
        options: ["Acetaldehyde (CH₃CHO)", "Acetone (CH₃COCH₃)", "Butanone (CH₃COC₂H₅)", "Formaldehyde (HCHO)"],
        correctIndex: 3,
        explanation: "HCHO không có nhóm CH₃–CO– nên không cho phản ứng iodoform.",
      },
    ],
  },

  "l11-c10-3": {
    id: "l11-c10-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 10,
    chapterTitle: "Hợp chất Carbonyl (Aldehyde – Ketone)",
    title: "Mini-đề Carbonyl",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C10_MiniDe_Carbonyl.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C10_MiniDe_Carbonyl.pdf",
    objectives: [
      "Nắm chắc tỉ lệ bạc trong phản ứng tráng gương (HCHO tạo 4Ag, RCHO đơn chức khác tạo 2Ag) và phản ứng khử bằng NaBH₄/LiAlH₄.",
    ],
    theorySections: [
      {
        heading: "1. Điểm bẫy kinh điển của bài toán Tráng bạc",
        bullets: [
          "Aldehyde đơn chức R–CHO (R ≠ H) → tạo 2Ag.",
          "Riêng HCHO (methanal / formaldehyde) → tạo 4Ag!",
          "Khử aldehyde bằng NaBH₄/LiAlH₄ thu được alcohol bậc I; khử ketone thu được alcohol bậc II.",
        ],
        formulaBox: "HCHO → 4Ag   |   R–CHO (R ≠ H) → 2Ag",
      },
    ],
    workedExample: {
      prompt: "Cho 0,1 mol HCHO tác dụng với lượng dư dung dịch AgNO₃/NH₃ đun nóng. Tính khối lượng Ag thu được.",
      steps: [
        "HCHO tạo 4Ag ⇒ n(Ag) = 4 × 0,1 = 0,4 mol.",
        "m(Ag) = 0,4 × 108 = 43,2 gam.",
      ],
      answer: "43,2 gam Ag.",
    },
    onlineExercises: [
      {
        id: "l11-c10-3-q1",
        question: "Khử butanone (CH₃–CO–C₂H₅) bằng NaBH₄ thu được sản phẩm là:",
        options: ["Butan-1-ol", "Butan-2-ol", "Butanal", "Butanoic acid"],
        correctIndex: 1,
        explanation: "Khử ketone thu được alcohol bậc II tương ứng: butan-2-ol.",
      },
    ],
  },

  "l11-c11-1": {
    id: "l11-c11-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 11,
    chapterTitle: "Carboxylic acid",
    title: "Phản ứng Ester hóa thuận nghịch",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C11_PhanUng_EsterHoa.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C11_PhanUng_EsterHoa.pdf",
    objectives: [
      "Viết đúng phương trình ester hóa thuận nghịch, vai trò của H₂SO₄ đặc và cách nâng cao hiệu suất tạo ester.",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng Ester hóa & Vai trò của H₂SO₄ đặc",
        bullets: [
          "R–COOH + R'–OH ⇌ (H₂SO₄ đặc, t°) R–COOR' + H₂O.",
          "Vai trò kép của H₂SO₄ đặc: (1) làm chất XÚC TÁC tăng tốc độ phản ứng; (2) HÚT NƯỚC để cân bằng chuyển dịch sang chiều thuận làm tăng hiệu suất tạo ester.",
          "Để tăng hiệu suất ester hóa: lấy dư 1 trong 2 chất đầu, thêm H₂SO₄ đặc hút nước hoặc chưng cất tách ester ngay khi tạo thành.",
        ],
        formulaBox: "CH₃COOH + C₂H₅OH ⇌ (H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O",
      },
    ],
    workedExample: {
      prompt: "Đun 6 gam CH₃COOH với 6,9 gam C₂H₅OH (H₂SO₄ đặc, t°) với hiệu suất 75%. Tính khối lượng ethyl acetate thu được.",
      steps: [
        "n(CH₃COOH) = 6 / 60 = 0,1 mol; n(C₂H₅OH) = 6,9 / 46 = 0,15 mol ⇒ tính theo chất hết là CH₃COOH (0,1 mol).",
        "n(ester) = 0,1 × 75% = 0,075 mol ⇒ m(ester) = 0,075 × 88 = 6,6 gam.",
      ],
      answer: "6,6 gam ethyl acetate.",
    },
    onlineExercises: [
      {
        id: "l11-c11-1-q1",
        question: "Trong phản ứng ester hóa giữa acetic acid và ethanol, vai trò của H₂SO₄ đặc là:",
        options: [
          "Chỉ làm chất xúc tác",
          "Vừa làm chất xúc tác, vừa hút nước làm tăng hiệu suất",
          "Làm chất oxi hóa",
          "Trung hòa lượng acid dư",
        ],
        correctIndex: 1,
        explanation: "H₂SO₄ đặc vừa xúc tác vừa hút H₂O kéo cân bằng sang chiều thuận.",
      },
    ],
  },

  "l11-c11-2": {
    id: "l11-c11-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 11,
    chapterTitle: "Carboxylic acid",
    title: "So sánh tính acid & Nhiệt độ sôi",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C11_TinhAcid_NhietDoSoi.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C11_TinhAcid_NhietDoSoi.pdf",
    objectives: [
      "Giải thích vì sao carboxylic acid có nhiệt độ sôi cao hơn hẳn alcohol, aldehyde, ester cùng phân tử khối.",
      "So sánh lực acid giữa các carboxylic acid (HCOOH > CH₃COOH > C₂H₅COOH).",
    ],
    theorySections: [
      {
        heading: "1. Quy luật Nhiệt độ sôi & Lực acid",
        bullets: [
          "Nhiệt độ sôi (cùng M xấp xỉ): Carboxylic acid (tạo liên kết hydrogen dimer bền vững) > Alcohol (có liên kết H) > Aldehyde/Ketone/Ester > Hydrocarbon.",
          "Lực acid: nhóm hút e làm tăng tính acid, nhóm đẩy e (gốc alkyl càng lớn) làm giảm tính acid ⇒ HCOOH > CH₃COOH > C₂H₅COOH.",
          "Carboxylic acid làm quỳ tím hóa đỏ, giải phóng CO₂ khi tác dụng NaHCO₃/CaCO₃ (dùng tẩy cặn vôi ấm đun nước bằng giấm ăn).",
        ],
        formulaBox: "Nhiệt độ sôi: Acid > Alcohol > Ester/Aldehyde > Alkane",
      },
    ],
    workedExample: {
      prompt: "Sắp xếp các chất sau theo chiều tăng dần nhiệt độ sôi: C₂H₅OH (46), HCOOH (46), CH₃CHO (44), C₃H₈ (44).",
      steps: [
        "C₃H₈ không phân cực (thấp nhất) < CH₃CHO phân cực không tạo LK H < C₂H₅OH có LK H < HCOOH có LK H bền nhất (dạng dimer).",
      ],
      answer: "C₃H₈ < CH₃CHO < C₂H₅OH < HCOOH.",
    },
    onlineExercises: [
      {
        id: "l11-c11-2-q1",
        question: "Chất nào sau đây có nhiệt độ sôi cao nhất?",
        options: ["CH₃COOH", "C₂H₅OH", "CH₃CHO", "HCOOCH₃"],
        correctIndex: 0,
        explanation: "CH₃COOH tạo liên kết hydrogen liên phân tử bền nhất (dạng dimer vòng) nên có nhiệt độ sôi cao nhất (118 °C).",
      },
    ],
  },

  "l11-c11-3": {
    id: "l11-c11-3",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 11,
    chapterTitle: "Carboxylic acid",
    title: "Mini-đề Carboxylic acid",
    duration: "40 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C11_MiniDe_CarboxylicAcid.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C11_MiniDe_CarboxylicAcid.pdf",
    objectives: [
      "Giải nhanh bài tập trung hòa carboxylic acid bằng NaOH, NaHCO₃ và nhận biết HCOOH (vừa là acid vừa tráng bạc).",
    ],
    theorySections: [
      {
        heading: "1. Đặc điểm đặc biệt của Formic acid (HCOOH)",
        bullets: [
          "HCOOH có chứa nhóm –CHO trong cấu tạo (H–C(=O)–OH) nên vừa có đầy đủ tính acid (làm đỏ quỳ, sủi bọt NaHCO₃), vừa tham gia phản ứng TRÁNG BẠC tạo 2Ag!",
        ],
      },
    ],
    workedExample: {
      prompt: "Trung hòa 12 gam acetic acid cần bao nhiêu mL dung dịch NaOH 1 M?",
      steps: [
        "n(CH₃COOH) = 12 / 60 = 0,2 mol ⇒ n(NaOH) = 0,2 mol ⇒ V = 0,2 lít = 200 mL.",
      ],
      answer: "200 mL.",
    },
    onlineExercises: [
      {
        id: "l11-c11-3-q1",
        question: "Carboxylic acid nào sau đây tham gia được phản ứng tráng bạc với thuốc thử Tollens?",
        options: ["Acetic acid", "Formic acid (HCOOH)", "Propanoic acid", "Oxalic acid"],
        correctIndex: 1,
        explanation: "Formic acid (H–COOH) có nhóm –CHO nên tráng bạc tạo 2Ag.",
      },
    ],
  },

  "l11-c12-1": {
    id: "l11-c12-1",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 12,
    chapterTitle: "Tổng ôn toàn diện Hóa 11",
    title: "Chuỗi chuyển hóa hữu cơ 11 trọng tâm",
    duration: "45 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C12_ChuoiChuyenHoa_HuuCo11.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C12_ChuoiChuyenHoa_HuuCo11.pdf",
    objectives: [
      "Kết nối toàn bộ mối quan hệ giữa Hydrocarbon → Dẫn xuất Halogen → Alcohol → Aldehyde → Carboxylic acid → Ester.",
    ],
    theorySections: [
      {
        heading: "1. Sơ đồ chuỗi chuyển hóa xương sống Hóa hữu cơ 11 → 12",
        bullets: [
          "CH₄ —1500°C→ C₂H₂ —H₂/Lindlar→ C₂H₄ —+H₂O/H⁺→ C₂H₅OH —+CuO→ CH₃CHO —+O₂/xt→ CH₃COOH —+C₂H₅OH/H₂SO₄đ→ CH₃COOC₂H₅.",
          "Tinh bột → Glucose —lên men→ C₂H₅OH —lên men giấm→ CH₃COOH.",
        ],
        formulaBox: "Alkane → Alkene → Alcohol → Aldehyde → Carboxylic acid → Ester",
      },
    ],
    workedExample: {
      prompt: "Viết phương trình chuyển hóa: C₂H₄ → C₂H₅OH → CH₃COOH → CH₃COOC₂H₅.",
      steps: [
        "(1) C₂H₄ + H₂O —H⁺, t°→ C₂H₅OH.",
        "(2) C₂H₅OH + O₂ —men giấm→ CH₃COOH + H₂O.",
        "(3) CH₃COOH + C₂H₅OH ⇌ (H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O.",
      ],
      answer: "Hoàn thành chuỗi 3 phản ứng chuẩn.",
    },
    onlineExercises: [
      {
        id: "l11-c12-1-q1",
        question: "Lên men giấm dung dịch ethanol loãng bằng oxi không khí thu được chất nào?",
        options: ["Formic acid", "Acetic acid", "Ethyl acetate", "Acetaldehyde"],
        correctIndex: 1,
        explanation: "C₂H₅OH + O₂ —men giấm→ CH₃COOH + H₂O.",
      },
    ],
  },

  "l11-c12-2": {
    id: "l11-c12-2",
    stageCode: "L11",
    stageName: "Hóa học Lớp 11",
    chapterNum: 12,
    chapterTitle: "Tổng ôn toàn diện Hóa 11",
    title: "Đề tổng hợp Cuối năm Hóa 11",
    duration: "50 phút",
    meetLink: MEET_11,
    meetSchedule: SCHED_11,
    wordLink: WORD_URL,
    wordFileName: "H11_C12_DeTongHop_CuoiNam_Hoa11.docx",
    pdfLink: PDF_URL,
    pdfFileName: "H11_C12_DeTongHop_CuoiNam_Hoa11.pdf",
    objectives: [
      "Kiểm tra toàn diện kiến thức Hóa học 11 làm nền tảng vững chắc bước vào Chặng Lớp 12 & Luyện thi THPTQG.",
    ],
    theorySections: [
      {
        heading: "1. Những phần Hóa 11 chắc chắn xuất hiện trong đề thi THPTQG",
        bullets: [
          "Cân bằng hóa học, pH, chuẩn độ acid – base.",
          "Phổ hồng ngoại IR & phổ khối lượng MS xác định công thức hợp chất hữu cơ.",
          "Tính chất đặc trưng của Alkene, Alkyne, Alcohol, Phenol, Aldehyde, Carboxylic acid (liên kết trực tiếp sang Ester 12).",
        ],
      },
    ],
    workedExample: {
      prompt: "Phân biệt 4 dung dịch: ethanol, glycerol, acetic acid, acetaldehyde bằng 1 thuốc thử duy nhất.",
      steps: [
        "Dùng Cu(OH)₂ trong môi trường kiềm:",
        "• Hòa tan tạo dd xanh lam ở nhiệt độ thường, không đổi khi đun: glycerol.",
        "• Hòa tan tạo dd xanh lam nhạt (phản ứng trung hòa acid): acetic acid.",
        "• Đun nóng tạo kết tủa đỏ gạch Cu₂O: acetaldehyde.",
        "• Không hiện tượng: ethanol.",
      ],
      answer: "Chỉ cần dùng Cu(OH)₂/OH⁻ (kết hợp đun nóng).",
    },
    onlineExercises: [
      {
        id: "l11-c12-2-q1",
        question: "Thuốc thử nào sau đây có thể phân biệt được cả 3 chất: glycerol, acetic acid và acetaldehyde?",
        options: ["Quỳ tím", "Cu(OH)₂ trong môi trường kiềm (đun nóng)", "Na kim loại", "Nước bromine"],
        correctIndex: 1,
        explanation: "Cu(OH)₂ cho 3 hiện tượng khác nhau rõ rệt: phức xanh lam (glycerol), trung hòa xanh nhạt (CH₃COOH), kết tủa đỏ gạch Cu₂O khi đun nóng (CH₃CHO).",
      },
    ],
  },
};
