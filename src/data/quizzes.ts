import { QuizQuestion } from "@/lib/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    type: "element",
    grade: 8,
    topic: "Bảng tuần hoàn",
    prompt: "Nguyên tố nào là nguyên tử trung tâm của phân tử diệp lục (Chlorophyll) giúp thực vật quang hợp?",
    options: ["Iron (Fe)", "Magnesium (Mg)", "Calcium (Ca)", "Potassium (K)"],
    correctIndex: 1,
    explanation:
      "Magnesium (Mg) nằm ở trung tâm vòng porphyrin của phân tử diệp lục, đóng vai trò then chốt trong việc hấp thụ ánh sáng mặt trời.",
    points: 20,
  },
  {
    id: "q2",
    type: "equation",
    grade: 8,
    topic: "Cân bằng phương trình",
    prompt: "Tổng hệ số nguyên tối giản của phương trình: Al + O₂ → Al₂O₃ là bao nhiêu?",
    options: ["5", "7", "9", "11"],
    correctIndex: 2,
    explanation:
      "Phương trình cân bằng là: 4Al + 3O₂ → 2Al₂O₃. Tổng hệ số = 4 + 3 + 2 = 9.",
    points: 25,
  },
  {
    id: "q3",
    type: "formula",
    grade: 9,
    topic: "Hợp chất vô cơ",
    prompt: "Công thức hóa học của đá vôi — thành phần chính tạo nên ngọc trai và thạch nhũ hang động — là:",
    options: ["CaO", "Ca(OH)₂", "CaCO₃", "CaSO₄"],
    correctIndex: 2,
    explanation:
      "Canxi cacbonat (CaCO₃) là thành phần chính của đá vôi, đá cẩm thạch, vỏ sò và ngọc trai.",
    points: 20,
  },
  {
    id: "q4",
    type: "multiple-choice",
    grade: 10,
    topic: "Liên kết hóa học",
    prompt: "Vì sao nước (H₂O) có nhiệt độ sôi cao bất thường (100 °C) so với H₂S (-60 °C)?",
    options: [
      "Do khối lượng phân tử H₂O lớn hơn H₂S",
      "Do giữa các phân tử H₂O có liên kết hydrogen liên phân tử",
      "Do H₂O là hợp chất ion",
      "Do phân tử H₂O có cấu trúc thẳng",
    ],
    correctIndex: 1,
    explanation:
      "Oxygen có độ âm điện lớn và kích thước nhỏ nên các phân tử H₂O tạo mạng lưới liên kết hydrogen bền vững với nhau.",
    points: 25,
  },
  {
    id: "q5",
    type: "true-false",
    grade: 11,
    topic: "Cân bằng hóa học",
    prompt: "Đúng hay Sai: Chất xúc tác làm chuyển dịch cân bằng hóa học theo chiều thuận để tăng hiệu suất phản ứng.",
    options: ["Đúng", "Sai"],
    correctIndex: 1,
    explanation:
      "Sai! Chất xúc tác làm tăng tốc độ của cả phản ứng thuận và phản ứng nghịch như nhau, giúp hệ nhanh đạt cân bằng hơn chứ KHÔNG làm chuyển dịch cân bằng.",
    points: 25,
  },
  {
    id: "q6",
    type: "multiple-choice",
    grade: 12,
    topic: "Hóa học hữu cơ",
    prompt: "Trong tự nhiên, sắc tố Anthocyanin giúp hoa cẩm tú cầu đổi màu theo độ pH của đất. Đất có pH thấp (đất chua) thường cho hoa màu gì?",
    options: ["Màu xanh lam", "Màu hồng phấn", "Màu vàng rực", "Màu đen tuyền"],
    correctIndex: 0,
    explanation:
      "Trong đất chua (pH < 5.5), ion Al³⁺ dễ tan hơn và tạo phức với sắc tố anthocyanin trong cánh hoa cẩm tú cầu, tạo nên sắc xanh lam.",
    points: 30,
  },
  {
    id: "q7",
    type: "element",
    grade: 10,
    topic: "Nguyên tố & Ánh sáng",
    prompt: "Khi đốt muối của nguyên tố nào trên ngọn lửa đèn khí, ta quan sát thấy ngọn lửa màu tím hoa cà (lilac)?",
    options: ["Sodium (Na)", "Copper (Cu)", "Potassium (K)", "Barium (Ba)"],
    correctIndex: 2,
    explanation:
      "Ion K⁺ khi bị kích thích phát xạ ánh sáng có bước sóng đặc trưng màu tím hoa cà (lilac).",
    points: 20,
  },
  {
    id: "q8",
    type: "equation",
    grade: 9,
    topic: "Phản ứng trao đổi",
    prompt: "Cặp chất nào sau đây phản ứng với nhau tạo ra kết tủa trắng không tan trong axit mạnh?",
    options: [
      "NaCl và KNO₃",
      "BaCl₂ và H₂SO₄",
      "NaOH và HCl",
      "K₂CO₃ và NaOH",
    ],
    correctIndex: 1,
    explanation:
      "BaCl₂ + H₂SO₄ → BaSO₄↓ (trắng) + 2HCl. Kết tủa BaSO₄ rất bền, không tan trong nước và các axit thông thường.",
    points: 25,
  },
];
