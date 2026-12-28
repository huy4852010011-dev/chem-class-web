import type { LessonDetailData } from "./lesson-details";

const MEET_10 = "https://meet.google.com/new";
const SCHED_10 = "Thứ 3 & Thứ 5 • 19:30 – 21:00 • Phòng Hóa 10 Thầy Huy";
const WORD_URL = "https://docs.google.com/document/u/0/";
const PDF_URL = "https://drive.google.com/";

export const LESSONS_GRADE_10_EXTRA: Record<string, LessonDetailData> = {
  "l10-c1-5": {
    id: "l10-c1-5",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 1,
    chapterTitle: "Cấu tạo nguyên tử",
    title: "Bài 5: Ôn tập và Đề kiểm tra",
    duration: "50 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C1_Bai5_OnTap_DeKiemTra_Chuong1.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C1_Bai5_OnTap_DeKiemTra_Chuong1.pdf",
    objectives: [
      "Hệ thống hóa toàn bộ kiến thức Chương 1: hạt cơ bản, đồng vị, nguyên tử khối trung bình, AO và cấu hình electron.",
      "Giải thành thạo đề kiểm tra 45 phút chuẩn cấu trúc 4 phần GDPT 2018.",
    ],
    theorySections: [
      {
        heading: "1. Tổng hợp 4 chuyên đề trọng tâm Chương 1",
        bullets: [
          "Chuyên đề 1 – Hạt cơ bản & ion: p (+1, 1 amu), n (0, 1 amu), e (-1, 0,00055 amu). Nguyên tử: S = 2Z + N; điều kiện bền 1 ≤ N/Z ≤ 1,5. Ion Mⁿ⁺ có e = Z - n; ion Xᵐ⁻ có e = Z + m.",
          "Chuyên đề 2 – Đồng vị & phổ khối lượng (MS): Kí hiệu ᴬ_Z X với A = Z + N. Ā = Σ(Aᵢ·xᵢ)/100 (xᵢ đọc từ chiều cao pic trên phổ MS).",
          "Chuyên đề 3 – Lớp, phân lớp & AO: AO s hình cầu (1 AO), AO p hình số 8 nổi (3 AO), d (5 AO), f (7 AO). Số AO lớp n = n²; số e tối đa lớp n = 2n² (n ≤ 4).",
          "Chuyên đề 4 – Cấu hình electron & ô orbital: Thứ tự năng lượng 1s 2s 2p 3s 3p 4s 3d 4p. Nguyên lí Pauli (tối đa 2e ngược spin/AO) & quy tắc Hund (tối đa số e độc thân). Ngoại lệ: Cr (Z=24: [Ar]3d⁵4s¹) và Cu (Z=29: [Ar]3d¹⁰4s¹).",
        ],
        formulaBox: "S = 2Z + N  |  Ā = Σ(Aᵢ·%ᵢ)/100  |  Cr: [Ar]3d⁵4s¹  |  Cu: [Ar]3d¹⁰4s¹",
      },
      {
        heading: "2. Lưu ý tránh bẫy trong đề kiểm tra 45 phút",
        bullets: [
          "Phân biệt 'thứ tự mức năng lượng' (4s viết trước 3d) và 'cấu hình electron chuẩn' (3d viết trước 4s).",
          "Trong ion, số proton và số neutron KHÔNG đổi, chỉ số electron thay đổi.",
          "Nguyên tử ¹₁H không có neutron; lớp ngoài cùng có 2e có thể là kim loại (Mg, Ca...) hoặc khí hiếm (He).",
        ],
      },
    ],
    workedExample: {
      prompt: "Nguyên tố X có 2 đồng vị X₁ (chiếm 75,77%, A₁ = 35) và X₂ (A₂ = 37). Biết X có Z = 17. Tính Ā của X và viết cấu hình electron của X.",
      steps: [
        "Phần trăm đồng vị X₂ = 100% - 75,77% = 24,23%.",
        "Ā = (35 × 75,77 + 37 × 24,23) / 100 = 35,4846 ≈ 35,48 (thường làm tròn 35,5).",
        "Z = 17 ⇒ Cấu hình electron: 1s²2s²2p⁶3s²3p⁵ (có 7e lớp ngoài cùng → phi kim mạnh Chlorine).",
      ],
      answer: "Ā ≈ 35,48 (≈ 35,5); cấu hình: [Ne]3s²3p⁵.",
    },
    onlineExercises: [
      {
        id: "l10-c1-5-q1",
        question: "Cấu hình electron đúng ở trạng thái cơ bản của nguyên tử Copper (Cu, Z = 29) là:",
        options: ["[Ar]3d⁹4s²", "[Ar]3d¹⁰4s¹", "[Ar]3d⁸4s²4p¹", "[Ar]4s²3d⁹"],
        correctIndex: 1,
        explanation: "Cu chuyển 1e từ 4s sang 3d để đạt cấu hình bão hòa bền vững 3d¹⁰4s¹.",
      },
      {
        id: "l10-c1-5-q2",
        question: "Nguyên tử nào sau đây có 3 electron độc thân ở trạng thái cơ bản?",
        options: ["C (Z = 6)", "N (Z = 7)", "O (Z = 8)", "F (Z = 9)"],
        correctIndex: 1,
        explanation: "N (Z=7): 1s²2s²2p³. Theo quy tắc Hund, 3e phân bố đều vào 3 AO 2p nên có 3 electron độc thân.",
      },
      {
        id: "l10-c1-5-q3",
        question: "Tổng số hạt cơ bản (p, n, e) trong ion M⁺ là 33, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 9. Nguyên tố M là:",
        options: ["Na (Z = 11)", "Mg (Z = 12)", "K (Z = 19)", "Al (Z = 13)"],
        correctIndex: 0,
        explanation: "Trong M⁺ có Z proton, (Z - 1) electron và N neutron ⇒ (2Z - 1) + N = 33 và (2Z - 1) - N = 9 ⇒ 4Z - 2 = 42 ⇒ Z = 11 (Sodium – Na), N = 12. Kiểm tra: p = 11, e = 10, n = 12 ⇒ S = 33, hạt mang điện = 21, 21 - 12 = 9.",
      },
      {
        id: "l10-c1-5-q4",
        question: "Số electron độc thân của nguyên tử Chromium (Cr, Z = 24) ở trạng thái cơ bản là:",
        options: ["2", "4", "5", "6"],
        correctIndex: 3,
        explanation: "Cr có cấu hình [Ar]3d⁵4s¹ gồm 5 electron độc thân ở phân lớp 3d và 1 electron độc thân ở 4s ⇒ tổng 6 electron độc thân.",
      },
      {
        id: "l10-c1-5-q5",
        question: "Phát biểu nào sau đây đúng khi nói về hai đồng vị ³⁵₁₇Cl và ³⁷₁₇Cl?",
        options: [
          "Có cùng số neutron nhưng khác số proton.",
          "Có cùng số proton nên có tính chất hóa học gần giống nhau.",
          "Nằm ở hai ô khác nhau trong bảng tuần hoàn.",
          "Có khối lượng nguyên tử bằng nhau.",
        ],
        correctIndex: 1,
        explanation: "Hai đồng vị có cùng số proton (Z = 17) và electron nên có tính chất hóa học gần giống nhau, chỉ khác số neutron (18 và 20).",
      },
      {
        id: "l10-c1-5-q6",
        question: "Số orbital nguyên tử (AO) tối đa trong lớp electron thứ 3 (lớp M) là:",
        options: ["3", "6", "9", "18"],
        correctIndex: 2,
        explanation: "Số AO của lớp thứ n bằng n² ⇒ lớp M (n = 3) có 3² = 9 AO (1 AO 3s + 3 AO 3p + 5 AO 3d).",
      },
    ],
  },

  "l10-c2-2": {
    id: "l10-c2-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 2,
    chapterTitle: "Bảng tuần hoàn nguyên tố",
    title: "Nhóm IA, IIA, VIIA chuẩn IUPAC",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C2_Bai2_NhomIA_IIA_VIIA_IUPAC.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C2_Bai2_NhomIA_IIA_VIIA_IUPAC.pdf",
    objectives: [
      "Đọc và viết đúng danh pháp tiếng Anh chuẩn IUPAC cho các nguyên tố nhóm IA, IIA, VIIA và VIIIA.",
      "Nhận diện đặc trưng số electron hóa trị, xu hướng tạo ion và tính chất hóa học tiêu biểu của 4 nhóm nguyên tố chính.",
    ],
    theorySections: [
      {
        heading: "1. Danh pháp IUPAC & Cấu hình 4 nhóm nguyên tố tiêu biểu",
        bullets: [
          "Nhóm IA (Kim loại kiềm – Alkali metals, ns¹): Lithium (Li), Sodium (Na), Potassium (K), Rubidium (Rb), Caesium (Cs) → dễ nhường 1e tạo M⁺.",
          "Nhóm IIA (Kim loại kiềm thổ – Alkaline earth metals, ns²): Beryllium (Be), Magnesium (Mg), Calcium (Ca), Strontium (Sr), Barium (Ba) → dễ nhường 2e tạo M²⁺.",
          "Nhóm VIIA (Halogen, ns²np⁵): Fluorine (F), Chlorine (Cl), Bromine (Br), Iodine (I) → dễ nhận 1e tạo X⁻.",
          "Nhóm VIIIA (Khí hiếm – Noble gases, ns²np⁶ trừ He 1s²): Helium (He), Neon (Ne), Argon (Ar), Krypton (Kr), Xenon (Xe) → lớp ngoài cùng bão hòa, rất bền về hóa học.",
        ],
        formulaBox: "IA: M → M⁺ + 1e   |   IIA: M → M²⁺ + 2e   |   VIIA: X + 1e → X⁻",
      },
      {
        heading: "2. Quy luật tính chất hóa học tiêu biểu",
        bullets: [
          "Nhóm IA: phản ứng mãnh liệt với nước ở nhiệt độ thường tạo dung dịch kiềm và khí H₂ (2Na + 2H₂O → 2NaOH + H₂↑). Mức độ phản ứng tăng dần từ Li → Na → K.",
          "Nhóm IIA: tính base của hydroxide tăng dần theo chiều từ trên xuống dưới: Mg(OH)₂ (base yếu, ít tan) < Ca(OH)₂ < Sr(OH)₂ < Ba(OH)₂ (base mạnh, dễ tan).",
          "Nhóm VIIA: tính oxi hóa (tính phi kim) GIẢM dần từ trên xuống dưới: F₂ > Cl₂ > Br₂ > I₂.",
        ],
      },
    ],
    workedExample: {
      prompt: "Viết tên chuẩn IUPAC và cấu hình lớp ngoài cùng của Na (Z=11), Ca (Z=20), Cl (Z=17).",
      steps: [
        "Na (Z=11): Sodium – 3s¹ (nhóm IA, chu kì 3).",
        "Ca (Z=20): Calcium – 4s² (nhóm IIA, chu kì 4).",
        "Cl (Z=17): Chlorine – 3s²3p⁵ (nhóm VIIA, chu kì 3).",
      ],
      answer: "Sodium (3s¹), Calcium (4s²), Chlorine (3s²3p⁵).",
    },
    onlineExercises: [
      {
        id: "l10-c2-2-q1",
        question: "Tên gọi chuẩn IUPAC của nguyên tố K (Z = 19) theo chương trình GDPT 2018 là:",
        options: ["Kali", "Potassium", "Kalium", "Phosphorus"],
        correctIndex: 1,
        explanation: "Theo danh pháp IUPAC trong SGK mới, K được gọi là Potassium (Na là Sodium).",
      },
      {
        id: "l10-c2-2-q2",
        question: "Nguyên tố nào sau đây KHÔNG thuộc nhóm kim loại kiềm (IA)?",
        options: ["Lithium", "Sodium", "Magnesium", "Potassium"],
        correctIndex: 2,
        explanation: "Magnesium (Mg, Z = 12, 3s²) thuộc nhóm IIA (kim loại kiềm thổ).",
      },
      {
        id: "l10-c2-2-q3",
        question: "Dãy nguyên tố nào sau đây chỉ gồm các Halogen (nhóm VIIA)?",
        options: [
          "Fluorine, Chlorine, Bromine, Iodine",
          "Oxygen, Sulfur, Selenium",
          "Helium, Neon, Argon",
          "Sodium, Potassium, Calcium",
        ],
        correctIndex: 0,
        explanation: "F, Cl, Br, I là 4 nguyên tố Halogen tiêu biểu thuộc nhóm VIIA.",
      },
      {
        id: "l10-c2-2-q4",
        question: "Nhóm nguyên tố nào có lớp vỏ electron bão hòa và trơ về mặt hóa học ở điều kiện thường?",
        options: ["Nhóm IA", "Nhóm IIA", "Nhóm VIIA", "Nhóm VIIIA (Khí hiếm)"],
        correctIndex: 3,
        explanation: "Khí hiếm (nhóm VIIIA: He, Ne, Ar, Kr, Xe) có 8e lớp ngoài cùng (riêng He có 2e) nên rất bền vững.",
      },
      {
        id: "l10-c2-2-q5",
        question: "Trong các đơn chất Halogen sau, chất có tính oxi hóa (tính phi kim) MẠNH nhất là:",
        options: ["I₂", "Br₂", "Cl₂", "F₂"],
        correctIndex: 3,
        explanation: "Trong nhóm VIIA từ trên xuống dưới, bán kính tăng và độ âm điện giảm nên tính oxi hóa giảm: F₂ > Cl₂ > Br₂ > I₂.",
      },
      {
        id: "l10-c2-2-q6",
        question: "Khi cho một mẩu Sodium (Na) vào nước có pha vài giọt phenolphthalein, hiện tượng quan sát được là:",
        options: [
          "Na chìm xuống đáy và không phản ứng.",
          "Na tan nhanh, sủi bọt khí H₂ và dung dịch chuyển sang màu hồng.",
          "Xuất hiện kết tủa trắng và không có khí.",
          "Dung dịch chuyển sang màu xanh lam đậm.",
        ],
        correctIndex: 1,
        explanation: "2Na + 2H₂O → 2NaOH + H₂↑. Khí H₂ thoát ra và NaOH tạo môi trường kiềm làm phenolphthalein hóa hồng.",
      },
    ],
  },

  "l10-c2-3": {
    id: "l10-c2-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 2,
    chapterTitle: "Bảng tuần hoàn nguyên tố",
    title: "Công thức oxide cao nhất & hydroxide",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C2_Bai3_OxideCaoNhat_Hydroxide.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C2_Bai3_OxideCaoNhat_Hydroxide.pdf",
    objectives: [
      "Lập nhanh công thức oxide cao nhất (R₂Oₙ) và hợp chất khí với hydrogen (RH₈₋ₙ) từ số thứ tự nhóm A.",
      "So sánh tính acid – base của các oxide và hydroxide theo chu kì và nhóm.",
    ],
    theorySections: [
      {
        heading: "1. Quy luật hóa trị & Công thức oxide cao nhất, hợp chất khí với H",
        bullets: [
          "Với nguyên tố nhóm nA (n = 1 → 7): hóa trị cao nhất với oxygen bằng n ⇒ Oxide cao nhất là R₂Oₙ (rút gọn nếu n chẵn: RO, RO₂, RO₃).",
          "Với phi kim nhóm IVA → VIIA: hóa trị trong hợp chất khí với hydrogen là (8 - n) ⇒ Công thức RH₈₋ₙ (IVA: RH₄; VA: RH₃; VIA: RH₂; VIIA: RH).",
          "Mối liên hệ vàng: (Hóa trị cao nhất với O) + (Hóa trị trong hợp chất khí với H) = 8.",
        ],
        formulaBox: "Oxide cao nhất: R₂Oₙ   |   Khí với H: RH₈₋ₙ   |   n + (8 - n) = 8",
      },
      {
        heading: "2. Xu hướng acid – base của oxide và hydroxide chu kì 3",
        bullets: [
          "Oxide cao nhất: Na₂O (base mạnh) → MgO (base yếu) → Al₂O₃ (lưỡng tính) → SiO₂ (acid rất yếu) → P₂O₅ → SO₃ → Cl₂O₇ (acid rất mạnh).",
          "Hydroxide tương ứng: NaOH (base mạnh) → Mg(OH)₂ (base yếu) → Al(OH)₃ (lưỡng tính) → H₂SiO₃ → H₃PO₄ → H₂SO₄ → HClO₄ (acid mạnh nhất).",
          "Trong cùng một nhóm A (từ trên xuống dưới): tính base của oxide và hydroxide TĂNG dần, tính acid GIẢM dần.",
        ],
        note: "Al₂O₃ và Al(OH)₃ có tính lưỡng tính: vừa tan trong dung dịch acid (HCl), vừa tan trong dung dịch base mạnh (NaOH).",
      },
    ],
    workedExample: {
      prompt: "Nguyên tố R thuộc nhóm VIA. Trong oxide cao nhất, oxygen chiếm 60% về khối lượng. Xác định nguyên tố R.",
      steps: [
        "R thuộc nhóm VIA ⇒ hóa trị cao nhất với O là 6 ⇒ Oxide cao nhất là RO₃.",
        "Phần trăm O = (48 / (R + 48)) × 100% = 60% ⇒ 48 = 0,6R + 28,8 ⇒ 0,6R = 19,2 ⇒ R = 32.",
        "Nguyên tố có M = 32 là Sulfur (S), oxide cao nhất là SO₃, hydroxide là H₂SO₄.",
      ],
      answer: "R là Sulfur (S).",
    },
    onlineExercises: [
      {
        id: "l10-c2-3-q1",
        question: "Hợp chất khí với hydrogen của nguyên tố R có công thức RH₃. Công thức oxide cao nhất của R là:",
        options: ["R₂O₃", "RO₃", "R₂O₅", "R₂O₇"],
        correctIndex: 2,
        explanation: "Hóa trị với H là 3 ⇒ hóa trị cao nhất với O là 8 - 3 = 5 ⇒ Oxide cao nhất là R₂O₅.",
      },
      {
        id: "l10-c2-3-q2",
        question: "Dãy hydroxide nào sau đây được xếp theo chiều tính acid TĂNG dần?",
        options: [
          "H₂SiO₃ < H₃PO₄ < H₂SO₄ < HClO₄",
          "HClO₄ < H₂SO₄ < H₃PO₄ < H₂SiO₃",
          "H₃PO₄ < H₂SiO₃ < H₂SO₄ < HClO₄",
          "H₂SO₄ < HClO₄ < H₃PO₄ < H₂SiO₃",
        ],
        correctIndex: 0,
        explanation: "Trong chu kì 3 từ Si (IVA) → P (VA) → S (VIA) → Cl (VIIA), tính phi kim và tính acid của hydroxide tăng dần.",
      },
      {
        id: "l10-c2-3-q3",
        question: "Hydroxide nào sau đây có tính LƯỠNG TÍNH?",
        options: ["NaOH", "Mg(OH)₂", "Al(OH)₃", "H₂SiO₃"],
        correctIndex: 2,
        explanation: "Al(OH)₃ (và oxide Al₂O₃) là hợp chất lưỡng tính, tác dụng được cả với acid mạnh lẫn base mạnh.",
      },
      {
        id: "l10-c2-3-q4",
        question: "Nguyên tố R thuộc nhóm IVA có công thức hợp chất khí với hydrogen là:",
        options: ["RH", "RH₂", "RH₃", "RH₄"],
        correctIndex: 3,
        explanation: "Với nhóm nA (n = 4), hóa trị với H là 8 - 4 = 4 ⇒ công thức RH₄ (ví dụ CH₄, SiH₄).",
      },
      {
        id: "l10-c2-3-q5",
        question: "Trong oxide cao nhất của nguyên tố R nhóm VA, oxygen chiếm 56,34% về khối lượng. Nguyên tố R là:",
        options: ["Nitrogen (N = 14)", "Phosphorus (P = 31)", "Arsenic (As = 75)", "Sulfur (S = 32)"],
        correctIndex: 1,
        explanation: "Oxide cao nhất là R₂O₅. %O = 80 / (2R + 80) = 0,5634 ⇒ 2R + 80 ≈ 142 ⇒ R ≈ 31 (Phosphorus – P).",
      },
      {
        id: "l10-c2-3-q6",
        question: "Trong nhóm VIIA, acid có chứa oxygen mạnh nhất ứng với hóa trị cao nhất của Chlorine là:",
        options: ["HCl", "HClO", "HClO₃", "HClO₄"],
        correctIndex: 3,
        explanation: "Cl nhóm VIIA có hóa trị cao nhất là 7 (oxide Cl₂O₇), hydroxide tương ứng là HClO₄ (perchloric acid).",
      },
    ],
  },

  "l10-c2-4": {
    id: "l10-c2-4",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 2,
    chapterTitle: "Bảng tuần hoàn nguyên tố",
    title: "Mini-đề Bảng tuần hoàn",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C2_Bai4_MiniDe_BangTuanHoan.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C2_Bai4_MiniDe_BangTuanHoan.pdf",
    objectives: [
      "Phát biểu đúng định luật tuần hoàn và vận dụng mối quan hệ Vị trí ↔ Cấu tạo ↔ Tính chất của nguyên tố.",
      "Vận dụng thành thạo 3 dạng bài toán tổng hợp Chương 2: 2 nguyên tố kế tiếp, ion đẳng electron và bài toán % khối lượng hợp chất.",
    ],
    theorySections: [
      {
        heading: "1. Định luật tuần hoàn & Ý nghĩa Bảng tuần hoàn",
        bullets: [
          "Định luật tuần hoàn: Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử.",
          "Sơ đồ mối quan hệ 2 chiều: Vị trí trong BTH (ô, chu kì, nhóm A) ↔ Cấu tạo nguyên tử (Z, số lớp e, số e lớp ngoài cùng) ↔ Tính chất hóa học (kim loại/phi kim, oxide cao nhất, hydroxide, hợp chất khí với H).",
        ],
      },
      {
        heading: "2. Kỹ năng giải nhanh 3 dạng bài toán vận dụng Chương 2",
        bullets: [
          "Dạng 1 – Hai nguyên tố kế tiếp: cùng chu kì thì Z_B - Z_A = 1; cùng nhóm A ở 2 chu kì liên tiếp thì Z_B - Z_A = 8 (hoặc 18 với chu kì lớn).",
          "Dạng 2 – Ion đẳng electron (cùng số e, ví dụ O²⁻, F⁻, Na⁺, Mg²⁺ cùng có 10e): Z càng lớn lực hút hạt nhân càng mạnh ⇒ bán kính càng nhỏ: r(O²⁻) > r(F⁻) > r(Na⁺) > r(Mg²⁺).",
          "Dạng 3 – Kết hợp % khối lượng oxide cao nhất và hợp chất khí với H: dùng công thức R₂Oₙ và RH₈₋ₙ, giải tỉ lệ tìm nguyên tử khối R.",
        ],
        formulaBox: "Cùng chu kì liên tiếp: ΔZ = 1   |   Cùng nhóm A liên tiếp: ΔZ = 8 (hoặc 18)",
      },
    ],
    workedExample: {
      prompt: "Hai nguyên tố X và Y đứng kế tiếp nhau trong một chu kì có tổng số hiệu nguyên tử là 25. Xác định X, Y.",
      steps: [
        "Ta có Z_X + Z_Y = 25 và Z_Y - Z_X = 1.",
        "Giải hệ được Z_X = 12 (Magnesium – Mg) và Z_Y = 13 (Aluminium – Al).",
      ],
      answer: "X là Mg (Z=12), Y là Al (Z=13).",
    },
    onlineExercises: [
      {
        id: "l10-c2-4-q1",
        question: "Trong các nguyên tố Na, Mg, Al, K, nguyên tố có tính kim loại mạnh nhất là:",
        options: ["Na", "Mg", "Al", "K"],
        correctIndex: 3,
        explanation: "Trong chu kì 3: Na > Mg > Al; trong nhóm IA từ trên xuống: K > Na ⇒ K mạnh nhất.",
      },
      {
        id: "l10-c2-4-q2",
        question: "Ion nào sau đây có bán kính lớn nhất trong dãy đẳng electron: O²⁻, F⁻, Na⁺, Mg²⁺?",
        options: ["Mg²⁺", "Na⁺", "F⁻", "O²⁻"],
        correctIndex: 3,
        explanation: "Cả 4 ion đều có 10 electron, O²⁻ có điện tích hạt nhân nhỏ nhất (Z=8) nên lực hút yếu nhất ⇒ bán kính lớn nhất.",
      },
      {
        id: "l10-c2-4-q3",
        question: "Hai nguyên tố X, Y thuộc cùng một nhóm A ở hai chu kì liên tiếp có tổng số hiệu nguyên tử là 32 (Z_X < Z_Y). Hai nguyên tố X, Y là:",
        options: ["Be và Mg", "Mg và Ca", "O và S", "Li và Na"],
        correctIndex: 1,
        explanation: "Z_X + Z_Y = 32 và Z_Y - Z_X = 8 ⇒ Z_X = 12 (Mg), Z_Y = 20 (Ca). Cả hai đều thuộc nhóm IIA.",
      },
      {
        id: "l10-c2-4-q4",
        question: "Nguyên nhân sâu xa của sự biến đổi tuần hoàn tính chất các nguyên tố là sự biến đổi tuần hoàn của:",
        options: [
          "Khối lượng nguyên tử",
          "Số neutron trong hạt nhân",
          "Cấu hình electron lớp ngoài cùng của nguyên tử",
          "Trạng thái vật lí của đơn chất",
        ],
        correctIndex: 2,
        explanation: "Khi Z tăng dần, cấu hình electron lớp ngoài cùng lặp lại tuần hoàn, kéo theo tính chất hóa học biến đổi tuần hoàn.",
      },
      {
        id: "l10-c2-4-q5",
        question: "Sắp xếp các nguyên tố F (Z=9), O (Z=8), N (Z=7), C (Z=6) theo chiều TĂNG dần bán kính nguyên tử:",
        options: ["F < O < N < C", "C < N < O < F", "O < F < N < C", "F < N < O < C"],
        correctIndex: 0,
        explanation: "Cả 4 đều thuộc chu kì 2. Đi từ trái sang phải (C → N → O → F), bán kính giảm dần ⇒ tăng dần là F < O < N < C.",
      },
      {
        id: "l10-c2-4-q6",
        question: "Hai nguyên tố kế tiếp nhau trong chu kì 3 có tổng số hiệu nguyên tử là 31. Hai nguyên tố đó là:",
        options: ["Si và P", "P và S", "S và Cl", "Al và Si"],
        correctIndex: 1,
        explanation: "Z_X + Z_Y = 31 và Z_Y - Z_X = 1 ⇒ Z_X = 15 (Phosphorus – P), Z_Y = 16 (Sulfur – S).",
      },
    ],
  },

  "l10-c3-2": {
    id: "l10-c3-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 3,
    chapterTitle: "Liên kết hóa học & Quy tắc Octet",
    title: "Bài 2: Liên kết cộng hóa trị",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C3_Bai2_LienKetCongHoaTri.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C3_Bai2_LienKetCongHoaTri.pdf",
    objectives: [
      "Trình bày được khái niệm liên kết cộng hóa trị không phân cực, phân cực và liên kết cho – nhận.",
      "Viết thành thạo công thức electron, công thức Lewis và công thức cấu tạo của các phân tử phổ biến.",
      "Phân biệt liên kết σ (xen phủ trục) và liên kết π (xen phủ bên), vận dụng hiệu độ âm điện Δχ và năng lượng liên kết E_b.",
    ],
    theorySections: [
      {
        heading: "1. Bản chất, phân loại & Hiệu độ âm điện (Δχ)",
        bullets: [
          "Liên kết cộng hóa trị được hình thành giữa hai nguyên tử bằng một hay nhiều cặp electron dùng chung (thường giữa các phi kim).",
          "Liên kết cộng hóa trị không phân cực (0 ≤ Δχ < 0,4): cặp e dùng chung không bị lệch về phía nguyên tử nào (H₂, Cl₂, O₂, N₂, CH₄).",
          "Liên kết cộng hóa trị phân cực (0,4 ≤ Δχ < 1,7): cặp e dùng chung lệch về phía nguyên tử có độ âm điện lớn hơn (HCl, H₂O, NH₃, CO₂).",
          "Liên kết cho – nhận: trường hợp đặc biệt khi cặp electron dùng chung chỉ do MỘT nguyên tử đóng góp (ví dụ ion NH₄⁺: phân tử NH₃ cho cặp e tự do vào orbital trống của H⁺).",
        ],
        formulaBox: "0 ≤ Δχ < 0,4 (CHT không cực)  |  0,4 ≤ Δχ < 1,7 (CHT có cực)  |  Δχ ≥ 1,7 (Ion)",
      },
      {
        heading: "2. Liên kết đơn/đôi/ba, Liên kết σ – π & Năng lượng liên kết",
        bullets: [
          "Liên kết đơn (1 cặp e chung, —): gồm 1 liên kết σ (xen phủ trục, rất bền).",
          "Liên kết đôi (2 cặp e chung, =): gồm 1 liên kết σ + 1 liên kết π (xen phủ bên, kém bền hơn σ).",
          "Liên kết ba (3 cặp e chung, ≡): gồm 1 liên kết σ + 2 liên kết π (ví dụ N≡N, H—C≡C—H).",
          "Năng lượng liên kết (E_b, kJ/mol): năng lượng cần thiết để phá vỡ 1 mol liên kết ở thể khí; E_b càng lớn liên kết càng bền (E_b(N≡N) = 945 kJ/mol rất bền nên N₂ trơ ở nhiệt độ thường).",
        ],
        formulaBox: "Đơn: 1σ   |   Đôi: 1σ + 1π   |   Ba: 1σ + 2π",
      },
    ],
    workedExample: {
      prompt: "Cho độ âm điện: H (2,20), Cl (3,16), O (3,44), C (2,55). Xác định loại liên kết trong HCl và đếm số liên kết σ, π trong CO₂ (O=C=O).",
      steps: [
        "Trong HCl: Δχ = |3,16 - 2,20| = 0,96 ∈ [0,4; 1,7) ⇒ liên kết cộng hóa trị phân cực (lệch về phía Cl).",
        "Phân tử CO₂ có công thức cấu tạo O=C=O gồm 2 liên kết đôi.",
        "Mỗi liên kết đôi gồm 1σ + 1π ⇒ CO₂ có tổng cộng 2 liên kết σ và 2 liên kết π.",
      ],
      answer: "HCl: cộng hóa trị có cực; CO₂: 2 liên kết σ và 2 liên kết π.",
    },
    onlineExercises: [
      {
        id: "l10-c3-2-q1",
        question: "Liên kết trong phân tử Cl₂ (Δχ = 0) thuộc loại liên kết nào?",
        options: [
          "Liên kết ion",
          "Liên kết cộng hóa trị không phân cực",
          "Liên kết cộng hóa trị phân cực",
          "Liên kết cho – nhận",
        ],
        correctIndex: 1,
        explanation: "Hai nguyên tử Cl giống nhau nên Δχ = 0 ⇒ cặp e dùng chung nằm chính giữa, không phân cực.",
      },
      {
        id: "l10-c3-2-q2",
        question: "Phân tử nào sau đây chứa liên kết ba (1σ và 2π)?",
        options: ["O₂", "N₂", "Cl₂", "H₂O"],
        correctIndex: 1,
        explanation: "N₂ có công thức cấu tạo N≡N (3 cặp e dùng chung) gồm 1 liên kết σ và 2 liên kết π.",
      },
      {
        id: "l10-c3-2-q3",
        question: "Trong phân tử acetylene (H—C≡C—H), tổng số liên kết σ và liên kết π lần lượt là:",
        options: ["3σ và 2π", "2σ và 3π", "3σ và 1π", "4σ và 2π"],
        correctIndex: 0,
        explanation: "Gồm 2 liên kết đơn C–H (2σ) và 1 liên kết ba C≡C (1σ + 2π) ⇒ tổng 3σ và 2π.",
      },
      {
        id: "l10-c3-2-q4",
        question: "Ion hoặc phân tử nào sau đây có chứa liên kết cho – nhận?",
        options: ["CH₄", "Cl₂", "NH₄⁺", "H₂"],
        correctIndex: 2,
        explanation: "Trong ion NH₄⁺, nguyên tử N của NH₃ đóng góp cả 2 electron tự do vào orbital trống của H⁺ tạo liên kết cho – nhận.",
      },
      {
        id: "l10-c3-2-q5",
        question: "Cho độ âm điện của H = 2,20 và O = 3,44. Liên kết O–H trong phân tử H₂O thuộc loại:",
        options: [
          "Liên kết ion",
          "Liên kết cộng hóa trị không phân cực",
          "Liên kết cộng hóa trị phân cực",
          "Tương tác Van der Waals",
        ],
        correctIndex: 2,
        explanation: "Δχ = 3,44 - 2,20 = 1,24 ∈ [0,4; 1,7) ⇒ liên kết cộng hóa trị phân cực về phía O.",
      },
      {
        id: "l10-c3-2-q6",
        question: "Liên kết σ (sigma) được hình thành do kiểu xen phủ orbital nào?",
        options: [
          "Xen phủ trục (dọc theo trục nối hai hạt nhân)",
          "Xen phủ bên (song song nhau)",
          "Không cần xen phủ orbital",
          "Chỉ xảy ra giữa 2 orbital p song song",
        ],
        correctIndex: 0,
        explanation: "Liên kết σ hình thành do xen phủ trục (s–s, s–p, p–p theo trục nối hạt nhân) nên bền hơn liên kết π (xen phủ bên).",
      },
    ],
  },

  "l10-c3-3": {
    id: "l10-c3-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 3,
    chapterTitle: "Liên kết hóa học & Quy tắc Octet",
    title: "Bài 3: Liên kết hydrogen & Tương tác Van der Waals",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C3_Bai3_LienKetHydrogen_VanDerWaals.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C3_Bai3_LienKetHydrogen_VanDerWaals.pdf",
    objectives: [
      "Trình bày điều kiện hình thành và bản chất của liên kết hydrogen (H liên kết với F, O, N).",
      "Giải thích ảnh hưởng của liên kết hydrogen đến nhiệt độ sôi, độ tan và khối lượng riêng của nước đá.",
      "Hiểu bản chất tương tác Van der Waals và ảnh hưởng đến nhiệt độ nóng chảy, nhiệt độ sôi của các chất.",
    ],
    theorySections: [
      {
        heading: "1. Liên kết hydrogen",
        bullets: [
          "Là loại liên kết yếu (yếu hơn liên kết ion và cộng hóa trị) hình thành giữa nguyên tử H mang một phần điện tích dương (δ⁺) với nguyên tử có độ âm điện lớn (F, O, N) còn cặp electron hóa trị chưa liên kết.",
          "Kí hiệu bằng dấu ba chấm: X—H ··· Y (với X, Y là F, O hoặc N).",
          "Hệ quả: Làm tăng mạnh nhiệt độ sôi và độ tan trong nước (ví dụ H₂O sôi ở 100 °C cao hơn hẳn H₂S ở -60 °C; ethanol C₂H₅OH tan vô hạn trong nước; nước đá nổi trên nước lỏng nhờ cấu trúc mạng tinh thể rỗng).",
        ],
        formulaBox: "Điều kiện tạo liên kết Hydrogen: X—H ··· Y   (với X, Y ∈ {F, O, N})",
      },
      {
        heading: "2. Tương tác Van der Waals",
        bullets: [
          "Tồn tại giữa MỌI phân tử (kể cả phân tử không phân cực như khí hiếm, halogen, alkane), hình thành do sự xuất hiện các lưỡng cực tạm thời và lưỡng cực cảm ứng.",
          "Khối lượng phân tử (M) và số electron càng lớn → tương tác Van der Waals càng mạnh → nhiệt độ nóng chảy & nhiệt độ sôi tăng (ví dụ: F₂ < Cl₂ < Br₂ < I₂; He < Ne < Ar < Kr < Xe).",
          "So sánh độ bền: Liên kết ion / cộng hóa trị ≫ Liên kết hydrogen > Tương tác Van der Waals.",
        ],
      },
    ],
    workedExample: {
      prompt: "Giải thích vì sao nước đá (H₂O rắn) lại nhẹ hơn nước lỏng và nổi trên mặt nước.",
      steps: [
        "Trong nước đá, mỗi phân tử H₂O tạo 4 liên kết hydrogen hướng tứ diện với 4 phân tử H₂O xung quanh.",
        "Cấu trúc tinh thể này có nhiều khoảng trống rỗng, làm thể tích tăng lên và khối lượng riêng giảm xuống nhỏ hơn nước lỏng.",
      ],
      answer: "Nhờ mạng lưới liên kết hydrogen tạo cấu trúc tinh thể rỗng nên nước đá nhẹ hơn nước lỏng.",
    },
    onlineExercises: [
      {
        id: "l10-c3-3-q1",
        question: "Chất nào sau đây có thể tạo liên kết hydrogen giữa các phân tử của nó?",
        options: ["CH₄", "H₂S", "NH₃", "CO₂"],
        correctIndex: 2,
        explanation: "NH₃ có nguyên tử H liên kết trực tiếp với N (độ âm điện lớn và còn 1 cặp e chưa liên kết).",
      },
      {
        id: "l10-c3-3-q2",
        question: "Nhiệt độ nóng chảy của các đơn chất halogen tăng dần từ F₂ → Cl₂ → Br₂ → I₂ chủ yếu do:",
        options: [
          "Liên kết hydrogen tăng dần",
          "Tương tác Van der Waals tăng dần theo khối lượng phân tử và số electron",
          "Liên kết ion tăng dần",
          "Độ âm điện tăng dần",
        ],
        correctIndex: 1,
        explanation: "Các phân tử X₂ không phân cực nên tương tác giữa chúng là Van der Waals, tăng khi M và số e tăng.",
      },
      {
        id: "l10-c3-3-q3",
        question: "Vì sao nước (H₂O, M = 18) có nhiệt độ sôi (100 °C) cao hơn hẳn H₂S (M = 34, sôi ở -60 °C)?",
        options: [
          "Vì phân tử H₂O nặng hơn H₂S",
          "Vì giữa các phân tử H₂O có liên kết hydrogen liên phân tử",
          "Vì H₂O là hợp chất ion",
          "Vì H₂S không có tương tác Van der Waals",
        ],
        correctIndex: 1,
        explanation: "O có độ âm điện lớn và bán kính nhỏ nên giữa các phân tử H₂O tạo liên kết hydrogen bền vững, nâng cao nhiệt độ sôi.",
      },
      {
        id: "l10-c3-3-q4",
        question: "Sắp xếp các loại liên kết/tương tác sau theo chiều độ bền GIẢM dần:",
        options: [
          "Tương tác Van der Waals > Liên kết hydrogen > Liên kết cộng hóa trị",
          "Liên kết cộng hóa trị > Liên kết hydrogen > Tương tác Van der Waals",
          "Liên kết hydrogen > Liên kết cộng hóa trị > Tương tác Van der Waals",
          "Liên kết cộng hóa trị > Tương tác Van der Waals > Liên kết hydrogen",
        ],
        correctIndex: 1,
        explanation: "Liên kết hóa học (ion, cộng hóa trị) bền hơn rất nhiều so với liên kết hydrogen, và liên kết hydrogen mạnh hơn tương tác Van der Waals.",
      },
      {
        id: "l10-c3-3-q5",
        question: "Ethanol (C₂H₅OH) tan vô hạn trong nước chủ yếu là nhờ:",
        options: [
          "Ethanol phản ứng hóa học với nước",
          "Nhóm –OH của ethanol tạo được liên kết hydrogen với phân tử H₂O",
          "Ethanol là chất điện li mạnh",
          "Khối lượng phân tử ethanol rất nhỏ",
        ],
        correctIndex: 1,
        explanation: "Nhóm –OH trong C₂H₅OH dễ dàng hình thành liên kết hydrogen với các phân tử nước.",
      },
      {
        id: "l10-c3-3-q6",
        question: "Tương tác Van der Waals tồn tại trong dãy chất nào sau đây?",
        options: [
          "Chỉ trong các khí hiếm",
          "Chỉ trong các chất có liên kết hydrogen",
          "Giữa mọi phân tử chất lỏng và rắn (kể cả phân tử không phân cực)",
          "Chỉ trong tinh thể ion",
        ],
        correctIndex: 2,
        explanation: "Tương tác Van der Waals xuất hiện do lưỡng cực tạm thời/cảm ứng nên tồn tại giữa mọi phân tử.",
      },
    ],
  },

  "l10-c3-4": {
    id: "l10-c3-4",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 3,
    chapterTitle: "Liên kết hóa học & Quy tắc Octet",
    title: "Bài 4: Tổng kết chương 3",
    duration: "50 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C3_Bai4_TongKet_Chuong3.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C3_Bai4_TongKet_Chuong3.pdf",
    objectives: [
      "Hệ thống hóa toàn bộ kiến thức Chương 3: Quy tắc Octet, Liên kết ion, Liên kết cộng hóa trị, Liên kết hydrogen và Tương tác Van der Waals.",
      "Vận dụng tổng hợp hiệu độ âm điện Δχ, đếm liên kết σ/π và giải thích nhiệt độ sôi, độ tan trong đề kiểm tra Chương 3.",
    ],
    theorySections: [
      {
        heading: "1. Sơ đồ tổng kết 4 trụ cột kiến thức Chương 3",
        bullets: [
          "Quy tắc Octet: Nguyên tử nhóm A nhường / nhận / dùng chung electron để đạt 8e lớp ngoài cùng (hoặc 2e với He).",
          "Liên kết ion (Δχ ≥ 1,7): Lực hút tĩnh điện giữa cation & anion (NaCl, MgO, CaF₂) → tinh thể rắn, t°nc cao, dẫn điện khi tan/nóng chảy.",
          "Liên kết cộng hóa trị: Dùng chung cặp electron — không cực (0 ≤ Δχ < 0,4), có cực (0,4 ≤ Δχ < 1,7), cho – nhận (NH₄⁺). Đơn = 1σ; Đôi = 1σ + 1π; Ba = 1σ + 2π.",
          "Tương tác liên phân tử: Liên kết hydrogen (H liên kết với F, O, N → tăng mạnh t°sôi & độ tan) và Tương tác Van der Waals (tăng theo M và số e).",
        ],
        formulaBox: "Độ bền: Ion / Cộng hóa trị ≫ Hydrogen > Van der Waals",
      },
      {
        heading: "2. Mẹo tránh bẫy đề kiểm tra Chương 3",
        bullets: [
          "Phân biệt 'liên kết phân cực' và 'phân tử phân cực': CO₂ có 2 liên kết C=O phân cực nhưng phân tử thẳng đối xứng nên cả phân tử CO₂ KHÔNG phân cực.",
          "HF có liên kết hydrogen dù chỉ là 1 nguyên tử H với F (sôi ở 19,5 °C cao hơn hẳn HCl, HBr, HI).",
          "Tinh thể ion rắn (NaCl rắn) KHÔNG dẫn điện; chỉ dẫn điện khi nóng chảy hoặc hòa tan vào nước.",
        ],
      },
    ],
    workedExample: {
      prompt: "Cho các chất: NaCl, H₂O, CO₂, N₂. Hãy phân loại liên kết hóa học bên trong từng chất và cho biết chất nào có liên kết hydrogen giữa các phân tử.",
      steps: [
        "NaCl: liên kết ion (giữa Na⁺ và Cl⁻, Δχ = 2,23 ≥ 1,7).",
        "H₂O: liên kết cộng hóa trị phân cực (O–H, Δχ = 1,24); đồng thời giữa các phân tử H₂O có liên kết hydrogen.",
        "CO₂ (O=C=O): liên kết cộng hóa trị phân cực (2σ + 2π), không có liên kết hydrogen.",
        "N₂ (N≡N): liên kết cộng hóa trị không phân cực (1σ + 2π, Δχ = 0), chỉ có tương tác Van der Waals giữa các phân tử.",
      ],
      answer: "NaCl (ion); H₂O (CHT có cực + liên kết hydrogen); CO₂ (CHT có cực); N₂ (CHT không cực).",
    },
    onlineExercises: [
      {
        id: "l10-c3-4-q1",
        question: "Trong phân tử ethylene (CH₂=CH₂), tổng số liên kết σ và liên kết π lần lượt là:",
        options: ["4σ và 1π", "5σ và 1π", "5σ và 2π", "6σ và 1π"],
        correctIndex: 1,
        explanation: "CH₂=CH₂ có 4 liên kết đơn C–H (4σ) và 1 liên kết đôi C=C (1σ + 1π) ⇒ tổng 5σ và 1π.",
      },
      {
        id: "l10-c3-4-q2",
        question: "Phân tử nào sau đây chứa liên kết ion?",
        options: ["HCl", "NH₃", "KF", "CH₄"],
        correctIndex: 2,
        explanation: "KF tạo bởi kim loại kiềm mạnh K và phi kim mạnh nhất F (Δχ = 3,98 - 0,82 = 3,16 ≥ 1,7).",
      },
      {
        id: "l10-c3-4-q3",
        question: "Dãy chất nào sau đây đều có thể tạo liên kết hydrogen liên phân tử?",
        options: ["HF, H₂O, NH₃", "HCl, H₂S, PH₃", "CH₄, CO₂, N₂", "NaCl, MgO, KBr"],
        correctIndex: 0,
        explanation: "HF, H₂O, NH₃ đều có H liên kết trực tiếp với nguyên tử có độ âm điện lớn F, O, N còn cặp e chưa liên kết.",
      },
      {
        id: "l10-c3-4-q4",
        question: "Phân tử CO₂ có 2 liên kết C=O phân cực nhưng phân tử CO₂ không phân cực vì:",
        options: [
          "Độ âm điện của C bằng O",
          "Phân tử CO₂ có cấu tạo thẳng đối xứng nên hai cực triệt tiêu nhau",
          "CO₂ là hợp chất ion",
          "CO₂ có liên kết ba bền vững",
        ],
        correctIndex: 1,
        explanation: "Cấu tạo thẳng O=C=O đối xứng làm tổng mômen lưỡng cực bằng 0 ⇒ phân tử CO₂ không phân cực.",
      },
      {
        id: "l10-c3-4-q5",
        question: "Trong các chất khí hiếm He, Ne, Ar, Kr, chất có nhiệt độ sôi CAO nhất là:",
        options: ["He", "Ne", "Ar", "Kr"],
        correctIndex: 3,
        explanation: "Từ He → Kr khối lượng phân tử và số electron tăng mạnh ⇒ tương tác Van der Waals tăng ⇒ nhiệt độ sôi cao nhất là Kr.",
      },
      {
        id: "l10-c3-4-q6",
        question: "Phát biểu nào sau đây là SAI?",
        options: [
          "Liên kết ba gồm 1 liên kết σ và 2 liên kết π.",
          "Hợp chất ion dẫn điện tốt ở trạng thái rắn khan.",
          "Liên kết hydrogen yếu hơn liên kết cộng hóa trị.",
          "Trong ion NH₄⁺ có 1 liên kết cho – nhận.",
        ],
        correctIndex: 1,
        explanation: "Hợp chất ion rắn khan KHÔNG dẫn điện vì các ion bị cố định tại nút mạng tinh thể.",
      },
    ],
  },

  "l10-c4-2": {
    id: "l10-c4-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 4,
    chapterTitle: "Phản ứng oxi hóa – khử",
    title: "Cân bằng thăng bằng electron (1)",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C4_Bai2_ThangBangElectron_CoBan.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C4_Bai2_ThangBangElectron_CoBan.pdf",
    objectives: [
      "Thực hiện thành thạo 4 bước cân bằng phản ứng oxi hóa – khử bằng phương pháp thăng bằng electron.",
      "Phân biệt chính xác chất khử – chất oxi hóa, quá trình oxi hóa – quá trình khử.",
    ],
    theorySections: [
      {
        heading: "1. Quy trình 4 bước cân bằng thăng bằng electron",
        bullets: [
          "Bước 1: Xác định số oxi hóa của các nguyên tố có sự thay đổi (ghi nhớ câu thần chú: Khử cho – O nhận; Khử tăng – O giảm).",
          "Bước 2: Viết quá trình oxi hóa (nhường e) và quá trình khử (nhận e).",
          "Bước 3: Tìm hệ số nhân sao cho Tổng số electron nhường = Tổng số electron nhận.",
          "Bước 4: Đặt hệ số vào phương trình, cân bằng phần tạo muối/môi trường rồi kiểm tra lại Oxygen.",
        ],
        formulaBox: "Σ n(e nhường) = Σ n(e nhận)   |   Khử tăng (cho e) — O giảm (nhận e)",
      },
    ],
    workedExample: {
      prompt: "Cân bằng phản ứng: Cu + HNO₃(loãng) → Cu(NO₃)₂ + NO↑ + H₂O.",
      steps: [
        "Quá trình oxi hóa: Cu⁰ → Cu⁺² + 2e (nhân 3).",
        "Quá trình khử: N⁺⁵ + 3e → N⁺² (nhân 2).",
        "Đặt 3 vào Cu, 3 vào Cu(NO₃)₂, 2 vào NO.",
        "Tổng nguyên tử N vế phải = 3×2 + 2 = 8 ⇒ 8HNO₃ ⇒ 4H₂O.",
      ],
      answer: "3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O.",
    },
    onlineExercises: [
      {
        id: "l10-c4-2-q1",
        question: "Trong phản ứng 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O, tỉ lệ số phân tử HNO₃ đóng vai trò chất oxi hóa và môi trường là:",
        options: ["2 : 6 (hay 1 : 3)", "3 : 5", "1 : 4", "6 : 2"],
        correctIndex: 0,
        explanation: "Trong 8 HNO₃: có 2 phân tử bị khử thành NO (chất oxi hóa) và 6 phân tử tạo muối Cu(NO₃)₂ (môi trường).",
      },
      {
        id: "l10-c4-2-q2",
        question: "Hệ số cân bằng tối giản của Fe và H₂SO₄ trong phản ứng Fe + H₂SO₄(đặc, nóng) → Fe₂(SO₄)₃ + SO₂ + H₂O là:",
        options: ["2 và 4", "2 và 6", "1 và 3", "4 và 6"],
        correctIndex: 1,
        explanation: "2Fe + 6H₂SO₄ → Fe₂(SO₄)₃ + 3SO₂↑ + 6H₂O.",
      },
    ],
  },

  "l10-c4-3": {
    id: "l10-c4-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 4,
    chapterTitle: "Phản ứng oxi hóa – khử",
    title: "Cân bằng thăng bằng electron (2)",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C4_Bai3_ThangBangElectron_NangCao.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C4_Bai3_ThangBangElectron_NangCao.pdf",
    objectives: [
      "Cân bằng phản ứng tự oxi hóa – khử, phản ứng có nhiều nguyên tố thay đổi số oxi hóa (FeS₂, FeₓOᵧ) và phản ứng có ẩn số.",
    ],
    theorySections: [
      {
        heading: "1. Kỹ thuật cân bằng dạng nâng cao",
        bullets: [
          "Dạng tự oxi hóa – khử (Cl₂ + NaOH → NaCl + NaClO + H₂O): tách Cl₂ thành 2 quá trình nhường và nhận e.",
          "Dạng hợp chất có 2 nguyên tố cùng tăng số oxi hóa (FeS₂ → Fe³⁺ + 2S⁺⁶): coi cả phân tử FeS₂ có tổng số oxi hóa = 0 → nhường 15e (với HNO₃) hoặc 11e (tạo SO₂).",
          "Dạng FeₓOᵧ + HNO₃: tính số e nhường theo nguyên tử Fe: xFe^(+2y/x) → xFe⁺³ + (3x - 2y)e.",
        ],
        formulaBox: "FeS₂ → Fe⁺³ + 2S⁺⁴ + 11e   |   FeₓOᵧ → xFe⁺³ + (3x - 2y)e",
      },
    ],
    workedExample: {
      prompt: "Cân bằng phản ứng: FeS₂ + O₂ → Fe₂O₃ + SO₂.",
      steps: [
        "Coi FeS₂ có tổng số oxi hóa = 0: 2FeS₂ → 2Fe⁺³ + 4S⁺⁴ + 22e (nhân 2).",
        "O₂⁰ + 4e → 2O⁻² (nhân 11).",
        "Đặt hệ số: 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂.",
      ],
      answer: "4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂.",
    },
    onlineExercises: [
      {
        id: "l10-c4-3-q1",
        question: "Tổng hệ số cân bằng tối giản của các chất trong phản ứng 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂ là:",
        options: ["15", "20", "25", "27"],
        correctIndex: 2,
        explanation: "4 + 11 + 2 + 8 = 25.",
      },
      {
        id: "l10-c4-3-q2",
        question: "Trong phản ứng 3Cl₂ + 6KOH (đặc, nóng) → 5KCl + KClO₃ + 3H₂O, Cl₂ đóng vai trò là:",
        options: [
          "Chỉ là chất oxi hóa",
          "Chỉ là chất khử",
          "Vừa là chất oxi hóa, vừa là chất khử",
          "Chất môi trường",
        ],
        correctIndex: 2,
        explanation: "Cl⁰ giảm xuống Cl⁻¹ (trong KCl) và tăng lên Cl⁺⁵ (trong KClO₃) ⇒ phản ứng tự oxi hóa – khử.",
      },
    ],
  },

  "l10-c4-4": {
    id: "l10-c4-4",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 4,
    chapterTitle: "Phản ứng oxi hóa – khử",
    title: "Mini-đề Oxi hóa – khử",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C4_Bai4_MiniDe_OxiHoaKhu.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C4_Bai4_MiniDe_OxiHoaKhu.pdf",
    objectives: [
      "Vận dụng định luật Bảo toàn electron giải nhanh bài toán kim loại tác dụng với HNO₃, H₂SO₄ đặc.",
    ],
    theorySections: [
      {
        heading: "1. Công thức Bảo toàn electron giải nhanh",
        bullets: [
          "Tổng mol electron kim loại nhường = Tổng mol electron sản phẩm khử nhận.",
          "Với HNO₃: n(e nhận) = 1·n(NO₂) + 3·n(NO) + 8·n(N₂O) + 10·n(N₂) + 8·n(NH₄NO₃).",
          "Với H₂SO₄ đặc: n(e nhận) = 2·n(SO₂) + 6·n(S) + 8·n(H₂S).",
        ],
        formulaBox: "Σ n·n(KL) = 3·n(NO) + n(NO₂) + 8·n(N₂O) + 10·n(N₂)",
      },
    ],
    workedExample: {
      prompt: "Hòa tan hoàn toàn 5,4 gam Al vào dung dịch HNO₃ loãng dư thu được V lít khí NO (đkc, sản phẩm khử duy nhất). Tính V.",
      steps: [
        "n(Al) = 5,4 / 27 = 0,2 mol ⇒ n(e nhường) = 3 × 0,2 = 0,6 mol.",
        "Bảo toàn e: 3·n(NO) = 0,6 ⇒ n(NO) = 0,2 mol.",
        "Ở điều kiện chuẩn (25 °C, 1 bar): V = 0,2 × 24,79 = 4,958 lít.",
      ],
      answer: "V = 4,958 lít (đkc).",
    },
    onlineExercises: [
      {
        id: "l10-c4-4-q1",
        question: "Hòa tan 6,4 gam Cu trong HNO₃ đặc dư thu được bao nhiêu mol khí NO₂ (sản phẩm khử duy nhất)?",
        options: ["0,1 mol", "0,2 mol", "0,3 mol", "0,4 mol"],
        correctIndex: 1,
        explanation: "n(Cu) = 0,1 mol ⇒ n(e nhường) = 0,2 mol = 1·n(NO₂) ⇒ n(NO₂) = 0,2 mol.",
      },
      {
        id: "l10-c4-4-q2",
        question: "Phản ứng nào sau đây KHÔNG phải là phản ứng oxi hóa – khử?",
        options: [
          "2Na + Cl₂ → 2NaCl",
          "CaCO₃ → CaO + CO₂",
          "Fe + 2HCl → FeCl₂ + H₂",
          "2KMnO₄ → K₂MnO₄ + MnO₂ + O₂",
        ],
        correctIndex: 1,
        explanation: "Trong CaCO₃ → CaO + CO₂, số oxi hóa của Ca (+2), C (+4), O (-2) đều không đổi.",
      },
    ],
  },

  "l10-c5-2": {
    id: "l10-c5-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 5,
    chapterTitle: "Năng lượng hóa học (Enthalpy)",
    title: "Tính ΔrH°298 theo nhiệt tạo thành",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C5_Bai2_TinhEnthalpy_NhietTaoThanh_NangLuongLienKet.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C5_Bai2_TinhEnthalpy_NhietTaoThanh_NangLuongLienKet.pdf",
    objectives: [
      "Tính biến thiên enthalpy chuẩn của phản ứng theo 2 cách: nhiệt tạo thành chuẩn (ΔfH°298) và năng lượng liên kết (Eb).",
      "Phân biệt chính xác thứ tự trừ (Sản phẩm − Chất đầu với ΔfH°; Chất đầu − Sản phẩm với Eb).",
    ],
    theorySections: [
      {
        heading: "1. Hai công thức tính ΔrH°298 chuẩn SGK GDPT 2018",
        bullets: [
          "Cách 1 — Theo nhiệt tạo thành chuẩn (ΔfH°298): ΔrH°298 = Σ ΔfH°298(sản phẩm) − Σ ΔfH°298(chất đầu). Lưu ý: ΔfH°298 của đơn chất bền nhất = 0.",
          "Cách 2 — Theo năng lượng liên kết (Eb, chỉ dùng cho các chất ở thể khí): ΔrH°298 = Σ Eb(chất đầu) − Σ Eb(sản phẩm).",
          "Kết luận dấu: ΔrH° < 0 là phản ứng tỏa nhiệt; ΔrH° > 0 là phản ứng thu nhiệt.",
        ],
        formulaBox: "ΔrH° = Σ ΔfH°(SP) − Σ ΔfH°(CĐ)   |   ΔrH° = Σ Eb(CĐ) − Σ Eb(SP)",
      },
    ],
    workedExample: {
      prompt: "Tính ΔrH°298 của phản ứng: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l). Biết ΔfH°298 (kJ/mol): CH₄(g) = -74,6; CO₂(g) = -393,5; H₂O(l) = -285,8.",
      steps: [
        "Đơn chất O₂(g) có ΔfH°298 = 0.",
        "Σ ΔfH°(SP) = (-393,5) + 2×(-285,8) = -965,1 kJ.",
        "Σ ΔfH°(CĐ) = (-74,6) + 0 = -74,6 kJ.",
        "ΔrH°298 = -965,1 - (-74,6) = -890,5 kJ < 0 (tỏa nhiệt mạnh).",
      ],
      answer: "ΔrH°298 = -890,5 kJ.",
    },
    onlineExercises: [
      {
        id: "l10-c5-2-q1",
        question: "Nhiệt tạo thành chuẩn ΔfH°298 của đơn chất bền nhất ở điều kiện chuẩn (như O₂(g), N₂(g), C(graphite)) bằng:",
        options: ["+100 kJ/mol", "-100 kJ/mol", "0 kJ/mol", "298 kJ/mol"],
        correctIndex: 2,
        explanation: "Theo quy ước nhiệt động hóa học, nhiệt tạo thành chuẩn của mọi đơn chất ở dạng bền nhất bằng 0.",
      },
      {
        id: "l10-c5-2-q2",
        question: "Khi tính ΔrH°298 theo năng lượng liên kết Eb của các chất khí, công thức đúng là:",
        options: [
          "Σ Eb(sản phẩm) − Σ Eb(chất đầu)",
          "Σ Eb(chất đầu) − Σ Eb(sản phẩm)",
          "Σ Eb(chất đầu) + Σ Eb(sản phẩm)",
          "Σ Eb(sản phẩm) / Σ Eb(chất đầu)",
        ],
        correctIndex: 1,
        explanation: "Phá vỡ liên kết chất đầu cần thu năng lượng (+Σ Eb(CĐ)), hình thành liên kết sản phẩm tỏa năng lượng (−Σ Eb(SP)).",
      },
    ],
  },

  "l10-c5-3": {
    id: "l10-c5-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 5,
    chapterTitle: "Năng lượng hóa học (Enthalpy)",
    title: "Mini-đề Năng lượng hóa học",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C5_Bai3_MiniDe_NangLuongHoaHoc.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C5_Bai3_MiniDe_NangLuongHoaHoc.pdf",
    objectives: [
      "Đọc đồ thị năng lượng phản ứng tỏa nhiệt/thu nhiệt và giải bài toán thực tế về nhiên liệu đốt cháy.",
    ],
    theorySections: [
      {
        heading: "1. Đọc sơ đồ biến thiên Enthalpy",
        bullets: [
          "Nếu mức năng lượng Chất đầu cao hơn Sản phẩm (đi xuống) → ΔrH° < 0 (tỏa nhiệt, phản ứng thường dễ tự xảy ra hơn).",
          "Nếu mức năng lượng Sản phẩm cao hơn Chất đầu (đi lên) → ΔrH° > 0 (thu nhiệt, cần cung cấp nhiệt liên tục như nung vôi CaCO₃).",
        ],
      },
    ],
    workedExample: {
      prompt: "Đốt cháy hoàn toàn 1 mol propane (C₃H₈) tỏa ra 2220 kJ nhiệt lượng. Đốt 8,8 gam C₃H₈ tỏa ra bao nhiêu kJ?",
      steps: [
        "n(C₃H₈) = 8,8 / 44 = 0,2 mol.",
        "Nhiệt lượng tỏa ra = 0,2 × 2220 = 444 kJ.",
      ],
      answer: "444 kJ.",
    },
    onlineExercises: [
      {
        id: "l10-c5-3-q1",
        question: "Quá trình nào sau đây là quá trình THU nhiệt?",
        options: [
          "Đốt cháy khí gas (butane) trên bếp",
          "Nung đá vôi (CaCO₃ → CaO + CO₂)",
          "Pha loãng H₂SO₄ đặc vào nước",
          "Phản ứng trung hòa NaOH bằng HCl",
        ],
        correctIndex: 1,
        explanation: "Nung đá vôi cần cung cấp nhiệt liên tục (ΔrH°298 = +178,4 kJ > 0) nên là phản ứng thu nhiệt.",
      },
    ],
  },

  "l10-c6-2": {
    id: "l10-c6-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 6,
    chapterTitle: "Tốc độ phản ứng hóa học",
    title: "5 yếu tố ảnh hưởng tốc độ phản ứng",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C6_Bai2_5YeuTo_TocDoPhanUng.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C6_Bai2_5YeuTo_TocDoPhanUng.pdf",
    objectives: [
      "Giải thích tác động của 5 yếu tố: nồng độ, áp suất, nhiệt độ, diện tích bề mặt, chất xúc tác.",
      "Áp dụng quy tắc Van't Hoff để tính tốc độ phản ứng khi thay đổi nhiệt độ.",
    ],
    theorySections: [
      {
        heading: "1. Năm yếu tố ảnh hưởng & Quy tắc Van't Hoff",
        bullets: [
          "1. Nồng độ: tăng nồng độ → tăng số va chạm hiệu quả → tốc độ tăng.",
          "2. Áp suất (với chất khí): tăng áp suất → nồng độ khí tăng → tốc độ tăng.",
          "3. Nhiệt độ: theo Van't Hoff, khi tăng thêm 10 °C tốc độ tăng γ lần: v₂ / v₁ = γ^((T₂ - T₁)/10).",
          "4. Diện tích bề mặt (chất rắn): đập nhỏ/nghiền mịn → tăng diện tích tiếp xúc → phản ứng nhanh hơn.",
          "5. Chất xúc tác: làm giảm năng lượng hoạt hóa (Ea) nên phản ứng nhanh hơn, bản thân xúc tác không bị tiêu hao sau phản ứng.",
        ],
        formulaBox: "Quy tắc Van't Hoff: v₂ / v₁ = γ^((T₂ − T₁) / 10)",
      },
    ],
    workedExample: {
      prompt: "Một phản ứng có hệ số nhiệt độ Van't Hoff γ = 2. Khi tăng nhiệt độ từ 20 °C lên 50 °C thì tốc độ phản ứng tăng lên bao nhiêu lần?",
      steps: [
        "ΔT = 50 - 20 = 30 °C ⇒ ΔT / 10 = 3.",
        "v₂ / v₁ = 2³ = 8 lần.",
      ],
      answer: "Tăng 8 lần.",
    },
    onlineExercises: [
      {
        id: "l10-c6-2-q1",
        question: "Cho hệ số nhiệt độ γ = 3. Khi tăng nhiệt độ từ 25 °C lên 45 °C, tốc độ phản ứng tăng bao nhiêu lần?",
        options: ["3 lần", "6 lần", "9 lần", "27 lần"],
        correctIndex: 2,
        explanation: "v₂/v₁ = 3^((45-25)/10) = 3² = 9 lần.",
      },
      {
        id: "l10-c6-2-q2",
        question: "Việc chẻ nhỏ củi trước khi nhóm bếp là ứng dụng của yếu tố nào làm tăng tốc độ phản ứng?",
        options: ["Nồng độ", "Áp suất", "Chất xúc tác", "Diện tích bề mặt tiếp xúc"],
        correctIndex: 3,
        explanation: "Chẻ nhỏ củi làm tăng diện tích tiếp xúc giữa củi (rắn) và khí oxygen.",
      },
    ],
  },

  "l10-c6-3": {
    id: "l10-c6-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 6,
    chapterTitle: "Tốc độ phản ứng hóa học",
    title: "Mini-đề Tốc độ phản ứng",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C6_Bai3_MiniDe_TocDoPhanUng.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C6_Bai3_MiniDe_TocDoPhanUng.pdf",
    objectives: [
      "Tính tốc độ trung bình của phản ứng theo biến thiên nồng độ và giải bài toán định luật tác dụng khối lượng.",
    ],
    theorySections: [
      {
        heading: "1. Tốc độ trung bình & Tốc độ tức thời",
        bullets: [
          "Cho phản ứng aA + bB → cC + dD: v_tb = -ΔC_A/(a·Δt) = -ΔC_B/(b·Δt) = +ΔC_C/(c·Δt).",
          "Định luật tác dụng khối lượng (phản ứng đơn giản): v = k · C_A^a · C_B^b.",
        ],
        formulaBox: "v_tb = −ΔC_A / (a·Δt)   |   v = k · C_A^a · C_B^b",
      },
    ],
    workedExample: {
      prompt: "Cho phản ứng đơn giản: 2NO(g) + O₂(g) → 2NO₂(g). Nếu tăng nồng độ NO lên 2 lần và giữ nguyên O₂ thì tốc độ phản ứng thay đổi thế nào?",
      steps: [
        "Biểu thức tốc độ: v = k · [NO]² · [O₂].",
        "Tăng [NO] lên 2 lần ⇒ v' = k · (2[NO])² · [O₂] = 4v.",
      ],
      answer: "Tốc độ phản ứng tăng 4 lần.",
    },
    onlineExercises: [
      {
        id: "l10-c6-3-q1",
        question: "Trong phản ứng đơn giản 2CO(g) + O₂(g) → 2CO₂(g), nếu đồng thời tăng nồng độ CO lên 2 lần và O₂ lên 2 lần thì tốc độ phản ứng tăng:",
        options: ["2 lần", "4 lần", "6 lần", "8 lần"],
        correctIndex: 3,
        explanation: "v = k[CO]²[O₂] ⇒ v' = k(2[CO])²(2[O₂]) = 8v.",
      },
    ],
  },

  "l10-c7-2": {
    id: "l10-c7-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 7,
    chapterTitle: "Nhóm Halogen (F, Cl, Br, I)",
    title: "Phản ứng Halogen với kim loại & H₂",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C7_Bai2_Halogen_KimLoai_H2.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C7_Bai2_Halogen_KimLoai_H2.pdf",
    objectives: [
      "So sánh mức độ mãnh liệt của phản ứng F₂, Cl₂, Br₂, I₂ với H₂ và với kim loại (Fe, Cu, Na).",
      "Hiểu quy luật halogen mạnh đẩy halogen yếu ra khỏi dung dịch muối halide.",
    ],
    theorySections: [
      {
        heading: "1. Tính oxi hóa giảm dần: F₂ > Cl₂ > Br₂ > I₂",
        bullets: [
          "Với H₂: F₂ nổ ngay trong bóng tối (-252 °C); Cl₂ cần ánh sáng hoặc đun nóng; Br₂ cần đun nóng (200–400 °C); I₂ phản ứng thuận nghịch ở nhiệt độ cao có xúc tác Pt.",
          "Với Fe: Cl₂ và Br₂ oxi hóa Fe lên +3 (FeCl₃, FeBr₃); còn I₂ yếu hơn chỉ oxi hóa Fe lên +2 (FeI₂).",
          "Đẩy halogen: Cl₂ + 2NaBr → 2NaCl + Br₂ (dung dịch chuyển vàng nâu); Cl₂ + 2NaI → 2NaCl + I₂ (hóa tím hồ tinh bột). Lưu ý: F₂ KHÔNG đẩy được halogen trong dung dịch vì F₂ phản ứng mãnh liệt với nước trước (2F₂ + 2H₂O → 4HF + O₂).",
        ],
        formulaBox: "Tính oxi hóa: F₂ > Cl₂ > Br₂ > I₂   |   2Fe + 3Cl₂ → 2FeCl₃   |   Fe + I₂ → FeI₂",
      },
    ],
    workedExample: {
      prompt: "Sục khí Cl₂ dư qua dung dịch chứa hỗn hợp NaBr và NaI có vài giọt hồ tinh bột. Nêu hiện tượng và viết phương trình.",
      steps: [
        "Cl₂ có tính oxi hóa mạnh hơn I₂ và Br₂ nên đẩy cả hai ra khỏi muối (ưu tiên đẩy I⁻ trước vì I⁻ có tính khử mạnh hơn Br⁻).",
        "Cl₂ + 2NaI → 2NaCl + I₂ (I₂ làm hồ tinh bột chuyển sang màu xanh tím đặc trưng).",
        "Cl₂ + 2NaBr → 2NaCl + Br₂.",
      ],
      answer: "Dung dịch xuất hiện màu xanh tím của phức I₂ – hồ tinh bột.",
    },
    onlineExercises: [
      {
        id: "l10-c7-2-q1",
        question: "Cho sắt (Fe) tác dụng với đơn chất halogen nào sau đây thu được muối sắt(II)?",
        options: ["F₂", "Cl₂", "Br₂", "I₂"],
        correctIndex: 3,
        explanation: "I₂ có tính oxi hóa yếu nhất trong 4 halogen nên chỉ oxi hóa Fe lên mức +2 (FeI₂).",
      },
      {
        id: "l10-c7-2-q2",
        question: "Vì sao không dùng khí F₂ sục vào dung dịch NaCl để điều chế Cl₂?",
        options: [
          "Vì F₂ yếu hơn Cl₂",
          "Vì F₂ không tan trong nước",
          "Vì F₂ phản ứng mãnh liệt với nước tạo HF và O₂",
          "Vì NaCl không phản ứng với phi kim",
        ],
        correctIndex: 2,
        explanation: "2F₂ + 2H₂O → 4HF + O₂↑ xảy ra mãnh liệt ngay ở nhiệt độ thường.",
      },
    ],
  },

  "l10-c7-3": {
    id: "l10-c7-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 7,
    chapterTitle: "Nhóm Halogen (F, Cl, Br, I)",
    title: "Tính tẩy màu của nước Javel & Cl₂",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C7_Bai3_NuocJavel_TinhTayMau.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C7_Bai3_NuocJavel_TinhTayMau.pdf",
    objectives: [
      "Viết phương trình điều chế nước Javel (NaCl + NaClO + H₂O) và giải thích cơ chế sát khuẩn, tẩy màu.",
    ],
    theorySections: [
      {
        heading: "1. Phản ứng của Cl₂ với nước và dung dịch kiềm",
        bullets: [
          "Với nước: Cl₂ + H₂O ⇌ HCl + HClO (Hypochlorous acid có tính oxi hóa rất mạnh → khử trùng nước sinh hoạt, tẩy màu giấy/vải).",
          "Với NaOH ở nhiệt độ thường: Cl₂ + 2NaOH → NaCl + NaClO + H₂O (nước Javel).",
          "Với KOH đặc đun nóng (70–100 °C): 3Cl₂ + 6KOH → 5KCl + KClO₃ + 3H₂O.",
        ],
        formulaBox: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O (Nước Javel)",
      },
    ],
    workedExample: {
      prompt: "Vì sao nước Javel để lâu ngoài không khí bị giảm tác dụng tẩy rửa?",
      steps: [
        "Trong không khí có khí CO₂ và hơi nước (H₂CO₃ là acid mạnh hơn HClO).",
        "NaClO + CO₂ + H₂O → NaHCO₃ + HClO; sau đó HClO kém bền dễ phân hủy thành HCl và O₂ dưới ánh sáng.",
      ],
      answer: "Do NaClO phản ứng với CO₂ trong không khí tạo HClO kém bền.",
    },
    onlineExercises: [
      {
        id: "l10-c7-3-q1",
        question: "Thành phần chất tan chính của nước Javel là:",
        options: ["NaCl và NaOH", "NaCl và NaClO", "NaCl và NaClO₃", "Ca(OCl)₂"],
        correctIndex: 1,
        explanation: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O.",
      },
    ],
  },

  "l10-c7-4": {
    id: "l10-c7-4",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 7,
    chapterTitle: "Nhóm Halogen (F, Cl, Br, I)",
    title: "Mini-đề Nhóm Halogen",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C7_Bai4_MiniDe_NhomHalogen.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C7_Bai4_MiniDe_NhomHalogen.pdf",
    objectives: [
      "Tổng ôn điều chế Cl₂ trong phòng thí nghiệm (MnO₂ + HCl đặc, KMnO₄ + HCl đặc) và bài tập định lượng halogen.",
    ],
    theorySections: [
      {
        heading: "1. Điều chế Cl₂ trong phòng thí nghiệm & công nghiệp",
        bullets: [
          "Phòng thí nghiệm: MnO₂ + 4HCl(đặc) —t°→ MnCl₂ + Cl₂↑ + 2H₂O; hoặc 2KMnO₄ + 16HCl(đặc) → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O.",
          "Công nghiệp: Điện phân dung dịch NaCl bão hòa có màng ngăn: 2NaCl + 2H₂O —đpdd/mn→ 2NaOH + H₂↑ + Cl₂↑.",
        ],
        formulaBox: "PTN: MnO₂ + 4HCl → MnCl₂ + Cl₂↑ + 2H₂O   |   CN: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂",
      },
    ],
    workedExample: {
      prompt: "Cho 8,7 gam MnO₂ tác dụng với dung dịch HCl đặc dư, đun nóng. Tính thể tích khí Cl₂ (đkc) thu được (hiệu suất 100%).",
      steps: [
        "n(MnO₂) = 8,7 / 87 = 0,1 mol.",
        "Theo phương trình MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O: n(Cl₂) = n(MnO₂) = 0,1 mol.",
        "V(Cl₂) = 0,1 × 24,79 = 2,479 lít.",
      ],
      answer: "V = 2,479 lít (đkc).",
    },
    onlineExercises: [
      {
        id: "l10-c7-4-q1",
        question: "Khi thu khí Cl₂ trong phòng thí nghiệm, để loại bỏ tạp chất khí HCl và hơi nước người ta lần lượt dẫn qua:",
        options: [
          "Dung dịch NaOH và H₂SO₄ đặc",
          "Dung dịch NaCl bão hòa và H₂SO₄ đặc",
          "Nước vôi trong và CaO",
          "Nước cất và NaOH rắn",
        ],
        correctIndex: 1,
        explanation: "Dung dịch NaCl bão hòa giữ lại khí HCl (và hạn chế Cl₂ tan), sau đó H₂SO₄ đặc hút hơi nước.",
      },
    ],
  },

  "l10-c8-2": {
    id: "l10-c8-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 8,
    chapterTitle: "Hydrogen halide & Muối halide",
    title: "Phản ứng tạo kết tủa AgCl, AgBr, AgI",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C8_Bai2_KetTua_AgCl_AgBr_AgI.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C8_Bai2_KetTua_AgCl_AgBr_AgI.pdf",
    objectives: [
      "Nhận biết nhanh 4 ion F⁻, Cl⁻, Br⁻, I⁻ bằng dung dịch AgNO₃ và giải bài toán hỗn hợp 2 muối halide.",
    ],
    theorySections: [
      {
        heading: "1. Bảng màu kết tủa kinh điển với AgNO₃",
        bullets: [
          "F⁻ + AgNO₃: Không có kết tủa (AgF tan trong nước).",
          "Cl⁻ + Ag⁺ → AgCl↓ màu TRẮNG.",
          "Br⁻ + Ag⁺ → AgBr↓ màu VÀNG NHẠT (dùng trong phim ảnh vì nhạy sáng).",
          "I⁻ + Ag⁺ → AgI↓ màu VÀNG ĐẬM.",
          "Tính khử của ion halide tăng dần: F⁻ < Cl⁻ < Br⁻ < I⁻ (Br⁻ khử được H₂SO₄ đặc thành SO₂; I⁻ khử được thành H₂S).",
        ],
        formulaBox: "AgF (tan)  |  AgCl↓ (trắng)  |  AgBr↓ (vàng nhạt)  |  AgI↓ (vàng đậm)",
      },
    ],
    workedExample: {
      prompt: "Cho dung dịch chứa 0,1 mol NaCl và 0,05 mol NaBr tác dụng với AgNO₃ dư. Tính khối lượng kết tủa thu được.",
      steps: [
        "n(AgCl) = n(NaCl) = 0,1 mol ⇒ m(AgCl) = 0,1 × 143,5 = 14,35 gam.",
        "n(AgBr) = n(NaBr) = 0,05 mol ⇒ m(AgBr) = 0,05 × 188 = 9,40 gam.",
        "Tổng khối lượng kết tủa = 14,35 + 9,40 = 23,75 gam.",
      ],
      answer: "m(kết tủa) = 23,75 gam.",
    },
    onlineExercises: [
      {
        id: "l10-c8-2-q1",
        question: "Dung dịch muối nào sau đây KHÔNG tạo kết tủa khi nhỏ dung dịch AgNO₃ vào?",
        options: ["NaF", "NaCl", "NaBr", "NaI"],
        correctIndex: 0,
        explanation: "AgF là muối tan tốt trong nước nên không có kết tủa.",
      },
      {
        id: "l10-c8-2-q2",
        question: "Cho muối rắn NaBr tác dụng với H₂SO₄ đặc nóng thu được khí nào có mùi hắc kèm hơi màu nâu đỏ?",
        options: ["HCl và Cl₂", "SO₂ và hơi Br₂", "H₂S và I₂", "HF và O₂"],
        correctIndex: 1,
        explanation: "2NaBr + 2H₂SO₄(đặc) → Na₂SO₄ + Br₂↑ + SO₂↑ + 2H₂O.",
      },
    ],
  },

  "l10-c8-3": {
    id: "l10-c8-3",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 8,
    chapterTitle: "Hydrogen halide & Muối halide",
    title: "Mini-đề Muối halide",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C8_Bai3_MiniDe_MuoiHalide.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C8_Bai3_MiniDe_MuoiHalide.pdf",
    objectives: [
      "Tổng ôn tính acid tăng dần HF < HCl < HBr < HI và bài toán xác định 2 halogen ở 2 chu kì liên tiếp.",
    ],
    theorySections: [
      {
        heading: "1. Phương pháp trung bình xác định 2 halogen liên tiếp",
        bullets: [
          "Đặt công thức chung của 2 muối sodium halide là NaX̄ (M trung bình nằm giữa 2 nguyên tử khối halogen).",
          "Áp dụng tăng giảm khối lượng: m(AgX̄) - m(NaX̄) = (108 - 23) · n(AgX̄) = 85 · n.",
        ],
        formulaBox: "Δm = m(AgX̄) − m(NaX̄) = 85 · n(muối)",
      },
    ],
    workedExample: {
      prompt: "Cho 13,15 gam hỗn hợp NaX và NaY (X, Y là 2 halogen ở 2 chu kì liên tiếp) tác dụng với AgNO₃ dư thu được 30,15 gam kết tủa. Xác định X, Y.",
      steps: [
        "Nếu cả 2 cùng tạo kết tủa: n = (30,15 - 13,15) / 85 = 17 / 85 = 0,2 mol.",
        "M(NaX̄) = 13,15 / 0,2 = 65,75 ⇒ X̄ = 65,75 - 23 = 42,75.",
        "Vì 35,5 (Cl) < 42,75 < 80 (Br) ⇒ Hai halogen là Chlorine (Cl) và Bromine (Br).",
      ],
      answer: "X là Cl, Y là Br.",
    },
    onlineExercises: [
      {
        id: "l10-c8-3-q1",
        question: "Chiều tăng dần tính acid của các dung dịch hydrohalic acid là:",
        options: [
          "HI < HBr < HCl < HF",
          "HF < HCl < HBr < HI",
          "HCl < HF < HBr < HI",
          "HF < HBr < HCl < HI",
        ],
        correctIndex: 1,
        explanation: "Từ HF đến HI, độ dài liên kết H–X tăng dần, năng lượng liên kết giảm dần nên dễ phân li H⁺ hơn (HF yếu, HI mạnh nhất).",
      },
    ],
  },

  "l10-c9-2": {
    id: "l10-c9-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 9,
    chapterTitle: "Chuyên đề: Cơ sở hóa học lượng tử",
    title: "Bài tập vận dụng hình học phân tử",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C9_Bai2_VanDung_VSEPR.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C9_Bai2_VanDung_VSEPR.pdf",
    objectives: [
      "Vận dụng mô hình VSEPR xác định dạng hình học và tính phân cực của phân tử/ion đa nguyên tử.",
    ],
    theorySections: [
      {
        heading: "1. Liên hệ giữa hình học đối xứng và độ phân cực phân tử",
        bullets: [
          "Phân tử có liên kết phân cực nhưng hình học đối xứng hoàn toàn (CO₂ thẳng, BF₃ tam giác phẳng, CCl₄ tứ diện đều) → tổng momen lưỡng cực = 0 ⇒ phân tử KHÔNG phân cực.",
          "Phân tử bất đối xứng do còn cặp e tự do (H₂O góc, NH₃ chóp tam giác, SO₂ góc) ⇒ phân tử PHÂN CỰC.",
        ],
      },
    ],
    workedExample: {
      prompt: "So sánh tính phân cực của phân tử CO₂ và SO₂.",
      steps: [
        "CO₂ (O=C=O): C không còn cặp e tự do → thẳng 180°, hai vectơ lưỡng cực triệt tiêu nhau ⇒ không phân cực.",
        "SO₂: S còn 1 cặp e tự do → dạng góc (~119°), hai vectơ không triệt tiêu ⇒ phân cực.",
      ],
      answer: "CO₂ không phân cực; SO₂ phân cực.",
    },
    onlineExercises: [
      {
        id: "l10-c9-2-q1",
        question: "Phân tử nào sau đây là phân tử KHÔNG phân cực dù chứa các liên kết cộng hóa trị phân cực?",
        options: ["H₂O", "NH₃", "CCl₄", "SO₂"],
        correctIndex: 2,
        explanation: "CCl₄ có dạng tứ diện đều đối xứng hoàn toàn nên tổng momen lưỡng cực bằng 0.",
      },
    ],
  },

  "l10-c10-1": {
    id: "l10-c10-1",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 10,
    chapterTitle: "Chuyên đề: Hóa học phòng chống cháy nổ",
    title: "Tam giác cháy & Nguyên tắc dập tắt đám cháy",
    duration: "40 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C10_Bai1_TamGiacChay_PCCC.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C10_Bai1_TamGiacChay_PCCC.pdf",
    objectives: [
      "Trình bày 3 yếu tố của Tam giác cháy (chất cháy, chất oxi hóa, nguồn nhiệt).",
      "Chọn đúng phương tiện chữa cháy cho từng loại đám cháy (xăng dầu, điện, kim loại Mg/Na).",
    ],
    theorySections: [
      {
        heading: "1. Tam giác cháy & Nguyên tắc chữa cháy an toàn",
        bullets: [
          "Muốn dập tắt đám cháy, chỉ cần loại bỏ ít nhất 1 trong 3 yếu tố: (1) Chất cháy, (2) Oxygen, (3) Nguồn nhiệt.",
          "KHÔNG dùng nước dập đám cháy xăng dầu (vì xăng dầu nhẹ hơn nước, nổi lên trên làm cháy lan rộng) hoặc đám cháy thiết bị điện đang có điện (gây giật điện).",
          "KHÔNG dùng bình CO₂ dập đám cháy kim loại mạnh như Mg, Al, Na vì Mg cháy được trong khí CO₂: 2Mg + CO₂ → 2MgO + C.",
        ],
        formulaBox: "Cháy xăng dầu → Cát / Bọt foam / Bình bột   |   Cháy Mg/Na → Cát khô",
      },
    ],
    workedExample: {
      prompt: "Giải thích vì sao khi đun nấu bị cháy chảo dầu ăn, ta nên đậy nắp vung kín và tắt bếp thay vì tạt nước vào.",
      steps: [
        "Dầu ăn sôi ở nhiệt độ rất cao (>200 °C) và nhẹ hơn nước.",
        "Nếu tạt nước, nước chìm xuống đáy chảo sôi bùng thành hơi làm bắn tung tóe dầu đang cháy gây bỏng nặng.",
        "Đậy nắp vung kín giúp cắt nguồn Oxygen (phá vỡ tam giác cháy) làm lửa tắt ngay lập tức.",
      ],
      answer: "Tắt bếp và đậy kín nắp để cách li Oxygen.",
    },
    onlineExercises: [
      {
        id: "l10-c10-1-q1",
        question: "Không nên dùng bình chữa cháy khí CO₂ để dập tắt đám cháy nào sau đây?",
        options: ["Đám cháy giấy, gỗ", "Đám cháy xăng dầu", "Đám cháy kim loại Magnesium (Mg)", "Đám cháy vải sợi"],
        correctIndex: 2,
        explanation: "Mg phản ứng mạnh với CO₂ ở nhiệt độ cao: 2Mg + CO₂ → 2MgO + C làm đám cháy dữ dội hơn.",
      },
    ],
  },

  "l10-c10-2": {
    id: "l10-c10-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 10,
    chapterTitle: "Chuyên đề: Hóa học phòng chống cháy nổ",
    title: "Câu hỏi thực tế phòng chống cháy nổ",
    duration: "35 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C10_Bai2_ThucTe_ChongChayNo.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C10_Bai2_ThucTe_ChongChayNo.pdf",
    objectives: [
      "Phân biệt nổ vật lí, nổ hóa học và nổ bụi; xử lí an toàn khi phát hiện rò rỉ khí gas (LPG).",
    ],
    theorySections: [
      {
        heading: "1. Xử lí an toàn rò rỉ khí gas & Nổ bụi",
        bullets: [
          "Khí gas (propane, butane) nặng hơn không khí nên tích tụ ở sát mặt sàn và có pha chất tạo mùi (mercaptan) để dễ phát hiện.",
          "Khi ngửi thấy mùi gas: TUYỆT ĐỐI không bật công tắc điện, không bật lửa; khóa van bình gas, mở cửa thông thoáng và dùng chổi/quạt tay lùa khí ra ngoài.",
          "Nổ bụi xảy ra khi bụi mịn dễ cháy (bột mì, bụi gỗ, bụi than) phân tán lơ lửng trong không gian kín gặp tia lửa điện.",
        ],
      },
    ],
    workedExample: {
      prompt: "Vì sao các nhà máy xay xát bột mì hoặc xưởng gỗ phải lắp hệ thống hút bụi và cấm lửa tuyệt đối?",
      steps: [
        "Bụi bột mì/gỗ có diện tích bề mặt tiếp xúc cực lớn khi lơ lửng trong không khí.",
        "Nếu gặp tia lửa điện, phản ứng cháy xảy ra tức thời trong tích tắc gây tăng áp suất đột ngột (nổ bụi).",
      ],
      answer: "Để phòng tránh hiện tượng nổ bụi cực kỳ nguy hiểm.",
    },
    onlineExercises: [
      {
        id: "l10-c10-2-q1",
        question: "Hành động nào sau đây là NGUY HIỂM NHẤT khi bước vào phòng kín ngửi thấy mùi khí gas nồng nặc?",
        options: [
          "Mở toang cửa sổ và cửa chính",
          "Bật công tắc đèn điện để tìm chỗ rò rỉ",
          "Khóa ngay van bình gas",
          "Di chuyển ra khỏi phòng và gọi hỗ trợ",
        ],
        correctIndex: 1,
        explanation: "Bật công tắc điện tạo ra tia lửa điện nhỏ ở tiếp điểm, có thể kích nổ hỗn hợp khí gas – không khí ngay lập tức.",
      },
    ],
  },

  "l10-c11-1": {
    id: "l10-c11-1",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 11,
    chapterTitle: "Tổng ôn Học kì I Hóa 10",
    title: "Sơ đồ tư duy Chương 1 – 4",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C11_TongOn_HK1_Hoa10.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C11_TongOn_HK1_Hoa10.pdf",
    objectives: [
      "Tổng kết 4 trụ cột Học kì I: Cấu tạo nguyên tử → Bảng tuần hoàn → Liên kết hóa học → Phản ứng oxi hóa – khử.",
    ],
    theorySections: [
      {
        heading: "1. Chuỗi tư duy xuyên suốt Học kì I",
        bullets: [
          "Từ Z → viết cấu hình electron → suy ra Vị trí (Chu kì = số lớp e; Nhóm A = số e lớp ngoài cùng) → suy ra Tính chất (kim loại/phi kim, oxide, hydroxide).",
          "Từ độ âm điện → suy ra bản chất Liên kết (ion, cộng hóa trị, hydrogen).",
          "Từ sự thay đổi số oxi hóa → cân bằng thăng bằng electron & Bảo toàn e.",
        ],
      },
    ],
    workedExample: {
      prompt: "Nguyên tố X ở chu kì 3, nhóm VA. Viết cấu hình e, oxide cao nhất và hợp chất khí với H của X.",
      steps: [
        "Chu kì 3 (3 lớp e), nhóm VA (5e lớp ngoài cùng): 1s²2s²2p⁶3s²3p³ (Z = 15, Phosphorus).",
        "Oxide cao nhất: P₂O₅; Hợp chất khí với H: PH₃.",
      ],
      answer: "P (Z=15), P₂O₅, PH₃.",
    },
    onlineExercises: [
      {
        id: "l10-c11-1-q1",
        question: "Nguyên tử X có cấu hình 1s²2s²2p⁶3s²3p⁴. Vị trí của X trong bảng tuần hoàn là:",
        options: ["Chu kì 3, nhóm IVA", "Chu kì 3, nhóm VIA", "Chu kì 4, nhóm VIA", "Chu kì 3, nhóm VA"],
        correctIndex: 1,
        explanation: "Có 3 lớp electron (chu kì 3) và 2 + 4 = 6 electron hóa trị (nhóm VIA, Sulfur).",
      },
    ],
  },

  "l10-c11-2": {
    id: "l10-c11-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 11,
    chapterTitle: "Tổng ôn Học kì I Hóa 10",
    title: "Đề thi thử Học kì I chuẩn GDPT 2018",
    duration: "50 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C11_DeThiThu_HK1_Hoa10.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C11_DeThiThu_HK1_Hoa10.pdf",
    objectives: [
      "Luyện kỹ năng làm đề thi Học kì I chuẩn 4 phần (Trắc nghiệm, Đúng/Sai, Trả lời ngắn, Tự luận) trong 45 phút.",
    ],
    theorySections: [
      {
        heading: "1. Chiến thuật đạt 9+ bài thi Học kì I Hóa 10",
        bullets: [
          "Phần I (Trắc nghiệm 4 lựa chọn): xử lý gọn trong 15 phút, cẩn thận các bẫy về đồng vị và bán kính ion.",
          "Phần II (Đúng/Sai): kiểm tra từng ý nhỏ thật chắc vì sai 1 ý bị trừ nửa số điểm câu đó.",
          "Phần III & IV: trình bày rõ hệ phương trình tổng số hạt và 4 bước thăng bằng electron.",
        ],
      },
    ],
    workedExample: {
      prompt: "Cân bằng phản ứng: KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O và tính số mol Cl₂ tạo ra từ 0,2 mol KMnO₄.",
      steps: [
        "Mn⁺⁷ + 5e → Mn⁺² (nhân 2); 2Cl⁻¹ → Cl₂⁰ + 2e (nhân 5).",
        "2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O.",
        "n(Cl₂) = (5/2) × 0,2 = 0,5 mol.",
      ],
      answer: "0,5 mol Cl₂.",
    },
    onlineExercises: [
      {
        id: "l10-c11-2-q1",
        question: "Số electron tối đa có thể phân bố trên lớp M (n = 3) là:",
        options: ["8", "18", "32", "9"],
        correctIndex: 1,
        explanation: "Số electron tối đa của lớp n là 2n² = 2 × 3² = 18 electron.",
      },
    ],
  },

  "l10-c12-1": {
    id: "l10-c12-1",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 12,
    chapterTitle: "Tổng ôn Học kì II Hóa 10",
    title: "Sơ đồ tư duy Chương 5 – 7",
    duration: "45 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C12_TongOn_HK2_Hoa10.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C12_TongOn_HK2_Hoa10.pdf",
    objectives: [
      "Hệ thống hóa 3 chương trọng tâm Học kì II: Năng lượng hóa học (ΔrH°), Tốc độ phản ứng (Van't Hoff) và Nhóm Halogen.",
    ],
    theorySections: [
      {
        heading: "1. Checklist kiến thức chắc chắn ra thi Học kì II",
        bullets: [
          "Enthalpy: phân biệt ΔrH° < 0 (tỏa) vs ΔrH° > 0 (thu); thành thạo 2 công thức tính theo ΔfH° và Eb.",
          "Tốc độ phản ứng: v = k·C_A^a·C_B^b và v₂/v₁ = γ^((T₂-T₁)/10).",
          "Halogen: tính oxi hóa giảm F₂ > Cl₂ > Br₂ > I₂; tính khử ion tăng F⁻ < Cl⁻ < Br⁻ < I⁻; tính acid tăng HF < HCl < HBr < HI; màu kết tủa AgX.",
        ],
      },
    ],
    workedExample: {
      prompt: "Nhận biết 4 lọ mất nhãn đựng các dung dịch: NaF, NaCl, NaBr, NaI chỉ bằng 1 thuốc thử.",
      steps: [
        "Dùng dung dịch AgNO₃ nhỏ lần lượt vào 4 mẫu thử.",
        "Không kết tủa → NaF; Kết tủa trắng → NaCl; Kết tủa vàng nhạt → NaBr; Kết tủa vàng đậm → NaI.",
      ],
      answer: "Chỉ cần dùng dung dịch AgNO₃.",
    },
    onlineExercises: [
      {
        id: "l10-c12-1-q1",
        question: "Trong các đơn chất halogen ở điều kiện thường, chất tồn tại ở thể LỎNG màu nâu đỏ là:",
        options: ["F₂", "Cl₂", "Br₂", "I₂"],
        correctIndex: 2,
        explanation: "F₂ (khí lục nhạt), Cl₂ (khí vàng lục), Br₂ (lỏng nâu đỏ), I₂ (rắn tím đen).",
      },
    ],
  },

  "l10-c12-2": {
    id: "l10-c12-2",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 12,
    chapterTitle: "Tổng ôn Học kì II Hóa 10",
    title: "Đề thi thử Cuối năm Hóa 10",
    duration: "50 phút",
    meetLink: MEET_10,
    meetSchedule: SCHED_10,
    wordLink: WORD_URL,
    wordFileName: "C12_DeThiThu_CuoiNam_Hoa10.docx",
    pdfLink: PDF_URL,
    pdfFileName: "C12_DeThiThu_CuoiNam_Hoa10.pdf",
    objectives: [
      "Hoàn thành bài kiểm tra tổng hợp cuối năm Hóa học 10 để sẵn sàng bước lên Chặng Lớp 11.",
    ],
    theorySections: [
      {
        heading: "1. Tổng kết kỹ năng trọng yếu trước khi lên Lớp 11",
        bullets: [
          "Nắm chắc số oxi hóa, bảo toàn electron và bảng tuần hoàn sẽ giúp học rất nhàn phần Nitrogen, Sulfur ở Lớp 11.",
          "Hiểu vững liên kết hóa học và liên kết hydrogen là chìa khóa giải thích tính chất vật lí của Alcohol, Phenol, Carboxylic acid ở Lớp 11.",
        ],
      },
    ],
    workedExample: {
      prompt: "Cho 11,2 gam Fe tác dụng hoàn toàn với khí Cl₂ dư, tính khối lượng muối FeCl₃ thu được.",
      steps: [
        "n(Fe) = 11,2 / 56 = 0,2 mol.",
        "2Fe + 3Cl₂ → 2FeCl₃ ⇒ n(FeCl₃) = 0,2 mol.",
        "m(FeCl₃) = 0,2 × 162,5 = 32,5 gam.",
      ],
      answer: "32,5 gam FeCl₃.",
    },
    onlineExercises: [
      {
        id: "l10-c12-2-q1",
        question: "Chất nào sau đây làm mất màu nước bromine và có khả năng ăn mòn thủy tinh?",
        options: ["HCl", "HF (ăn mòn thủy tinh)", "NaCl", "H₂SO₄ loãng"],
        correctIndex: 1,
        explanation: "HF hòa tan SiO₂ trong thủy tinh theo phản ứng SiO₂ + 4HF → SiF₄↑ + 2H₂O.",
      },
    ],
  },
};
