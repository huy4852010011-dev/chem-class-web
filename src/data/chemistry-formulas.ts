export interface ChemFormulaItem {
  id: string;
  name: string;
  formula: string; // plain search text
  latex: string; // authentic KaTeX textbook typesetting
  variables: string;
  tip?: string;
}

export interface ChemFormulaGroup {
  id: string;
  grade: 10 | 11 | 12;
  topic: string;
  badgeBg: string;
  badgeText: string;
  borderCls: string;
  items: ChemFormulaItem[];
}

export const CHEMISTRY_FORMULA_GROUPS: ChemFormulaGroup[] = [
  // ===================== LỚP 10 =====================
  {
    id: "g10-mol",
    grade: 10,
    topic: "Số mol, Khối lượng & Nồng độ (Chuẩn GDPT 2018)",
    badgeBg: "bg-[#E6F1FE]",
    badgeText: "text-[#1D4ED8]",
    borderCls: "border-[#BFDBFE]",
    items: [
      {
        id: "f10-1",
        name: "Số mol theo khối lượng",
        formula: "n = m / M",
        latex: String.raw`n = \dfrac{m}{M}`,
        variables:
          "n: số mol (mol)  •  m: khối lượng chất (g)  •  M: khối lượng mol (g/mol)",
      },
      {
        id: "f10-2",
        name: "Số mol chất khí ở đkc (25°C, 1 bar)",
        formula: "n = V / 24,79",
        latex: String.raw`n = \dfrac{V}{24{,}79}`,
        variables:
          "V: thể tích khí (lít) đo ở điều kiện chuẩn mới 25°C, 1 bar",
        tip: "Chương trình GDPT 2018 dùng 24,79 (không dùng 22,4 cũ).",
      },
      {
        id: "f10-3",
        name: "Nồng độ mol (CM) & Nồng độ phần trăm (C%)",
        formula: "CM = n / V | C% = (m_ct / m_dd) * 100%",
        latex: String.raw`C_M = \dfrac{n}{V_{\text{dd}}} \qquad\Big|\qquad C\% = \dfrac{m_{\text{ct}}}{m_{\text{dd}}} \times 100\%`,
        variables:
          "V_dd: thể tích dung dịch (L)  •  m_ct: khối lượng chất tan  •  m_dd: khối lượng dung dịch",
      },
      {
        id: "f10-4",
        name: "Tỉ khối của khí A đối với khí B & Không khí",
        formula: "d(A/B) = M_A / M_B | d(A/kk) = M_A / 29",
        latex: String.raw`d_{A/B} = \dfrac{M_A}{M_B} \qquad\Big|\qquad d_{A/\text{kk}} = \dfrac{M_A}{29}`,
        variables: "Khối lượng mol trung bình của không khí là M_kk ≈ 29 g/mol",
      },
    ],
  },
  {
    id: "g10-atom",
    grade: 10,
    topic: "Cấu tạo Nguyên tử & Đồng vị",
    badgeBg: "bg-[#FCE7F3]",
    badgeText: "text-[#BE185D]",
    borderCls: "border-[#F5B8D0]",
    items: [
      {
        id: "f10-5",
        name: "Số hiệu nguyên tử, Số khối & Tổng số hạt",
        formula: "Z = p = e | A = Z + N | S = 2Z + N",
        latex: String.raw`Z = p = e \qquad A = Z + N \qquad S = 2Z + N`,
        variables:
          "Z: số proton  •  N: số neutron  •  A: số khối  •  S: tổng số hạt cơ bản",
        tip: "Điều kiện bền (2 ≤ Z ≤ 82):  S / 3,5 ≤ Z ≤ S / 3.",
      },
      {
        id: "f10-6",
        name: "Nguyên tử khối trung bình của các đồng vị",
        formula: "A = (A1*x1 + A2*x2) / 100",
        latex: String.raw`\overline{A} = \dfrac{A_1 \cdot x_1 + A_2 \cdot x_2 + \dots}{100}`,
        variables:
          "A₁, A₂: số khối từng đồng vị  •  x₁, x₂: % số nguyên tử (x₁ + x₂ = 100%)",
      },
    ],
  },
  {
    id: "g10-enthalpy",
    grade: 10,
    topic: "Năng lượng Hóa học (Enthalpy)",
    badgeBg: "bg-[#FEF3C7]",
    badgeText: "text-[#B45309]",
    borderCls: "border-[#FCD34D]",
    items: [
      {
        id: "f10-7",
        name: "Biến thiên Enthalpy theo nhiệt tạo thành chuẩn",
        formula: "Delta_r H = sum Delta_f H(sp) - sum Delta_f H(cd)",
        latex: String.raw`\Delta_r H^\circ_{298} = \sum \Delta_f H^\circ_{298}(\text{sp}) - \sum \Delta_f H^\circ_{298}(\text{cđ})`,
        variables:
          "Nhớ nhân hệ số cân bằng của từng chất; đơn chất bền có ΔfH°₂₉₈ = 0.",
        tip: "Mẹo nhớ: Nhiệt tạo thành lấy SAU trừ TRƯỚC.",
      },
      {
        id: "f10-8",
        name: "Biến thiên Enthalpy theo năng lượng liên kết",
        formula: "Delta_r H = sum Eb(cd) - sum Eb(sp)",
        latex: String.raw`\Delta_r H^\circ_{298} = \sum E_b(\text{cđ}) - \sum E_b(\text{sp})`,
        variables:
          "Eb: năng lượng liên kết (kJ/mol) — áp dụng cho các chất ở thể khí.",
        tip: "Mẹo nhớ: Năng lượng liên kết lấy TRƯỚC trừ SAU • ΔrH < 0 là tỏa nhiệt.",
      },
    ],
  },
  {
    id: "g10-kinetics",
    grade: 10,
    topic: "Tốc độ Phản ứng & Bảo toàn Electron",
    badgeBg: "bg-[#ECFDF5]",
    badgeText: "text-[#047857]",
    borderCls: "border-[#A7F3D0]",
    items: [
      {
        id: "f10-9",
        name: "Định luật tác dụng khối lượng & Quy tắc Van't Hoff",
        formula: "v = k * CA^a * CB^b | v2 / v1 = gamma^((T2 - T1)/10)",
        latex: String.raw`v = k \cdot C_A^a \cdot C_B^b \qquad\Big|\qquad \dfrac{v_2}{v_1} = \gamma^{\frac{T_2 - T_1}{10}}`,
        variables:
          "k: hằng số tốc độ  •  γ: hệ số nhiệt độ Van't Hoff (thường từ 2 đến 4)",
      },
      {
        id: "f10-10",
        name: "Định luật Bảo toàn Electron",
        formula: "sum n_e nhuong = sum n_e nhan",
        latex: String.raw`\sum n_e\,(\text{nhường}) = \sum n_e\,(\text{nhận})`,
        variables:
          "Tổng số mol electron chất khử cho bằng tổng số mol electron chất oxi hóa nhận.",
      },
    ],
  },

  // ===================== LỚP 11 =====================
  {
    id: "g11-eq",
    grade: 11,
    topic: "Cân bằng Hóa học, pH & Chuẩn độ",
    badgeBg: "bg-[#E6F1FE]",
    badgeText: "text-[#1D4ED8]",
    borderCls: "border-[#BFDBFE]",
    items: [
      {
        id: "f11-1",
        name: "Hằng số cân bằng Kc",
        formula: "Kc = ([C]^c * [D]^d) / ([A]^a * [B]^b)",
        latex: String.raw`K_c = \dfrac{[\text{C}]^c \cdot [\text{D}]^d}{[\text{A}]^a \cdot [\text{B}]^b}`,
        variables:
          "Cho phản ứng aA + bB ⇌ cC + dD  •  Chỉ đưa chất khí & dung dịch vào biểu thức.",
        tip: "KHÔNG đưa chất rắn vào Kc; Kc chỉ phụ thuộc vào nhiệt độ.",
      },
      {
        id: "f11-2",
        name: "Công thức tính pH & Tích số ion của nước (25°C)",
        formula: "pH = -lg[H+] | [H+][OH-] = 10^-14 | pH + pOH = 14",
        latex: String.raw`\text{pH} = -\lg[\text{H}^+] \qquad [\text{H}^+]\cdot[\text{OH}^-] = 10^{-14} \qquad \text{pH} + \text{pOH} = 14`,
        variables:
          "pH < 7: môi trường acid  •  pH = 7: trung tính  •  pH > 7: môi trường base",
      },
      {
        id: "f11-3",
        name: "Công thức chuẩn độ Acid – Base đơn chức",
        formula: "C_acid * V_acid = C_base * V_base",
        latex: String.raw`C_{\text{acid}} \cdot V_{\text{acid}} = C_{\text{base}} \cdot V_{\text{base}}`,
        variables:
          "Áp dụng tại điểm tương đương khi chuẩn độ HCl bằng NaOH (tỉ lệ 1:1).",
      },
    ],
  },
  {
    id: "g11-org-base",
    grade: 11,
    topic: "Đại cương Hóa học Hữu cơ",
    badgeBg: "bg-[#FCE7F3]",
    badgeText: "text-[#BE185D]",
    borderCls: "border-[#F5B8D0]",
    items: [
      {
        id: "f11-4",
        name: "Độ bất bão hòa (k) của hợp chất CxHyOzNt",
        formula: "k = (2x + 2 - y + t) / 2",
        latex: String.raw`k = \dfrac{2x + 2 - y + t}{2} = \text{số liên kết }\pi + \text{số vòng}`,
        variables:
          "Nguyên tố O không ảnh hưởng đến k; nguyên tố Halogen (Cl, Br) tính như H.",
      },
      {
        id: "f11-5",
        name: "Hiệu suất phản ứng hóa học",
        formula: "H% = (m_thuc te / m_ly thuyet) * 100%",
        latex: String.raw`H\% = \dfrac{m_{\text{thực tế}}}{m_{\text{lý thuyết}}} \times 100\%`,
        variables:
          "Tính theo chất phản ứng hết; khối lượng sản phẩm thực tế luôn ≤ lý thuyết.",
      },
      {
        id: "f11-5b",
        name: "Độ rượu (Độ cồn) & Khối lượng Ethanol nguyên chất",
        formula: "Do ruou = (V_C2H5OH / V_dd) * 100 | m = V * D",
        latex: String.raw`\text{Độ cồn} = \dfrac{V_{\text{C}_2\text{H}_5\text{OH}}}{V_{\text{dd}}} \times 100 \qquad\Big|\qquad m = V \cdot D`,
        variables:
          "Khối lượng riêng của ethanol nguyên chất thường lấy D = 0,8 g/mL (hoặc 0,789 g/mL).",
      },
    ],
  },
  {
    id: "g11-hydrocarbon",
    grade: 11,
    topic: "Hydrocarbon, Alcohol & Carboxylic Acid",
    badgeBg: "bg-[#ECFDF5]",
    badgeText: "text-[#047857]",
    borderCls: "border-[#A7F3D0]",
    items: [
      {
        id: "f11-6",
        name: "Đốt cháy Hydrocarbon mạch hở",
        formula: "Alkane Alkene Alkyne CO2 H2O",
        latex: String.raw`n_{\text{alkane}} = n_{\text{H}_2\text{O}} - n_{\text{CO}_2} \qquad\Big|\qquad n_{\text{alkyne}} = n_{\text{CO}_2} - n_{\text{H}_2\text{O}}`,
        variables:
          "Alkane: CₙH₂ₙ₊₂  •  Alkene: CₙH₂ₙ (n_CO₂ = n_H₂O)  •  Alkyne: CₙH₂ₙ₋₂",
      },
      {
        id: "f11-7",
        name: "Alcohol tác dụng Kim loại kiềm (Na, K)",
        formula: "n_H2 = 1/2 n_OH",
        latex: String.raw`n_{\text{H}_2} = \dfrac{1}{2}\,n_{-\text{OH}}`,
        variables:
          "Alcohol đơn chức: n_H₂ = ½ n_alcohol  •  Đa chức (z nhóm –OH): n_H₂ = (z/2)·n_alcohol.",
      },
      {
        id: "f11-8",
        name: "Phản ứng Ester hóa thuận nghịch",
        formula: "RCOOH + R'OH <-> RCOOR' + H2O",
        latex: String.raw`\text{RCOOH} + \text{R'OH} \xrightleftharpoons[\text{t}^\circ]{\text{H}_2\text{SO}_4\text{ đặc}} \text{RCOOR'} + \text{H}_2\text{O}`,
        variables:
          "Acid no, đơn, hở: CₙH₂ₙO₂ (n ≥ 1)  •  Tác dụng NaOH theo tỉ lệ 1:1.",
      },
    ],
  },

  // ===================== LỚP 12 =====================
  {
    id: "g12-ester",
    grade: 12,
    topic: "Ester – Lipid & Carbohydrate",
    badgeBg: "bg-[#FCE7F3]",
    badgeText: "text-[#BE185D]",
    borderCls: "border-[#F5B8D0]",
    items: [
      {
        id: "f12-1",
        name: "Xà phòng hóa Ester đơn chức & Bảo toàn khối lượng",
        formula: "m_ester + m_NaOH = m_muoi + m_alcohol",
        latex: String.raw`m_{\text{ester}} + m_{\text{NaOH}} = m_{\text{muối}} + m_{\text{alcohol}}`,
        variables:
          "Ester no, đơn, hở: CₙH₂ₙO₂ (n ≥ 2)  •  n_ester = n_NaOH = n_muối = n_alcohol",
        tip: "Chú ý ester của phenol (RCOOC₆H₅) tác dụng 2 NaOH tạo 2 muối + H₂O!",
      },
      {
        id: "f12-2",
        name: "Xà phòng hóa Chất béo (Triglyceride)",
        formula: "m_chat beo + 3*40*n = m_xa phong + 92*n",
        latex: String.raw`m_{\text{chất béo}} + 3 \cdot 40 \cdot n_{\text{cb}} = m_{\text{xà phòng}} + 92 \cdot n_{\text{cb}}`,
        variables:
          "n_NaOH = 3·n_chất béo = 3·n_glycerol  •  Khối lượng mol glycerol M = 92 g/mol",
      },
      {
        id: "f12-3",
        name: "Phản ứng Tráng bạc Glucose / Fructose",
        formula: "n_Ag = 2 * n_Glucose",
        latex: String.raw`n_{\text{Ag}} = 2 \cdot n_{\text{Glucose / Fructose}}`,
        variables:
          "M_Glucose = 180  •  M_Saccharose = 342  •  M_mắt xích tinh bột (C₆H₁₀O₅) = 162",
      },
    ],
  },
  {
    id: "g12-nitrogen",
    grade: 12,
    topic: "Amine, Amino Acid & Peptide",
    badgeBg: "bg-[#E6F1FE]",
    badgeText: "text-[#1D4ED8]",
    borderCls: "border-[#BFDBFE]",
    items: [
      {
        id: "f12-4",
        name: "Amine tác dụng với dung dịch Acid (HCl)",
        formula: "m_muoi = m_amine + 36,5 * n_HCl",
        latex: String.raw`m_{\text{muối}} = m_{\text{amine}} + 36{,}5 \cdot n_{\text{HCl}}`,
        variables:
          "Amine no, đơn, hở: CₙH₂ₙ₊₃N  •  Số mol HCl phản ứng = số mol nhóm –NH₂.",
      },
      {
        id: "f12-5",
        name: "Tính lưỡng tính của Amino Acid",
        formula: "n_HCl = so nhom NH2 | n_NaOH = so nhom COOH",
        latex: String.raw`n_{\text{HCl}} = n_{-\text{NH}_2} \qquad\Big|\qquad n_{\text{NaOH}} = n_{-\text{COOH}}`,
        variables:
          "Gly (75)  •  Ala (89)  •  Val (117)  •  Lys (146: 2 NH₂)  •  Glu (147: 2 COOH)",
      },
      {
        id: "f12-5b",
        name: "Phân tử khối & Thủy phân Peptide mạch hở (k gốc α-amino acid)",
        formula: "M_peptide = sum M_aa - 18*(k-1) | n_NaOH = k * n_peptide",
        latex: String.raw`M_{\text{peptide}} = \sum M_{\text{aa}} - 18(k - 1) \qquad\Big|\qquad n_{\text{H}_2\text{O}\text{ (thủy phân)}} = (k - 1)\,n_{\text{peptide}}`,
        variables:
          "k gốc α-amino acid (1 NH₂, 1 COOH) liên kết bởi (k − 1) liên kết peptide –CO–NH–.",
        tip: "Mẹo nhanh: Khi thủy phân hoàn toàn k-peptide bằng NaOH tạo muối và đúng 1 mol H₂O (nếu các gốc chỉ có 1 COOH).",
      },
    ],
  },
  {
    id: "g12-electro",
    grade: 12,
    topic: "Pin Điện hóa & Điện phân (Trọng tâm GDPT 2018)",
    badgeBg: "bg-[#FEF3C7]",
    badgeText: "text-[#B45309]",
    borderCls: "border-[#FCD34D]",
    items: [
      {
        id: "f12-6",
        name: "Sức điện động chuẩn của Pin Galvani",
        formula: "E_pin = E_cathode - E_anode",
        latex: String.raw`E^\circ_{\text{pin}} = E^\circ_{\text{cathode}\,(+)} - E^\circ_{\text{anode}\,(-)}`,
        variables:
          "Cực dương (Cathode): thế điện cực LỚN hơn  •  Cực âm (Anode): thế điện cực NHỎ hơn.",
        tip: "Mẹo nhớ: LỚN trừ NHỎ, luôn cho kết quả dương (E°_pin > 0).",
      },
      {
        id: "f12-7",
        name: "Định luật Faraday về Điện phân",
        formula: "m = (A * I * t) / (n * F) | n_e = (I * t) / 96500",
        latex: String.raw`m = \dfrac{A \cdot I \cdot t}{n \cdot F} \qquad\Big|\qquad n_e = \dfrac{I \cdot t}{96\,500}`,
        variables:
          "I: cường độ dòng điện (A)  •  t: thời gian (giây)  •  F = 96 500 C/mol  •  n: số e trao đổi",
      },
    ],
  },
  {
    id: "g12-metal",
    grade: 12,
    topic: "Công thức giải nhanh Kim loại + Acid",
    badgeBg: "bg-[#ECFDF5]",
    badgeText: "text-[#047857]",
    borderCls: "border-[#A7F3D0]",
    items: [
      {
        id: "f12-8",
        name: "Kim loại tác dụng HCl / H₂SO₄ loãng",
        formula: "m_muoi = m_KL + 71 n_H2 | m_KL + 96 n_H2",
        latex: String.raw`m_{\text{muối }\text{Cl}^-} = m_{\text{KL}} + 71\,n_{\text{H}_2} \qquad\Big|\qquad m_{\text{muối }\text{SO}_4^{2-}} = m_{\text{KL}} + 96\,n_{\text{H}_2}`,
        variables: "Bảo toàn electron nhanh: n_e(kim loại nhường) = 2 · n_H₂",
      },
      {
        id: "f12-9",
        name: "Kim loại tác dụng HNO₃ / H₂SO₄ đặc (Bảo toàn e)",
        formula: "n_e = n_NO2 + 3 n_NO + 8 n_N2O + 10 n_N2 = 2 n_SO2",
        latex: String.raw`n_e\,(\text{KL}) = n_{\text{NO}_2} + 3\,n_{\text{NO}} + 8\,n_{\text{N}_2\text{O}} + 10\,n_{\text{N}_2} = 2\,n_{\text{SO}_2}`,
        variables:
          "Áp dụng nhanh khi không tạo NH₄NO₃ (nếu có NH₄NO₃ cộng thêm 8·n_NH₄NO₃).",
      },
    ],
  },
];
