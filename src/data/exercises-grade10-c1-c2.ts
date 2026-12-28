import type { LessonExerciseSet } from "@/lib/exercise-store";

export const EXERCISES_GRADE10_C1_C2: Record<string, LessonExerciseSet> = {
  "l10-c1-1": {
    lessonId: "l10-c1-1",
    title: "Bài tập Bài 1: Thành phần của nguyên tử",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c1b1-mcq-1",
        question: "Thành phần cấu tạo của hạt nhân nguyên tử gồm các loại hạt nào?",
        options: [
          "Proton và electron",
          "Proton và neutron",
          "Neutron và electron",
          "Proton, neutron và electron",
        ],
        correctIndex: 1,
        explanation:
          "Hạt nhân nằm ở tâm nguyên tử gồm proton (điện tích +1) và neutron (không mang điện). Electron nằm ở lớp vỏ.",
      },
      {
        id: "c1b1-mcq-2",
        question:
          "Trong nguyên tử, loại hạt nào có khối lượng nhỏ nhất (khoảng 0,00055 amu)?",
        options: ["Proton", "Neutron", "Electron", "Hạt nhân"],
        correctIndex: 2,
        explanation:
          "Khối lượng electron ≈ 9,109 × 10⁻³¹ kg (≈ 0,00055 amu), nhỏ hơn khoảng 1836 lần so với proton và neutron.",
      },
      {
        id: "c1b1-mcq-3",
        question:
          "Thí nghiệm bắn phá lá vàng mỏng bằng chùm hạt alpha của E. Rutherford (1911) đã chứng minh điều gì?",
        options: [
          "Nguyên tử là một khối cầu đặc, không chia nhỏ được.",
          "Nguyên tử có cấu tạo rỗng và có hạt nhân mang điện dương rất nhỏ ở tâm.",
          "Khối lượng nguyên tử tập trung hoàn toàn ở lớp vỏ electron.",
          "Tất cả các hạt nhân đều chỉ chứa hạt neutron.",
        ],
        correctIndex: 1,
        explanation:
          "Đa số hạt alpha xuyên thẳng chứng tỏ nguyên tử rỗng; một số ít bật ngược lại chứng tỏ có hạt nhân đặc, mang điện dương, kích thước rất nhỏ.",
      },
      {
        id: "c1b1-mcq-4",
        question:
          "Nguyên tử nguyên tố X có 13 proton và 14 neutron. Tổng số hạt cơ bản (p, n, e) trong nguyên tử X là:",
        options: ["27", "39", "40", "41"],
        correctIndex: 2,
        explanation:
          "Vì nguyên tử trung hòa điện nên e = p = 13 ⇒ S = p + n + e = 13 + 14 + 13 = 40 hạt.",
      },
      {
        id: "c1b1-mcq-5",
        question:
          "Đường kính của nguyên tử lớn hơn đường kính của hạt nhân khoảng bao nhiêu lần?",
        options: ["10² lần", "10⁴ lần", "10⁸ lần", "10¹⁰ lần"],
        correctIndex: 1,
        explanation:
          "Đường kính nguyên tử cỡ 10⁻¹⁰ m, đường kính hạt nhân cỡ 10⁻¹⁴ m ⇒ tỉ lệ ≈ 10⁴ lần (10 000 lần).",
      },
      {
        id: "c1b1-mcq-6",
        question:
          "Ion Cl⁻ (Z = 17) và ion Fe³⁺ (Z = 26) có số electron lần lượt là:",
        options: ["16 và 29", "18 và 23", "18 và 26", "17 và 23"],
        correctIndex: 1,
        explanation:
          "Cl nhận 1e tạo Cl⁻ ⇒ 17 + 1 = 18e. Fe nhường 3e tạo Fe³⁺ ⇒ 26 - 3 = 23e.",
      },
    ],
    trueFalse: [
      {
        id: "c1b1-tf-1",
        prompt:
          "Cho nguyên tử nguyên tố Sodium (Na) có 11 hạt proton và 12 hạt neutron. Xét các phát biểu sau:",
        statements: [
          {
            key: "a",
            text: "Số hạt electron ở lớp vỏ của nguyên tử Na là 11.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Tổng số hạt mang điện trong nguyên tử Na là 11.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Khối lượng của nguyên tử Na tập trung chủ yếu ở hạt nhân.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Tất cả mọi hạt nhân nguyên tử đều bắt buộc phải có hạt neutron.",
            isTrue: false,
          },
        ],
        explanation:
          "a) Đúng (e = p = 11); b) Sai (hạt mang điện = p + e = 22); c) Đúng (mₑ không đáng kể); d) Sai vì Hydrogen phổ biến (¹₁H) không có neutron.",
      },
      {
        id: "c1b1-tf-2",
        prompt:
          "Nguyên tử của nguyên tố X có tổng số hạt cơ bản (p, n, e) là 36, trong đó số hạt mang điện gấp đôi số hạt không mang điện. Xét các nhận định sau:",
        statements: [
          {
            key: "a",
            text: "Số hạt không mang điện (neutron) trong X là 12.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tố X là Magnesium (Z = 12).",
            isTrue: true,
          },
          {
            key: "c",
            text: "Ion X²⁺ có số electron nhiều hơn nguyên tử X là 2 electron.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Tỉ lệ N/Z của nguyên tử X bằng 1, nằm trong vùng bền vững.",
            isTrue: true,
          },
        ],
        explanation:
          "Hệ: 2Z + N = 36 và 2Z = 2N ⇒ Z = N = 12 (Mg). a) Đúng; b) Đúng; c) Sai vì ion X²⁺ mất 2e nên còn 10e (ít hơn X); d) Đúng (12/12 = 1).",
      },
    ],
    shortAnswer: [
      {
        id: "c1b1-sa-1",
        question:
          "Tổng số hạt cơ bản (p, n, e) trong nguyên tử nguyên tố Y là 52, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 16. Hãy tính số hạt proton của nguyên tử Y.",
        correctAnswer: "17",
        unit: "proton",
        explanation:
          "Hệ phương trình: 2Z + N = 52 và 2Z - N = 16 ⇒ 4Z = 68 ⇒ Z = 17 (Chlorine – Cl).",
      },
      {
        id: "c1b1-sa-2",
        question:
          "Một nguyên tử Oxygen có 8 proton và 8 neutron. Tổng số hạt cơ bản (p, n, e) trong nguyên tử Oxygen này là bao nhiêu?",
        correctAnswer: "24",
        unit: "hạt",
        explanation: "p = e = 8, n = 8 ⇒ Tổng số hạt = 8 + 8 + 8 = 24 hạt.",
      },
      {
        id: "c1b1-sa-3",
        question:
          "Nguyên tử Aluminium (Al) có tổng số hạt cơ bản là 40, trong đó số hạt không mang điện là 14. Số hạt proton trong nguyên tử Al là bao nhiêu?",
        correctAnswer: "13",
        unit: "proton",
        explanation: "2Z + 14 = 40 ⇒ 2Z = 26 ⇒ Z = 13 proton.",
      },
    ],
    essay: [
      {
        id: "c1b1-es-1",
        question:
          "Nguyên tử nguyên tố X có tổng số hạt cơ bản là 34. Số hạt mang điện nhiều hơn số hạt không mang điện là 10. Hãy trình bày chi tiết các bước tìm số hạt p, n, e của X và gọi tên nguyên tố X theo danh pháp IUPAC.",
        maxPoints: 2,
        rubric:
          "- Gọi ẩn và lập đúng hệ phương trình 2Z + N = 34 và 2Z - N = 10 (0,5đ)\n- Giải ra đúng Z = p = e = 11, N = 12 (1,0đ)\n- Kết luận đúng tên IUPAC là Sodium (Na) (0,5đ)",
      },
      {
        id: "c1b1-es-2",
        question:
          "Trình bày ngắn gọn thí nghiệm khám phá ra electron của Thomson và thí nghiệm bắn phá lá vàng mỏng của Rutherford. Vì sao nói khối lượng nguyên tử hầu như tập trung ở hạt nhân?",
        maxPoints: 1.5,
        rubric:
          "- Mô tả đúng thí nghiệm tia âm cực của Thomson → phát hiện electron (0,5đ)\n- Mô tả đúng thí nghiệm lá vàng mỏng của Rutherford → phát hiện hạt nhân (0,5đ)\n- So sánh mₑ ≈ 0,00055 amu ≪ mₚ ≈ mₙ ≈ 1 amu (0,5đ)",
      },
    ],
  },

  "l10-c1-2": {
    lessonId: "l10-c1-2",
    title: "Bài tập Bài 2: Nguyên tố hóa học và đồng vị",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c1b2-mcq-1",
        question:
          "Các nguyên tử thuộc cùng một nguyên tố hóa học luôn có cùng đặc điểm nào sau đây?",
        options: ["Số neutron", "Số khối", "Số proton", "Khối lượng nguyên tử"],
        correctIndex: 2,
        explanation:
          "Nguyên tố hóa học được đặc trưng bởi điện tích hạt nhân, tức là số hạt proton (Z).",
      },
      {
        id: "c1b2-mcq-2",
        question:
          "Nguyên tử Potassium (³⁹₁₉K) có số proton, neutron và electron lần lượt là:",
        options: ["19, 20, 19", "19, 39, 19", "20, 19, 20", "19, 20, 20"],
        correctIndex: 0,
        explanation: "Z = p = e = 19; N = A - Z = 39 - 19 = 20.",
      },
      {
        id: "c1b2-mcq-3",
        question: "Cặp kí hiệu nguyên tử nào sau đây là đồng vị của nhau?",
        options: [
          "¹⁴₆C và ¹⁴₇N",
          "⁴⁰₁₈Ar và ⁴⁰₁₉K",
          "¹⁶₈O và ¹⁸₈O",
          "²³₁₁Na và ²⁴₁₂Mg",
        ],
        correctIndex: 2,
        explanation:
          "¹⁶₈O và ¹⁸₈O có cùng số proton Z = 8 nhưng khác số neutron (8 và 10) ⇒ là đồng vị của nhau.",
      },
      {
        id: "c1b2-mcq-4",
        question:
          "Chlorine có hai đồng vị bền ³⁵Cl (75%) và ³⁷Cl (25%). Nguyên tử khối trung bình của Chlorine là:",
        options: ["35,25", "35,50", "36,00", "36,50"],
        correctIndex: 1,
        explanation: "Ā = (35 × 75 + 37 × 25) / 100 = 35,50.",
      },
      {
        id: "c1b2-mcq-5",
        question:
          "Trên phổ khối lượng (MS) của một nguyên tố, trục hoành (m/z) và chiều cao cột (pic phổ) lần lượt biểu thị:",
        options: [
          "Số proton và số neutron",
          "Số khối của đồng vị và tỉ lệ % số nguyên tử tương ứng",
          "Điện tích hạt nhân và khối lượng riêng",
          "Số lớp electron và bán kính nguyên tử",
        ],
        correctIndex: 1,
        explanation:
          "Trên giản đồ MS, giá trị m/z tương ứng số khối A của từng đồng vị, còn chiều cao mũi phổ cho biết hàm lượng % số nguyên tử của đồng vị đó.",
      },
      {
        id: "c1b2-mcq-6",
        question:
          "Phổ khối lượng của Magnesium (Mg) có 3 pic: ²⁴Mg (78,6%), ²⁵Mg (10,1%) và ²⁶Mg (11,3%). Nguyên tử khối trung bình của Mg là:",
        options: ["24,13", "24,33", "24,85", "25,00"],
        correctIndex: 1,
        explanation:
          "Ā = (24×78,6 + 25×10,1 + 26×11,3) / 100 = 2432,7 / 100 = 24,327 ≈ 24,33.",
      },
    ],
    trueFalse: [
      {
        id: "c1b2-tf-1",
        prompt:
          "Cho ba nguyên tử có kí hiệu lần lượt là: X (¹²₆X), Y (¹⁴₆Y), Z (¹⁴₇Z). Xét các nhận định sau:",
        statements: [
          {
            key: "a",
            text: "X và Y là hai đồng vị của cùng một nguyên tố Carbon.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Y và Z là hai đồng vị của nhau vì có cùng số khối là 14.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Số neutron trong nguyên tử Y là 8.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Nguyên tử Z và nguyên tử Y có cùng tính chất hóa học.",
            isTrue: false,
          },
        ],
        explanation:
          "a) Đúng (cùng Z = 6); b) Sai (Y có Z = 6, Z có Z = 7 là 2 nguyên tố khác nhau); c) Đúng (N = 14 - 6 = 8); d) Sai (khác nguyên tố nên tính chất hóa học khác nhau).",
      },
      {
        id: "c1b2-tf-2",
        prompt:
          "Phổ khối lượng (MS) của Copper (Cu) cho thấy có 2 đồng vị bền là ⁶³Cu (73%) và ⁶⁵Cu (27%). Xét các phát biểu sau:",
        statements: [
          {
            key: "a",
            text: "Hai đồng vị ⁶³Cu và ⁶⁵Cu có số neutron chênh lệch nhau 2 hạt.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tử khối trung bình của Cu là 63,54.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Trong tự nhiên, pic của ⁶⁵Cu trên phổ MS cao hơn pic của ⁶³Cu.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Hai đồng vị này nằm ở hai ô khác nhau trong bảng tuần hoàn.",
            isTrue: false,
          },
        ],
        explanation:
          "a) Đúng (65 - 63 = 2); b) Đúng (63×0,73 + 65×0,27 = 63,54); c) Sai (63Cu chiếm 73% nên pic cao hơn); d) Sai (cùng Z = 29 nên cùng 1 ô).",
      },
    ],
    shortAnswer: [
      {
        id: "c1b2-sa-1",
        question:
          "Phổ khối lượng của Neon (Ne) gồm 3 đồng vị: ²⁰Ne (90,9%), ²¹Ne (0,3%) và ²²Ne (8,8%). Tính nguyên tử khối trung bình của Ne (làm tròn đến hàng phần mười).",
        correctAnswer: "20,2",
        unit: "amu",
        explanation:
          "Ā = (20×90,9 + 21×0,3 + 22×8,8) / 100 = 2017,9 / 100 = 20,179 ≈ 20,2.",
      },
      {
        id: "c1b2-sa-2",
        question:
          "Bromine (Br) trong tự nhiên có 2 đồng vị bền là ⁷⁹Br và ⁸¹Br với nguyên tử khối trung bình là 79,91. Tính phần trăm số nguyên tử của đồng vị ⁷⁹Br.",
        correctAnswer: "54,5",
        unit: "%",
        explanation:
          "Gọi x là % của ⁷⁹Br: 79x + 81(100 - x) = 7991 ⇒ 2x = 109 ⇒ x = 54,5%.",
      },
      {
        id: "c1b2-sa-3",
        question:
          "Nguyên tử Potassium có kí hiệu ³⁹₁₉K. Hãy tính số hạt neutron trong hạt nhân nguyên tử này.",
        correctAnswer: "20",
        unit: "neutron",
        explanation: "N = A - Z = 39 - 19 = 20 hạt neutron.",
      },
    ],
    essay: [
      {
        id: "c1b2-es-1",
        question:
          "Trình bày khái niệm đồng vị và giải thích vì sao các đồng vị của cùng một nguyên tố hóa học có tính chất hóa học gần giống nhau nhưng tính chất vật lí khác nhau. Lấy ví dụ về 3 đồng vị của Hydrogen.",
        maxPoints: 1.5,
        rubric:
          "- Nêu đúng khái niệm đồng vị (cùng Z, khác N → khác A) (0,5đ)\n- Giải thích tính chất hóa học giống nhau (cùng e lớp vỏ) & vật lí khác nhau (khác khối lượng) (0,5đ)\n- Nêu đúng 3 đồng vị của H: ¹₁H, ²₁H, ³₁H (0,5đ)",
      },
      {
        id: "c1b2-es-2",
        question:
          "Trong tự nhiên, nguyên tố Silver (Ag) có 2 đồng vị bền là ¹⁰⁷Ag (51,8%) và ¹⁰⁹Ag (48,2%). Trình bày các bước tính nguyên tử khối trung bình của Ag.",
        maxPoints: 1.5,
        rubric:
          "- Viết đúng công thức Ā = (A₁·x₁ + A₂·x₂)/100 (0,5đ)\n- Thay số đúng: (107×51,8 + 109×48,2)/100 (0,5đ)\n- Tính ra kết quả đúng: 107,964 ≈ 107,96 amu (0,5đ)",
      },
    ],
  },

  "l10-c1-3": {
    lessonId: "l10-c1-3",
    title: "Bài tập Bài 3: Cấu trúc lớp vỏ electron",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c1b3-mcq-1",
        question: "Orbital nguyên tử (AO) s có hình dạng nào sau đây?",
        options: [
          "Hình số 8 nổi",
          "Hình cầu",
          "Hình lập phương",
          "Hình tam giác phẳng",
        ],
        correctIndex: 1,
        explanation:
          "Mọi AO s (1s, 2s, 3s...) đều có dạng hình cầu đối xứng quanh hạt nhân.",
      },
      {
        id: "c1b3-mcq-2",
        question:
          "Theo mô hình hiện đại của nguyên tử, orbital nguyên tử (AO) được định nghĩa là:",
        options: [
          "Đường tròn cố định mà electron chuyển động trên đó.",
          "Khu vực không gian quanh hạt nhân có xác suất tìm thấy electron lớn nhất (khoảng 90%).",
          "Vùng bên trong hạt nhân chứa proton và neutron.",
          "Khoảng cách từ hạt nhân đến lớp ngoài cùng.",
        ],
        correctIndex: 1,
        explanation:
          "Trong mô hình hiện đại, electron chuyển động rất nhanh không theo quỹ đạo xác định; AO là vùng không gian xác suất tìm thấy e ≈ 90%.",
      },
      {
        id: "c1b3-mcq-3",
        question:
          "Theo nguyên lí Pauli, mỗi orbital nguyên tử (AO) chứa tối đa bao nhiêu electron?",
        options: ["1 electron", "2 electron", "6 electron", "8 electron"],
        correctIndex: 1,
        explanation:
          "Mỗi AO chứa tối đa 2 electron có chiều tự quay (spin) ngược nhau (↑↓).",
      },
      {
        id: "c1b3-mcq-4",
        question: "Lớp electron L (n = 2) có số electron tối đa là:",
        options: ["2", "8", "18", "32"],
        correctIndex: 1,
        explanation: "Số electron tối đa của lớp n = 2 là 2n² = 2 × 2² = 8.",
      },
      {
        id: "c1b3-mcq-5",
        question: "Phân lớp 3d có số orbital (AO) và số electron tối đa lần lượt là:",
        options: [
          "3 AO, 6 electron",
          "5 AO, 10 electron",
          "7 AO, 14 electron",
          "5 AO, 5 electron",
        ],
        correctIndex: 1,
        explanation: "Phân lớp d luôn có 5 AO ⇒ tối đa 5 × 2 = 10 electron.",
      },
      {
        id: "c1b3-mcq-6",
        question:
          "Số electron tối đa trên 4 phân lớp s, p, d, f lần lượt là:",
        options: [
          "1, 3, 5, 7",
          "2, 6, 10, 14",
          "2, 8, 18, 32",
          "2, 4, 6, 8",
        ],
        correctIndex: 1,
        explanation: "s (1 AO → 2e), p (3 AO → 6e), d (5 AO → 10e), f (7 AO → 14e).",
      },
    ],
    trueFalse: [
      {
        id: "c1b3-tf-1",
        prompt:
          "So sánh mô hình Rutherford – Bohr và mô hình hiện đại về sự chuyển động của electron trong nguyên tử:",
        statements: [
          {
            key: "a",
            text: "Theo Rutherford – Bohr, electron chuyển động theo những quỹ đạo tròn hoặc bầu dục xác định.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Theo mô hình hiện đại, electron chuyển động rất nhanh và cũng đi theo một đường tròn cố định.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Phân lớp p gồm 3 orbital px, py, pz định hướng theo 3 trục vuông góc nhau.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Lớp K (n = 1) chỉ có duy nhất 1 phân lớp là 1s và chứa tối đa 2 electron.",
            isTrue: true,
          },
        ],
        explanation:
          "a) Đúng; b) Sai (mô hình hiện đại: không theo quỹ đạo xác định); c) Đúng; d) Đúng (n=1 ⇒ 1 phân lớp 1s, 1 AO, 2e).",
      },
      {
        id: "c1b3-tf-2",
        prompt:
          "Xét phân lớp 3d đang chứa 7 electron được phân bố vào 5 ô orbital theo nguyên lí Pauli và quy tắc Hund:",
        statements: [
          {
            key: "a",
            text: "Phân lớp 3d gồm có 5 ô orbital.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Sau khi điền 7 electron, phân lớp 3d có 2 ô chứa electron ghép đôi.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Số electron độc thân của phân lớp 3d⁷ là 1 electron.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Hai electron trong cùng một ô orbital có chiều tự quay (spin) ngược nhau.",
            isTrue: true,
          },
        ],
        explanation:
          "Điền 5e đầu vào 5 ô (↑ ↑ ↑ ↑ ↑), 2e tiếp theo ghép đôi vào 2 ô đầu ⇒ [↑↓][↑↓][↑][↑][↑]: có 2 AO ghép đôi và 3 electron độc thân (c sai).",
      },
    ],
    shortAnswer: [
      {
        id: "c1b3-sa-1",
        question:
          "Lớp electron thứ 3 (lớp M) có thể chứa tối đa bao nhiêu electron?",
        correctAnswer: "18",
        unit: "electron",
        explanation: "Áp dụng công thức 2n² với n = 3 ⇒ 2 × 3² = 18 electron.",
      },
      {
        id: "c1b3-sa-2",
        question:
          "Lớp electron thứ 4 (lớp N) có tổng cộng bao nhiêu orbital nguyên tử (AO)?",
        correctAnswer: "16",
        unit: "AO",
        explanation: "Áp dụng công thức n² với n = 4 ⇒ 4² = 16 AO (1s + 3p + 5d + 7f).",
      },
      {
        id: "c1b3-sa-3",
        question:
          "Khi điền 4 electron vào phân lớp 3p theo quy tắc Hund, có bao nhiêu electron độc thân?",
        correctAnswer: "2",
        unit: "electron",
        explanation:
          "Phân lớp 3p có 3 AO ⇒ [↑↓] [↑] [↑] ⇒ có 2 electron độc thân.",
      },
    ],
    essay: [
      {
        id: "c1b3-es-1",
        question:
          "Lập bảng trình bày tên lớp, số phân lớp, tên các phân lớp, tổng số AO và số electron tối đa cho 4 lớp electron đầu tiên (K, L, M, N).",
        maxPoints: 2,
        rubric:
          "- Ghi đúng tên lớp K(1), L(2), M(3), N(4) và số phân lớp tương ứng (0,5đ)\n- Kể đúng tên các phân lớp 1s; 2s,2p; 3s,3p,3d; 4s,4p,4d,4f (0,5đ)\n- Tính đúng số AO (1, 4, 9, 16) (0,5đ)\n- Tính đúng số e tối đa (2, 8, 18, 32) (0,5đ)",
      },
      {
        id: "c1b3-es-2",
        question:
          "Phát biểu nguyên lí Pauli và quy tắc Hund. Minh họa cách điền 3 electron vào phân lớp 2p bằng ô orbital.",
        maxPoints: 1.5,
        rubric:
          "- Phát biểu đúng nguyên lí Pauli (0,5đ)\n- Phát biểu đúng quy tắc Hund (0,5đ)\n- Vẽ đúng [↑] [↑] [↑] (mỗi ô 1e cùng chiều spin) (0,5đ)",
      },
    ],
  },

  "l10-c1-4": {
    lessonId: "l10-c1-4",
    title: "Bài tập Bài 4: Cách viết cấu hình electron",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c1b4-mcq-1",
        question:
          "Thứ tự sắp xếp các phân lớp theo chiều TĂNG dần mức năng lượng nào sau đây là đúng?",
        options: [
          "1s 2s 2p 3s 3p 3d 4s",
          "1s 2s 2p 3s 3p 4s 3d",
          "1s 2s 3s 2p 3p 4s 3d",
          "1s 2s 2p 3p 3s 4s 3d",
        ],
        correctIndex: 1,
        explanation:
          "Theo nguyên lí vững bền, phân lớp 4s có mức năng lượng thấp hơn 3d nên được điền trước: 1s < 2s < 2p < 3s < 3p < 4s < 3d.",
      },
      {
        id: "c1b4-mcq-2",
        question:
          "Cấu hình electron của nguyên tử Chlorine (Z = 17) ở trạng thái cơ bản là:",
        options: [
          "1s² 2s² 2p⁶ 3s² 3p⁵",
          "1s² 2s² 2p⁶ 3s² 3p⁶",
          "1s² 2s² 2p⁶ 3s¹ 3p⁶",
          "1s² 2s² 2p⁵ 3s² 3p⁶",
        ],
        correctIndex: 0,
        explanation:
          "Tổng số e = 2 + 2 + 6 + 2 + 5 = 17. Lớp ngoài cùng có 7e nên Cl là phi kim.",
      },
      {
        id: "c1b4-mcq-3",
        question:
          "Cấu hình electron thu gọn đúng ở trạng thái cơ bản của nguyên tử Copper (Cu, Z = 29) là:",
        options: ["[Ar]3d⁹4s²", "[Ar]3d¹⁰4s¹", "[Ar]3d⁸4s³", "[Ar]4s²3d⁹"],
        correctIndex: 1,
        explanation:
          "Cu có cấu hình đặc biệt bão hòa 3d¹⁰ bền vững: [Ar]3d¹⁰4s¹.",
      },
      {
        id: "c1b4-mcq-4",
        question:
          "Cấu hình electron thu gọn đúng của nguyên tử Chromium (Cr, Z = 24) là:",
        options: ["[Ar]3d⁴4s²", "[Ar]3d⁵4s¹", "[Ar]3d⁶", "[Ar]4s²3d⁴"],
        correctIndex: 1,
        explanation:
          "Cr chuyển 1e từ 4s sang 3d để đạt phân lớp bán bão hòa 3d⁵ bền vững: [Ar]3d⁵4s¹.",
      },
      {
        id: "c1b4-mcq-5",
        question:
          "Nguyên tử X có cấu hình electron 1s² 2s² 2p⁶ 3s² 3p¹. X thuộc loại nguyên tố nào?",
        options: [
          "Kim loại (Aluminium)",
          "Phi kim",
          "Khí hiếm",
          "Kim loại chuyển tiếp",
        ],
        correctIndex: 0,
        explanation:
          "Z = 13 (Aluminium), có 3e lớp ngoài cùng (3s²3p¹) nên là kim loại.",
      },
      {
        id: "c1b4-mcq-6",
        question:
          "Ion X²⁻ có cấu hình electron 1s² 2s² 2p⁶. Nguyên tử X (trung hòa điện) là:",
        options: [
          "Fluorine (Z = 9)",
          "Oxygen (Z = 8)",
          "Neon (Z = 10)",
          "Magnesium (Z = 12)",
        ],
        correctIndex: 1,
        explanation:
          "X²⁻ nhận thêm 2e đạt 10e ⇒ nguyên tử X có 10 - 2 = 8 electron ⇒ Z = 8 (Oxygen).",
      },
    ],
    trueFalse: [
      {
        id: "c1b4-tf-1",
        prompt:
          "Cho nguyên tử Iron (Fe) có số hiệu nguyên tử Z = 26. Xét các phát biểu sau:",
        statements: [
          {
            key: "a",
            text: "Cấu hình electron thu gọn của nguyên tử Fe là [Ar]3d⁶4s².",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tử Fe có 6 electron ở lớp ngoài cùng.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Ở trạng thái cơ bản, nguyên tử Fe có 4 electron độc thân.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Cấu hình electron của ion Fe²⁺ là [Ar]3d⁶.",
            isTrue: true,
          },
        ],
        explanation:
          "a) Đúng; b) Sai (lớp ngoài cùng là lớp thứ 4 chỉ có 4s² = 2e); c) Đúng (3d⁶ có [↑↓][↑][↑][↑][↑]); d) Đúng (mất 2e ở lớp ngoài cùng 4s² trước).",
      },
      {
        id: "c1b4-tf-2",
        prompt:
          "Cho nguyên tử Copper (Cu, Z = 29). Xét các nhận định về cấu hình electron của Cu:",
        statements: [
          {
            key: "a",
            text: "Cu đạt trạng thái bão hòa phân lớp 3d¹⁰ bền vững.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tử Cu có 1 electron độc thân ở trạng thái cơ bản.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Lớp M (n = 3) của nguyên tử Cu chứa đủ 18 electron.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Cu là một phi kim vì có 1 electron ở lớp ngoài cùng.",
            isTrue: false,
          },
        ],
        explanation:
          "Cu: 1s²2s²2p⁶3s²3p⁶3d¹⁰4s¹. a, b, c) Đúng (3d¹⁰ bão hòa, 4s¹ độc thân, 2+6+10 = 18e ở lớp M); d) Sai (Cu là kim loại chuyển tiếp).",
      },
    ],
    shortAnswer: [
      {
        id: "c1b4-sa-1",
        question:
          "Ở trạng thái cơ bản, nguyên tử Chromium (Cr, Z = 24) có bao nhiêu electron độc thân?",
        correctAnswer: "6",
        unit: "electron",
        explanation:
          "Cr: [Ar]3d⁵4s¹ gồm 5 electron độc thân ở phân lớp 3d và 1 electron độc thân ở 4s ⇒ tổng 6 electron độc thân.",
      },
      {
        id: "c1b4-sa-2",
        question:
          "Nguyên tử Chlorine (Z = 17) có bao nhiêu electron ở lớp ngoài cùng?",
        correctAnswer: "7",
        unit: "electron",
        explanation: "Cl: 1s²2s²2p⁶3s²3p⁵ ⇒ lớp thứ 3 có 2 + 5 = 7 electron.",
      },
      {
        id: "c1b4-sa-3",
        question:
          "Nguyên tử X có phân lớp electron mức năng lượng cao nhất là 3p³. Số hiệu nguyên tử (Z) của X là bao nhiêu?",
        correctAnswer: "15",
        unit: "Z",
        explanation:
          "Cấu hình đầy đủ: 1s²2s²2p⁶3s²3p³ ⇒ tổng số e = 2 + 2 + 6 + 2 + 3 = 15 (Phosphorus – P).",
      },
    ],
    essay: [
      {
        id: "c1b4-es-1",
        question:
          "Viết cấu hình electron đầy đủ, cấu hình thu gọn theo khí hiếm, vẽ ô orbital cho phân lớp cuối cùng và dự đoán tính chất hóa học (kim loại/phi kim/khí hiếm) của Sodium (Z = 11), Phosphorus (Z = 15) và Argon (Z = 18).",
        maxPoints: 2,
        rubric:
          "- Na (Z=11): [Ne]3s¹, [↑], kim loại (0,65đ)\n- P (Z=15): [Ne]3s²3p³, [↑][↑][↑], phi kim (0,7đ)\n- Ar (Z=18): [Ne]3s²3p⁶, đủ 3 ô ghép đôi, khí hiếm (0,65đ)",
      },
      {
        id: "c1b4-es-2",
        question:
          "Giải thích vì sao khi viết cấu hình electron của Cr (Z = 24) và Cu (Z = 29) lại có sự dịch chuyển 1 electron từ phân lớp 4s sang phân lớp 3d.",
        maxPoints: 1.5,
        rubric:
          "- Nêu đúng cấu hình thực tế của Cr ([Ar]3d⁵4s¹) và Cu ([Ar]3d¹⁰4s¹) (0,75đ)\n- Giải thích đạt trạng thái bán bão hòa (3d⁵) và bão hòa (3d¹⁰) bền vững hơn về mặt năng lượng (0,75đ)",
      },
    ],
  },

  "l10-c1-5": {
    lessonId: "l10-c1-5",
    title: "Bài tập Bài 5: Ôn tập và Đề kiểm tra Chương 1",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c1b5-mcq-1",
        question:
          "Hạt nhân nguyên tử nguyên tố X có 17 proton và 18 neutron. Kí hiệu nguyên tử X là:",
        options: ["¹⁷₃₅Cl", "³⁵₁₇Cl", "³⁵₁₈Ar", "¹⁸₁₇Cl"],
        correctIndex: 1,
        explanation: "Z = 17, A = 17 + 18 = 35 ⇒ kí hiệu ³⁵₁₇Cl.",
      },
      {
        id: "c1b5-mcq-2",
        question:
          "Cấu hình electron nào sau đây là của nguyên tử khí hiếm?",
        options: [
          "1s² 2s² 2p⁶ 3s²",
          "1s² 2s² 2p⁶",
          "1s² 2s² 2p⁴",
          "1s² 2s² 2p⁶ 3s² 3p⁵",
        ],
        correctIndex: 1,
        explanation:
          "1s²2s²2p⁶ (Neon, Z = 10) có 8 electron ở lớp ngoài cùng nên là khí hiếm.",
      },
      {
        id: "c1b5-mcq-3",
        question:
          "Nguyên tử nào sau đây có 3 electron độc thân ở trạng thái cơ bản?",
        options: ["C (Z = 6)", "N (Z = 7)", "O (Z = 8)", "F (Z = 9)"],
        correctIndex: 1,
        explanation:
          "N (Z = 7): 1s²2s²2p³ có 3 electron phân bố đều vào 3 AO 2p ⇒ 3 electron độc thân.",
      },
      {
        id: "c1b5-mcq-4",
        question:
          "Số AO tối đa trong lớp electron thứ 3 (lớp M) là:",
        options: ["3", "6", "9", "18"],
        correctIndex: 2,
        explanation: "Số AO của lớp n là n² ⇒ 3² = 9 AO.",
      },
      {
        id: "c1b5-mcq-5",
        question:
          "Phát biểu nào sau đây đúng khi nói về hai đồng vị ³⁵₁₇Cl và ³⁷₁₇Cl?",
        options: [
          "Có cùng số neutron nhưng khác số proton.",
          "Có cùng số proton nên tính chất hóa học gần giống nhau.",
          "Nằm ở hai ô khác nhau trong bảng tuần hoàn.",
          "Có khối lượng nguyên tử bằng nhau.",
        ],
        correctIndex: 1,
        explanation:
          "Đồng vị cùng Z nên tính chất hóa học gần giống nhau và nằm cùng một ô trong BTH.",
      },
      {
        id: "c1b5-mcq-6",
        question:
          "Cấu hình electron đúng ở trạng thái cơ bản của Copper (Cu, Z = 29) là:",
        options: ["[Ar]3d⁹4s²", "[Ar]3d¹⁰4s¹", "[Ar]3d⁸4s²4p¹", "[Ar]4s²3d⁹"],
        correctIndex: 1,
        explanation:
          "Cu đạt trạng thái bão hòa 3d¹⁰4s¹ bền vững hơn so với 3d⁹4s².",
      },
    ],
    trueFalse: [
      {
        id: "c1b5-tf-1",
        prompt:
          "Cho nguyên tử nguyên tố X có cấu hình electron thu gọn là [Ne]3s²3p⁴. Xét các nhận định sau:",
        statements: [
          {
            key: "a",
            text: "Số hiệu nguyên tử của X là 16 (nguyên tố Sulfur).",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tử X có 3 lớp electron và 6 electron lớp ngoài cùng.",
            isTrue: true,
          },
          {
            key: "c",
            text: "X là một kim loại điển hình.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Ở trạng thái cơ bản, nguyên tử X có 2 electron độc thân.",
            isTrue: true,
          },
        ],
        explanation:
          "Z = 10 + 2 + 4 = 16 (Sulfur). Có 6e lớp ngoài cùng ⇒ là phi kim (c sai). Phân lớp 3p⁴: [↑↓][↑][↑] ⇒ 2e độc thân.",
      },
      {
        id: "c1b5-tf-2",
        prompt:
          "Trong tự nhiên, Carbon có hai đồng vị bền là ¹²₆C (98,9%) và ¹³₆C (1,1%). Xét các phát biểu sau:",
        statements: [
          {
            key: "a",
            text: "Hai đồng vị có cùng số proton là 6 và số neutron lần lượt là 6 và 7.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tử khối trung bình của Carbon xấp xỉ 12,011 amu.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Ion hoặc nguyên tử ¹³₆C có số electron khác ¹²₆C.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Trên phổ khối lượng (MS) của Carbon, pic m/z = 12 cao gấp gần 90 lần pic m/z = 13.",
            isTrue: true,
          },
        ],
        explanation:
          "a) Đúng; b) Đúng (12×0,989 + 13×0,011 = 12,011); c) Sai (cùng Z = 6 nên đều có 6e); d) Đúng (98,9 / 1,1 ≈ 89,9).",
      },
    ],
    shortAnswer: [
      {
        id: "c1b5-sa-1",
        question:
          "Tổng số hạt cơ bản (p, n, e) trong ion M⁺ là 33, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 9. Hãy xác định số hiệu nguyên tử Z của nguyên tố M.",
        correctAnswer: "11",
        unit: "Z",
        explanation:
          "Trong M⁺ có Z proton, (Z - 1) electron, N neutron ⇒ (2Z - 1) + N = 33 và (2Z - 1) - N = 9 ⇒ 4Z - 2 = 42 ⇒ Z = 11 (Sodium – Na).",
      },
      {
        id: "c1b5-sa-2",
        question:
          "Nguyên tố Boron (B) có 2 đồng vị bền là ¹⁰B (20%) và ¹¹B (80%). Tính nguyên tử khối trung bình của Boron.",
        correctAnswer: "10,8",
        unit: "amu",
        explanation: "Ā = (10 × 20 + 11 × 80) / 100 = 1080 / 100 = 10,8.",
      },
      {
        id: "c1b5-sa-3",
        question:
          "Tính tổng số electron độc thân ở trạng thái cơ bản của hai nguyên tử Nitrogen (Z = 7) và Oxygen (Z = 8).",
        correctAnswer: "5",
        unit: "electron",
        explanation:
          "N (2p³) có 3e độc thân; O (2p⁴) có 2e độc thân ⇒ tổng cộng 3 + 2 = 5 electron độc thân.",
      },
    ],
    essay: [
      {
        id: "c1b5-es-1",
        question:
          "Tổng số hạt cơ bản trong nguyên tử nguyên tố R là 48, trong đó số hạt mang điện gấp đôi số hạt không mang điện. Xác định Z, N, số khối A, viết cấu hình electron và cho biết R là kim loại, phi kim hay khí hiếm.",
        maxPoints: 2,
        rubric:
          "- Lập hệ 2Z + N = 48 và 2Z = 2N ⇒ Z = N = 16 (Sulfur), A = 32 (1,0đ)\n- Viết đúng cấu hình 1s²2s²2p⁶3s²3p⁴ ([Ne]3s²3p⁴) (0,5đ)\n- Kết luận đúng phi kim (có 6e lớp ngoài cùng) (0,5đ)",
      },
      {
        id: "c1b5-es-2",
        question:
          "Một nguyên tố Y có 2 đồng vị bền là ³⁵Y và ³⁷Y có nguyên tử khối trung bình là 35,48. Xác định % số nguyên tử mỗi đồng vị và cho biết nếu viết cấu hình electron của Y (biết Y có Z = 17) thì Y có bao nhiêu electron độc thân?",
        maxPoints: 2,
        rubric:
          "- Giải phương trình 35x + 37(100 - x) = 3548 ⇒ ³⁵Y chiếm 76%, ³⁷Y chiếm 24% (1,0đ)\n- Viết cấu hình Y (Z=17): [Ne]3s²3p⁵ (0,5đ)\n- Xác định đúng 1 electron độc thân (0,5đ)",
      },
    ],
  },

  "l10-c2-1": {
    lessonId: "l10-c2-1",
    title: "Bài tập Chương 2 – Bài 1: Cấu tạo BTH & Quy luật biến đổi",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c2b1-mcq-1",
        question:
          "Trong một chu kì, đi từ trái sang phải theo chiều tăng điện tích hạt nhân, đại lượng nào sau đây GIẢM dần?",
        options: [
          "Độ âm điện",
          "Tính phi kim",
          "Bán kính nguyên tử",
          "Số electron lớp ngoài cùng",
        ],
        correctIndex: 2,
        explanation:
          "Cùng số lớp e nhưng Z tăng làm lực hút hạt nhân với lớp vỏ mạnh hơn ⇒ bán kính nguyên tử giảm dần.",
      },
      {
        id: "c2b1-mcq-2",
        question:
          "Nguyên tố nào có độ âm điện lớn nhất trong bảng tuần hoàn (theo thang Pauling)?",
        options: ["Oxygen (O)", "Chlorine (Cl)", "Fluorine (F)", "Nitrogen (N)"],
        correctIndex: 2,
        explanation:
          "Fluorine (F) có độ âm điện lớn nhất χ = 3,98.",
      },
      {
        id: "c2b1-mcq-3",
        question:
          "Nguyên tố X có cấu hình electron 1s² 2s² 2p⁶ 3s² 3p⁴. Vị trí của X trong bảng tuần hoàn là:",
        options: [
          "Ô 16, chu kì 3, nhóm IVA",
          "Ô 16, chu kì 3, nhóm VIA",
          "Ô 16, chu kì 4, nhóm VIA",
          "Ô 14, chu kì 3, nhóm VIA",
        ],
        correctIndex: 1,
        explanation:
          "Z = 16 (ô 16), 3 lớp e (chu kì 3), nguyên tố p có 6e lớp ngoài cùng (nhóm VIA).",
      },
      {
        id: "c2b1-mcq-4",
        question:
          "Dãy nguyên tố nhóm IA được xếp theo chiều TĂNG dần tính kim loại là:",
        options: ["K, Na, Li", "Li, Na, K", "Na, Li, K", "K, Li, Na"],
        correctIndex: 1,
        explanation:
          "Từ trên xuống dưới trong nhóm IA (Li → Na → K), bán kính tăng, dễ nhường e hơn ⇒ tính kim loại tăng dần.",
      },
      {
        id: "c2b1-mcq-5",
        question:
          "Các nguyên tố hóa học xếp ở nhóm B trong bảng tuần hoàn thuộc loại nguyên tố nào?",
        options: [
          "Nguyên tố s và p",
          "Nguyên tố p và d",
          "Nguyên tố d và f",
          "Chỉ gồm nguyên tố s",
        ],
        correctIndex: 2,
        explanation:
          "Nhóm A gồm các nguyên tố s và p; nhóm B gồm các kim loại chuyển tiếp khối d và f.",
      },
      {
        id: "c2b1-mcq-6",
        question:
          "Trong các hydroxide sau: NaOH, Mg(OH)₂, Al(OH)₃, chất có tính base mạnh nhất là:",
        options: ["Al(OH)₃", "Mg(OH)₂", "NaOH", "Cả ba bằng nhau"],
        correctIndex: 2,
        explanation:
          "Trong chu kì 3 từ trái sang phải, tính kim loại giảm (Na > Mg > Al) nên tính base giảm: NaOH > Mg(OH)₂ > Al(OH)₃.",
      },
    ],
    trueFalse: [
      {
        id: "c2b1-tf-1",
        prompt:
          "Cho 4 nguyên tố thuộc cùng chu kì 3: Na (Z = 11), Mg (Z = 12), P (Z = 15), Cl (Z = 17). Xét các nhận định sau:",
        statements: [
          {
            key: "a",
            text: "Cả 4 nguyên tử đều có 3 lớp electron.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Bán kính nguyên tử tăng dần theo thứ tự: Na < Mg < P < Cl.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Độ âm điện tăng dần theo thứ tự: Na < Mg < P < Cl.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Trong 4 nguyên tố, Cl có tính phi kim mạnh nhất và Na có tính kim loại mạnh nhất.",
            isTrue: true,
          },
        ],
        explanation:
          "Trong chu kì từ trái sang phải: r giảm (Na > Mg > P > Cl nên b sai), độ âm điện và tính phi kim tăng dần.",
      },
      {
        id: "c2b1-tf-2",
        prompt:
          "Xét ba nguyên tố thuộc nhóm IA: Li (Z = 3), Na (Z = 11), K (Z = 19):",
        statements: [
          {
            key: "a",
            text: "Ba nguyên tố này đều có 1 electron ở lớp ngoài cùng.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Bán kính nguyên tử của K nhỏ nhất trong ba nguyên tố.",
            isTrue: false,
          },
          {
            key: "c",
            text: "Độ âm điện giảm dần theo chiều: Li > Na > K.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Tính kim loại tăng dần theo chiều: Li < Na < K.",
            isTrue: true,
          },
        ],
        explanation:
          "Trong nhóm IA đi từ trên xuống dưới, số lớp e tăng ⇒ bán kính tăng (K lớn nhất nên b sai), độ âm điện giảm, tính kim loại tăng.",
      },
    ],
    shortAnswer: [
      {
        id: "c2b1-sa-1",
        question:
          "Nguyên tố X có cấu hình electron 1s² 2s² 2p⁶ 3s² 3p⁵. X nằm ở ô nguyên tố thứ bao nhiêu trong bảng tuần hoàn?",
        correctAnswer: "17",
        unit: "ô",
        explanation: "Số thứ tự ô = Z = tổng số electron = 17 (Chlorine).",
      },
      {
        id: "c2b1-sa-2",
        question:
          "Nguyên tố Y nằm ở chu kì 3, nhóm IIA. Hãy tính số hiệu nguyên tử (Z) của nguyên tố Y.",
        correctAnswer: "12",
        unit: "Z",
        explanation: "Chu kì 3, nhóm IIA ⇒ 1s²2s²2p⁶3s² ⇒ Z = 12 (Magnesium).",
      },
      {
        id: "c2b1-sa-3",
        question:
          "Nguyên tố Calcium (Z = 20) thuộc chu kì thứ mấy trong bảng tuần hoàn?",
        correctAnswer: "4",
        unit: "chu kì",
        explanation: "Ca: [Ar]4s² có 4 lớp electron ⇒ thuộc chu kì 4.",
      },
    ],
    essay: [
      {
        id: "c2b1-es-1",
        question:
          "Nêu 3 nguyên tắc sắp xếp các nguyên tố trong bảng tuần hoàn hiện đại và giải thích vì sao trong cùng một chu kì từ trái sang phải, bán kính nguyên tử lại giảm dần.",
        maxPoints: 2,
        rubric:
          "- Nêu đủ 3 nguyên tắc sắp xếp (theo chiều tăng Z, cùng số lớp e → cùng chu kì, cùng số e hóa trị → cùng nhóm) (1,0đ)\n- Giải thích đúng: cùng số lớp e nhưng Z tăng dần → lực hút hạt nhân với lớp vỏ tăng → bán kính giảm (1,0đ)",
      },
      {
        id: "c2b1-es-2",
        question:
          "Sắp xếp các nguyên tố C (Z = 6), N (Z = 7), O (Z = 8), F (Z = 9) theo chiều tăng dần độ âm điện và giảm dần bán kính nguyên tử. Giải thích ngắn gọn.",
        maxPoints: 1.5,
        rubric:
          "- Xác định cả 4 nguyên tố thuộc chu kì 2 (0,5đ)\n- Độ âm điện tăng: C < N < O < F (0,5đ)\n- Bán kính giảm: C > N > O > F (0,5đ)",
      },
    ],
  },

  "l10-c2-2": {
    lessonId: "l10-c2-2",
    title: "Bài tập Chương 2 – Bài 2: Nhóm IA, IIA, VIIA, VIIIA chuẩn IUPAC",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c2b2-mcq-1",
        question:
          "Tên gọi chuẩn IUPAC của nguyên tố K (Z = 19) theo chương trình GDPT 2018 là:",
        options: ["Kali", "Potassium", "Kalium", "Phosphorus"],
        correctIndex: 1,
        explanation: "Theo IUPAC: K là Potassium, Na là Sodium, P là Phosphorus.",
      },
      {
        id: "c2b2-mcq-2",
        question:
          "Nguyên tố nào sau đây KHÔNG thuộc nhóm kim loại kiềm (IA)?",
        options: ["Lithium", "Sodium", "Magnesium", "Potassium"],
        correctIndex: 2,
        explanation: "Magnesium (Mg, 3s²) thuộc nhóm IIA (kim loại kiềm thổ).",
      },
      {
        id: "c2b2-mcq-3",
        question:
          "Dãy nguyên tố nào sau đây chỉ gồm các Halogen (nhóm VIIA)?",
        options: [
          "Fluorine, Chlorine, Bromine, Iodine",
          "Oxygen, Sulfur, Selenium",
          "Helium, Neon, Argon",
          "Sodium, Potassium, Calcium",
        ],
        correctIndex: 0,
        explanation: "F, Cl, Br, I là các nguyên tố Halogen tiêu biểu thuộc nhóm VIIA.",
      },
      {
        id: "c2b2-mcq-4",
        question:
          "Nhóm nguyên tố nào có lớp vỏ bão hòa và hầu như trơ về mặt hóa học ở điều kiện thường?",
        options: ["Nhóm IA", "Nhóm IIA", "Nhóm VIIA", "Nhóm VIIIA (Khí hiếm)"],
        correctIndex: 3,
        explanation:
          "Khí hiếm (He, Ne, Ar, Kr, Xe) có 8e lớp ngoài cùng (riêng He có 2e) nên rất bền vững.",
      },
      {
        id: "c2b2-mcq-5",
        question:
          "Trong các đơn chất Halogen sau, chất có tính oxi hóa MẠNH nhất là:",
        options: ["I₂", "Br₂", "Cl₂", "F₂"],
        correctIndex: 3,
        explanation:
          "Trong nhóm VIIA từ trên xuống dưới, tính oxi hóa giảm dần: F₂ > Cl₂ > Br₂ > I₂.",
      },
      {
        id: "c2b2-mcq-6",
        question:
          "Khi cho mẩu Sodium (Na) vào nước có pha vài giọt phenolphthalein, hiện tượng xảy ra là:",
        options: [
          "Na chìm xuống đáy và không phản ứng.",
          "Na tan nhanh, sủi bọt khí H₂ và dung dịch hóa hồng.",
          "Xuất hiện kết tủa trắng và không có khí.",
          "Dung dịch chuyển sang màu xanh lam.",
        ],
        correctIndex: 1,
        explanation:
          "2Na + 2H₂O → 2NaOH + H₂↑. Khí H₂ thoát ra và dung dịch kiềm NaOH làm phenolphthalein chuyển màu hồng.",
      },
    ],
    trueFalse: [
      {
        id: "c2b2-tf-1",
        prompt: "Xét các đặc điểm của nhóm Halogen (nhóm VIIA: F, Cl, Br, I):",
        statements: [
          {
            key: "a",
            text: "Cấu hình electron lớp ngoài cùng chung của nhóm VIIA là ns²np⁵.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Khi tham gia phản ứng với kim loại, nguyên tử Halogen có xu hướng nhận 1 electron tạo ion X⁻.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Tính phi kim tăng dần từ F đến I.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Tên tiếng Anh chuẩn IUPAC của Br là Bromine và của I là Iodine.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì đi từ trên xuống dưới (F → Cl → Br → I), độ âm điện giảm nên tính phi kim giảm dần.",
      },
      {
        id: "c2b2-tf-2",
        prompt:
          "So sánh hai nhóm kim loại điển hình IA (Alkali metals) và IIA (Alkaline earth metals):",
        statements: [
          {
            key: "a",
            text: "Kim loại nhóm IA dễ nhường 1e tạo cation M⁺, kim loại nhóm IIA dễ nhường 2e tạo cation M²⁺.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Trong cùng chu kì 3, tính kim loại của Magnesium (Mg) mạnh hơn Sodium (Na).",
            isTrue: false,
          },
          {
            key: "c",
            text: "Calcium (Ca), Strontium (Sr) và Barium (Ba) thuộc nhóm IIA.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Trong nhóm IIA từ Mg đến Ba, tính base của hydroxide tăng dần.",
            isTrue: true,
          },
        ],
        explanation:
          "a, c, d) Đúng; b) Sai vì trong chu kì 3, Na (IA) có bán kính lớn hơn và tính kim loại mạnh hơn Mg (IIA).",
      },
    ],
    shortAnswer: [
      {
        id: "c2b2-sa-1",
        question:
          "Tính tổng số electron lớp ngoài cùng của 4 nguyên tử: Sodium (IA), Magnesium (IIA), Chlorine (VIIA) và Argon (VIIIA).",
        correctAnswer: "18",
        unit: "electron",
        explanation: "1 + 2 + 7 + 8 = 18 electron.",
      },
      {
        id: "c2b2-sa-2",
        question:
          "Số hiệu nguyên tử (Z) của nguyên tố Calcium (Ca) là bao nhiêu?",
        correctAnswer: "20",
        unit: "Z",
        explanation: "Calcium có cấu hình [Ar]4s² ⇒ Z = 20.",
      },
      {
        id: "c2b2-sa-3",
        question:
          "Cho 4,6 gam Sodium (Na = 23) tác dụng hoàn toàn với nước dư. Tính thể tích khí H₂ thoát ra ở điều kiện chuẩn (25 °C, 1 bar; làm tròn đến hàng phần trăm).",
        correctAnswer: "2,48",
        unit: "L",
        explanation:
          "n(Na) = 4,6/23 = 0,2 mol ⇒ n(H₂) = 0,1 mol ⇒ V(H₂) = 0,1 × 24,79 = 2,479 L ≈ 2,48 L.",
      },
    ],
    essay: [
      {
        id: "c2b2-es-1",
        question:
          "Viết tên chuẩn IUPAC, cấu hình electron lớp ngoài cùng và kí hiệu ion bền của các nguyên tố sau: Na (Z = 11), K (Z = 19), Mg (Z = 12), Ca (Z = 20), F (Z = 9), Cl (Z = 17).",
        maxPoints: 2,
        rubric:
          "- Ghi đúng tên IUPAC cả 6 nguyên tố: Sodium, Potassium, Magnesium, Calcium, Fluorine, Chlorine (1,0đ)\n- Viết đúng cấu hình ngoài cùng và ion bền: Na⁺, K⁺, Mg²⁺, Ca²⁺, F⁻, Cl⁻ (1,0đ)",
      },
      {
        id: "c2b2-es-2",
        question:
          "Viết phương trình hóa học của Potassium (K) và Sodium (Na) tác dụng với nước. Giải thích vì sao K phản ứng với nước mãnh liệt hơn Na.",
        maxPoints: 1.5,
        rubric:
          "- Viết đúng 2 PTHH cân bằng (0,75đ)\n- Giải thích đúng: K ở dưới Na trong nhóm IA, bán kính lớn hơn, dễ nhường electron hơn ⇒ tính kim loại mạnh hơn (0,75đ)",
      },
    ],
  },

  "l10-c2-3": {
    lessonId: "l10-c2-3",
    title: "Bài tập Chương 2 – Bài 3: Công thức oxide cao nhất & hydroxide",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c2b3-mcq-1",
        question:
          "Hợp chất khí với hydrogen của nguyên tố R có công thức RH₃. Công thức oxide cao nhất của R là:",
        options: ["R₂O₃", "RO₃", "R₂O₅", "R₂O₇"],
        correctIndex: 2,
        explanation:
          "Hóa trị với H là 3 ⇒ hóa trị cao nhất với O là 8 - 3 = 5 ⇒ oxide cao nhất là R₂O₅.",
      },
      {
        id: "c2b3-mcq-2",
        question:
          "Dãy hydroxide nào sau đây được xếp theo chiều tính acid TĂNG dần?",
        options: [
          "H₂SiO₃ < H₃PO₄ < H₂SO₄ < HClO₄",
          "HClO₄ < H₂SO₄ < H₃PO₄ < H₂SiO₃",
          "H₃PO₄ < H₂SiO₃ < H₂SO₄ < HClO₄",
          "H₂SO₄ < HClO₄ < H₃PO₄ < H₂SiO₃",
        ],
        correctIndex: 0,
        explanation:
          "Trong chu kì 3 từ Si → P → S → Cl, tính phi kim tăng ⇒ tính acid của hydroxide tăng dần.",
      },
      {
        id: "c2b3-mcq-3",
        question:
          "Oxide và hydroxide nào sau đây có tính LƯỠNG TÍNH?",
        options: [
          "Na₂O và NaOH",
          "MgO và Mg(OH)₂",
          "Al₂O₃ và Al(OH)₃",
          "SiO₂ và H₂SiO₃",
        ],
        correctIndex: 2,
        explanation:
          "Al₂O₃ và Al(OH)₃ vừa phản ứng với acid mạnh (HCl) vừa phản ứng với base mạnh (NaOH).",
      },
      {
        id: "c2b3-mcq-4",
        question:
          "Nguyên tố R thuộc nhóm IVA có công thức hợp chất khí với hydrogen là:",
        options: ["RH", "RH₂", "RH₃", "RH₄"],
        correctIndex: 3,
        explanation: "Hóa trị với H của nhóm IVA là 8 - 4 = 4 ⇒ RH₄.",
      },
      {
        id: "c2b3-mcq-5",
        question:
          "Trong oxide cao nhất của nguyên tố R nhóm VA, oxygen chiếm 56,34% về khối lượng. Nguyên tố R là:",
        options: [
          "Nitrogen (N = 14)",
          "Phosphorus (P = 31)",
          "Arsenic (As = 75)",
          "Sulfur (S = 32)",
        ],
        correctIndex: 1,
        explanation:
          "Oxide là R₂O₅. %O = 80/(2R + 80) = 0,5634 ⇒ 2R + 80 ≈ 142 ⇒ R ≈ 31 (Phosphorus).",
      },
      {
        id: "c2b3-mcq-6",
        question:
          "Hydroxide ứng với oxide cao nhất của Chlorine (Cl, nhóm VIIA) là:",
        options: ["HCl", "HClO", "HClO₃", "HClO₄"],
        correctIndex: 3,
        explanation: "Cl hóa trị cao nhất +7 (Cl₂O₇) ⇒ hydroxide là HClO₄ (perchloric acid).",
      },
    ],
    trueFalse: [
      {
        id: "c2b3-tf-1",
        prompt:
          "Xét dãy oxide cao nhất và hydroxide tương ứng của các nguyên tố chu kì 3 (Na, Mg, Al, Si, P, S, Cl):",
        statements: [
          {
            key: "a",
            text: "Từ trái sang phải, tính base của hydroxide giảm dần và tính acid tăng dần.",
            isTrue: true,
          },
          {
            key: "b",
            text: "HClO₄ là acid mạnh hơn H₂SO₄ và H₃PO₄.",
            isTrue: true,
          },
          {
            key: "c",
            text: "MgO và Na₂O đều là oxide lưỡng tính.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Công thức oxide cao nhất của Sulfur là SO₃.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì Na₂O và MgO là oxide base; chỉ Al₂O₃ là oxide lưỡng tính.",
      },
      {
        id: "c2b3-tf-2",
        prompt:
          "Nguyên tố Carbon (C = 12, Z = 6) thuộc chu kì 2, nhóm IVA. Xét các hợp chất của Carbon:",
        statements: [
          {
            key: "a",
            text: "Công thức oxide cao nhất của Carbon là CO₂.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Công thức hợp chất khí với hydrogen là CH₄, trong đó H chiếm 25% về khối lượng.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Tổng hóa trị cao nhất với O và hóa trị với H của C bằng 8.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Trong phân tử CO₂, oxygen chiếm đúng 50% về khối lượng.",
            isTrue: false,
          },
        ],
        explanation:
          "a, b, c) Đúng (%H trong CH₄ = 4/16 = 25%); d) Sai vì %O trong CO₂ = 32/44 × 100% ≈ 72,73%.",
      },
    ],
    shortAnswer: [
      {
        id: "c2b3-sa-1",
        question:
          "Hợp chất khí với hydrogen của nguyên tố R có công thức RH₃. Trong công thức oxide cao nhất R₂Oₙ của R, giá trị của n là bao nhiêu?",
        correctAnswer: "5",
        unit: "n",
        explanation: "Hóa trị với H là 3 ⇒ hóa trị cao nhất với O là n = 8 - 3 = 5.",
      },
      {
        id: "c2b3-sa-2",
        question:
          "Nguyên tố R thuộc nhóm VIA. Trong oxide cao nhất, oxygen chiếm 60% về khối lượng. Nguyên tử khối của R là bao nhiêu?",
        correctAnswer: "32",
        unit: "amu",
        explanation:
          "Oxide là RO₃ ⇒ 48 / (R + 48) = 0,6 ⇒ R + 48 = 80 ⇒ R = 32 (Sulfur).",
      },
      {
        id: "c2b3-sa-3",
        question:
          "Phần trăm khối lượng của oxygen trong oxide cao nhất của Sulfur (SO₃, cho S = 32, O = 16) bằng bao nhiêu phần trăm?",
        correctAnswer: "60",
        unit: "%",
        explanation: "%O = (3 × 16) / (32 + 48) × 100% = 48/80 × 100% = 60%.",
      },
    ],
    essay: [
      {
        id: "c2b3-es-1",
        question:
          "Nguyên tố R thuộc nhóm VIIA. Tỉ lệ phần trăm khối lượng của R trong oxide cao nhất so với trong hợp chất khí với hydrogen là khác nhau. Biết trong hợp chất khí với hydrogen, R chiếm 97,26% về khối lượng. Xác định R, viết công thức oxide cao nhất và hydroxide tương ứng (H = 1, O = 16).",
        maxPoints: 2,
        rubric:
          "- Xác định công thức hợp chất khí với H là RH (0,5đ)\n- Lập phương trình R / (R + 1) = 0,9726 ⇒ R ≈ 35,5 (Chlorine – Cl) (1,0đ)\n- Viết đúng oxide Cl₂O₇ và hydroxide HClO₄ (0,5đ)",
      },
      {
        id: "c2b3-es-2",
        question:
          "Viết phương trình hóa học chứng minh tính lưỡng tính của Al(OH)₃ khi lần lượt cho tác dụng với dung dịch HCl và dung dịch NaOH.",
        maxPoints: 1.5,
        rubric:
          "- Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O (0,75đ)\n- Al(OH)₃ + NaOH → Na[Al(OH)₄] (hoặc NaAlO₂ + 2H₂O) (0,75đ)",
      },
    ],
  },

  "l10-c2-4": {
    lessonId: "l10-c2-4",
    title: "Bài tập Chương 2 – Bài 4: Mini-đề Tổng hợp Bảng tuần hoàn",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c2b4-mcq-1",
        question:
          "Nguyên nhân sâu xa dẫn đến sự biến đổi tuần hoàn tính chất của các nguyên tố hóa học là sự biến đổi tuần hoàn của:",
        options: [
          "Khối lượng nguyên tử",
          "Số neutron trong hạt nhân",
          "Cấu hình electron lớp ngoài cùng của nguyên tử",
          "Trạng thái vật lí của đơn chất",
        ],
        correctIndex: 2,
        explanation:
          "Sự lặp lại tuần hoàn cấu hình electron lớp ngoài cùng quyết định tính chất hóa học biến đổi tuần hoàn.",
      },
      {
        id: "c2b4-mcq-2",
        question:
          "Trong các nguyên tố Na, Mg, Al, K, nguyên tố có tính kim loại MẠNH nhất là:",
        options: ["Na", "Mg", "Al", "K"],
        correctIndex: 3,
        explanation: "Chu kì 3: Na > Mg > Al; nhóm IA: K > Na ⇒ K mạnh nhất.",
      },
      {
        id: "c2b4-mcq-3",
        question:
          "Trong dãy ion đẳng electron O²⁻, F⁻, Na⁺, Mg²⁺ (cùng có 10e), ion có bán kính LỚN nhất là:",
        options: ["Mg²⁺", "Na⁺", "F⁻", "O²⁻"],
        correctIndex: 3,
        explanation:
          "Cùng số electron, ion nào có Z nhỏ nhất (O²⁻, Z = 8) hút vỏ yếu nhất ⇒ bán kính lớn nhất.",
      },
      {
        id: "c2b4-mcq-4",
        question:
          "Hai nguyên tố X, Y đứng kế tiếp nhau trong chu kì 3 có tổng số hiệu nguyên tử là 31. Hai nguyên tố đó là:",
        options: ["Si và P", "P và S", "S và Cl", "Al và Si"],
        correctIndex: 1,
        explanation: "Z_X + Z_Y = 31 và Z_Y - Z_X = 1 ⇒ Z_X = 15 (P), Z_Y = 16 (S).",
      },
      {
        id: "c2b4-mcq-5",
        question:
          "Sắp xếp các nguyên tố F (Z = 9), O (Z = 8), N (Z = 7), C (Z = 6) theo chiều TĂNG dần bán kính nguyên tử:",
        options: [
          "F < O < N < C",
          "C < N < O < F",
          "O < F < N < C",
          "F < N < O < C",
        ],
        correctIndex: 0,
        explanation:
          "Cùng chu kì 2 từ trái sang phải (C → N → O → F) bán kính giảm ⇒ tăng dần: F < O < N < C.",
      },
      {
        id: "c2b4-mcq-6",
        question:
          "Hai nguyên tố A, B thuộc cùng một nhóm A ở hai chu kì liên tiếp có tổng Z là 32 (Z_A < Z_B). Cặp nguyên tố A, B là:",
        options: ["Be và Mg", "Mg và Ca", "O và S", "Li và Na"],
        correctIndex: 1,
        explanation:
          "Z_A + Z_B = 32 và Z_B - Z_A = 8 ⇒ Z_A = 12 (Mg), Z_B = 20 (Ca), đều thuộc nhóm IIA.",
      },
    ],
    trueFalse: [
      {
        id: "c2b4-tf-1",
        prompt:
          "Cho dãy các ion đẳng electron sau: O²⁻ (Z = 8), F⁻ (Z = 9), Na⁺ (Z = 11), Mg²⁺ (Z = 12). Xét các nhận định:",
        statements: [
          {
            key: "a",
            text: "Cả 4 ion đều có cùng cấu hình electron 1s² 2s² 2p⁶ (10 electron).",
            isTrue: true,
          },
          {
            key: "b",
            text: "Điện tích hạt nhân tăng dần từ O²⁻ đến Mg²⁺ làm lực hút với lớp vỏ tăng dần.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Bán kính ion giảm dần theo thứ tự: r(O²⁻) > r(F⁻) > r(Na⁺) > r(Mg²⁺).",
            isTrue: true,
          },
          {
            key: "d",
            text: "Ion Mg²⁺ có bán kính lớn nhất trong dãy.",
            isTrue: false,
          },
        ],
        explanation:
          "a, b, c) Đúng; d) Sai vì Mg²⁺ có Z = 12 lớn nhất nên lực hút mạnh nhất ⇒ bán kính nhỏ nhất.",
      },
      {
        id: "c2b4-tf-2",
        prompt:
          "Nguyên tố X có số hiệu nguyên tử Z = 19 (Potassium – K). Từ vị trí trong bảng tuần hoàn, xét các suy luận sau:",
        statements: [
          {
            key: "a",
            text: "Cấu hình electron của X là [Ar]4s¹, thuộc chu kì 4, nhóm IA.",
            isTrue: true,
          },
          {
            key: "b",
            text: "X là một kim loại kiềm có tính kim loại mạnh hơn Sodium (Na).",
            isTrue: true,
          },
          {
            key: "c",
            text: "Công thức oxide cao nhất của X là KO và hydroxide là K(OH)₂.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Dung dịch hydroxide của X làm quỳ tím hóa xanh.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì K thuộc nhóm IA (hóa trị I) ⇒ oxide là K₂O và hydroxide là KOH.",
      },
    ],
    shortAnswer: [
      {
        id: "c2b4-sa-1",
        question:
          "Hai nguyên tố X và Y đứng kế tiếp nhau trong một chu kì có tổng số hiệu nguyên tử bằng 25 (Z_X < Z_Y). Tìm số hiệu nguyên tử của X.",
        correctAnswer: "12",
        unit: "Z",
        explanation:
          "Z_X + Z_Y = 25 và Z_Y - Z_X = 1 ⇒ Z_X = 12 (Magnesium), Z_Y = 13 (Aluminium).",
      },
      {
        id: "c2b4-sa-2",
        question:
          "Hai nguyên tố A và B thuộc cùng một nhóm A ở hai chu kì liên tiếp có tổng số hiệu nguyên tử là 32 (Z_A < Z_B, ΔZ = 8). Tìm số hiệu nguyên tử của B.",
        correctAnswer: "20",
        unit: "Z",
        explanation:
          "Z_A + Z_B = 32 và Z_B - Z_A = 8 ⇒ Z_A = 12 (Mg), Z_B = 20 (Calcium – Ca).",
      },
      {
        id: "c2b4-sa-3",
        question:
          "Hợp chất khí với hydrogen của nguyên tố R có công thức RH₄. Trong oxide cao nhất RO₂, oxygen chiếm 53,33% về khối lượng. Tìm nguyên tử khối của R.",
        correctAnswer: "28",
        unit: "amu",
        explanation:
          "32 / (R + 32) = 0,5333 ⇒ R + 32 ≈ 60 ⇒ R = 28 (Silicon – Si).",
      },
    ],
    essay: [
      {
        id: "c2b4-es-1",
        question:
          "Nguyên tố X ở chu kì 3, nhóm VA. Không nhìn bảng tuần hoàn, hãy suy ra: (a) cấu hình electron và số hiệu nguyên tử Z; (b) tên IUPAC và tính chất kim loại/phi kim; (c) công thức oxide cao nhất, hợp chất khí với H và hydroxide tương ứng.",
        maxPoints: 2,
        rubric:
          "- (a) 1s²2s²2p⁶3s²3p³, Z = 15 (0,75đ)\n- (b) Phosphorus (P), là phi kim (0,5đ)\n- (c) Oxide P₂O₅, khí PH₃, hydroxide H₃PO₄ (0,75đ)",
      },
      {
        id: "c2b4-es-2",
        question:
          "Hai nguyên tố X, Y thuộc cùng một nhóm A ở hai chu kì liên tiếp có tổng số hiệu nguyên tử là 24 (Z_X < Z_Y). Xác định X, Y và so sánh tính chất (bán kính nguyên tử, độ âm điện, tính kim loại/phi kim) giữa X và Y.",
        maxPoints: 2,
        rubric:
          "- Giải hệ Z_X + Z_Y = 24, Z_Y - Z_X = 8 ⇒ Z_X = 8 (Oxygen), Z_Y = 16 (Sulfur) (1,0đ)\n- So sánh đúng: r(O) < r(S); độ âm điện χ(O) > χ(S); tính phi kim O > S (1,0đ)",
      },
    ],
  },
};
