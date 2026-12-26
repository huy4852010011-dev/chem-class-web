export type UserRole = "student" | "teacher";

export interface Announcement {
  id: string;
  title: string;
  content: string;
  tag: "Cá nhân hóa" | "Lịch học" | "Bài tập" | "Kiểm tra";
  createdAt: string;
  isUrgent?: boolean;
}

export interface Assignment {
  id: string;
  week: number;
  title: string;
  topic: string;
  dueDate: string;
  status: "graded" | "submitted" | "pending";
  score?: number;
  maxScore: number;
  studentNote?: string;
  teacherFeedback?: string;
  feedbackTimestamp?: string;
  studentName: string;
}

export interface WeeklyLesson {
  id: string;
  week: number;
  session: string;
  title: string;
  summary: string;
  keyTopics: string[];
  status: "completed" | "current" | "upcoming";
}

export interface ChemFlashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  tip: string;
}

export const CLASS_INVITE_CODE = "CHEM-2026";

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "Bài tập Tuần 12 (Este – Lipit) đã mở nộp bài",
    content:
      "Các bạn hoàn thành 15 câu trắc nghiệm vận dụng và 2 bài tự luận thủy phân este trước 21:00 Chủ nhật nhé. Thầy sẽ chấm chi tiết từng bước cân bằng!",
    tag: "Bài tập",
    createdAt: "Hôm nay · 08:15",
    isUrgent: true,
  },
  {
    id: "ann-2",
    title: "Đã chấm xong bài Kiểm tra nhanh Ancol – Phenol",
    content:
      "Nhấn vào mục Chấm bài & Góp ý để xem nhận xét từng câu và mẹo tránh bẫy đồng phân. Cả lớp tuần này làm rất chắc tay!",
    tag: "Cá nhân hóa",
    createdAt: "Hôm qua · 19:40",
  },
  {
    id: "ann-3",
    title: "Lịch tổng ôn phản ứng Oxi hóa – Khử tuần tới",
    content:
      "Buổi Thứ 4 và Thứ 7 tuần sau chúng ta thực hành bảo toàn electron nhanh trong 30 giây. Nhớ mang bảng tuần hoàn mini nhé.",
    tag: "Lịch học",
    createdAt: "2 ngày trước",
  },
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: "asg-1",
    week: 12,
    title: "Bài tập thủy phân Este & Xà phòng hóa",
    topic: "Chương 1 · Este – Lipit",
    dueDate: "Chủ nhật · 21:00",
    status: "pending",
    maxScore: 10,
    studentName: "Nguyễn Minh Anh",
  },
  {
    id: "asg-2",
    week: 11,
    title: "Luyện tập bài toán đốt cháy Ancol – Phenol",
    topic: "Hóa hữu cơ · Tuần 11",
    dueDate: "Đã nộp · Thứ 7",
    status: "graded",
    score: 9.25,
    maxScore: 10,
    studentNote: "Em đã làm đủ 12 câu, câu 11 em dùng bảo toàn nguyên tố O ạ.",
    teacherFeedback:
      "Bài làm trình bày rất sạch và tư duy bảo toàn O ở câu 11 chuẩn xác! Lưu ý nhỏ ở câu 9: nhớ kiểm tra điều kiện ancol no đơn chức trước khi đặt công thức CnH2n+2O nhé.",
    feedbackTimestamp: "Câu 9 & Câu 11",
    studentName: "Nguyễn Minh Anh",
  },
  {
    id: "asg-3",
    week: 10,
    title: "Phiếu bài tập Hidrocacbon không no & Phản ứng cộng",
    topic: "Hóa hữu cơ · Tuần 10",
    dueDate: "Đã nộp · Tuần trước",
    status: "graded",
    score: 8.75,
    maxScore: 10,
    studentNote: "Em nộp ảnh bài giải chi tiết phần Ankin tác dụng AgNO3/NH3.",
    teacherFeedback:
      "Nắm rất vững phản ứng thế ion bạc của ank-1-in! Cần ôn thêm chút phần tính số mol Br2 phản ứng ở bài hỗn hợp khí để tốc độ nhanh hơn.",
    feedbackTimestamp: "Bài 4 · Ý b",
    studentName: "Nguyễn Minh Anh",
  },
  {
    id: "asg-4",
    week: 12,
    title: "Bài tập thủy phân Este & Xà phòng hóa",
    topic: "Chương 1 · Este – Lipit",
    dueDate: "Đã nộp · Hôm nay 14:20",
    status: "submitted",
    maxScore: 10,
    studentNote: "Thầy chấm giúp em câu tìm công thức este hai chức ở cuối phiếu ạ!",
    studentName: "Trần Gia Huy",
  },
];

export const WEEKLY_ROADMAP: WeeklyLesson[] = [
  {
    id: "les-1",
    week: 12,
    session: "Buổi 1 · Thứ 4 (19:00)",
    title: "Cấu tạo, gọi tên & tính chất vật lý của Este",
    summary: "Hiểu bản chất nhóm -COO-, mẹo gọi tên chuẩn IUPAC và so sánh nhiệt độ sôi.",
    keyTopics: ["Đồng phân Este", "Nhiệt độ sôi", "Mùi hương đặc trưng"],
    status: "completed",
  },
  {
    id: "les-2",
    week: 12,
    session: "Buổi 2 · Thứ 7 (19:00)",
    title: "Phản ứng thủy phân Este trong môi trường Axit & Kiềm",
    summary: "Phân biệt phản ứng thuận nghịch và xà phòng hóa, xử lý bài toán este của phenol.",
    keyTopics: ["Xà phòng hóa", "Este của Phenol", "Bảo toàn khối lượng"],
    status: "current",
  },
  {
    id: "les-3",
    week: 13,
    session: "Buổi 1 · Thứ 4 tuần sau",
    title: "Lipit – Chất béo & Phản ứng Hidro hóa",
    summary: "Công thức triolein, tristearin, tripalmitin và phương pháp quy đổi chất béo.",
    keyTopics: ["Chất béo", "Quy đổi đồng đẳng", "Chỉ số xà phòng hóa"],
    status: "upcoming",
  },
  {
    id: "les-4",
    week: 13,
    session: "Buổi 2 · Thứ 7 tuần sau",
    title: "Tổng ôn & Mini-test 30 phút Chương Este – Lipit",
    summary: "Luyện đề tốc độ cao 25 câu chuẩn cấu trúc THPT Quốc gia & chữa lỗi hay gặp.",
    keyTopics: ["Đề chuẩn 9+", "Mẹo giải nhanh", "Chữa lỗi sai"],
    status: "upcoming",
  },
];

export const CHEM_FLASHCARDS: ChemFlashcard[] = [
  {
    id: "fc-1",
    category: "Este – Lipit",
    front: "RCOOR' + NaOH (t°) → ?",
    back: "RCOONa + R'OH (Phản ứng xà phòng hóa — một chiều)",
    tip: "Nếu R' gắn trực tiếp vòng benzen (este của phenol), cần 2 mol NaOH và thu được 2 muối + H₂O!",
  },
  {
    id: "fc-2",
    category: "Vô cơ cốt lõi",
    front: "Quy tắc Bảo toàn Electron",
    back: "∑ n(e cho) = ∑ n(e nhận)",
    tip: "Chỉ cần xác định trạng thái đầu và cuối của nguyên tố thay đổi số oxi hóa, bỏ qua các giai đoạn trung gian.",
  },
  {
    id: "fc-3",
    category: "Nhận biết nhanh",
    front: "Thuốc thử nhận biết Ank-1-in (có nối ba đầu mạch)?",
    back: "Dung dịch AgNO₃ trong NH₃ → Kết tủa vàng nhạt",
    tip: "Ví dụ: CH≡CH + 2AgNO₃ + 2NH₃ → AgC≡CAg↓ + 2NH₄NO₃.",
  },
  {
    id: "fc-4",
    category: "Hóa hữu cơ",
    front: "Công thức tính nhanh số liên kết π (độ bất bão hòa k)?",
    back: "k = (2C + 2 − H + N) / 2",
    tip: "Este no, đơn chức, mạch hở có k = 1 (1 liên kết π trong nhóm -COO-) → Công thức CₙH₂ₙO₂ (n ≥ 2).",
  },
];
