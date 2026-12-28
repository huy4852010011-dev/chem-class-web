export type RoadmapLessonKind = "typing" | "knowledge" | "iupac" | "exam";

export interface RoadmapLesson {
  id: string;
  kind: RoadmapLessonKind;
  kindLabel: string;
  title: string;
  defaultDone?: boolean;
}

export interface RoadmapChapter {
  num: number;
  title: string;
  totalLessons: number;
  lessons: RoadmapLesson[];
}

export interface RoadmapStage {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  targetBadge?: string;
  totalFormulasLearned: number;
  chapters: RoadmapChapter[];
}

const makeLessons = (
  prefix: string,
  items: { kind: RoadmapLessonKind; title: string; defaultDone?: boolean }[]
): RoadmapLesson[] => {
  const labelMap: Record<RoadmapLessonKind, string> = {
    typing: "Gõ phương trình",
    knowledge: "Sơ đồ & Lý thuyết",
    iupac: "Phát âm IUPAC",
    exam: "Mini-đề THPTQG",
  };
  return items.map((it, idx) => ({
    id: `${prefix}-${idx + 1}`,
    kind: it.kind,
    kindLabel: labelMap[it.kind],
    title: it.title,
    defaultDone: it.defaultDone,
  }));
};

export const CHEMISTRY_ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: "l10",
    code: "L10",
    name: "Chặng Lớp 10.",
    shortLabel: "Lớp 10",
    totalFormulasLearned: 28,
    chapters: [
      {
        num: 1,
        title: "Cấu tạo nguyên tử",
        totalLessons: 5,
        lessons: makeLessons("l10-c1", [
          { kind: "knowledge", title: "Bài 1: Thành phần của nguyên tử", defaultDone: true },
          { kind: "knowledge", title: "Bài 2: Nguyên tố hóa học và đồng vị" },
          { kind: "knowledge", title: "Bài 3: Cấu trúc lớp vỏ electron" },
          { kind: "typing", title: "Bài 4: Cách viết cấu hình electron" },
          { kind: "exam", title: "Bài 5: Ôn tập và Đề kiểm tra" },
        ]),
      },
      {
        num: 2,
        title: "Bảng tuần hoàn nguyên tố",
        totalLessons: 9,
        lessons: makeLessons("l10-c2", [
          { kind: "knowledge", title: "Quy luật biến đổi bán kính & độ âm điện" },
          { kind: "iupac", title: "Nhóm IA, IIA, VIIA chuẩn IUPAC" },
          { kind: "typing", title: "Công thức oxide cao nhất & hydroxide" },
          { kind: "exam", title: "Mini-đề Bảng tuần hoàn" },
        ]),
      },
      {
        num: 3,
        title: "Liên kết hóa học & Quy tắc Octet",
        totalLessons: 4,
        lessons: makeLessons("l10-c3", [
          { kind: "knowledge", title: "Bài 1: Quy tắc Octet & Liên kết ion" },
          { kind: "knowledge", title: "Bài 2: Liên kết cộng hóa trị" },
          { kind: "knowledge", title: "Bài 3: Liên kết hydrogen & Tương tác Van der Waals" },
          { kind: "exam", title: "Bài 4: Tổng kết chương 3" },
        ]),
      },
      {
        num: 4,
        title: "Phản ứng oxi hóa – khử",
        totalLessons: 12,
        lessons: makeLessons("l10-c4", [
          { kind: "knowledge", title: "Quy tắc xác định số oxi hóa" },
          { kind: "typing", title: "Cân bằng thăng bằng electron (1)" },
          { kind: "typing", title: "Cân bằng thăng bằng electron (2)" },
          { kind: "exam", title: "Mini-đề Oxi hóa – khử" },
        ]),
      },
      {
        num: 5,
        title: "Năng lượng hóa học (Enthalpy)",
        totalLessons: 8,
        lessons: makeLessons("l10-c5", [
          { kind: "knowledge", title: "Phản ứng tỏa nhiệt & thu nhiệt" },
          { kind: "typing", title: "Tính ΔrH°298 theo nhiệt tạo thành" },
          { kind: "exam", title: "Mini-đề Năng lượng hóa học" },
        ]),
      },
      {
        num: 6,
        title: "Tốc độ phản ứng hóa học",
        totalLessons: 7,
        lessons: makeLessons("l10-c6", [
          { kind: "knowledge", title: "Định luật tác dụng khối lượng" },
          { kind: "knowledge", title: "5 yếu tố ảnh hưởng tốc độ phản ứng" },
          { kind: "exam", title: "Mini-đề Tốc độ phản ứng" },
        ]),
      },
      {
        num: 7,
        title: "Nhóm Halogen (F, Cl, Br, I)",
        totalLessons: 11,
        lessons: makeLessons("l10-c7", [
          { kind: "iupac", title: "Phát âm Fluorine, Chlorine, Bromine, Iodine" },
          { kind: "typing", title: "Phản ứng Halogen với kim loại & H2" },
          { kind: "typing", title: "Tính tẩy màu của nước Javel & Cl2" },
          { kind: "exam", title: "Mini-đề Nhóm Halogen" },
        ]),
      },
      {
        num: 8,
        title: "Hydrogen halide & Muối halide",
        totalLessons: 9,
        lessons: makeLessons("l10-c8", [
          { kind: "knowledge", title: "Nhận biết ion F⁻, Cl⁻, Br⁻, I⁻ bằng AgNO3" },
          { kind: "typing", title: "Phản ứng tạo kết tủa AgCl, AgBr, AgI" },
          { kind: "exam", title: "Mini-đề Muối halide" },
        ]),
      },
      {
        num: 9,
        title: "Chuyên đề: Cơ sở hóa học lượng tử",
        totalLessons: 6,
        lessons: makeLessons("l10-c9", [
          { kind: "knowledge", title: "Lai hóa sp, sp2, sp3 & Hình học phân tử" },
          { kind: "exam", title: "Bài tập vận dụng hình học phân tử" },
        ]),
      },
      {
        num: 10,
        title: "Chuyên đề: Hóa học phòng chống cháy nổ",
        totalLessons: 6,
        lessons: makeLessons("l10-c10", [
          { kind: "knowledge", title: "Tam giác cháy & Nguyên tắc dập tắt đám cháy" },
          { kind: "exam", title: "Câu hỏi thực tế phòng chống cháy nổ" },
        ]),
      },
      {
        num: 11,
        title: "Tổng ôn Học kì I Hóa 10",
        totalLessons: 8,
        lessons: makeLessons("l10-c11", [
          { kind: "knowledge", title: "Sơ đồ tư duy Chương 1 – 4" },
          { kind: "exam", title: "Đề thi thử Học kì I chuẩn GDPT 2018" },
        ]),
      },
      {
        num: 12,
        title: "Tổng ôn Học kì II Hóa 10",
        totalLessons: 8,
        lessons: makeLessons("l10-c12", [
          { kind: "knowledge", title: "Sơ đồ tư duy Chương 5 – 7" },
          { kind: "exam", title: "Đề thi thử Cuối năm Hóa 10" },
        ]),
      },
    ],
  },
  {
    id: "l11",
    code: "L11",
    name: "Chặng Lớp 11.",
    shortLabel: "Lớp 11",
    totalFormulasLearned: 46,
    chapters: [
      {
        num: 1,
        title: "Cân bằng hóa học & Nguyên lí Le Chatelier",
        totalLessons: 10,
        lessons: makeLessons("l11-c1", [
          { kind: "knowledge", title: "Phản ứng thuận nghịch & Hằng số Kc", defaultDone: true },
          { kind: "typing", title: "Cân bằng trong dung dịch nước & pH" },
          { kind: "knowledge", title: "Thuyết Brønsted – Lowry về Acid – Base" },
          { kind: "exam", title: "Mini-đề Cân bằng hóa học" },
        ]),
      },
      {
        num: 2,
        title: "Nitrogen & Hợp chất Ammonia",
        totalLessons: 11,
        lessons: makeLessons("l11-c2", [
          { kind: "iupac", title: "Phát âm Nitrogen, Ammonia, Ammonium" },
          { kind: "typing", title: "Tổng hợp NH3 theo quy trình Haber" },
          { kind: "typing", title: "Phản ứng của HNO3 với kim loại" },
          { kind: "exam", title: "Mini-đề Nitrogen" },
        ]),
      },
      {
        num: 3,
        title: "Sulfur & Sulfuric acid",
        totalLessons: 10,
        lessons: makeLessons("l11-c3", [
          { kind: "knowledge", title: "Mưa acid & Khí thải SO2" },
          { kind: "typing", title: "H2SO4 đặc nóng tác dụng kim loại" },
          { kind: "exam", title: "Mini-đề Sulfur – H2SO4" },
        ]),
      },
      {
        num: 4,
        title: "Đại cương Hóa học hữu cơ",
        totalLessons: 9,
        lessons: makeLessons("l11-c4", [
          { kind: "knowledge", title: "Phổ hồng ngoại IR & Phổ khối lượng MS" },
          { kind: "knowledge", title: "Tách biệt & Tinh chế hợp chất hữu cơ" },
          { kind: "exam", title: "Mini-đề Đại cương Hữu cơ" },
        ]),
      },
      {
        num: 5,
        title: "Alkane & Nguồn nhiên liệu",
        totalLessons: 9,
        lessons: makeLessons("l11-c5", [
          { kind: "iupac", title: "Danh pháp thay thế Alkane (Meth – Dec)" },
          { kind: "typing", title: "Phản ứng thế halogen & Cracking" },
          { kind: "exam", title: "Mini-đề Alkane" },
        ]),
      },
      {
        num: 6,
        title: "Hydrocarbon không no (Alkene – Alkyne)",
        totalLessons: 12,
        lessons: makeLessons("l11-c6", [
          { kind: "knowledge", title: "Đồng phân hình học cis – trans" },
          { kind: "typing", title: "Quy tắc cộng Markovnikov & Trùng hợp" },
          { kind: "typing", title: "Phản ứng Alkyne với AgNO3/NH3" },
          { kind: "exam", title: "Mini-đề Alkene – Alkyne" },
        ]),
      },
      {
        num: 7,
        title: "Arene (Hydrocarbon thơm)",
        totalLessons: 8,
        lessons: makeLessons("l11-c7", [
          { kind: "knowledge", title: "Cấu trúc vòng Benzene & Quy tắc thế" },
          { kind: "typing", title: "Nitro hóa & Oxi hóa nhánh Toluene" },
          { kind: "exam", title: "Mini-đề Arene" },
        ]),
      },
      {
        num: 8,
        title: "Dẫn xuất Halogen",
        totalLessons: 7,
        lessons: makeLessons("l11-c8", [
          { kind: "knowledge", title: "Phản ứng thủy phân & Tách theo Zaitsev" },
          { kind: "exam", title: "Mini-đề Dẫn xuất Halogen" },
        ]),
      },
      {
        num: 9,
        title: "Alcohol & Phenol",
        totalLessons: 12,
        lessons: makeLessons("l11-c9", [
          { kind: "iupac", title: "Gọi tên Alcohol & Polyalcohol" },
          { kind: "typing", title: "Phản ứng thế H linh động & Tách nước" },
          { kind: "typing", title: "Phenol tác dụng nước Bromine tạo kết tủa trắng" },
          { kind: "exam", title: "Mini-đề Alcohol – Phenol" },
        ]),
      },
      {
        num: 10,
        title: "Hợp chất Carbonyl (Aldehyde – Ketone)",
        totalLessons: 10,
        lessons: makeLessons("l11-c10", [
          { kind: "typing", title: "Phản ứng tráng bạc Tollens & Cu(OH)2" },
          { kind: "knowledge", title: "Phản ứng tạo iodoform nhận biết CH3CO-" },
          { kind: "exam", title: "Mini-đề Carbonyl" },
        ]),
      },
      {
        num: 11,
        title: "Carboxylic acid",
        totalLessons: 10,
        lessons: makeLessons("l11-c11", [
          { kind: "typing", title: "Phản ứng Ester hóa thuận nghịch" },
          { kind: "knowledge", title: "So sánh tính acid & Nhiệt độ sôi" },
          { kind: "exam", title: "Mini-đề Carboxylic acid" },
        ]),
      },
      {
        num: 12,
        title: "Tổng ôn toàn diện Hóa 11",
        totalLessons: 8,
        lessons: makeLessons("l11-c12", [
          { kind: "knowledge", title: "Chuỗi chuyển hóa hữu cơ 11 trọng tâm" },
          { kind: "exam", title: "Đề tổng hợp Cuối năm Hóa 11" },
        ]),
      },
    ],
  },
  {
    id: "l12",
    code: "L12",
    name: "Chặng Lớp 12.",
    shortLabel: "Lớp 12",
    totalFormulasLearned: 38,
    chapters: [
      {
        num: 1,
        title: "Ester – Lipid & Xà phòng hóa",
        totalLessons: 12,
        lessons: makeLessons("l12-c1", [
          { kind: "knowledge", title: "Cấu tạo, danh pháp & đồng phân Ester", defaultDone: true },
          { kind: "typing", title: "Phản ứng thủy phân Ester trong môi trường acid (1)", defaultDone: true },
          { kind: "typing", title: "Phản ứng xà phòng hóa Ester (2)" },
          { kind: "typing", title: "Xà phòng hóa Chất béo (Triglyceride) (3)" },
          { kind: "knowledge", title: "Chất béo, Xà phòng & Chất giặt rửa tổng hợp" },
          { kind: "iupac", title: "Phát âm Ethyl acetate, Methyl formate, Tristearin" },
          { kind: "exam", title: "Mini-đề 3 phần Chương Ester – Lipid" },
        ]),
      },
      {
        num: 2,
        title: "Carbohydrate (Glucose – Tinh bột)",
        totalLessons: 11,
        lessons: makeLessons("l12-c2", [
          { kind: "knowledge", title: "Phân loại Glucose, Fructose, Saccharose, Tinh bột" },
          { kind: "typing", title: "Glucose tác dụng Cu(OH)2 & Thuốc thử Tollens" },
          { kind: "typing", title: "Thủy phân Tinh bột & Cellulose" },
          { kind: "exam", title: "Mini-đề Carbohydrate chuẩn THPTQG" },
        ]),
      },
      {
        num: 3,
        title: "Amine, Amino acid, Peptide & Protein",
        totalLessons: 14,
        lessons: makeLessons("l12-c3", [
          { kind: "knowledge", title: "Tính base của Amine & Aniline + Br2" },
          { kind: "iupac", title: "Đọc tên Glycine, Alanine, Valine, Lysine, Glutamic acid" },
          { kind: "typing", title: "Tính lưỡng tính của Amino acid" },
          { kind: "knowledge", title: "Phản ứng màu Biuret của Peptide & Protein" },
          { kind: "exam", title: "Mini-đề Hợp chất chứa Nitrogen" },
        ]),
      },
      {
        num: 4,
        title: "Polymer & Vật liệu Polymer",
        totalLessons: 9,
        lessons: makeLessons("l12-c4", [
          { kind: "knowledge", title: "Phản ứng trùng hợp vs Trùng ngưng" },
          { kind: "typing", title: "Điều chế PE, PVC, Tơ nylon-6,6 & Cao su buna" },
          { kind: "exam", title: "Mini-đề Polymer" },
        ]),
      },
      {
        num: 5,
        title: "Pin điện hóa & Điện phân",
        totalLessons: 13,
        lessons: makeLessons("l12-c5", [
          { kind: "knowledge", title: "Thế điện cực chuẩn & Sức điện động Pin Galvani" },
          { kind: "typing", title: "Viết quá trình Anode – Cathode khi điện phân" },
          { kind: "typing", title: "Điện phân dung dịch CuSO4 & NaCl có màng ngăn" },
          { kind: "exam", title: "Mini-đề Pin điện & Điện phân" },
        ]),
      },
      {
        num: 6,
        title: "Đại cương về Kim loại",
        totalLessons: 12,
        lessons: makeLessons("l12-c6", [
          { kind: "iupac", title: "Dãy hoạt động hóa học kim loại chuẩn IUPAC" },
          { kind: "typing", title: "Kim loại tác dụng Acid & Dung dịch muối" },
          { kind: "knowledge", title: "Ăn mòn điện hóa & Phương pháp bảo vệ kim loại" },
          { kind: "exam", title: "Mini-đề Đại cương Kim loại" },
        ]),
      },
      {
        num: 7,
        title: "Nguyên tố nhóm IA & IIA",
        totalLessons: 11,
        lessons: makeLessons("l12-c7", [
          { kind: "knowledge", title: "Kim loại kiềm, NaHCO3, Na2CO3 & Quy trình Solvay" },
          { kind: "typing", title: "Nước cứng & Phản ứng làm mềm nước cứng" },
          { kind: "exam", title: "Mini-đề Nhóm IA – IIA" },
        ]),
      },
      {
        num: 8,
        title: "Kim loại chuyển tiếp & Phức chất",
        totalLessons: 10,
        lessons: makeLessons("l12-c8", [
          { kind: "knowledge", title: "Cấu tạo phức chất, phối tử & màu sắc dung dịch" },
          { kind: "typing", title: "Phản ứng tạo phức [Cu(NH3)4(H2O)2]²⁺ xanh lam thẫm" },
          { kind: "exam", title: "Mini-đề Phức chất & Kim loại chuyển tiếp" },
        ]),
      },
      {
        num: 9,
        title: "Tổng ôn màu sắc kết tủa & thí nghiệm",
        totalLessons: 8,
        lessons: makeLessons("l12-c9", [
          { kind: "knowledge", title: "Bảng màu kết tủa & khí trọng tâm thi THPTQG" },
          { kind: "typing", title: "Luyện tốc độ 20 phương trình thí nghiệm hay gặp" },
          { kind: "exam", title: "Mini-đề Câu hỏi thực nghiệm & hình vẽ" },
        ]),
      },
      {
        num: 10,
        title: "Tổng ôn Hữu cơ 12 trọng tâm",
        totalLessons: 10,
        lessons: makeLessons("l12-c10", [
          { kind: "knowledge", title: "Sơ đồ tư duy toàn bộ Hữu cơ 12" },
          { kind: "exam", title: "Đề tổng hợp Hữu cơ 12 (3 phần)" },
        ]),
      },
      {
        num: 11,
        title: "Tổng ôn Vô cơ 12 trọng tâm",
        totalLessons: 10,
        lessons: makeLessons("l12-c11", [
          { kind: "knowledge", title: "Sơ đồ tư duy toàn bộ Vô cơ 12" },
          { kind: "exam", title: "Đề tổng hợp Vô cơ 12 (3 phần)" },
        ]),
      },
      {
        num: 12,
        title: "Thực chiến đề THPTQG 2025+",
        totalLessons: 9,
        lessons: makeLessons("l12-c12", [
          { kind: "exam", title: "Đề minh họa THPTQG 2025 — Đề số 01" },
          { kind: "exam", title: "Đề minh họa THPTQG 2025 — Đề số 02" },
          { kind: "exam", title: "Đề tổng duyệt 50 phút bấm giờ" },
        ]),
      },
    ],
  },
  {
    id: "8plus",
    code: "8+",
    name: "Chặng 8.5+ THPTQG.",
    shortLabel: "Đích",
    targetBadge: "Đích • THPTQG 8.5+",
    totalFormulasLearned: 65,
    chapters: [
      {
        num: 1,
        title: "Bứt tốc Phần I — 18 câu trắc nghiệm",
        totalLessons: 10,
        lessons: makeLessons("8p-c1", [
          { kind: "exam", title: "Chiến thuật ăn trọn 4.5 điểm Phần I trong 12 phút" },
          { kind: "knowledge", title: "Bẫy lý thuyết đếm phát biểu đúng/sai" },
        ]),
      },
      {
        num: 2,
        title: "Chinh phục Phần II — Đúng / Sai",
        totalLessons: 12,
        lessons: makeLessons("8p-c2", [
          { kind: "exam", title: "4 câu Đúng/Sai tích hợp thí nghiệm & thực tế" },
          { kind: "knowledge", title: "Kỹ thuật đọc đồ thị & bảng số liệu thí nghiệm" },
        ]),
      },
      {
        num: 3,
        title: "Chuẩn xác Phần III — Trả lời ngắn",
        totalLessons: 10,
        lessons: makeLessons("8p-c3", [
          { kind: "exam", title: "6 câu tính toán trả lời ngắn & làm tròn số" },
          { kind: "typing", title: "Bảo toàn electron & Bảo toàn khối lượng nhanh" },
        ]),
      },
      {
        num: 4,
        title: "Đề thực chiến Sở GD — Bộ 01",
        totalLessons: 8,
        lessons: makeLessons("8p-c4", [
          { kind: "exam", title: "Đề Sở Hà Nội & TP.HCM chọn lọc" },
        ]),
      },
      {
        num: 5,
        title: "Đề thực chiến Sở GD — Bộ 02",
        totalLessons: 8,
        lessons: makeLessons("8p-c5", [
          { kind: "exam", title: "Đề Sở Nghệ An & Thanh Hóa chọn lọc" },
        ]),
      },
      {
        num: 6,
        title: "Chuỗi phản ứng hữu cơ thực tế",
        totalLessons: 9,
        lessons: makeLessons("8p-c6", [
          { kind: "typing", title: "Tổng hợp Aspirin, Paracetamol & Biodiesel" },
        ]),
      },
      {
        num: 7,
        title: "Bài toán Điện phân & Pin điện nâng cao",
        totalLessons: 9,
        lessons: makeLessons("8p-c7", [
          { kind: "exam", title: "Pin nhiên liệu Hydrogen & Ắc quy chì" },
        ]),
      },
      {
        num: 8,
        title: "Chuẩn độ Acid – Base & Oxi hóa khử",
        totalLessons: 8,
        lessons: makeLessons("8p-c8", [
          { kind: "exam", title: "Chuẩn độ FeSO4 bằng KMnO4 trong H2SO4" },
        ]),
      },
      {
        num: 9,
        title: "Phổ IR – MS xác định công thức",
        totalLessons: 7,
        lessons: makeLessons("8p-c9", [
          { kind: "knowledge", title: "Đọc đỉnh hấp thụ đặc trưng -OH, -C=O, -COOH" },
        ]),
      },
      {
        num: 10,
        title: "Đề dự đoán 2025 — Số 01",
        totalLessons: 6,
        lessons: makeLessons("8p-c10", [
          { kind: "exam", title: "Thi thử 50 phút chuẩn cấu trúc Bộ GD" },
        ]),
      },
      {
        num: 11,
        title: "Đề dự đoán 2025 — Số 02",
        totalLessons: 6,
        lessons: makeLessons("8p-c11", [
          { kind: "exam", title: "Thi thử 50 phút chuẩn cấu trúc Bộ GD" },
        ]),
      },
      {
        num: 12,
        title: "Tổng duyệt về đích 8.5+",
        totalLessons: 5,
        lessons: makeLessons("8p-c12", [
          { kind: "exam", title: "Đề tổng duyệt cuối cùng" },
        ]),
      },
    ],
  },
  {
    id: "9plus",
    code: "9+",
    name: "Chặng 9+ & HSG.",
    shortLabel: "Vận dụng cao",
    totalFormulasLearned: 90,
    chapters: [
      {
        num: 1,
        title: "Quy đổi & Đồng đẳng hóa Ester đa chức",
        totalLessons: 8,
        lessons: makeLessons("9p-c1", [
          { kind: "exam", title: "Bài toán hỗn hợp Ester – Acid – Alcohol" },
        ]),
      },
      {
        num: 2,
        title: "Cân bằng phức tạp & Tích số tan",
        totalLessons: 8,
        lessons: makeLessons("9p-c2", [
          { kind: "exam", title: "Tính pH hệ đệm & cân bằng đa nấc" },
        ]),
      },
      {
        num: 3,
        title: "Nhiệt động lực học & Phương trình Nernst",
        totalLessons: 8,
        lessons: makeLessons("9p-c3", [
          { kind: "knowledge", title: "Tính ΔG° & Sức điện động không chuẩn" },
        ]),
      },
      {
        num: 4,
        title: "Cơ chế phản ứng hữu cơ nâng cao",
        totalLessons: 9,
        lessons: makeLessons("9p-c4", [
          { kind: "knowledge", title: "Cơ chế SN1, SN2, E1, E2 & Cộng ái nhân" },
        ]),
      },
      {
        num: 5,
        title: "Tổng hợp hữu cơ nhiều bước",
        totalLessons: 8,
        lessons: makeLessons("9p-c5", [
          { kind: "typing", title: "Sơ đồ tổng hợp dược phẩm & hương liệu" },
        ]),
      },
      {
        num: 6,
        title: "Phức chất & Hóa học phối trí nâng cao",
        totalLessons: 7,
        lessons: makeLessons("9p-c6", [
          { kind: "knowledge", title: "Đồng phân hình học & Quang học của phức bát diện" },
        ]),
      },
      {
        num: 7,
        title: "Đồ thị phản ứng vô cơ nâng cao",
        totalLessons: 7,
        lessons: makeLessons("9p-c7", [
          { kind: "exam", title: "Giải nhanh bài toán đồ thị CO2 + kiềm" },
        ]),
      },
      {
        num: 8,
        title: "Hóa học môi trường & Năng lượng xanh",
        totalLessons: 6,
        lessons: makeLessons("9p-c8", [
          { kind: "exam", title: "Hiệu ứng nhà kính, Pin mặt trời & Biodiesel" },
        ]),
      },
      {
        num: 9,
        title: "Bộ đề 9.5+ — Số 01",
        totalLessons: 6,
        lessons: makeLessons("9p-c9", [
          { kind: "exam", title: "Đề chinh phục điểm 9.5+ (50 phút)" },
        ]),
      },
      {
        num: 10,
        title: "Bộ đề 9.5+ — Số 02",
        totalLessons: 6,
        lessons: makeLessons("9p-c10", [
          { kind: "exam", title: "Đề chinh phục điểm 9.5+ (50 phút)" },
        ]),
      },
      {
        num: 11,
        title: "Bộ đề 10 điểm — Số 01",
        totalLessons: 6,
        lessons: makeLessons("9p-c11", [
          { kind: "exam", title: "Đề thử thách Thủ khoa Hóa học" },
        ]),
      },
      {
        num: 12,
        title: "Tổng duyệt Thủ khoa",
        totalLessons: 5,
        lessons: makeLessons("9p-c12", [
          { kind: "exam", title: "Đề tổng duyệt Thủ khoa Hóa học" },
        ]),
      },
    ],
  },
];
