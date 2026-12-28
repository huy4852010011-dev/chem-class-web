export interface MindmapLeaf {
  id: string;
  label: string;
  detail: string;
}

export interface MindmapBranch {
  id: string;
  title: string;
  color: "blue" | "pink" | "emerald" | "amber" | "violet";
  leaves: MindmapLeaf[];
}

export interface ChapterMindmapTree {
  id: string;
  grade: 10 | 11 | 12;
  chapterNum: number;
  title: string;
  summary: string;
  branches: MindmapBranch[];
}

export const CHAPTER_MINDMAP_TREES: ChapterMindmapTree[] = [
  // ===================== LỚP 10 =====================
  {
    id: "mm-10-1",
    grade: 10,
    chapterNum: 1,
    title: "Cấu tạo nguyên tử",
    summary: "Hạt cơ bản, đồng vị, lớp vỏ & cấu hình electron",
    branches: [
      {
        id: "b1",
        title: "Thành phần nguyên tử",
        color: "blue",
        leaves: [
          { id: "l1", label: "Hạt nhân (+)", detail: "Gồm proton (+1, ≈1 amu) và neutron (0, ≈1 amu). Riêng ¹H không có neutron." },
          { id: "l2", label: "Vỏ nguyên tử (−)", detail: "Gồm electron (−1, ≈0,00055 amu) chuyển động nhanh quanh hạt nhân." },
          { id: "l3", label: "Trung hòa điện", detail: "Z = p = e; Số khối A = Z + N; Tổng số hạt S = 2Z + N." },
        ],
      },
      {
        id: "b2",
        title: "Nguyên tố & Đồng vị",
        color: "pink",
        leaves: [
          { id: "l4", label: "Nguyên tố hóa học", detail: "Tập hợp các nguyên tử có cùng số proton (cùng Z)." },
          { id: "l5", label: "Đồng vị", detail: "Cùng Z nhưng khác số neutron (khác số khối A)." },
          { id: "l6", label: "Nguyên tử khối TB", detail: "Ā = (A₁·x₁ + A₂·x₂) / 100." },
        ],
      },
      {
        id: "b3",
        title: "Lớp vỏ & Orbital (AO)",
        color: "emerald",
        leaves: [
          { id: "l7", label: "Hình dạng AO", detail: "AO s hình cầu; AO p hình số 8 nổi (px, py, pz)." },
          { id: "l8", label: "Lớp electron", detail: "K(2), L(8), M(18), N(32) — tối đa 2n² electron." },
          { id: "l9", label: "Nguyên lí viết cấu hình", detail: "Vững bền (1s 2s 2p 3s 3p 4s 3d…) • Pauli (≤2e/AO) • Hund." },
        ],
      },
    ],
  },
  {
    id: "mm-10-2",
    grade: 10,
    chapterNum: 2,
    title: "Bảng tuần hoàn nguyên tố",
    summary: "Cấu tạo bảng & quy luật biến đổi tuần hoàn",
    branches: [
      {
        id: "b1",
        title: "Cấu tạo Bảng tuần hoàn",
        color: "blue",
        leaves: [
          { id: "l1", label: "Ô nguyên tố", detail: "Số thứ tự ô = Z = số proton = số electron." },
          { id: "l2", label: "Chu kỳ (7 chu kỳ)", detail: "Số thứ tự chu kỳ = số lớp electron." },
          { id: "l3", label: "Nhóm A (IA – VIIIA)", detail: "Số thứ tự nhóm A = số electron lớp ngoài cùng." },
        ],
      },
      {
        id: "b2",
        title: "Trong 1 Chu kỳ (Trái → Phải)",
        color: "pink",
        leaves: [
          { id: "l4", label: "Bán kính & Tính kim loại", detail: "Giảm dần từ trái sang phải." },
          { id: "l5", label: "Độ âm điện & Tính phi kim", detail: "Tăng dần (mạnh nhất là Fluorine, χ = 3,98)." },
          { id: "l6", label: "Tính acid oxide/hydroxide", detail: "Tính base giảm dần, tính acid tăng dần." },
        ],
      },
      {
        id: "b3",
        title: "Trong 1 Nhóm A (Trên → Dưới)",
        color: "amber",
        leaves: [
          { id: "l7", label: "Bán kính & Tính kim loại", detail: "Tăng dần (mạnh nhất nhóm IA là Cs/Fr)." },
          { id: "l8", label: "Độ âm điện & Tính phi kim", detail: "Giảm dần từ trên xuống dưới." },
        ],
      },
    ],
  },
  {
    id: "mm-10-3",
    grade: 10,
    chapterNum: 3,
    title: "Liên kết hóa học",
    summary: "Quy tắc Octet, liên kết ion, cộng hóa trị & hydrogen",
    branches: [
      {
        id: "b1",
        title: "Liên kết Ion",
        color: "blue",
        leaves: [
          { id: "l1", label: "Bản chất", detail: "Lực hút tĩnh điện giữa cation (+) và anion (−) (Δχ ≥ 1,7)." },
          { id: "l2", label: "Đặc điểm", detail: "Tinh thể bền, nóng chảy cao, tan tốt trong nước & dẫn điện." },
        ],
      },
      {
        id: "b2",
        title: "Liên kết Cộng hóa trị",
        color: "pink",
        leaves: [
          { id: "l3", label: "Không phân cực", detail: "0 ≤ Δχ < 0,4 (H₂, Cl₂, N₂, O₂)." },
          { id: "l4", label: "Phân cực", detail: "0,4 ≤ Δχ < 1,7 (HCl, H₂O, NH₃)." },
          { id: "l5", label: "Liên kết σ & π", detail: "Liên kết đơn = 1σ; Đôi = 1σ + 1π; Ba = 1σ + 2π." },
        ],
      },
      {
        id: "b3",
        title: "Liên kết Hydrogen & Van der Waals",
        color: "emerald",
        leaves: [
          { id: "l6", label: "Liên kết Hydrogen", detail: "Giữa H linh động và F, O, N → làm tăng nhiệt độ sôi (H₂O, NH₃, HF)." },
          { id: "l7", label: "Tương tác Van der Waals", detail: "Yếu hơn liên kết H, tăng khi phân tử khối M tăng." },
        ],
      },
    ],
  },
  {
    id: "mm-10-4",
    grade: 10,
    chapterNum: 4,
    title: "Phản ứng Oxi hóa – Khử",
    summary: "Số oxi hóa, chất khử, chất oxi hóa & thăng bằng e",
    branches: [
      {
        id: "b1",
        title: "Khái niệm cốt lõi",
        color: "blue",
        leaves: [
          { id: "l1", label: "Chất khử (bị oxi hóa)", detail: "Khử cho — O nhận: chất khử NHƯỜNG e, số oxi hóa TĂNG." },
          { id: "l2", label: "Chất oxi hóa (bị khử)", detail: "Chất oxi hóa NHẬN e, số oxi hóa GIẢM." },
        ],
      },
      {
        id: "b2",
        title: "4 Bước thăng bằng electron",
        color: "amber",
        leaves: [
          { id: "l3", label: "Bước 1 & 2", detail: "Xác định số oxi hóa thay đổi → viết quá trình cho & nhận e." },
          { id: "l4", label: "Bước 3 & 4", detail: "Tìm hệ số nhân sao cho Σe cho = Σe nhận → điền hệ số & cân bằng H₂O." },
        ],
      },
    ],
  },
  {
    id: "mm-10-5",
    grade: 10,
    chapterNum: 5,
    title: "Năng lượng hóa học & Tốc độ phản ứng",
    summary: "Enthalpy tỏa/thu nhiệt và 5 yếu tố tốc độ",
    branches: [
      {
        id: "b1",
        title: "Biến thiên Enthalpy (ΔrH°₂₉₈)",
        color: "pink",
        leaves: [
          { id: "l1", label: "Phản ứng tỏa nhiệt", detail: "ΔrH°₂₉₈ < 0 — giải phóng nhiệt ra môi trường (đốt cháy, trung hòa)." },
          { id: "l2", label: "Phản ứng thu nhiệt", detail: "ΔrH°₂₉₈ > 0 — hấp thụ nhiệt (nhiệt phân CaCO₃)." },
        ],
      },
      {
        id: "b2",
        title: "5 Yếu tố ảnh hưởng Tốc độ",
        color: "emerald",
        leaves: [
          { id: "l3", label: "Nồng độ & Áp suất", detail: "Tăng nồng độ hoặc áp suất (chất khí) → tăng tần số va chạm." },
          { id: "l4", label: "Nhiệt độ & Bề mặt", detail: "Tăng T (quy tắc Van't Hoff) hoặc nghiền nhỏ chất rắn → phản ứng nhanh hơn." },
          { id: "l5", label: "Chất xúc tác", detail: "Hạ năng lượng hoạt hóa Ea, làm tăng tốc độ nhưng không bị tiêu hao." },
        ],
      },
    ],
  },
  {
    id: "mm-10-7",
    grade: 10,
    chapterNum: 7,
    title: "Nhóm Halogen (F, Cl, Br, I)",
    summary: "Tính oxi hóa giảm dần & nhận biết ion halide",
    branches: [
      {
        id: "b1",
        title: "Đơn chất Halogen (X₂)",
        color: "violet",
        leaves: [
          { id: "l1", label: "Trạng thái & Màu sắc", detail: "F₂ (khí lục nhạt), Cl₂ (khí vàng lục), Br₂ (lỏng nâu đỏ), I₂ (rắn tím đen)." },
          { id: "l2", label: "Tính oxi hóa giảm dần", detail: "F₂ > Cl₂ > Br₂ > I₂ (halogen mạnh đẩy halogen yếu khỏi muối)." },
        ],
      },
      {
        id: "b2",
        title: "Nhận biết ion Halide bằng AgNO₃",
        color: "blue",
        leaves: [
          { id: "l3", label: "F⁻", detail: "Không tạo kết tủa với AgNO₃." },
          { id: "l4", label: "Cl⁻ / Br⁻ / I⁻", detail: "AgCl (↓ trắng) • AgBr (↓ vàng nhạt) • AgI (↓ vàng đậm)." },
        ],
      },
    ],
  },

  // ===================== LỚP 11 =====================
  {
    id: "mm-11-1",
    grade: 11,
    chapterNum: 1,
    title: "Cân bằng hóa học & pH",
    summary: "Nguyên lí Le Chatelier, thuyết Brønsted – Lowry & pH",
    branches: [
      {
        id: "b1",
        title: "Chuyển dịch cân bằng (Le Chatelier)",
        color: "blue",
        leaves: [
          { id: "l1", label: "Nồng độ", detail: "Tăng chất đầu → chuyển dịch chiều thuận; giảm chất đầu → chiều nghịch." },
          { id: "l2", label: "Nhiệt độ", detail: "Tăng T → chuyển theo chiều THU nhiệt (ΔrH > 0)." },
          { id: "l3", label: "Áp suất (chất khí)", detail: "Tăng P → chuyển về phía có ÍT mol khí hơn. Xúc tác KHÔNG làm dịch chuyển!" },
        ],
      },
      {
        id: "b2",
        title: "Thuyết Brønsted – Lowry & pH",
        color: "pink",
        leaves: [
          { id: "l4", label: "Acid & Base", detail: "Acid là chất CHO proton (H⁺); Base là chất NHẬN proton (H⁺)." },
          { id: "l5", label: "Thang đo pH", detail: "pH = −lg[H⁺]; pH < 7 (acid), pH = 7 (trung tính), pH > 7 (base)." },
        ],
      },
    ],
  },
  {
    id: "mm-11-2",
    grade: 11,
    chapterNum: 2,
    title: "Nitrogen & Sulfur",
    summary: "NH₃, HNO₃, SO₂, H₂SO₄ đặc & mưa acid",
    branches: [
      {
        id: "b1",
        title: "Nitrogen & Ammonia (NH₃)",
        color: "blue",
        leaves: [
          { id: "l1", label: "N₂ rất bền", detail: "Có liên kết ba N≡N (Eb = 945 kJ/mol), trơ ở nhiệt độ thường." },
          { id: "l2", label: "Ammonia (NH₃)", detail: "Khí mùi khai, tan nhiều trong nước, tính base yếu (làm quỳ ẩm hóa xanh) & tính khử." },
        ],
      },
      {
        id: "b2",
        title: "Sulfur & Sulfuric Acid (H₂SO₄)",
        color: "amber",
        leaves: [
          { id: "l3", label: "SO₂ & Mưa acid", detail: "SO₂ và NOₓ gây mưa acid; SO₂ vừa có tính khử vừa có tính oxi hóa." },
          { id: "l4", label: "H₂SO₄ đặc nóng", detail: "Tính oxi hóa mạnh & háo nước (thụ động hóa Al, Fe, Cr ở đặc nguội)." },
        ],
      },
    ],
  },
  {
    id: "mm-11-4",
    grade: 11,
    chapterNum: 4,
    title: "Hydrocarbon (Alkane – Alkene – Alkyne – Arene)",
    summary: "Đặc trưng phản ứng thế, cộng & trùng hợp",
    branches: [
      {
        id: "b1",
        title: "Alkane (CₙH₂ₙ₊₂)",
        color: "emerald",
        leaves: [
          { id: "l1", label: "Phản ứng đặc trưng", detail: "Thế halogen (Cl₂/Br₂, ánh sáng), cracking & reforming." },
          { id: "l2", label: "Nhận biết", detail: "KHÔNG làm mất màu nước Br₂ và dung dịch KMnO₄." },
        ],
      },
      {
        id: "b2",
        title: "Alkene (CₙH₂ₙ) & Alkyne (CₙH₂ₙ₋₂)",
        color: "pink",
        leaves: [
          { id: "l3", label: "Phản ứng cộng & Trùng hợp", detail: "Làm mất màu Br₂, KMnO₄; cộng HX theo quy tắc Markovnikov." },
          { id: "l4", label: "Alk-1-yne + AgNO₃/NH₃", detail: "Tạo kết tủa màu vàng nhạt đặc trưng (nhận biết nối ba đầu mạch)." },
        ],
      },
      {
        id: "b3",
        title: "Arene (Benzene & Toluene)",
        color: "violet",
        leaves: [
          { id: "l5", label: "Vòng Benzene bền", detail: "Dễ thế (Br₂/FeBr₃, HNO₃ đặc/H₂SO₄ đặc), khó cộng." },
          { id: "l6", label: "Toluene + KMnO₄", detail: "Đun nóng làm mất màu KMnO₄ tạo C₆H₅COOK (Benzene không phản ứng)." },
        ],
      },
    ],
  },
  {
    id: "mm-11-5",
    grade: 11,
    chapterNum: 5,
    title: "Alcohol – Phenol – Carbonyl – Carboxylic Acid",
    summary: "Nhóm chức –OH, –CHO, –COOH & phản ứng đặc trưng",
    branches: [
      {
        id: "b1",
        title: "Alcohol & Phenol",
        color: "blue",
        leaves: [
          { id: "l1", label: "Alcohol (R–OH)", detail: "Tác dụng Na giải phóng H₂; Polyalcohol (nhóm OH kề nhau) hòa tan Cu(OH)₂ tạo dung dịch xanh lam." },
          { id: "l2", label: "Phenol (C₆H₅OH)", detail: "Tính acid yếu (tác dụng NaOH, không đổi màu quỳ); + nước Br₂ tạo kết tủa trắng." },
        ],
      },
      {
        id: "b2",
        title: "Aldehyde (–CHO) & Carboxylic Acid (–COOH)",
        color: "pink",
        leaves: [
          { id: "l3", label: "Aldehyde", detail: "Tráng bạc với AgNO₃/NH₃ (tạo Ag↓); + Cu(OH)₂/OH⁻ đun nóng tạo kết tủa đỏ gạch Cu₂O." },
          { id: "l4", label: "Carboxylic Acid", detail: "Đầy đủ tính chất acid (đổi quỳ đỏ, + muối carbonate sủi CO₂) & phản ứng Ester hóa." },
        ],
      },
    ],
  },

  // ===================== LỚP 12 =====================
  {
    id: "mm-12-1",
    grade: 12,
    chapterNum: 1,
    title: "Ester – Lipid & Xà phòng hóa",
    summary: "Cấu tạo, thủy phân thuận nghịch, xà phòng hóa & chất béo",
    branches: [
      {
        id: "b1",
        title: "Ester (RCOOR')",
        color: "pink",
        leaves: [
          { id: "l1", label: "Tính chất vật lí", detail: "Ít tan trong nước, nhẹ hơn nước, có mùi thơm trái cây (isoamyl acetate: mùi chuối chín)." },
          { id: "l2", label: "Thủy phân Acid", detail: "Thuận nghịch (H₂SO₄ loãng, t°) tạo Acid + Alcohol." },
          { id: "l3", label: "Xà phòng hóa (NaOH)", detail: "Một chiều hoàn toàn: RCOOR' + NaOH → RCOONa + R'OH." },
        ],
      },
      {
        id: "b2",
        title: "Chất béo (Triglyceride)",
        color: "amber",
        leaves: [
          { id: "l4", label: "Phân loại", detail: "Chất béo no (rắn: tristearin, tripalmitin) • Không no (lỏng: triolein, trilinolein)." },
          { id: "l5", label: "Xà phòng & Chất giặt rửa", detail: "Xà phòng mất tác dụng trong nước cứng; chất giặt rửa tổng hợp dùng được trong nước cứng." },
        ],
      },
    ],
  },
  {
    id: "mm-12-2",
    grade: 12,
    chapterNum: 2,
    title: "Carbohydrate (Glucose – Tinh bột – Cellulose)",
    summary: "Phân loại Mono / Di / Polysaccharide & phản ứng nhận biết",
    branches: [
      {
        id: "b1",
        title: "Monosaccharide (C₆H₁₂O₆)",
        color: "blue",
        leaves: [
          { id: "l1", label: "Glucose", detail: "Hòa tan Cu(OH)₂ xanh lam, tráng bạc (2Ag), làm mất màu nước Br₂, lên men rượu." },
          { id: "l2", label: "Fructose", detail: "Ngọt hơn glucose; tráng bạc trong NH₃ nhưng KHÔNG làm mất màu nước Br₂." },
        ],
      },
      {
        id: "b2",
        title: "Disaccharide & Polysaccharide",
        color: "emerald",
        leaves: [
          { id: "l3", label: "Saccharose (C₁₂H₂₂O₁₁)", detail: "Hòa tan Cu(OH)₂ xanh lam, KHÔNG tráng bạc; thủy phân tạo Glucose + Fructose." },
          { id: "l4", label: "Tinh bột & Cellulose", detail: "Tinh bột + I₂ → màu xanh tím; Cellulose + HNO₃ đặc/H₂SO₄ đặc → thuốc súng không khói." },
        ],
      },
    ],
  },
  {
    id: "mm-12-3",
    grade: 12,
    chapterNum: 3,
    title: "Amine – Amino Acid – Peptide – Protein",
    summary: "Tính base, lưỡng tính & phản ứng màu Biuret",
    branches: [
      {
        id: "b1",
        title: "Amine & Amino Acid",
        color: "violet",
        leaves: [
          { id: "l1", label: "Amine", detail: "Alkylamine (CH₃NH₂…) làm quỳ ẩm hóa xanh; Aniline (C₆H₅NH₂) không đổi màu quỳ, + Br₂ tạo ↓ trắng." },
          { id: "l2", label: "Amino Acid", detail: "Chất rắn kết tinh, lưỡng tính (tác dụng cả HCl và NaOH). Lysine làm quỳ xanh, Acid glutamic làm quỳ đỏ." },
        ],
      },
      {
        id: "b2",
        title: "Peptide & Protein",
        color: "pink",
        leaves: [
          { id: "l3", label: "Phản ứng màu Biuret", detail: "Tripeptide trở lên (≥ 2 liên kết peptide) + Cu(OH)₂/OH⁻ → phức màu TÍM đặc trưng." },
          { id: "l4", label: "Đông tụ Protein", detail: "Bị đông tụ khi đun nóng (luộc trứng) hoặc gặp acid, base, muối kim loại nặng." },
        ],
      },
    ],
  },
  {
    id: "mm-12-5",
    grade: 12,
    chapterNum: 5,
    title: "Pin Điện hóa & Điện phân",
    summary: "Thế điện cực chuẩn, sức điện động & định luật Faraday",
    branches: [
      {
        id: "b1",
        title: "Pin Điện hóa (Galvani)",
        color: "amber",
        leaves: [
          { id: "l1", label: "Anode (−) & Cathode (+)", detail: "Anode xảy ra sự oxi hóa (kim loại mạnh tan); Cathode xảy ra sự khử (ion kim loại yếu nhận e)." },
          { id: "l2", label: "Sức điện động chuẩn", detail: "E°_pin = E°_cathode(+) − E°_anode(−) > 0." },
        ],
      },
      {
        id: "b2",
        title: "Điện phân dung dịch & Nóng chảy",
        color: "blue",
        leaves: [
          { id: "l3", label: "Thứ tự điện phân", detail: "Cathode (−): ion có tính oxi hóa mạnh nhận e trước; Anode (+): anion có tính khử mạnh nhường e trước." },
          { id: "l4", label: "Định luật Faraday", detail: "m = (A · I · t) / (n · 96 500)  •  n_e = (I · t) / 96 500." },
        ],
      },
    ],
  },
  {
    id: "mm-12-6",
    grade: 12,
    chapterNum: 6,
    title: "Đại cương Kim loại, IA–IIA & Phức chất",
    summary: "Ăn mòn điện hóa, nước cứng & phức chất chuyển tiếp",
    branches: [
      {
        id: "b1",
        title: "Kim loại & Ăn mòn điện hóa",
        color: "emerald",
        leaves: [
          { id: "l1", label: "3 Điều kiện ăn mòn điện hóa", detail: "2 điện cực khác bản chất + tiếp xúc trực tiếp/qua dây dẫn + cùng nhúng trong dung dịch điện li." },
          { id: "l2", label: "Bảo vệ kim loại", detail: "Phủ bề mặt (sơn, mạ) hoặc phương pháp điện hóa (gắn tấm Zn bảo vệ vỏ tàu thép)." },
        ],
      },
      {
        id: "b2",
        title: "Nước cứng & Phức chất",
        color: "blue",
        leaves: [
          { id: "l3", label: "Nước cứng (Ca²⁺, Mg²⁺)", detail: "Làm mềm toàn phần bằng Na₂CO₃, Na₃PO₄ hoặc phương pháp trao đổi ion." },
          { id: "l4", label: "Phức chất chuyển tiếp", detail: "Nguyên tử trung tâm + phối tử (H₂O, NH₃, Cl⁻…): [Cu(NH₃)₄(H₂O)₂]²⁺ màu xanh lam thẫm." },
        ],
      },
    ],
  },
  {
    id: "mm-10-7",
    grade: 10,
    chapterNum: 7,
    title: "Nhóm Halogen & Muối Halide",
    summary: "Đơn chất F₂–Cl₂–Br₂–I₂, nước Javel & nhận biết AgNO₃",
    branches: [
      {
        id: "b1",
        title: "Đơn chất Halogen (Nhóm VIIA)",
        color: "violet",
        leaves: [
          { id: "l1", label: "Trạng thái & Màu sắc", detail: "F₂ khí lục nhạt • Cl₂ khí vàng lục • Br₂ lỏng nâu đỏ • I₂ rắn đen tím (dễ thăng hoa)." },
          { id: "l2", label: "Tính oxi hóa giảm dần", detail: "F₂ > Cl₂ > Br₂ > I₂; halogen mạnh đẩy yếu khỏi dung dịch muối (trừ F₂)." },
          { id: "l3", label: "Nước Javel", detail: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O (tẩy trắng & sát khuẩn)." },
        ],
      },
      {
        id: "b2",
        title: "Hydrogen Halide & Nhận biết",
        color: "amber",
        leaves: [
          { id: "l4", label: "Tính acid tăng dần", detail: "HF (yếu, ăn mòn thủy tinh SiO₂) < HCl < HBr < HI (mạnh nhất)." },
          { id: "l5", label: "Nhận biết bằng AgNO₃", detail: "AgF tan • AgCl trắng • AgBr vàng nhạt • AgI vàng đậm." },
        ],
      },
    ],
  },
  {
    id: "mm-11-4",
    grade: 11,
    chapterNum: 4,
    title: "Đại cương Hữu cơ & Phổ IR – MS",
    summary: "Tách tinh chế, công thức phân tử, phổ hồng ngoại & phổ khối lượng",
    branches: [
      {
        id: "b1",
        title: "Phương pháp tách & tinh chế",
        color: "emerald",
        leaves: [
          { id: "l1", label: "Chưng cất", detail: "Tách các chất lỏng có nhiệt độ sôi khác nhau (nấu rượu, lọc dầu)." },
          { id: "l2", label: "Chiết & Kết tinh", detail: "Chiết dựa vào độ tan khác nhau trong 2 dung môi; kết tinh tách chất rắn." },
          { id: "l3", label: "Sắc kí cột", detail: "Tách hỗn hợp dựa vào tốc độ di chuyển khác nhau trên pha tĩnh." },
        ],
      },
      {
        id: "b2",
        title: "Đọc Phổ MS & Phổ IR",
        color: "pink",
        leaves: [
          { id: "l4", label: "Phổ khối lượng (MS)", detail: "Mũi ion phân tử [M⁺] có m/z lớn nhất chính là phân tử khối M." },
          { id: "l5", label: "Phổ hồng ngoại (IR)", detail: "–OH alcohol: tù rộng 3600–3200 cm⁻¹ • C=O: nhọn mạnh 1750–1670 cm⁻¹." },
        ],
      },
    ],
  },
  {
    id: "mm-11-9",
    grade: 11,
    chapterNum: 9,
    title: "Alcohol – Phenol – Carbonyl – Acid",
    summary: "Dẫn xuất chứa Oxygen trọng tâm Hóa hữu cơ 11",
    branches: [
      {
        id: "b1",
        title: "Alcohol & Phenol",
        color: "blue",
        leaves: [
          { id: "l1", label: "Alcohol (R–OH)", detail: "Tác dụng Na (½ H₂), tách nước 170 °C tạo alkene; polyalcohol liền kề hòa tan Cu(OH)₂ xanh lam." },
          { id: "l2", label: "Phenol (C₆H₅OH)", detail: "Tan trong NaOH, không đổi màu quỳ tím, tạo kết tủa trắng với nước Br₂." },
        ],
      },
      {
        id: "b2",
        title: "Aldehyde – Ketone – Carboxylic Acid",
        color: "amber",
        leaves: [
          { id: "l3", label: "Tráng bạc & Iodoform", detail: "RCHO → 2Ag (riêng HCHO → 4Ag); nhóm CH₃CO– + I₂/NaOH → CHI₃↓ vàng." },
          { id: "l4", label: "Carboxylic Acid", detail: "Quỳ hóa đỏ, sủi CO₂ với NaHCO₃, phản ứng ester hóa thuận nghịch với alcohol." },
        ],
      },
    ],
  },
  {
    id: "mm-12-4",
    grade: 12,
    chapterNum: 4,
    title: "Polymer & Vật liệu Polymer",
    summary: "Trùng hợp, trùng ngưng, chất dẻo, tơ & cao su",
    branches: [
      {
        id: "b1",
        title: "Phương pháp tổng hợp",
        color: "pink",
        leaves: [
          { id: "l1", label: "Trùng hợp", detail: "Monomer có nối đôi C=C hoặc vòng kém bền: PE, PP, PVC, PS, PMMA, cao su buna, tơ nitron." },
          { id: "l2", label: "Trùng ngưng", detail: "Monomer có ≥ 2 nhóm chức tách H₂O: tơ nylon-6,6, tơ lapsan (PET), nhựa PPF." },
        ],
      },
      {
        id: "b2",
        title: "Phân loại vật liệu",
        color: "emerald",
        leaves: [
          { id: "l3", label: "Tơ sợi", detail: "Thiên nhiên (bông, tơ tằm) • Bán tổng hợp (visco, cellulose acetate) • Tổng hợp (nylon-6,6, olon)." },
          { id: "l4", label: "Cao su & Lưu hóa", detail: "Cao su thiên nhiên là polyisoprene; lưu hóa tạo cầu nối –S–S– thành mạch không gian bền nhiệt." },
        ],
      },
    ],
  },
];
