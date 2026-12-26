import { Course } from "@/lib/types";

export const CHEMISTRY_CATEGORIES = [
  {
    id: "co-so-hoa-hoc",
    title: "Cơ sở hóa học",
    description:
      "Khám phá chất, hỗn hợp, định luật bảo toàn khối lượng và ngôn ngữ hóa học nền tảng.",
    lessonsCount: 14,
    accent: "#B49AE8",
    symbol: "H₂O",
  },
  {
    id: "nguyen-tu-bang-tuan-hoan",
    title: "Nguyên tử và bảng tuần hoàn",
    description:
      "Cấu tạo lớp vỏ electron, quy luật tuần hoàn và vẻ đẹp trật tự của các nguyên tố.",
    lessonsCount: 18,
    accent: "#DCC8FF",
    symbol: "1s²",
  },
  {
    id: "lien-ket-hoa-hoc",
    title: "Liên kết hóa học",
    description:
      "Liên kết ion, cộng hóa trị, liên kết hydrogen và hình học không gian của phân tử.",
    lessonsCount: 12,
    accent: "#FF9FC5",
    symbol: "C=O",
  },
  {
    id: "phan-ung-hoa-hoc",
    title: "Phản ứng hóa học",
    description:
      "Cân bằng phương trình, phản ứng oxi hóa – khử, nhiệt hóa học và tốc độ phản ứng.",
    lessonsCount: 16,
    accent: "#F0A060",
    symbol: "ΔH°",
  },
  {
    id: "hoa-hoc-vo-co",
    title: "Hóa học vô cơ",
    description:
      "Kim loại, phi kim, oxit, axit, bazơ, muối và những biến đổi sắc màu của khoáng vật.",
    lessonsCount: 22,
    accent: "#D8466E",
    symbol: "CuSO₄",
  },
  {
    id: "hoa-hoc-huu-co",
    title: "Hóa học hữu cơ",
    description:
      "Hydrocarbon, ancol, este, tinh dầu hoa và các đại phân tử tạo nên sự sống.",
    lessonsCount: 24,
    accent: "#FFC48C",
    symbol: "C₆H₆",
  },
  {
    id: "dung-dich-can-bang",
    title: "Dung dịch và cân bằng hóa học",
    description:
      "Nồng độ mol, pH, sự điện li và nguyên lý chuyển dịch cân bằng Le Chatelier.",
    lessonsCount: 15,
    accent: "#7656C8",
    symbol: "pH",
  },
  {
    id: "hoa-hoc-doi-song",
    title: "Hóa học trong đời sống",
    description:
      "Sắc tố cánh hoa anthocyanin, hương thơm tự nhiên, ẩm thực và hóa học xanh.",
    lessonsCount: 10,
    accent: "#FF9FC5",
    symbol: "O₃",
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: "course-8-foundation",
    slug: "hoa-hoc-8-kham-pha-the-gioi-chat",
    title: "Hóa học 8: Khám phá Thế giới Chất & Phản ứng",
    category: "Cơ sở hóa học",
    grade: 8,
    description:
      "Bước chân đầu tiên vào khu vườn hóa học: nguyên tử, phân tử, hóa trị và định luật bảo toàn khối lượng.",
    durationHours: 12,
    accentColor: "#B49AE8",
    botanicalMotif: "wisteria",
    instructor: "Cô Minh Anh",
    chapters: [
      {
        id: "ch-8-1",
        title: "Chương 1: Chất, Nguyên tử và Phân tử",
        lessons: [
          {
            id: "l-8-1-1",
            chapterId: "ch-8-1",
            title: "Nguyên tử — Hạt bụi ánh sáng tạo nên vạn vật",
            durationMinutes: 20,
            objectives: [
              "Hiểu cấu tạo cơ bản của nguyên tử gồm hạt nhân (proton, neutron) và lớp vỏ electron.",
              "Phân biệt được nguyên tử và phân tử qua các ví dụ gần gũi trong tự nhiên.",
              "Biết cách đọc ký hiệu hóa học và nguyên tử khối tương đối.",
            ],
            introduction:
              "Từ một giọt sương trên cánh tử đằng đến bầu khí quyển bao quanh Trái Đất, mọi vật thể đều được dệt nên từ những hạt vô cùng nhỏ bé gọi là nguyên tử.",
            theory: [
              {
                heading: "1. Cấu tạo của nguyên tử",
                body: "Nguyên tử là hạt vô cùng nhỏ và trung hòa về điện. Tâm của nguyên tử là hạt nhân mang điện tích dương gồm proton (p, mang điện +1) và neutron (n, không mang điện). Xung quanh hạt nhân là lớp vỏ gồm các electron (e, mang điện -1) chuyển động rất nhanh.",
                formula: "\\text{Số proton } (p) = \\text{Số electron } (e)",
                note: "Khối lượng nguyên tử tập trung gần như hoàn toàn ở hạt nhân vì khối lượng electron nhỏ hơn proton khoảng 1840 lần.",
              },
              {
                heading: "2. Phân tử là gì?",
                body: "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ tính chất hóa học của chất đó. Ví dụ, mỗi phân tử nước H₂O gồm 2 nguyên tử Hydrogen liên kết với 1 nguyên tử Oxygen.",
                formula: "M_{\\text{H}_2\\text{O}} = 2 \\times 1 + 16 = 18\\text{ amu}",
              },
            ],
            definitions: [
              {
                term: "Nguyên tử",
                meaning: "Hạt vô cùng nhỏ, trung hòa về điện, cấu tạo nên các chất.",
              },
              {
                term: "Nguyên tố hóa học",
                meaning: "Tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân.",
              },
              {
                term: "Đơn vị khối lượng nguyên tử (amu)",
                meaning: "Bằng 1/12 khối lượng của một nguyên tử đồng vị Carbon-12.",
              },
            ],
            examples: [
              {
                title: "Tính phân tử khối của Canxi cacbonat (đá vôi)",
                equation: "CaCO3",
                solution:
                  "Phân tử CaCO₃ gồm 1 nguyên tử Ca (40), 1 nguyên tử C (12) và 3 nguyên tử O (16). Do đó M = 40 + 12 + 3 × 16 = 100 amu.",
              },
            ],
            videoSummary: {
              title: "Minh họa 3D: Bên trong nguyên tử Carbon và phân tử Nước",
              duration: "06:45",
              caption:
                "Quan sát tỷ lệ kích thước giữa hạt nhân và đám mây electron trong không gian.",
            },
            exercises: [
              {
                id: "ex-8-1-1",
                question: "Hạt nào sau đây mang điện tích dương trong nguyên tử?",
                options: ["Electron", "Proton", "Neutron", "Phân tử"],
                correctIndex: 1,
                explanation:
                  "Proton nằm trong hạt nhân và mang điện tích dương (+1). Electron mang điện âm (-1), còn neutron không mang điện.",
              },
              {
                id: "ex-8-1-2",
                question: "Phân tử khối của axit sunfuric H₂SO₄ là bao nhiêu? (H=1, S=32, O=16)",
                options: ["82 amu", "96 amu", "98 amu", "100 amu"],
                correctIndex: 2,
                explanation:
                  "M(H₂SO₄) = 2×1 + 32 + 4×16 = 2 + 32 + 64 = 98 amu.",
              },
            ],
          },
          {
            id: "l-8-1-2",
            chapterId: "ch-8-1",
            title: "Định luật Bảo toàn Khối lượng & Cân bằng phương trình",
            durationMinutes: 25,
            objectives: [
              "Phát biểu và vận dụng Định luật bảo toàn khối lượng trong phản ứng hóa học.",
              "Hiểu bản chất của phản ứng hóa học: chỉ có liên kết giữa các nguyên tử thay đổi.",
              "Thực hành cân bằng các phương trình hóa học cơ bản.",
            ],
            introduction:
              "Trong thiên nhiên không có gì tự nhiên sinh ra hay mất đi — mọi biến đổi hóa học đều là sự sắp xếp lại đầy tinh tế của các nguyên tử.",
            theory: [
              {
                heading: "1. Nội dung định luật",
                body: "Trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.",
                formula: "m_A + m_B = m_C + m_D",
              },
              {
                heading: "2. Ý nghĩa của phương trình hóa học",
                body: "Phương trình hóa học biểu diễn ngắn gọn phản ứng hóa học bằng công thức và hệ số nguyên tối giản, cho biết tỷ lệ số nguyên tử, số phân tử giữa các chất.",
                formula: "2\\text{H}_2 + \\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{H}_2\\text{O}",
              },
            ],
            definitions: [
              {
                term: "Phản ứng hóa học",
                meaning: "Quá trình biến đổi từ chất này thành chất khác, trong đó liên kết giữa các nguyên tử thay đổi.",
              },
              {
                term: "Hệ số cân bằng",
                meaning: "Số nguyên đặt trước công thức hóa học để số nguyên tử mỗi nguyên tố ở hai vế bằng nhau.",
              },
            ],
            examples: [
              {
                title: "Cân bằng phản ứng đốt cháy sắt trong khí Oxi",
                equation: "3Fe + 2O2 -> Fe3O4",
                solution:
                  "Vế phải có 3 nguyên tử Fe và 4 nguyên tử O. Đặt hệ số 3 trước Fe và 2 trước O₂ ở vế trái để bảo toàn số nguyên tử.",
              },
            ],
            exercises: [
              {
                id: "ex-8-1-3",
                question:
                  "Đốt cháy 12 g Carbon trong 32 g Oxygen thu được bao nhiêu gam khí CO₂?",
                options: ["20 g", "32 g", "44 g", "56 g"],
                correctIndex: 2,
                explanation:
                  "Theo định luật bảo toàn khối lượng: m(CO₂) = m(C) + m(O₂) = 12 + 32 = 44 g.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-9-inorganic",
    slug: "hoa-hoc-9-axit-bazo-muoi-va-kim-loai",
    title: "Hóa học 9: Bản giao hưởng Axit – Bazơ – Muối",
    category: "Hóa học vô cơ",
    grade: 9,
    description:
      "Khám phá tính chất hóa học của các hợp chất vô cơ, dãy hoạt động hóa học kim loại và chỉ thị màu tự nhiên.",
    durationHours: 16,
    accentColor: "#D8466E",
    botanicalMotif: "rose",
    instructor: "Thầy Hoàng Nam",
    chapters: [
      {
        id: "ch-9-1",
        title: "Chương 1: Các loại hợp chất vô cơ",
        lessons: [
          {
            id: "l-9-1-1",
            chapterId: "ch-9-1",
            title: "Axit, Bazơ và Sắc màu của Chỉ thị tự nhiên",
            durationMinutes: 25,
            objectives: [
              "Nhận biết dung dịch axit và bazơ bằng quỳ tím, phenolphtalein và dịch chiết bắp cải tím.",
              "Viết được phương trình phản ứng trung hòa giữa axit và bazơ.",
              "Hiểu ý nghĩa thang đo pH trong đời sống và chăm sóc cây trồng.",
            ],
            introduction:
              "Hoa cẩm tú cầu có thể nở màu xanh lam trên đất chua và chuyển sang sắc hồng tím trên đất kiềm — đó chính là phép màu của pH và hóa học vô cơ.",
            theory: [
              {
                heading: "1. Phản ứng trung hòa",
                body: "Axit tác dụng với bazơ tạo thành muối và nước. Đây là phản ứng trao đổi tỏa nhiệt nhẹ và làm giảm tính axit hoặc kiềm của dung dịch.",
                formula: "\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}",
              },
              {
                heading: "2. Thang đo pH",
                body: "Dung dịch có pH < 7 mang tính axit, pH = 7 là trung tính (như nước tinh khiết ở 25 °C), và pH > 7 mang tính bazơ (kiềm).",
                formula: "\\text{pH} = -\\log_{10}[\\text{H}^+]",
              },
            ],
            definitions: [
              {
                term: "Chất chỉ thị axit – bazơ",
                meaning: "Chất có khả năng đổi màu tùy theo độ pH của môi trường dung dịch.",
              },
              {
                term: "Anthocyanin",
                meaning: "Sắc tố tự nhiên trong cánh hoa và bắp cải tím, chuyển đỏ trong axit và xanh lục trong kiềm.",
              },
            ],
            examples: [
              {
                title: "Trung hòa dung dịch H₂SO₄ bằng NaOH",
                equation: "H2SO4 + 2NaOH -> Na2SO4 + 2H2O",
                solution:
                  "Mỗi phân tử H₂SO₄ có 2 nguyên tử H có thể thay thế nên cần 2 phân tử NaOH để trung hòa hoàn toàn.",
              },
            ],
            exercises: [
              {
                id: "ex-9-1-1",
                question: "Dung dịch nào sau đây làm phenolphtalein không màu chuyển sang màu hồng?",
                options: ["HCl", "NaCl", "NaOH", "H₂SO₄"],
                correctIndex: 2,
                explanation:
                  "Phenolphtalein chuyển sang màu hồng đặc trưng trong môi trường bazơ (kiềm) như dung dịch NaOH.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-10-structure",
    slug: "hoa-hoc-10-cau-tao-nguyen-tu-va-lien-ket",
    title: "Hóa học 10: Kiến trúc Nguyên tử & Liên kết Hóa học",
    category: "Nguyên tử và bảng tuần hoàn",
    grade: 10,
    description:
      "Orbital nguyên tử, cấu hình electron, định luật tuần hoàn và cách các nguyên tử kết nối tạo thành phân tử.",
    durationHours: 18,
    accentColor: "#7656C8",
    botanicalMotif: "violet",
    instructor: "Cô Minh Anh",
    chapters: [
      {
        id: "ch-10-1",
        title: "Chương 1: Cấu tạo vỏ nguyên tử",
        lessons: [
          {
            id: "l-10-1-1",
            chapterId: "ch-10-1",
            title: "Orbital nguyên tử và Cấu hình Electron",
            durationMinutes: 30,
            objectives: [
              "Mô tả hình dạng cơ bản của orbital s (hình cầu) và orbital p (hình số 8 nổi).",
              "Viết được cấu hình electron của 20 nguyên tố đầu tiên theo nguyên lý vững bền.",
              "Dự đoán tính kim loại, phi kim hay khí hiếm từ lớp electron ngoài cùng.",
            ],
            introduction:
              "Electron không quay theo quỹ đạo tròn cố định mà tồn tại như những đám mây xác suất mềm mại gọi là orbital nguyên tử.",
            theory: [
              {
                heading: "1. Thứ tự mức năng lượng",
                body: "Các electron điền vào các phân lớp theo thứ tự năng lượng tăng dần: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p...",
                formula: "1s^2\\;2s^2\\;2p^6\\;3s^2\\;3p^6\\;4s^2",
                note: "Phân lớp s chứa tối đa 2e, p chứa tối đa 6e, d chứa tối đa 10e và f chứa tối đa 14e.",
              },
            ],
            definitions: [
              {
                term: "Orbital nguyên tử (AO)",
                meaning: "Khu vực không gian xung quanh hạt nhân mà tại đó xác suất tìm thấy electron là lớn nhất (khoảng 90%).",
              },
            ],
            examples: [
              {
                title: "Viết cấu hình electron của Oxygen (Z = 8)",
                equation: "1s² 2s² 2p⁴",
                solution:
                  "Oxygen có 8 electron. Lớp ngoài cùng có 6 electron (2s² 2p⁴) nên Oxygen là phi kim điển hình, dễ nhận thêm 2 electron.",
              },
            ],
            exercises: [
              {
                id: "ex-10-1-1",
                question: "Cấu hình electron của nguyên tử Natri (Z = 11) là:",
                options: [
                  "1s² 2s² 2p⁶ 3s¹",
                  "1s² 2s² 2p⁵ 3s²",
                  "1s² 2s² 2p⁶ 3p¹",
                  "1s² 2s² 2p⁶",
                ],
                correctIndex: 0,
                explanation:
                  "Tổng số electron là 2 + 2 + 6 + 1 = 11, điền lần lượt vào 1s, 2s, 2p và 3s.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-11-equilibrium",
    slug: "hoa-hoc-11-can-bang-hoa-hoc-va-huu-co",
    title: "Hóa học 11: Cân bằng Hóa học & Khởi đầu Hữu cơ",
    category: "Dung dịch và cân bằng hóa học",
    grade: 11,
    description:
      "Phản ứng thuận nghịch, hằng số cân bằng Kc, nguyên lý Le Chatelier và thế giới hydrocarbon phong phú.",
    durationHours: 20,
    accentColor: "#F0A060",
    botanicalMotif: "peach",
    instructor: "Thầy Hoàng Nam",
    chapters: [
      {
        id: "ch-11-1",
        title: "Chương 1: Cân bằng hóa học",
        lessons: [
          {
            id: "l-11-1-1",
            chapterId: "ch-11-1",
            title: "Cân bằng động & Nguyên lý Le Chatelier",
            durationMinutes: 28,
            objectives: [
              "Hiểu bản chất cân bằng hóa học là cân bằng động (v_thuận = v_nghịch).",
              "Viết biểu thức hằng số cân bằng Kc cho phản ứng thuận nghịch.",
              "Vận dụng nguyên lý Le Chatelier dự đoán chiều chuyển dịch cân bằng.",
            ],
            introduction:
              "Như khu vườn luôn tự điều chỉnh để giữ nhịp cân bằng sinh thái, một hệ phản ứng thuận nghịch cũng tự dịch chuyển để chống lại tác động từ bên ngoài.",
            theory: [
              {
                heading: "1. Biểu thức hằng số cân bằng",
                body: "Với phản ứng thuận nghịch aA + bB ⇌ cC + dD ở trạng thái cân bằng, hằng số Kc chỉ phụ thuộc vào bản chất phản ứng và nhiệt độ.",
                formula: "K_C = \\frac{[C]^c[D]^d}{[A]^a[B]^b}",
              },
            ],
            definitions: [
              {
                term: "Nguyên lý Le Chatelier",
                meaning: "Một phản ứng thuận nghịch đang ở trạng thái cân bằng, khi chịu tác động từ bên ngoài (nồng độ, nhiệt độ, áp suất) sẽ chuyển dịch theo chiều làm giảm tác động đó.",
              },
            ],
            examples: [
              {
                title: "Tổng hợp Amoniac (Haber–Bosch)",
                equation: "N2 + 3H2 -> 2NH3",
                solution:
                  "Phản ứng tỏa nhiệt và giảm số mol khí (4 mol → 2 mol). Tăng áp suất sẽ làm cân bằng chuyển dịch theo chiều thuận tạo nhiều NH₃ hơn.",
              },
            ],
            exercises: [
              {
                id: "ex-11-1-1",
                question: "Tại trạng thái cân bằng hóa học, phát biểu nào sau đây đúng?",
                options: [
                  "Phản ứng dừng lại hoàn toàn",
                  "Tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch",
                  "Nồng độ chất tham gia luôn bằng nồng độ sản phẩm",
                  "Chỉ có phản ứng thuận xảy ra",
                ],
                correctIndex: 1,
                explanation:
                  "Cân bằng hóa học là cân bằng động: cả phản ứng thuận và nghịch vẫn tiếp diễn với tốc độ bằng nhau.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-12-organic",
    slug: "hoa-hoc-12-este-huong-hoa-va-dai-phan-tu",
    title: "Hóa học 12: Este Hương Hoa, Amin & Polyme",
    category: "Hóa học hữu cơ",
    grade: 12,
    description:
      "Giải mã hóa học của mùi hương trái cây và hoa cỏ qua este, carbohydrate, amino axit và vật liệu polyme.",
    durationHours: 22,
    accentColor: "#FF9FC5",
    botanicalMotif: "plum",
    instructor: "Cô Thảo Vy",
    chapters: [
      {
        id: "ch-12-1",
        title: "Chương 1: Este – Lipit & Hương thơm Tự nhiên",
        lessons: [
          {
            id: "l-12-1-1",
            chapterId: "ch-12-1",
            title: "Este — Phân tử dệt nên hương hoa và trái chín",
            durationMinutes: 30,
            objectives: [
              "Nắm vững công thức cấu tạo, cách gọi tên và tính chất vật lý của este.",
              "Hiểu phản ứng este hóa và phản ứng thủy phân este trong môi trường axit, kiềm.",
              "Liên hệ được các este quen thuộc với hương thơm trong tự nhiên.",
            ],
            introduction:
              "Mùi thơm ngọt ngào của hoa nhài (benzyl axetat), chuối chín (isoamyl axetat) hay dứa chín (etyl butirat) đều đến từ nhóm hợp chất hữu cơ mang tên Este.",
            theory: [
              {
                heading: "1. Phản ứng Este hóa",
                body: "Khi thay nhóm –OH ở nhóm cacboxyl của axit cacboxylic bằng nhóm –OR' của ancol ta thu được este. Phản ứng diễn ra thuận nghịch với xúc tác H₂SO₄ đặc, đun nóng.",
                formula: "\\text{RCOOH} + \\text{R'OH} \\xrightleftharpoons[t^\\circ]{\\text{H}_2\\text{SO}_4\\text{ đặc}} \\text{RCOOR'} + \\text{H}_2\\text{O}",
              },
              {
                heading: "2. Phản ứng Xà phòng hóa",
                body: "Thủy phân este trong dung dịch kiềm (NaOH hoặc KOH) là phản ứng một chiều tạo muối của axit cacboxylic và ancol.",
                formula: "\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{t^\\circ} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}",
              },
            ],
            definitions: [
              {
                term: "Este no, đơn chức, mạch hở",
                meaning: "Có công thức phân tử chung là CₙH₂ₙO₂ (n ≥ 2).",
              },
            ],
            examples: [
              {
                title: "Nhận diện mùi hương của Benzyl axetat",
                equation: "CH3COOCH2C6H5",
                solution:
                  "Benzyl axetat là este tạo nên hương thơm dịu nhẹ đặc trưng của hoa nhài và hoa ngọc lan tây.",
              },
            ],
            exercises: [
              {
                id: "ex-12-1-1",
                question: "Este nào sau đây có mùi thơm đặc trưng của hoa nhài?",
                options: [
                  "Etyl axetat",
                  "Isoamyl axetat",
                  "Benzyl axetat",
                  "Metyl fomat",
                ],
                correctIndex: 2,
                explanation:
                  "Benzyl axetat (CH₃COOCH₂C₆H₅) là thành phần hương thơm chính của hoa nhài; isoamyl axetat có mùi chuối chín.",
              },
            ],
          },
        ],
      },
    ],
  },
];
