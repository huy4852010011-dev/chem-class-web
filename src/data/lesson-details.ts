import { CHEMISTRY_ROADMAP_STAGES } from "./chemistry-roadmap";
import { LESSONS_GRADE_10 } from "./lessons-grade10";
import { LESSONS_GRADE_10_EXTRA } from "./lessons-grade10-extra";
import { LESSONS_GRADE_11 } from "./lessons-grade11";
import { LESSONS_GRADE_11_EXTRA } from "./lessons-grade11-extra";
import { LESSONS_GRADE_12 } from "./lessons-grade12";
import { LESSONS_GRADE_12_EXTRA } from "./lessons-grade12-extra";
import { LESSONS_EXAM_PREP } from "./lessons-exam-prep";

export interface LessonTheorySection {
  heading: string;
  bullets: string[];
  formulaBox?: string;
  note?: string;
}

export interface OnlineQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonDetailData {
  id: string;
  stageCode: string;
  stageName: string;
  chapterNum: number;
  chapterTitle: string;
  title: string;
  duration: string;
  meetLink: string;
  meetSchedule: string;
  wordLink: string;
  wordFileName: string;
  pdfLink: string;
  pdfFileName: string;
  objectives: string[];
  theorySections: LessonTheorySection[];
  workedExample: {
    prompt: string;
    steps: string[];
    answer: string;
  };
  onlineExercises: OnlineQuestion[];
}

export const LESSON_DETAILS_MAP: Record<string, LessonDetailData> = {
  "l10-c1-1": {
    id: "l10-c1-1",
    stageCode: "L10",
    stageName: "Hóa học Lớp 10",
    chapterNum: 1,
    chapterTitle: "Cấu tạo nguyên tử",
    title: "Bài 1: Thành phần của nguyên tử",
    duration: "45 phút",
    meetLink: "https://meet.google.com/new",
    meetSchedule: "Thứ 3 & Thứ 5 • 19:30 – 21:00 • Phòng Hóa 10 Thầy Huy",
    wordLink: "https://docs.google.com/document/u/0/",
    wordFileName: "Bai1_ThanhPhanCuaNguyenTu_DeLuyenTap.docx",
    pdfLink: "https://drive.google.com/",
    pdfFileName: "Bai1_ThanhPhanCuaNguyenTu_DeLuyenTap.pdf",
    objectives: [
      "Trình bày được thành phần cấu tạo của nguyên tử gồm lớp vỏ (electron) và hạt nhân (proton, neutron), cùng các thí nghiệm lịch sử của Thomson và Rutherford.",
      "So sánh được kích thước, khối lượng và điện tích của 3 loại hạt cơ bản: proton (p), neutron (n), electron (e).",
      "Vận dụng mối liên hệ giữa các hạt để giải bài tập tính số hạt cơ bản trong nguyên tử trung hòa điện và ion đơn giản.",
    ],
    theorySections: [
      {
        heading: "1. Cấu tạo chung & các thí nghiệm lịch sử",
        bullets: [
          "Nguyên tử là hạt vô cùng nhỏ, trung hòa về điện, gồm 2 phần chính:",
          "• Vỏ nguyên tử: gồm các hạt electron (kí hiệu e) mang điện tích âm (-1), chuyển động rất nhanh xung quanh hạt nhân.",
          "• Hạt nhân nguyên tử: nằm ở tâm nguyên tử, gồm hạt proton (kí hiệu p) mang điện tích dương (+1) và hạt neutron (kí hiệu n) không mang điện (0).",
          "• Thí nghiệm J.J. Thomson (1897): tia âm cực bị lệch về bản cực dương chứng tỏ nguyên tử chứa hạt mang điện âm là electron.",
          "• Thí nghiệm bắn phá lá vàng mỏng của E. Rutherford (1911): hầu hết hạt alpha đi thẳng, rất ít bị lệch hoặc bật ngược trở lại ⇒ nguyên tử có cấu tạo rỗng và có hạt nhân mang điện dương, kích thước rất nhỏ ở tâm.",
        ],
        note: "Lưu ý: Nguyên tử Hydrogen phổ biến nhất (¹₁H) chỉ có 1 proton và 1 electron, KHÔNG có hạt neutron.",
      },
      {
        heading: "2. Kích thước, khối lượng và điện tích các hạt cơ bản",
        bullets: [
          "Kích thước: Đường kính nguyên tử cỡ 10⁻¹⁰ m (= 1 Å = 100 pm); đường kính hạt nhân cỡ 10⁻¹⁴ m (nhỏ hơn khoảng 10⁴ lần so với nguyên tử ⇒ phần lớn không gian nguyên tử là rỗng).",
          "Đơn vị khối lượng nguyên tử: 1 amu = 1/12 khối lượng nguyên tử ¹²C ≈ 1,6605 × 10⁻²⁷ kg.",
          "Proton (p): mₚ ≈ 1,673 × 10⁻²⁷ kg ≈ 1 amu; điện tích qₚ = +1,602 × 10⁻¹⁹ C (điện tích tương đối +1).",
          "Neutron (n): mₙ ≈ 1,675 × 10⁻²⁷ kg ≈ 1 amu; không mang điện (điện tích 0).",
          "Electron (e): mₑ ≈ 9,109 × 10⁻³¹ kg ≈ 0,00055 amu; điện tích qₑ = -1,602 × 10⁻¹⁹ C (điện tích tương đối -1).",
        ],
        formulaBox:
          "Vì mₑ ≪ mₚ ≈ mₙ nên khối lượng nguyên tử tập trung hầu hết ở hạt nhân.\nTrong nguyên tử trung hòa điện: Số proton (p) = Số electron (e) = Z",
      },
      {
        heading: "3. Công thức giải nhanh bài tập tổng số hạt",
        bullets: [
          "Tổng số hạt cơ bản trong nguyên tử: S = p + n + e = 2Z + N.",
          "Số hạt mang điện: 2Z (gồm proton và electron).",
          "Số hạt không mang điện: N (neutron).",
          "Điều kiện bền với các nguyên tố phổ biến (2 ≤ Z ≤ 82): 1 ≤ N/Z ≤ 1,5 ⇒ S/3,5 ≤ Z ≤ S/3.",
          "Với ion Mⁿ⁺: số e = Z - n; với ion Xᵐ⁻: số e = Z + m (số p và số n giữ nguyên).",
        ],
        formulaBox: "S = 2Z + N   |   Hạt mang điện = 2Z   |   S/3,5 ≤ Z ≤ S/3",
      },
    ],
    workedExample: {
      prompt:
        "Nguyên tử của nguyên tố X có tổng số hạt cơ bản (p, n, e) là 34. Trong đó, số hạt mang điện nhiều hơn số hạt không mang điện là 10. Xác định số hạt p, n, e của X.",
      steps: [
        "Gọi số proton = số electron = Z, số neutron = N.",
        "Theo đề bài ta có hệ phương trình: (1) 2Z + N = 34 và (2) 2Z - N = 10.",
        "Cộng vế theo vế (1) và (2): 4Z = 44 ⇒ Z = 11.",
        "Thay Z = 11 vào (1): N = 34 - 2×11 = 12.",
      ],
      answer: "p = e = 11; n = 12 (Nguyên tố Sodium – Na).",
    },
    onlineExercises: [
      {
        id: "q1",
        question: "Thành phần cấu tạo của hạt nhân nguyên tử gồm các loại hạt nào?",
        options: [
          "Proton và electron",
          "Proton và neutron",
          "Neutron và electron",
          "Proton, neutron và electron",
        ],
        correctIndex: 1,
        explanation:
          "Hạt nhân nằm ở tâm nguyên tử gồm hạt proton (mang điện +) và hạt neutron (không mang điện). Electron nằm ở lớp vỏ nguyên tử.",
      },
      {
        id: "q2",
        question: "Trong nguyên tử, loại hạt nào có khối lượng nhỏ nhất (không đáng kể so với 2 loại hạt còn lại)?",
        options: ["Proton", "Neutron", "Electron", "Hạt nhân"],
        correctIndex: 2,
        explanation:
          "Khối lượng electron ≈ 0,00055 amu, nhỏ hơn khoảng 1836 lần so với proton và neutron (≈ 1 amu).",
      },
      {
        id: "q3",
        question: "Vì sao nguyên tử luôn trung hòa về điện?",
        options: [
          "Vì số hạt proton bằng số hạt neutron",
          "Vì số hạt proton bằng số hạt electron",
          "Vì hạt nhân không mang điện tích",
          "Vì neutron trung hòa điện tích của electron",
        ],
        correctIndex: 1,
        explanation:
          "Mỗi proton mang điện tích +1, mỗi electron mang điện tích -1. Trong nguyên tử, số p = số e nên tổng điện tích bằng 0.",
      },
      {
        id: "q4",
        question:
          "Nguyên tử nguyên tố X có 13 proton và 14 neutron. Tổng số hạt cơ bản (p, n, e) trong nguyên tử X là:",
        options: ["27", "39", "40", "41"],
        correctIndex: 2,
        explanation:
          "Vì nguyên tử trung hòa điện nên e = p = 13. Tổng số hạt = p + n + e = 13 + 14 + 13 = 40 hạt.",
      },
      {
        id: "q5",
        question:
          "Tổng số hạt cơ bản trong nguyên tử nguyên tố Y là 52, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 16. Số proton của Y là:",
        options: ["16", "17", "18", "19"],
        correctIndex: 1,
        explanation:
          "Ta có hệ: 2Z + N = 52 và 2Z - N = 16 ⇒ 4Z = 68 ⇒ Z = 17 (Chlorine – Cl).",
      },
      {
        id: "q6",
        question: "Phát biểu nào sau đây là SAI khi nói về kích thước và khối lượng nguyên tử?",
        options: [
          "Đường kính nguyên tử lớn hơn đường kính hạt nhân khoảng 10⁴ lần.",
          "Khối lượng nguyên tử tập trung chủ yếu ở hạt nhân.",
          "1 amu có giá trị bằng 1/12 khối lượng nguyên tử carbon-12.",
          "Tất cả các hạt nhân nguyên tử đều chứa cả proton và neutron.",
        ],
        correctIndex: 3,
        explanation:
          "Sai ở đáp án D vì hạt nhân nguyên tử Hydrogen (¹₁H) chỉ có 1 proton, không có neutron.",
      },
    ],
  },
  ...LESSONS_GRADE_10,
  ...LESSONS_GRADE_10_EXTRA,
  ...LESSONS_GRADE_11,
  ...LESSONS_GRADE_11_EXTRA,
  ...LESSONS_GRADE_12,
  ...LESSONS_GRADE_12_EXTRA,
  ...LESSONS_EXAM_PREP,
};

/**
 * Resolve lesson detail by ID; falls back gracefully for any roadmap lesson
 * so every lesson in the Spiral Notebook opens a complete study page.
 */
export function getLessonDetailById(lessonId: string): LessonDetailData {
  if (LESSON_DETAILS_MAP[lessonId]) {
    return LESSON_DETAILS_MAP[lessonId];
  }

  // Search roadmap stages to build a tailored detail page automatically
  for (const stage of CHEMISTRY_ROADMAP_STAGES) {
    for (const ch of stage.chapters) {
      const found = ch.lessons.find((l) => l.id === lessonId);
      if (found) {
        return {
          id: found.id,
          stageCode: stage.code,
          stageName: `Hóa học ${stage.shortLabel}`,
          chapterNum: ch.num,
          chapterTitle: ch.title,
          title: found.title,
          duration: "45 phút",
          meetLink: "https://meet.google.com/new",
          meetSchedule: `Phòng học trực tuyến • ${stage.shortLabel} • Thầy Huy`,
          wordLink: "https://docs.google.com/document/u/0/",
          wordFileName: `${found.id}_BaiTapTuLuyen.docx`,
          pdfLink: "https://drive.google.com/",
          pdfFileName: `${found.id}_BaiTapTuLuyen.pdf`,
          objectives: [
            `Nắm vững khái niệm cốt lõi và bản chất hóa học của bài "${found.title}".`,
            `Biết cách vận dụng công thức, phương trình đặc trưng trong Chương ${ch.num}: ${ch.title}.`,
            "Hoàn thành bộ câu hỏi trắc nghiệm online và tải phiếu bài tập tự luyện về ôn thêm.",
          ],
          theorySections: [
            {
              heading: `1. Trọng tâm kiến thức — ${found.title}`,
              bullets: [
                `Bài học thuộc Chương ${ch.num}: ${ch.title} (${stage.shortLabel} – GDPT 2018).`,
                "Đọc kỹ định nghĩa, ghi nhớ các đại lượng/công thức và lưu ý các trường hợp ngoại lệ hay ra trong đề kiểm tra.",
                "Trong giờ Google Meet, thầy Huy sẽ chữa chi tiết các dạng bài từ nhận biết đến vận dụng.",
              ],
            },
            {
              heading: "2. Phương pháp học & ghi nhớ nhanh",
              bullets: [
                "Bước 1: Đọc trước phần tóm tắt lý thuyết và tải file PDF/Word bài tập bên dưới.",
                "Bước 2: Làm bài tập online ngay trên trang để kiểm tra mức độ hiểu bài.",
                "Bước 3: Tham gia lớp Google Meet để hỏi đáp những câu còn băn khoăn.",
              ],
            },
          ],
          workedExample: {
            prompt: `Bài tập mẫu khởi động cho "${found.title}" (${ch.title}):`,
            steps: [
              "Đọc kỹ dữ kiện đề bài, xác định các đại lượng hoặc chất tham gia phản ứng.",
              "Áp dụng định luật bảo toàn hoặc công thức trọng tâm của chương.",
              "Kiểm tra lại đơn vị và kết luận đáp số cuối cùng.",
            ],
            answer: "Hoàn thành phần bài tập online bên dưới để chấm điểm tự động ngay!",
          },
          onlineExercises: [
            {
              id: `${found.id}-q1`,
              question: `Mục tiêu quan trọng nhất khi học "${found.title}" là gì?`,
              options: [
                "Học thuộc lòng máy móc không cần hiểu bản chất",
                "Hiểu bản chất hóa học, nắm công thức và làm được bài tập vận dụng",
                "Bỏ qua phần lý thuyết chỉ xem đáp án",
                "Chỉ cần đọc lướt tiêu đề bài học",
              ],
              correctIndex: 1,
              explanation:
                "Hóa học GDPT 2018 chú trọng hiểu bản chất hiện tượng và vận dụng giải quyết vấn đề thực tiễn.",
            },
            {
              id: `${found.id}-q2`,
              question: "Sau khi hoàn thành bài tập online, em nên làm gì tiếp theo?",
              options: [
                "Xem kỹ lời giải các câu sai và đánh dấu hoàn thành bài học trên Lộ trình",
                "Đóng trang ngay mà không xem giải thích",
                "Không cần ôn lại trước kiểm tra",
                "Xóa toàn bộ ghi chép",
              ],
              correctIndex: 0,
              explanation:
                "Xem kỹ lời giải chi tiết giúp tránh lặp lại lỗi sai khi làm bài kiểm tra trên lớp và thi THPTQG.",
            },
          ],
        };
      }
    }
  }

  return LESSON_DETAILS_MAP["l10-c1-1"];
}
