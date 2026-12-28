import type { LessonExerciseSet } from "@/lib/exercise-store";

export const EXERCISES_GRADE10_C3: Record<string, LessonExerciseSet> = {
  "l10-c3-1": {
    lessonId: "l10-c3-1",
    title: "Bài tập Chương 3 – Bài 1: Quy tắc Octet & Liên kết ion",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c3b1-mcq-1",
        question:
          "Theo quy tắc Octet, khi tham gia tạo liên kết hóa học, nguyên tử các nguyên tố nhóm A có xu hướng đạt lớp vỏ ngoài cùng bền vững với bao nhiêu electron (trừ khí hiếm He)?",
        options: ["2 electron", "6 electron", "8 electron", "10 electron"],
        correctIndex: 2,
        explanation:
          "Quy tắc Octet (bát tử): xu hướng đạt 8 electron ở lớp ngoài cùng giống khí hiếm gần nhất.",
      },
      {
        id: "c3b1-mcq-2",
        question:
          "Liên kết ion được hình thành bởi bản chất nào sau đây?",
        options: [
          "Sự dùng chung các cặp electron hóa trị",
          "Lực hút tĩnh điện giữa các ion mang điện tích trái dấu",
          "Sự xen phủ các orbital p song song",
          "Tương tác giữa các lưỡng cực tạm thời",
        ],
        correctIndex: 1,
        explanation:
          "Liên kết ion là lực hút tĩnh điện giữa cation (ion dương) và anion (ion âm).",
      },
      {
        id: "c3b1-mcq-3",
        question: "Chất nào sau đây là hợp chất ion?",
        options: ["CO₂", "NH₃", "KCl", "CH₄"],
        correctIndex: 2,
        explanation: "KCl tạo bởi kim loại kiềm K và phi kim halogen Cl (Δχ = 2,34 ≥ 1,7).",
      },
      {
        id: "c3b1-mcq-4",
        question:
          "Để đạt cấu hình electron bền vững của khí hiếm Neon (Z = 10), nguyên tử Magnesium (Mg, Z = 12) có xu hướng:",
        options: [
          "Nhận 2 electron tạo Mg²⁻",
          "Nhường 2 electron tạo Mg²⁺",
          "Nhường 1 electron tạo Mg⁺",
          "Nhận 6 electron tạo Mg⁶⁻",
        ],
        correctIndex: 1,
        explanation: "Mg (1s²2s²2p⁶3s²) nhường 2e ở lớp 3s để tạo cation Mg²⁺ (10e).",
      },
      {
        id: "c3b1-mcq-5",
        question:
          "Trạng thái nào sau đây của hợp chất ion NaCl KHÔNG dẫn được điện?",
        options: [
          "NaCl rắn khan",
          "NaCl nóng chảy",
          "Dung dịch NaCl trong nước",
          "Nước muối sinh lí",
        ],
        correctIndex: 0,
        explanation:
          "Ở trạng thái rắn, các ion bị cố định tại các nút mạng tinh thể nên không chuyển động tự do dẫn điện.",
      },
      {
        id: "c3b1-mcq-6",
        question:
          "Cặp ion nào sau đây đều có 18 electron (cấu hình của Argon)?",
        options: ["Na⁺ và F⁻", "K⁺ và Cl⁻", "Mg²⁺ và O²⁻", "Al³⁺ và N³⁻"],
        correctIndex: 1,
        explanation: "K⁺ (19 - 1 = 18e) và Cl⁻ (17 + 1 = 18e).",
      },
    ],
    trueFalse: [
      {
        id: "c3b1-tf-1",
        prompt:
          "Xét quá trình hình thành tinh thể muối ăn Sodium chloride (NaCl) từ Na (Z = 11) và Cl (Z = 17):",
        statements: [
          {
            key: "a",
            text: "Nguyên tử Na nhường 1 electron tạo cation Na⁺ có cấu hình giống Neon.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Nguyên tử Cl nhận 1 electron tạo anion Cl⁻ có cấu hình giống Argon.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Trong tinh thể NaCl, mỗi ion Na⁺ được bao quanh bởi 6 ion Cl⁻.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Muối ăn NaCl rắn khan dẫn điện tốt hơn dung dịch muối ăn.",
            isTrue: false,
          },
        ],
        explanation:
          "a, b, c) Đúng; d) Sai vì NaCl rắn khan không dẫn điện do các ion không chuyển động tự do.",
      },
      {
        id: "c3b1-tf-2",
        prompt: "Xét các tính chất chung của hợp chất ion (như NaCl, MgO, CaF₂):",
        statements: [
          {
            key: "a",
            text: "Hợp chất ion thường tồn tại ở thể rắn trong điều kiện thường.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Hợp chất ion thường có nhiệt độ nóng chảy và nhiệt độ sôi cao.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Tinh thể ion rất dẻo, dễ dát mỏng như kim loại.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Nhiều hợp chất ion tan tốt trong nước tạo dung dịch dẫn điện.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì tinh thể ion cứng nhưng GIÒN (khi bị tác động cơ học, các ion cùng dấu trượt gần nhau đẩy nhau làm vỡ tinh thể).",
      },
    ],
    shortAnswer: [
      {
        id: "c3b1-sa-1",
        question:
          "Trong tinh thể NaCl, mỗi ion Na⁺ được bao quanh trực tiếp bởi bao nhiêu ion Cl⁻?",
        correctAnswer: "6",
        unit: "ion",
        explanation: "Mạng lập phương tâm diện của NaCl có số phối trí là 6.",
      },
      {
        id: "c3b1-sa-2",
        question:
          "Nguyên tử Calcium (Ca, Z = 20) nhường bao nhiêu electron để tạo thành ion Ca²⁺ đạt quy tắc Octet?",
        correctAnswer: "2",
        unit: "electron",
        explanation: "Ca ([Ar]4s²) nhường 2e lớp ngoài cùng để tạo Ca²⁺.",
      },
      {
        id: "c3b1-sa-3",
        question:
          "Cho độ âm điện của Na = 0,93 và Cl = 3,16. Hiệu độ âm điện Δχ giữa Cl và Na là bao nhiêu?",
        correctAnswer: "2,23",
        unit: "",
        explanation: "Δχ = 3,16 - 0,93 = 2,23 (≥ 1,7 ⇒ liên kết ion).",
      },
    ],
    essay: [
      {
        id: "c3b1-es-1",
        question:
          "Viết sơ đồ hình thành liên kết ion trong phân tử Calcium chloride (CaCl₂) từ nguyên tử Ca (Z = 20) và Cl (Z = 17).",
        maxPoints: 2,
        rubric:
          "- Ca → Ca²⁺ + 2e (0,5đ)\n- 2Cl + 2e → 2Cl⁻ (0,5đ)\n- Ca²⁺ + 2Cl⁻ → CaCl₂ (lực hút tĩnh điện giữa các ion trái dấu) (1,0đ)",
      },
      {
        id: "c3b1-es-2",
        question:
          "Giải thích vì sao hợp chất ion NaCl có nhiệt độ nóng chảy cao (801 °C), cứng nhưng giòn, và chỉ dẫn điện khi nóng chảy hoặc hòa tan vào nước.",
        maxPoints: 1.5,
        rubric:
          "- Giải thích t°nc cao do lực hút tĩnh điện mạnh (0,5đ)\n- Giải thích giòn do trượt lớp ion cùng dấu đẩy nhau (0,5đ)\n- Giải thích dẫn điện nhờ ion tự do khi nóng chảy / tan trong nước (0,5đ)",
      },
    ],
  },

  "l10-c3-2": {
    lessonId: "l10-c3-2",
    title: "Bài tập Chương 3 – Bài 2: Liên kết cộng hóa trị",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c3b2-mcq-1",
        question: "Liên kết trong phân tử Cl₂ thuộc loại liên kết nào?",
        options: [
          "Liên kết ion",
          "Liên kết cộng hóa trị không phân cực",
          "Liên kết cộng hóa trị phân cực",
          "Liên kết cho – nhận",
        ],
        correctIndex: 1,
        explanation: "Hai nguyên tử Cl giống nhau (Δχ = 0) ⇒ cộng hóa trị không phân cực.",
      },
      {
        id: "c3b2-mcq-2",
        question:
          "Phân tử nào sau đây có chứa liên kết ba (1 liên kết σ và 2 liên kết π)?",
        options: ["O₂", "N₂", "Cl₂", "H₂O"],
        correctIndex: 1,
        explanation: "N₂ có công thức cấu tạo N≡N gồm 1σ và 2π.",
      },
      {
        id: "c3b2-mcq-3",
        question:
          "Trong phân tử acetylene (H—C≡C—H), tổng số liên kết σ và liên kết π lần lượt là:",
        options: ["3σ và 2π", "2σ và 3π", "3σ và 1π", "4σ và 2π"],
        correctIndex: 0,
        explanation: "2 liên kết đơn C–H (2σ) + 1 liên kết ba C≡C (1σ + 2π) = 3σ và 2π.",
      },
      {
        id: "c3b2-mcq-4",
        question:
          "Tiểu phân nào sau đây có chứa liên kết cho – nhận?",
        options: ["CH₄", "H₂", "NH₄⁺", "Cl₂"],
        correctIndex: 2,
        explanation: "Trong NH₄⁺, nguyên tử N dùng cặp e tự do cho vào AO trống của H⁺.",
      },
      {
        id: "c3b2-mcq-5",
        question:
          "Cho độ âm điện H = 2,20 và O = 3,44. Liên kết O–H trong phân tử H₂O là:",
        options: [
          "Liên kết ion",
          "Liên kết cộng hóa trị không phân cực",
          "Liên kết cộng hóa trị phân cực",
          "Liên kết kim loại",
        ],
        correctIndex: 2,
        explanation: "Δχ = 3,44 - 2,20 = 1,24 ∈ [0,4; 1,7) ⇒ cộng hóa trị phân cực.",
      },
      {
        id: "c3b2-mcq-6",
        question: "Liên kết π (pi) được tạo thành bởi kiểu xen phủ orbital nào?",
        options: [
          "Xen phủ trục s–s",
          "Xen phủ trục s–p",
          "Xen phủ bên giữa hai orbital p song song",
          "Lực hút tĩnh điện giữa cation và anion",
        ],
        correctIndex: 2,
        explanation: "Liên kết π hình thành do xen phủ bên giữa hai orbital p có trục song song.",
      },
    ],
    trueFalse: [
      {
        id: "c3b2-tf-1",
        prompt: "Xét phân tử Carbon dioxide (CO₂, có công thức cấu tạo O=C=O):",
        statements: [
          {
            key: "a",
            text: "Trong phân tử CO₂ có 2 liên kết đôi.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Tổng số liên kết σ là 2 và tổng số liên kết π là 2.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Liên kết C=O là liên kết cộng hóa trị phân cực về phía O.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Do liên kết C=O phân cực nên phân tử CO₂ là phân tử phân cực mạnh.",
            isTrue: false,
          },
        ],
        explanation:
          "a, b, c) Đúng; d) Sai vì CO₂ có cấu tạo thẳng đối xứng nên hai lưỡng cực triệt tiêu nhau ⇒ phân tử không phân cực.",
      },
      {
        id: "c3b2-tf-2",
        prompt: "Xét phân tử Nitrogen (N₂, N≡N) có năng lượng liên kết E_b = 945 kJ/mol:",
        statements: [
          {
            key: "a",
            text: "Hai nguyên tử N dùng chung 3 cặp electron.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Liên kết trong N₂ là liên kết cộng hóa trị không phân cực.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Mỗi nguyên tử N trong N₂ vẫn còn 1 cặp electron hóa trị chưa tham gia liên kết.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Do E_b lớn nên N₂ rất dễ phản ứng hóa học ở nhiệt độ thường.",
            isTrue: false,
          },
        ],
        explanation:
          "a, b, c) Đúng; d) Sai vì năng lượng liên kết càng lớn thì phân tử càng bền và càng trơ về mặt hóa học ở nhiệt độ thường.",
      },
    ],
    shortAnswer: [
      {
        id: "c3b2-sa-1",
        question:
          "Trong phân tử ethylene (CH₂=CH₂), tổng số liên kết σ (sigma) là bao nhiêu?",
        correctAnswer: "5",
        unit: "liên kết σ",
        explanation: "4 liên kết đơn C–H (4σ) + 1 liên kết σ trong C=C = 5 liên kết σ.",
      },
      {
        id: "c3b2-sa-2",
        question:
          "Trong phân tử N₂ (N≡N), có bao nhiêu liên kết π (pi)?",
        correctAnswer: "2",
        unit: "liên kết π",
        explanation: "Liên kết ba gồm 1 liên kết σ và 2 liên kết π.",
      },
      {
        id: "c3b2-sa-3",
        question:
          "Cho độ âm điện của H = 2,20 và Cl = 3,16. Hiệu độ âm điện Δχ trong phân tử HCl là bao nhiêu?",
        correctAnswer: "0,96",
        unit: "",
        explanation: "Δχ = 3,16 - 2,20 = 0,96 (cộng hóa trị phân cực).",
      },
    ],
    essay: [
      {
        id: "c3b2-es-1",
        question:
          "Viết công thức electron, công thức Lewis và công thức cấu tạo của các phân tử: H₂O, NH₃, CH₄ và N₂.",
        maxPoints: 2,
        rubric:
          "- Viết đúng đủ 3 công thức cho H₂O (2 cặp e tự do trên O) (0,5đ)\n- Viết đúng cho NH₃ (1 cặp e tự do trên N) (0,5đ)\n- Viết đúng cho CH₄ (4 liên kết đơn) (0,5đ)\n- Viết đúng cho N₂ (liên kết ba + 1 cặp e tự do mỗi N) (0,5đ)",
      },
      {
        id: "c3b2-es-2",
        question:
          "Trình bày sự hình thành liên kết cho – nhận trong ion ammonium (NH₄⁺) từ phân tử NH₃ và ion H⁺.",
        maxPoints: 1.5,
        rubric:
          "- Chỉ ra trên nguyên tử N của NH₃ còn 1 cặp e hóa trị chưa liên kết và H⁺ có orbital 1s trống (0,75đ)\n- N đóng góp cặp e dùng chung tạo liên kết cho – nhận N → H⁺, cả 4 liên kết N–H trong NH₄⁺ trở nên tương đương (0,75đ)",
      },
    ],
  },

  "l10-c3-3": {
    lessonId: "l10-c3-3",
    title: "Bài tập Chương 3 – Bài 3: Liên kết hydrogen & Tương tác Van der Waals",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c3b3-mcq-1",
        question:
          "Chất nào sau đây có thể tạo liên kết hydrogen giữa các phân tử của nó?",
        options: ["CH₄", "H₂S", "NH₃", "CO₂"],
        correctIndex: 2,
        explanation: "NH₃ có H liên kết trực tiếp với N (độ âm điện lớn, còn cặp e tự do).",
      },
      {
        id: "c3b3-mcq-2",
        question:
          "Nhiệt độ nóng chảy của các đơn chất halogen tăng dần từ F₂ → Cl₂ → Br₂ → I₂ chủ yếu do:",
        options: [
          "Liên kết hydrogen tăng dần",
          "Tương tác Van der Waals tăng dần theo khối lượng phân tử và số electron",
          "Liên kết ion tăng dần",
          "Độ âm điện tăng dần",
        ],
        correctIndex: 1,
        explanation: "M và số electron tăng làm tương tác Van der Waals tăng mạnh.",
      },
      {
        id: "c3b3-mcq-3",
        question:
          "Vì sao H₂O (sôi ở 100 °C) có nhiệt độ sôi cao hơn hẳn H₂S (sôi ở -60 °C)?",
        options: [
          "Vì H₂O có khối lượng phân tử lớn hơn",
          "Vì giữa các phân tử H₂O có liên kết hydrogen liên phân tử",
          "Vì H₂O là hợp chất ion",
          "Vì H₂S không có tương tác Van der Waals",
        ],
        correctIndex: 1,
        explanation: "Liên kết hydrogen giữa các phân tử H₂O làm tăng mạnh nhiệt độ sôi.",
      },
      {
        id: "c3b3-mcq-4",
        question:
          "Thứ tự độ bền GIẢM dần đúng của các loại liên kết / tương tác là:",
        options: [
          "Van der Waals > Hydrogen > Cộng hóa trị",
          "Cộng hóa trị > Hydrogen > Van der Waals",
          "Hydrogen > Cộng hóa trị > Van der Waals",
          "Cộng hóa trị > Van der Waals > Hydrogen",
        ],
        correctIndex: 1,
        explanation: "Liên kết hóa học (ion, cộng hóa trị) ≫ liên kết hydrogen > tương tác Van der Waals.",
      },
      {
        id: "c3b3-mcq-5",
        question: "Ethanol (C₂H₅OH) tan vô hạn trong nước chủ yếu nhờ:",
        options: [
          "Ethanol phản ứng mạnh với nước",
          "Nhóm –OH của ethanol tạo liên kết hydrogen với phân tử H₂O",
          "Ethanol là chất điện li mạnh",
          "Ethanol có liên kết ion",
        ],
        correctIndex: 1,
        explanation: "Nhóm –OH tạo được liên kết hydrogen bền với nước nên tan vô hạn.",
      },
      {
        id: "c3b3-mcq-6",
        question:
          "Trong dãy khí hiếm He, Ne, Ar, Kr, chất có nhiệt độ sôi CAO nhất là:",
        options: ["He", "Ne", "Ar", "Kr"],
        correctIndex: 3,
        explanation: "Kr có số electron và khối lượng nguyên tử lớn nhất nên tương tác Van der Waals mạnh nhất.",
      },
    ],
    trueFalse: [
      {
        id: "c3b3-tf-1",
        prompt: "Xét hiện tượng liên kết hydrogen trong nước (H₂O):",
        statements: [
          {
            key: "a",
            text: "Trong nước đá, mỗi phân tử H₂O tạo tối đa 4 liên kết hydrogen với 4 phân tử H₂O lân cận.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Cấu trúc tinh thể rỗng của nước đá làm khối lượng riêng của nước đá nhỏ hơn nước lỏng.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Liên kết hydrogen bền hơn liên kết cộng hóa trị O–H bên trong phân tử H₂O.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Nhờ liên kết hydrogen mà nước ở trạng thái lỏng ở điều kiện thường.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì liên kết hydrogen là liên kết yếu, yếu hơn rất nhiều so với liên kết cộng hóa trị O–H.",
      },
      {
        id: "c3b3-tf-2",
        prompt: "Xét các chất: HF, HCl, HBr, HI và CH₄:",
        statements: [
          {
            key: "a",
            text: "HF có nhiệt độ sôi cao bất thường so với HCl, HBr, HI nhờ tạo được liên kết hydrogen.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Từ HCl → HBr → HI, nhiệt độ sôi tăng dần do tương tác Van der Waals tăng dần.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Phân tử CH₄ dễ dàng tạo liên kết hydrogen với nước nên tan rất tốt trong nước.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Tương tác Van der Waals tồn tại giữa tất cả các phân tử chất trên.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì C có độ âm điện nhỏ nên CH₄ không tạo liên kết hydrogen và rất ít tan trong nước.",
      },
    ],
    shortAnswer: [
      {
        id: "c3b3-sa-1",
        question:
          "Trong tinh thể nước đá, mỗi phân tử H₂O tạo tối đa bao nhiêu liên kết hydrogen với các phân tử H₂O xung quanh?",
        correctAnswer: "4",
        unit: "liên kết",
        explanation: "Gồm 2 nguyên tử H và 2 cặp e tự do trên O ⇒ tối đa 4 liên kết hydrogen.",
      },
      {
        id: "c3b3-sa-2",
        question:
          "Trong các chất sau: HF, H₂O, NH₃, CH₄, H₂S, CO₂, có bao nhiêu chất tạo được liên kết hydrogen giữa các phân tử của nó?",
        correctAnswer: "3",
        unit: "chất",
        explanation: "Gồm 3 chất: HF, H₂O, NH₃ (H liên kết trực tiếp với F, O, N).",
      },
      {
        id: "c3b3-sa-3",
        question:
          "Trong các chất khí hiếm He, Ne, Ar, Kr, có bao nhiêu chất chỉ tồn tại tương tác Van der Waals (không có liên kết hydrogen)?",
        correctAnswer: "4",
        unit: "chất",
        explanation: "Cả 4 khí hiếm đều là đơn nguyên tử không phân cực nên chỉ có tương tác Van der Waals.",
      },
    ],
    essay: [
      {
        id: "c3b3-es-1",
        question:
          "Giải thích vì sao nước đá nổi trên mặt nước lỏng và hiện tượng này có ý nghĩa gì đối với sinh vật sống dưới nước vào mùa đông?",
        maxPoints: 1.5,
        rubric:
          "- Giải thích cấu trúc tinh thể rỗng do liên kết hydrogen → khối lượng riêng nước đá nhỏ hơn nước lỏng (1,0đ)\n- Ý nghĩa: lớp băng trên mặt giữ nhiệt, bảo vệ sinh vật dưới đáy hồ không bị đóng băng (0,5đ)",
      },
      {
        id: "c3b3-es-2",
        question:
          "Giải thích quy luật biến đổi nhiệt độ sôi của dãy hydrogen halide: HF (19,5 °C), HCl (-85 °C), HBr (-67 °C), HI (-35 °C).",
        maxPoints: 1.5,
        rubric:
          "- HF sôi cao nhất do có liên kết hydrogen liên phân tử (0,75đ)\n- Từ HCl → HBr → HI không có liên kết hydrogen, nhiệt độ sôi tăng dần do khối lượng phân tử và số electron tăng → tương tác Van der Waals tăng (0,75đ)",
      },
    ],
  },

  "l10-c3-4": {
    lessonId: "l10-c3-4",
    title: "Bài tập Chương 3 – Bài 4: Tổng kết chương 3",
    updatedAt: "2026-12-28",
    mcq: [
      {
        id: "c3b4-mcq-1",
        question:
          "Trong phân tử ethylene (CH₂=CH₂), tổng số liên kết σ và liên kết π lần lượt là:",
        options: ["4σ và 1π", "5σ và 1π", "5σ và 2π", "6σ và 1π"],
        correctIndex: 1,
        explanation: "4 C–H (4σ) + 1 C=C (1σ + 1π) ⇒ 5σ và 1π.",
      },
      {
        id: "c3b4-mcq-2",
        question: "Phân tử nào sau đây chứa liên kết ion?",
        options: ["HCl", "NH₃", "KF", "CH₄"],
        correctIndex: 2,
        explanation: "KF tạo bởi kim loại kiềm K và phi kim mạnh nhất F (Δχ = 3,16 ≥ 1,7).",
      },
      {
        id: "c3b4-mcq-3",
        question:
          "Dãy chất nào sau đây đều có thể tạo liên kết hydrogen giữa các phân tử của nó?",
        options: [
          "HF, H₂O, NH₃",
          "HCl, H₂S, PH₃",
          "CH₄, CO₂, N₂",
          "NaCl, MgO, KBr",
        ],
        correctIndex: 0,
        explanation: "Cả HF, H₂O, NH₃ đều có H gắn trực tiếp với F, O, N.",
      },
      {
        id: "c3b4-mcq-4",
        question:
          "Phân tử CO₂ có 2 liên kết C=O phân cực nhưng cả phân tử CO₂ không phân cực vì:",
        options: [
          "Độ âm điện của C bằng O",
          "Cấu tạo thẳng đối xứng làm hai mômen lưỡng cực triệt tiêu nhau",
          "CO₂ là hợp chất ion",
          "CO₂ có liên kết ba bền vững",
        ],
        correctIndex: 1,
        explanation: "Cấu tạo thẳng O=C=O đối xứng nên tổng mômen lưỡng cực bằng 0.",
      },
      {
        id: "c3b4-mcq-5",
        question:
          "Hợp chất nào sau đây vừa có liên kết ion vừa có liên kết cộng hóa trị (kể cả cho – nhận)?",
        options: ["NaCl", "NH₄Cl", "H₂O", "CH₄"],
        correctIndex: 1,
        explanation: "NH₄Cl gồm ion NH₄⁺ (chứa liên kết cộng hóa trị và cho – nhận) hút tĩnh điện với Cl⁻ (liên kết ion).",
      },
      {
        id: "c3b4-mcq-6",
        question: "Phát biểu nào sau đây là SAI?",
        options: [
          "Liên kết ba gồm 1 liên kết σ và 2 liên kết π.",
          "Tinh thể NaCl rắn khan dẫn điện rất tốt.",
          "Liên kết hydrogen yếu hơn liên kết cộng hóa trị.",
          "Tương tác Van der Waals tăng khi khối lượng phân tử và số electron tăng.",
        ],
        correctIndex: 1,
        explanation: "Tinh thể ion rắn khan không dẫn điện vì ion bị giữ cố định ở nút mạng.",
      },
    ],
    trueFalse: [
      {
        id: "c3b4-tf-1",
        prompt:
          "Cho 4 chất sau: NaCl, HCl, Cl₂, H₂O (biết χ: Na = 0,93; H = 2,20; Cl = 3,16; O = 3,44). Xét các nhận định:",
        statements: [
          {
            key: "a",
            text: "NaCl chứa liên kết ion vì Δχ = 2,23 ≥ 1,7.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Cl₂ chứa liên kết cộng hóa trị không phân cực vì Δχ = 0.",
            isTrue: true,
          },
          {
            key: "c",
            text: "HCl và H₂O đều chứa liên kết cộng hóa trị phân cực.",
            isTrue: true,
          },
          {
            key: "d",
            text: "Cả HCl và H₂O đều tạo liên kết hydrogen mạnh giữa các phân tử nên đều ở thể lỏng ở điều kiện thường.",
            isTrue: false,
          },
        ],
        explanation:
          "a, b, c) Đúng; d) Sai vì HCl không tạo được liên kết hydrogen và ở thể khí ở điều kiện thường.",
      },
      {
        id: "c3b4-tf-2",
        prompt:
          "Xét phân tử Ammonia (NH₃) và muối Ammonium chloride (NH₄Cl):",
        statements: [
          {
            key: "a",
            text: "Trong phân tử NH₃ có 3 liên kết cộng hóa trị phân cực N–H.",
            isTrue: true,
          },
          {
            key: "b",
            text: "Khí NH₃ tan rất tốt trong nước nhờ tạo liên kết hydrogen với H₂O.",
            isTrue: true,
          },
          {
            key: "c",
            text: "Trong NH₄Cl chỉ có duy nhất liên kết ion, không có liên kết cộng hóa trị.",
            isTrue: false,
          },
          {
            key: "d",
            text: "Trong ion NH₄⁺ có 1 liên kết cho – nhận.",
            isTrue: true,
          },
        ],
        explanation:
          "a, b, d) Đúng; c) Sai vì NH₄Cl có cả liên kết cộng hóa trị (trong NH₄⁺) lẫn liên kết ion (giữa NH₄⁺ và Cl⁻).",
      },
    ],
    shortAnswer: [
      {
        id: "c3b4-sa-1",
        question:
          "Trong phân tử acetylene (H—C≡C—H), tổng số liên kết (gồm cả σ và π) là bao nhiêu?",
        correctAnswer: "5",
        unit: "liên kết",
        explanation: "Gồm 3 liên kết σ và 2 liên kết π ⇒ tổng cộng 5 liên kết.",
      },
      {
        id: "c3b4-sa-2",
        question:
          "Trong các chất: NaCl, MgO, KBr, H₂O, CO₂, NH₃, có bao nhiêu hợp chất ion?",
        correctAnswer: "3",
        unit: "chất",
        explanation: "3 hợp chất ion là NaCl, MgO, KBr.",
      },
      {
        id: "c3b4-sa-3",
        question:
          "Tổng số cặp electron dùng chung trong phân tử CO₂ (O=C=O) là bao nhiêu?",
        correctAnswer: "4",
        unit: "cặp",
        explanation: "Mỗi liên kết đôi có 2 cặp e dùng chung ⇒ 2 liên kết đôi có 4 cặp e dùng chung.",
      },
    ],
    essay: [
      {
        id: "c3b4-es-1",
        question:
          "Lập bảng so sánh liên kết ion và liên kết cộng hóa trị về: (1) Bản chất hình thành; (2) Hiệu độ âm điện Δχ; (3) Trạng thái & nhiệt độ nóng chảy; (4) Ví dụ minh họa.",
        maxPoints: 2,
        rubric:
          "- Bản chất: lực hút tĩnh điện ion trái dấu vs dùng chung cặp e (0,5đ)\n- Δχ: ≥ 1,7 vs < 1,7 (0,5đ)\n- Trạng thái & t°nc: rắn, t°nc cao vs khí/lỏng/rắn, t°nc thường thấp hơn (0,5đ)\n- Ví dụ đúng: NaCl, MgO vs H₂O, CO₂, Cl₂ (0,5đ)",
      },
      {
        id: "c3b4-es-2",
        question:
          "Sắp xếp các chất sau theo chiều tăng dần nhiệt độ sôi và giải thích: CH₄, H₂S, H₂O, NaCl.",
        maxPoints: 2,
        rubric:
          "- Thứ tự đúng: CH₄ < H₂S < H₂O < NaCl (0,5đ)\n- Giải thích CH₄ < H₂S: đều không có liên kết hydrogen, M(H₂S) > M(CH₄) ⇒ Van der Waals mạnh hơn (0,5đ)\n- Giải thích H₂O > H₂S: có liên kết hydrogen liên phân tử (0,5đ)\n- Giải thích NaCl cao nhất: hợp chất ion có mạng tinh thể rất bền vững (0,5đ)",
      },
    ],
  },
};
