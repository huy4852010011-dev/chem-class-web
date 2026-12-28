import { MoleculeData } from "@/lib/types";

export const MOLECULES: MoleculeData[] = [
  {
    id: "water",
    nameVi: "Nước (Water)",
    formula: "H2O",
    geometry: "Góc (Bent) — lai hóa sp³",
    bondAngle: "104.5°",
    molarMass: "18.015 g/mol",
    description:
      "Phân tử phân cực với hai cặp electron tự do trên nguyên tử Oxygen, tạo nên mạng lưới liên kết hydrogen kỳ diệu.",
    natureConnection:
      "Nhờ liên kết hydrogen, sương sớm đọng thành giọt tròn long lanh trên cánh hoa và nước có thể dẫn truyền lên ngọn cây cao hàng chục mét.",
    atoms: [
      { id: "o1", element: "O", x: 0, y: 0.2, z: 0, color: "#D8466E", radius: 0.52 },
      { id: "h1", element: "H", x: -0.95, y: -0.45, z: 0, color: "#F5EFE2", radius: 0.32 },
      { id: "h2", element: "H", x: 0.95, y: -0.45, z: 0, color: "#F5EFE2", radius: 0.32 },
    ],
    bonds: [
      { from: "o1", to: "h1", order: 1 },
      { from: "o1", to: "h2", order: 1 },
    ],
  },
  {
    id: "co2",
    nameVi: "Carbon Dioxide",
    formula: "CO2",
    geometry: "Thẳng (Linear) — lai hóa sp",
    bondAngle: "180°",
    molarMass: "44.01 g/mol",
    description:
      "Phân tử không phân cực dù chứa hai liên kết đôi C=O phân cực, do cấu trúc đối xứng thẳng làm triệt tiêu mômen lưỡng cực.",
    natureConnection:
      "Nguồn nguyên liệu trực tiếp để thực vật quang hợp, biến ánh nắng và khí CO₂ thành đường nuôi dưỡng hoa lá.",
    atoms: [
      { id: "c1", element: "C", x: 0, y: 0, z: 0, color: "#7656C8", radius: 0.48 },
      { id: "o1", element: "O", x: -1.45, y: 0, z: 0, color: "#D8466E", radius: 0.46 },
      { id: "o2", element: "O", x: 1.45, y: 0, z: 0, color: "#D8466E", radius: 0.46 },
    ],
    bonds: [
      { from: "c1", to: "o1", order: 2 },
      { from: "c1", to: "o2", order: 2 },
    ],
  },
  {
    id: "ammonia",
    nameVi: "Amoniac (Ammonia)",
    formula: "NH3",
    geometry: "Chóp tam giác (Trigonal Pyramidal)",
    bondAngle: "107°",
    molarMass: "17.031 g/mol",
    description:
      "Nguyên tử Nitrogen có một cặp electron tự do đẩy ba liên kết N–H xuống dưới, tạo hình chóp tam giác và tính bazơ yếu.",
    natureConnection:
      "Mắt xích quan trọng trong chu trình Nitơ tự nhiên, giúp tổng hợp axit amin và protein trong tế bào thực vật.",
    atoms: [
      { id: "n1", element: "N", x: 0, y: 0.35, z: 0, color: "#B49AE8", radius: 0.5 },
      { id: "h1", element: "H", x: 0.95, y: -0.35, z: 0.4, color: "#F5EFE2", radius: 0.3 },
      { id: "h2", element: "H", x: -0.95, y: -0.35, z: 0.4, color: "#F5EFE2", radius: 0.3 },
      { id: "h3", element: "H", x: 0, y: -0.35, z: -0.95, color: "#F5EFE2", radius: 0.3 },
    ],
    bonds: [
      { from: "n1", to: "h1", order: 1 },
      { from: "n1", to: "h2", order: 1 },
      { from: "n1", to: "h3", order: 1 },
    ],
  },
  {
    id: "methane",
    nameVi: "Metan (Methane)",
    formula: "CH4",
    geometry: "Tứ diện đều (Tetrahedral) — lai hóa sp³",
    bondAngle: "109.5°",
    molarMass: "16.04 g/mol",
    description:
      "Hydrocarbon đơn giản nhất trong họ ankan với bốn liên kết C–H hoàn toàn tương đương hướng về bốn đỉnh tứ diện đều.",
    natureConnection:
      "Hình thành tự nhiên trong quá trình phân hủy hữu cơ tại đầm lầy và là thành phần chính của khí thiên nhiên.",
    atoms: [
      { id: "c1", element: "C", x: 0, y: 0, z: 0, color: "#7656C8", radius: 0.48 },
      { id: "h1", element: "H", x: 0, y: 1.15, z: 0, color: "#F5EFE2", radius: 0.3 },
      { id: "h2", element: "H", x: 1.08, y: -0.38, z: 0, color: "#F5EFE2", radius: 0.3 },
      { id: "h3", element: "H", x: -0.54, y: -0.38, z: 0.94, color: "#F5EFE2", radius: 0.3 },
      { id: "h4", element: "H", x: -0.54, y: -0.38, z: -0.94, color: "#F5EFE2", radius: 0.3 },
    ],
    bonds: [
      { from: "c1", to: "h1", order: 1 },
      { from: "c1", to: "h2", order: 1 },
      { from: "c1", to: "h3", order: 1 },
      { from: "c1", to: "h4", order: 1 },
    ],
  },
  {
    id: "benzene",
    nameVi: "Benzen (Benzene)",
    formula: "C6H6",
    geometry: "Lục giác đều phẳng — vòng thơm liên hợp",
    bondAngle: "120°",
    molarMass: "78.11 g/mol",
    description:
      "Vòng 6 nguyên tử Carbon phẳng với hệ electron π giải tỏa đều trên toàn vòng, tạo nên độ bền hương phương đặc trưng.",
    natureConnection:
      "Khung vòng thơm là nền tảng của hàng trăm phân tử tạo hương hoa oải hương, vani, hoa hồng và sắc tố anthocyanin.",
    atoms: [
      { id: "c1", element: "C", x: 1.2, y: 0, z: 0, color: "#B49AE8", radius: 0.42 },
      { id: "c2", element: "C", x: 0.6, y: 1.04, z: 0, color: "#B49AE8", radius: 0.42 },
      { id: "c3", element: "C", x: -0.6, y: 1.04, z: 0, color: "#B49AE8", radius: 0.42 },
      { id: "c4", element: "C", x: -1.2, y: 0, z: 0, color: "#B49AE8", radius: 0.42 },
      { id: "c5", element: "C", x: -0.6, y: -1.04, z: 0, color: "#B49AE8", radius: 0.42 },
      { id: "c6", element: "C", x: 0.6, y: -1.04, z: 0, color: "#B49AE8", radius: 0.42 },
      { id: "h1", element: "H", x: 2.05, y: 0, z: 0, color: "#FFC48C", radius: 0.26 },
      { id: "h2", element: "H", x: 1.02, y: 1.78, z: 0, color: "#FFC48C", radius: 0.26 },
      { id: "h3", element: "H", x: -1.02, y: 1.78, z: 0, color: "#FFC48C", radius: 0.26 },
      { id: "h4", element: "H", x: -2.05, y: 0, z: 0, color: "#FFC48C", radius: 0.26 },
      { id: "h5", element: "H", x: -1.02, y: -1.78, z: 0, color: "#FFC48C", radius: 0.26 },
      { id: "h6", element: "H", x: 1.02, y: -1.78, z: 0, color: "#FFC48C", radius: 0.26 },
    ],
    bonds: [
      { from: "c1", to: "c2", order: 2 },
      { from: "c2", to: "c3", order: 1 },
      { from: "c3", to: "c4", order: 2 },
      { from: "c4", to: "c5", order: 1 },
      { from: "c5", to: "c6", order: 2 },
      { from: "c6", to: "c1", order: 1 },
      { from: "c1", to: "h1", order: 1 },
      { from: "c2", to: "h2", order: 1 },
      { from: "c3", to: "h3", order: 1 },
      { from: "c4", to: "h4", order: 1 },
      { from: "c5", to: "h5", order: 1 },
      { from: "c6", to: "h6", order: 1 },
    ],
  },
  {
    id: "ethanol",
    nameVi: "Etanol (Ethanol)",
    formula: "C2H5OH",
    geometry: "Tứ diện quanh C, góc quanh O",
    bondAngle: "109.5° / 104.5°",
    molarMass: "46.07 g/mol",
    description:
      "Ancol đơn giản chứa nhóm chức hydroxyl (–OH), vừa tan vô hạn trong nước vừa hòa tan tốt nhiều tinh dầu hữu cơ.",
    natureConnection:
      "Sinh ra từ quá trình lên men đường trong trái cây chín và được dùng làm dung môi chiết xuất tinh dầu hoa.",
    atoms: [
      { id: "c1", element: "C", x: -1.1, y: -0.2, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "c2", element: "C", x: 0.2, y: 0.35, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "o1", element: "O", x: 1.25, y: -0.5, z: 0, color: "#D8466E", radius: 0.46 },
      { id: "h1", element: "H", x: 2.0, y: -0.05, z: 0, color: "#F5EFE2", radius: 0.28 },
      { id: "h2", element: "H", x: -1.8, y: 0.45, z: 0.45, color: "#F5EFE2", radius: 0.28 },
      { id: "h3", element: "H", x: -1.1, y: -1.05, z: 0.55, color: "#F5EFE2", radius: 0.28 },
      { id: "h4", element: "H", x: -1.35, y: -0.45, z: -0.95, color: "#F5EFE2", radius: 0.28 },
      { id: "h5", element: "H", x: 0.3, y: 1.0, z: 0.78, color: "#F5EFE2", radius: 0.28 },
      { id: "h6", element: "H", x: 0.3, y: 1.0, z: -0.78, color: "#F5EFE2", radius: 0.28 },
    ],
    bonds: [
      { from: "c1", to: "c2", order: 1 },
      { from: "c2", to: "o1", order: 1 },
      { from: "o1", to: "h1", order: 1 },
      { from: "c1", to: "h2", order: 1 },
      { from: "c1", to: "h3", order: 1 },
      { from: "c1", to: "h4", order: 1 },
      { from: "c2", to: "h5", order: 1 },
      { from: "c2", to: "h6", order: 1 },
    ],
  },
  {
    id: "ethylene",
    nameVi: "Etilen (Ethylene)",
    formula: "C2H4",
    geometry: "Phẳng tam giác (Trigonal Planar) — lai hóa sp²",
    bondAngle: "120°",
    molarMass: "28.05 g/mol",
    description:
      "Alkene đơn giản nhất với một liên kết đôi C=C (1 σ + 1 π), toàn bộ 6 nguyên tử nằm trên cùng một mặt phẳng.",
    natureConnection:
      "Là hormone thực vật dạng khí giúp hoa nở và trái cây chín tự nhiên; cũng là monomer tổng hợp nhựa PE phổ biến nhất thế giới.",
    atoms: [
      { id: "c1", element: "C", x: -0.68, y: 0, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "c2", element: "C", x: 0.68, y: 0, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "h1", element: "H", x: -1.3, y: 0.92, z: 0, color: "#F5EFE2", radius: 0.28 },
      { id: "h2", element: "H", x: -1.3, y: -0.92, z: 0, color: "#F5EFE2", radius: 0.28 },
      { id: "h3", element: "H", x: 1.3, y: 0.92, z: 0, color: "#F5EFE2", radius: 0.28 },
      { id: "h4", element: "H", x: 1.3, y: -0.92, z: 0, color: "#F5EFE2", radius: 0.28 },
    ],
    bonds: [
      { from: "c1", to: "c2", order: 2 },
      { from: "c1", to: "h1", order: 1 },
      { from: "c1", to: "h2", order: 1 },
      { from: "c2", to: "h3", order: 1 },
      { from: "c2", to: "h4", order: 1 },
    ],
  },
  {
    id: "acetylene",
    nameVi: "Axetilen (Acetylene)",
    formula: "C2H2",
    geometry: "Thẳng (Linear) — lai hóa sp",
    bondAngle: "180°",
    molarMass: "26.04 g/mol",
    description:
      "Alkyne đầu dãy có liên kết ba C≡C ngắn và giàu năng lượng (1 σ + 2 π), cả 4 nguyên tử nằm thẳng hàng.",
    natureConnection:
      "Cháy trong oxygen tỏa nhiệt lượng lên tới 3000 °C, được dùng trong đèn xì hàn cắt kim loại và tổng hợp vinyl chloride (PVC).",
    atoms: [
      { id: "c1", element: "C", x: -0.62, y: 0, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "c2", element: "C", x: 0.62, y: 0, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "h1", element: "H", x: -1.68, y: 0, z: 0, color: "#F5EFE2", radius: 0.28 },
      { id: "h2", element: "H", x: 1.68, y: 0, z: 0, color: "#F5EFE2", radius: 0.28 },
    ],
    bonds: [
      { from: "c1", to: "c2", order: 3 },
      { from: "c1", to: "h1", order: 1 },
      { from: "c2", to: "h2", order: 1 },
    ],
  },
  {
    id: "formaldehyde",
    nameVi: "Fomanđehit (Methanal / Formaldehyde)",
    formula: "HCHO",
    geometry: "Phẳng tam giác — nhóm carbonyl C=O phân cực",
    bondAngle: "120°",
    molarMass: "30.03 g/mol",
    description:
      "Aldehyde đơn giản nhất chứa nhóm C=O liên kết với 2 nguyên tử H, có khả năng tạo tới 4 mol Ag khi tráng bạc.",
    natureConnection:
      "Dung dịch 37–40% trong nước gọi là formalin dùng bảo quản mẫu vật sinh học và là nguyên liệu sản xuất nhựa phenol-formaldehyde.",
    atoms: [
      { id: "c1", element: "C", x: 0, y: -0.1, z: 0, color: "#7656C8", radius: 0.46 },
      { id: "o1", element: "O", x: 0, y: 1.15, z: 0, color: "#D8466E", radius: 0.46 },
      { id: "h1", element: "H", x: -0.95, y: -0.75, z: 0, color: "#F5EFE2", radius: 0.28 },
      { id: "h2", element: "H", x: 0.95, y: -0.75, z: 0, color: "#F5EFE2", radius: 0.28 },
    ],
    bonds: [
      { from: "c1", to: "o1", order: 2 },
      { from: "c1", to: "h1", order: 1 },
      { from: "c1", to: "h2", order: 1 },
    ],
  },
  {
    id: "acetic-acid",
    nameVi: "Axit Axetic (Acetic Acid)",
    formula: "CH3COOH",
    geometry: "Tứ diện tại C₁, phẳng tam giác tại nhóm –COOH",
    bondAngle: "109.5° / 120°",
    molarMass: "60.05 g/mol",
    description:
      "Carboxylic acid quen thuộc tạo liên kết hydrogen vòng dimer rất bền giữa các phân tử nên có nhiệt độ sôi cao (118 °C).",
    natureConnection:
      "Thành phần tạo vị chua thanh trong giấm ăn (nồng độ 2–5%), được sinh ra tự nhiên nhờ quá trình lên men giấm từ ethanol.",
    atoms: [
      { id: "c1", element: "C", x: -1.15, y: 0, z: 0, color: "#7656C8", radius: 0.45 },
      { id: "c2", element: "C", x: 0.28, y: 0.15, z: 0, color: "#7656C8", radius: 0.45 },
      { id: "o1", element: "O", x: 0.85, y: 1.25, z: 0, color: "#D8466E", radius: 0.44 },
      { id: "o2", element: "O", x: 0.98, y: -1.0, z: 0, color: "#D8466E", radius: 0.44 },
      { id: "h1", element: "H", x: 1.92, y: -0.82, z: 0, color: "#F5EFE2", radius: 0.27 },
      { id: "h2", element: "H", x: -1.55, y: 1.0, z: 0, color: "#F5EFE2", radius: 0.27 },
      { id: "h3", element: "H", x: -1.5, y: -0.5, z: 0.88, color: "#F5EFE2", radius: 0.27 },
      { id: "h4", element: "H", x: -1.5, y: -0.5, z: -0.88, color: "#F5EFE2", radius: 0.27 },
    ],
    bonds: [
      { from: "c1", to: "c2", order: 1 },
      { from: "c2", to: "o1", order: 2 },
      { from: "c2", to: "o2", order: 1 },
      { from: "o2", to: "h1", order: 1 },
      { from: "c1", to: "h2", order: 1 },
      { from: "c1", to: "h3", order: 1 },
      { from: "c1", to: "h4", order: 1 },
    ],
  },
];
