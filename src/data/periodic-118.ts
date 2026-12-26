export type ElementCategory =
  | "nonmetal"
  | "noble"
  | "alkali"
  | "alkaline"
  | "metalloid"
  | "halogen"
  | "post-transition"
  | "transition"
  | "lanthanide"
  | "actinide";

export interface Element118 {
  z: number;
  symbol: string;
  name: string;
  ipa: string;
  mass: number;
  group: number;
  period: number;
  gridRow: number; // 1..7 main, 9 lanthanides, 10 actinides
  gridCol: number; // 1..18
  category: ElementCategory;
  shells: number[];
  electronegativity: number | null;
  meltC: number | null;
  boilC: number | null;
  config: string;
  oxidationStates: string;
  application: string;
  molecule: {
    formula: string;
    name: string;
    geometry: "diatomic" | "bent" | "linear" | "trigonal" | "tetrahedral" | "cubic" | "metallic" | "monatomic";
    bondInfo: string;
  };
}

export const CATEGORY_META: Record<
  ElementCategory,
  { label: string; bg: string; border: string; text: string; badge: string }
> = {
  alkali: {
    label: "Kim loại kiềm (IA)",
    bg: "bg-[#FFE8E8]",
    border: "border-[#F8B4B4]",
    text: "text-[#9B1C1C]",
    badge: "bg-[#EF4444]",
  },
  alkaline: {
    label: "Kiềm thổ (IIA)",
    bg: "bg-[#FFF1E0]",
    border: "border-[#FBC890]",
    text: "text-[#9A3412]",
    badge: "bg-[#F97316]",
  },
  transition: {
    label: "Kim loại chuyển tiếp",
    bg: "bg-[#FEF7DC]",
    border: "border-[#F2D57E]",
    text: "text-[#854D0E]",
    badge: "bg-[#EAB308]",
  },
  "post-transition": {
    label: "Kim loại sau chuyển tiếp",
    bg: "bg-[#E6F7EE]",
    border: "border-[#9FE0BE]",
    text: "text-[#166534]",
    badge: "bg-[#22C55E]",
  },
  metalloid: {
    label: "Á kim",
    bg: "bg-[#E2F6F6]",
    border: "border-[#8EDCE0]",
    text: "text-[#115E59]",
    badge: "bg-[#14B8A6]",
  },
  nonmetal: {
    label: "Phi kim",
    bg: "bg-[#E6F1FE]",
    border: "border-[#9EC9FA]",
    text: "text-[#1E40AF]",
    badge: "bg-[#3B82F6]",
  },
  halogen: {
    label: "Halogen (VIIA)",
    bg: "bg-[#ECEBFF]",
    border: "border-[#B8B4FB]",
    text: "text-[#3730A3]",
    badge: "bg-[#6366F1]",
  },
  noble: {
    label: "Khí hiếm (VIIIA)",
    bg: "bg-[#F5E8FF]",
    border: "border-[#D6B4FC]",
    text: "text-[#6B21A8]",
    badge: "bg-[#A855F7]",
  },
  lanthanide: {
    label: "Họ Lanthanide",
    bg: "bg-[#FCE7F3]",
    border: "border-[#F5B4D8]",
    text: "text-[#9D174D]",
    badge: "bg-[#EC4899]",
  },
  actinide: {
    label: "Họ Actinide",
    bg: "bg-[#FDECF0]",
    border: "border-[#F2B5C4]",
    text: "text-[#881337]",
    badge: "bg-[#E11D48]",
  },
};

// Compact scientifically accurate tuples for all 118 elements:
// [z, symbol, name, ipa, mass, group, period, category, shells, electronegativity, meltC, boilC, config]
type RawTuple = [
  number,
  string,
  string,
  string,
  number,
  number,
  number,
  ElementCategory,
  number[],
  number | null,
  number | null,
  number | null,
  string
];

const RAW_118: RawTuple[] = [
  [1, "H", "Hydrogen", "/ˈhaɪdrədʒən/", 1.008, 1, 1, "nonmetal", [1], 2.2, -259, -253, "1s¹"],
  [2, "He", "Helium", "/ˈhiːliəm/", 4.0026, 18, 1, "noble", [2], null, -272, -269, "1s²"],
  [3, "Li", "Lithium", "/ˈlɪθiəm/", 6.94, 1, 2, "alkali", [2, 1], 0.98, 180.5, 1342, "[He] 2s¹"],
  [4, "Be", "Beryllium", "/bəˈrɪliəm/", 9.0122, 2, 2, "alkaline", [2, 2], 1.57, 1287, 2469, "[He] 2s²"],
  [5, "B", "Boron", "/ˈbɔːrɒn/", 10.81, 13, 2, "metalloid", [2, 3], 2.04, 2076, 3927, "[He] 2s² 2p¹"],
  [6, "C", "Carbon", "/ˈkɑːrbən/", 12.011, 14, 2, "nonmetal", [2, 4], 2.55, 3550, 4027, "[He] 2s² 2p²"],
  [7, "N", "Nitrogen", "/ˈnaɪtrədʒən/", 14.007, 15, 2, "nonmetal", [2, 5], 3.04, -210, -196, "[He] 2s² 2p³"],
  [8, "O", "Oxygen", "/ˈɒksɪdʒən/", 15.999, 16, 2, "nonmetal", [2, 6], 3.44, -219, -183, "[He] 2s² 2p⁴"],
  [9, "F", "Fluorine", "/ˈflʊəriːn/", 18.998, 17, 2, "halogen", [2, 7], 3.98, -220, -188, "[He] 2s² 2p⁵"],
  [10, "Ne", "Neon", "/ˈniːɒn/", 20.18, 18, 2, "noble", [2, 8], null, -249, -246, "[He] 2s² 2p⁶"],
  [11, "Na", "Sodium", "/ˈsəʊdiəm/", 22.99, 1, 3, "alkali", [2, 8, 1], 0.93, 97.8, 883, "[Ne] 3s¹"],
  [12, "Mg", "Magnesium", "/mæɡˈniːziəm/", 24.305, 2, 3, "alkaline", [2, 8, 2], 1.31, 650, 1091, "[Ne] 3s²"],
  [13, "Al", "Aluminium", "/ˌæljʊˈmɪniəm/", 26.982, 13, 3, "post-transition", [2, 8, 3], 1.61, 660, 2470, "[Ne] 3s² 3p¹"],
  [14, "Si", "Silicon", "/ˈsɪlɪkən/", 28.085, 14, 3, "metalloid", [2, 8, 4], 1.9, 1414, 3265, "[Ne] 3s² 3p²"],
  [15, "P", "Phosphorus", "/ˈfɒsfərəs/", 30.974, 15, 3, "nonmetal", [2, 8, 5], 2.19, 44.2, 280.5, "[Ne] 3s² 3p³"],
  [16, "S", "Sulfur", "/ˈsʌlfər/", 32.06, 16, 3, "nonmetal", [2, 8, 6], 2.58, 115.2, 444.6, "[Ne] 3s² 3p⁴"],
  [17, "Cl", "Chlorine", "/ˈklɔːriːn/", 35.45, 17, 3, "halogen", [2, 8, 7], 3.16, -101.5, -34, "[Ne] 3s² 3p⁵"],
  [18, "Ar", "Argon", "/ˈɑːrɡɒn/", 39.948, 18, 3, "noble", [2, 8, 8], null, -189, -186, "[Ne] 3s² 3p⁶"],
  [19, "K", "Potassium", "/pəˈtæsiəm/", 39.098, 1, 4, "alkali", [2, 8, 8, 1], 0.82, 63.5, 759, "[Ar] 4s¹"],
  [20, "Ca", "Calcium", "/ˈkælsiəm/", 40.078, 2, 4, "alkaline", [2, 8, 8, 2], 1.0, 842, 1484, "[Ar] 4s²"],
  [21, "Sc", "Scandium", "/ˈskændiəm/", 44.956, 3, 4, "transition", [2, 8, 9, 2], 1.36, 1541, 2836, "[Ar] 3d¹ 4s²"],
  [22, "Ti", "Titanium", "/taɪˈteɪniəm/", 47.867, 4, 4, "transition", [2, 8, 10, 2], 1.54, 1668, 3287, "[Ar] 3d² 4s²"],
  [23, "V", "Vanadium", "/vəˈneɪdiəm/", 50.942, 5, 4, "transition", [2, 8, 11, 2], 1.63, 1910, 3407, "[Ar] 3d³ 4s²"],
  [24, "Cr", "Chromium", "/ˈkrəʊmiəm/", 51.996, 6, 4, "transition", [2, 8, 13, 1], 1.66, 1907, 2671, "[Ar] 3d⁵ 4s¹"],
  [25, "Mn", "Manganese", "/ˈmæŋɡəniːz/", 54.938, 7, 4, "transition", [2, 8, 13, 2], 1.55, 1246, 2061, "[Ar] 3d⁵ 4s²"],
  [26, "Fe", "Iron", "/ˈaɪərn/", 55.845, 8, 4, "transition", [2, 8, 14, 2], 1.83, 1538, 2862, "[Ar] 3d⁶ 4s²"],
  [27, "Co", "Cobalt", "/ˈkəʊbɔːlt/", 58.933, 9, 4, "transition", [2, 8, 15, 2], 1.88, 1495, 2927, "[Ar] 3d⁷ 4s²"],
  [28, "Ni", "Nickel", "/ˈnɪkəl/", 58.693, 10, 4, "transition", [2, 8, 16, 2], 1.91, 1455, 2913, "[Ar] 3d⁸ 4s²"],
  [29, "Cu", "Copper", "/ˈkɒpər/", 63.546, 11, 4, "transition", [2, 8, 18, 1], 1.9, 1085, 2562, "[Ar] 3d¹⁰ 4s¹"],
  [30, "Zn", "Zinc", "/zɪŋk/", 65.38, 12, 4, "transition", [2, 8, 18, 2], 1.65, 419.5, 907, "[Ar] 3d¹⁰ 4s²"],
  [31, "Ga", "Gallium", "/ˈɡæliəm/", 69.723, 13, 4, "post-transition", [2, 8, 18, 3], 1.81, 29.8, 2400, "[Ar] 3d¹⁰ 4s² 4p¹"],
  [32, "Ge", "Germanium", "/dʒɜːrˈmeɪniəm/", 72.63, 14, 4, "metalloid", [2, 8, 18, 4], 2.01, 938, 2833, "[Ar] 3d¹⁰ 4s² 4p²"],
  [33, "As", "Arsenic", "/ˈɑːrsənɪk/", 74.922, 15, 4, "metalloid", [2, 8, 18, 5], 2.18, 817, 614, "[Ar] 3d¹⁰ 4s² 4p³"],
  [34, "Se", "Selenium", "/səˈliːniəm/", 78.971, 16, 4, "nonmetal", [2, 8, 18, 6], 2.55, 221, 685, "[Ar] 3d¹⁰ 4s² 4p⁴"],
  [35, "Br", "Bromine", "/ˈbrəʊmiːn/", 79.904, 17, 4, "halogen", [2, 8, 18, 7], 2.96, -7.2, 58.8, "[Ar] 3d¹⁰ 4s² 4p⁵"],
  [36, "Kr", "Krypton", "/ˈkrɪptɒn/", 83.798, 18, 4, "noble", [2, 8, 18, 8], 3.0, -157, -153, "[Ar] 3d¹⁰ 4s² 4p⁶"],
  [37, "Rb", "Rubidium", "/ruːˈbɪdiəm/", 85.468, 1, 5, "alkali", [2, 8, 18, 8, 1], 0.82, 39.3, 688, "[Kr] 5s¹"],
  [38, "Sr", "Strontium", "/ˈstrɒntiəm/", 87.62, 2, 5, "alkaline", [2, 8, 18, 8, 2], 0.95, 777, 1382, "[Kr] 5s²"],
  [39, "Y", "Yttrium", "/ˈɪtriəm/", 88.906, 3, 5, "transition", [2, 8, 18, 9, 2], 1.22, 1526, 3336, "[Kr] 4d¹ 5s²"],
  [40, "Zr", "Zirconium", "/zɜːrˈkəʊniəm/", 91.224, 4, 5, "transition", [2, 8, 18, 10, 2], 1.33, 1855, 4409, "[Kr] 4d² 5s²"],
  [41, "Nb", "Niobium", "/naɪˈəʊbiəm/", 92.906, 5, 5, "transition", [2, 8, 18, 12, 1], 1.6, 2477, 4744, "[Kr] 4d⁴ 5s¹"],
  [42, "Mo", "Molybdenum", "/məˈlɪbdənəm/", 95.95, 6, 5, "transition", [2, 8, 18, 13, 1], 2.16, 2623, 4639, "[Kr] 4d⁵ 5s¹"],
  [43, "Tc", "Technetium", "/tɛkˈniːʃiəm/", 98, 7, 5, "transition", [2, 8, 18, 13, 2], 1.9, 2157, 4265, "[Kr] 4d⁵ 5s²"],
  [44, "Ru", "Ruthenium", "/ruːˈθiːniəm/", 101.07, 8, 5, "transition", [2, 8, 18, 15, 1], 2.2, 2334, 4150, "[Kr] 4d⁷ 5s¹"],
  [45, "Rh", "Rhodium", "/ˈrəʊdiəm/", 102.91, 9, 5, "transition", [2, 8, 18, 16, 1], 2.28, 1964, 3695, "[Kr] 4d⁸ 5s¹"],
  [46, "Pd", "Palladium", "/pəˈleɪdiəm/", 106.42, 10, 5, "transition", [2, 8, 18, 18], 2.2, 1555, 2963, "[Kr] 4d¹⁰"],
  [47, "Ag", "Silver", "/ˈsɪlvər/", 107.87, 11, 5, "transition", [2, 8, 18, 18, 1], 1.93, 962, 2162, "[Kr] 4d¹⁰ 5s¹"],
  [48, "Cd", "Cadmium", "/ˈkædmiəm/", 112.41, 12, 5, "transition", [2, 8, 18, 18, 2], 1.69, 321, 767, "[Kr] 4d¹⁰ 5s²"],
  [49, "In", "Indium", "/ˈɪndiəm/", 114.82, 13, 5, "post-transition", [2, 8, 18, 18, 3], 1.78, 156.6, 2072, "[Kr] 4d¹⁰ 5s² 5p¹"],
  [50, "Sn", "Tin", "/tɪn/", 118.71, 14, 5, "post-transition", [2, 8, 18, 18, 4], 1.96, 231.9, 2602, "[Kr] 4d¹⁰ 5s² 5p²"],
  [51, "Sb", "Antimony", "/ˈæntɪməni/", 121.76, 15, 5, "metalloid", [2, 8, 18, 18, 5], 2.05, 631, 1587, "[Kr] 4d¹⁰ 5s² 5p³"],
  [52, "Te", "Tellurium", "/tɛˈljʊəriəm/", 127.6, 16, 5, "metalloid", [2, 8, 18, 18, 6], 2.1, 449.5, 988, "[Kr] 4d¹⁰ 5s² 5p⁴"],
  [53, "I", "Iodine", "/ˈaɪədiːn/", 126.9, 17, 5, "halogen", [2, 8, 18, 18, 7], 2.66, 113.7, 184.3, "[Kr] 4d¹⁰ 5s² 5p⁵"],
  [54, "Xe", "Xenon", "/ˈzɛnɒn/", 131.29, 18, 5, "noble", [2, 8, 18, 18, 8], 2.6, -112, -108, "[Kr] 4d¹⁰ 5s² 5p⁶"],
  [55, "Cs", "Caesium", "/ˈsiːziəm/", 132.91, 1, 6, "alkali", [2, 8, 18, 18, 8, 1], 0.79, 28.5, 671, "[Xe] 6s¹"],
  [56, "Ba", "Barium", "/ˈbɛəriəm/", 137.33, 2, 6, "alkaline", [2, 8, 18, 18, 8, 2], 0.89, 727, 1897, "[Xe] 6s²"],
  [57, "La", "Lanthanum", "/ˈlænθənəm/", 138.91, 3, 6, "lanthanide", [2, 8, 18, 18, 9, 2], 1.1, 920, 3464, "[Xe] 5d¹ 6s²"],
  [58, "Ce", "Cerium", "/ˈsɪəriəm/", 140.12, 3, 6, "lanthanide", [2, 8, 18, 19, 9, 2], 1.12, 795, 3443, "[Xe] 4f¹ 5d¹ 6s²"],
  [59, "Pr", "Praseodymium", "/ˌpreɪziəˈdɪmiəm/", 140.91, 3, 6, "lanthanide", [2, 8, 18, 21, 8, 2], 1.13, 935, 3520, "[Xe] 4f³ 6s²"],
  [60, "Nd", "Neodymium", "/ˌniːəˈdɪmiəm/", 144.24, 3, 6, "lanthanide", [2, 8, 18, 22, 8, 2], 1.14, 1024, 3074, "[Xe] 4f⁴ 6s²"],
  [61, "Pm", "Promethium", "/prəˈmiːθiəm/", 145, 3, 6, "lanthanide", [2, 8, 18, 23, 8, 2], 1.13, 1042, 3000, "[Xe] 4f⁵ 6s²"],
  [62, "Sm", "Samarium", "/səˈmɛəriəm/", 150.36, 3, 6, "lanthanide", [2, 8, 18, 24, 8, 2], 1.17, 1072, 1794, "[Xe] 4f⁶ 6s²"],
  [63, "Eu", "Europium", "/jʊəˈrəʊpiəm/", 151.96, 3, 6, "lanthanide", [2, 8, 18, 25, 8, 2], 1.2, 826, 1529, "[Xe] 4f⁷ 6s²"],
  [64, "Gd", "Gadolinium", "/ˌɡædəˈlɪniəm/", 157.25, 3, 6, "lanthanide", [2, 8, 18, 25, 9, 2], 1.2, 1312, 3273, "[Xe] 4f⁷ 5d¹ 6s²"],
  [65, "Tb", "Terbium", "/ˈtɜːrbiəm/", 158.93, 3, 6, "lanthanide", [2, 8, 18, 27, 8, 2], 1.2, 1356, 3230, "[Xe] 4f⁹ 6s²"],
  [66, "Dy", "Dysprosium", "/dɪsˈprəʊziəm/", 162.5, 3, 6, "lanthanide", [2, 8, 18, 28, 8, 2], 1.22, 1407, 2567, "[Xe] 4f¹⁰ 6s²"],
  [67, "Ho", "Holmium", "/ˈhəʊlmiəm/", 164.93, 3, 6, "lanthanide", [2, 8, 18, 29, 8, 2], 1.23, 1461, 2720, "[Xe] 4f¹¹ 6s²"],
  [68, "Er", "Erbium", "/ˈɜːrbiəm/", 167.26, 3, 6, "lanthanide", [2, 8, 18, 30, 8, 2], 1.24, 1529, 2868, "[Xe] 4f¹² 6s²"],
  [69, "Tm", "Thulium", "/ˈθjuːliəm/", 168.93, 3, 6, "lanthanide", [2, 8, 18, 31, 8, 2], 1.25, 1545, 1950, "[Xe] 4f¹³ 6s²"],
  [70, "Yb", "Ytterbium", "/ɪˈtɜːrbiəm/", 173.05, 3, 6, "lanthanide", [2, 8, 18, 32, 8, 2], 1.1, 824, 1196, "[Xe] 4f¹⁴ 6s²"],
  [71, "Lu", "Lutetium", "/luːˈtiːʃiəm/", 174.97, 3, 6, "lanthanide", [2, 8, 18, 32, 9, 2], 1.27, 1652, 3402, "[Xe] 4f¹⁴ 5d¹ 6s²"],
  [72, "Hf", "Hafnium", "/ˈhæfniəm/", 178.49, 4, 6, "transition", [2, 8, 18, 32, 10, 2], 1.3, 2233, 4603, "[Xe] 4f¹⁴ 5d² 6s²"],
  [73, "Ta", "Tantalum", "/ˈtæntələm/", 180.95, 5, 6, "transition", [2, 8, 18, 32, 11, 2], 1.5, 3017, 5458, "[Xe] 4f¹⁴ 5d³ 6s²"],
  [74, "W", "Tungsten", "/ˈtʌŋstən/", 183.84, 6, 6, "transition", [2, 8, 18, 32, 12, 2], 2.36, 3422, 5555, "[Xe] 4f¹⁴ 5d⁴ 6s²"],
  [75, "Re", "Rhenium", "/ˈriːniəm/", 186.21, 7, 6, "transition", [2, 8, 18, 32, 13, 2], 1.9, 3186, 5596, "[Xe] 4f¹⁴ 5d⁵ 6s²"],
  [76, "Os", "Osmium", "/ˈɒzmiəm/", 190.23, 8, 6, "transition", [2, 8, 18, 32, 14, 2], 2.2, 3033, 5012, "[Xe] 4f¹⁴ 5d⁶ 6s²"],
  [77, "Ir", "Iridium", "/ɪˈrɪdiəm/", 192.22, 9, 6, "transition", [2, 8, 18, 32, 15, 2], 2.2, 2446, 4428, "[Xe] 4f¹⁴ 5d⁷ 6s²"],
  [78, "Pt", "Platinum", "/ˈplætɪnəm/", 195.08, 10, 6, "transition", [2, 8, 18, 32, 17, 1], 2.28, 1768, 3825, "[Xe] 4f¹⁴ 5d⁹ 6s¹"],
  [79, "Au", "Gold", "/ɡəʊld/", 196.97, 11, 6, "transition", [2, 8, 18, 32, 18, 1], 2.54, 1064, 2856, "[Xe] 4f¹⁴ 5d¹⁰ 6s¹"],
  [80, "Hg", "Mercury", "/ˈmɜːrkjʊri/", 200.59, 12, 6, "transition", [2, 8, 18, 32, 18, 2], 2.0, -38.8, 356.7, "[Xe] 4f¹⁴ 5d¹⁰ 6s²"],
  [81, "Tl", "Thallium", "/ˈθæliəm/", 204.38, 13, 6, "post-transition", [2, 8, 18, 32, 18, 3], 1.62, 304, 1473, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹"],
  [82, "Pb", "Lead", "/lɛd/", 207.2, 14, 6, "post-transition", [2, 8, 18, 32, 18, 4], 2.33, 327.5, 1749, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²"],
  [83, "Bi", "Bismuth", "/ˈbɪzməθ/", 208.98, 15, 6, "post-transition", [2, 8, 18, 32, 18, 5], 2.02, 271.4, 1564, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³"],
  [84, "Po", "Polonium", "/pəˈləʊniəm/", 209, 16, 6, "metalloid", [2, 8, 18, 32, 18, 6], 2.0, 254, 962, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴"],
  [85, "At", "Astatine", "/ˈæstətiːn/", 210, 17, 6, "halogen", [2, 8, 18, 32, 18, 7], 2.2, 302, 337, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵"],
  [86, "Rn", "Radon", "/ˈreɪdɒn/", 222, 18, 6, "noble", [2, 8, 18, 32, 18, 8], null, -71, -62, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶"],
  [87, "Fr", "Francium", "/ˈfrænsiəm/", 223, 1, 7, "alkali", [2, 8, 18, 32, 18, 8, 1], 0.7, 27, 677, "[Rn] 7s¹"],
  [88, "Ra", "Radium", "/ˈreɪdiəm/", 226, 2, 7, "alkaline", [2, 8, 18, 32, 18, 8, 2], 0.9, 700, 1737, "[Rn] 7s²"],
  [89, "Ac", "Actinium", "/ækˈtɪniəm/", 227, 3, 7, "actinide", [2, 8, 18, 32, 18, 9, 2], 1.1, 1050, 3200, "[Rn] 6d¹ 7s²"],
  [90, "Th", "Thorium", "/ˈθɔːriəm/", 232.04, 3, 7, "actinide", [2, 8, 18, 32, 18, 10, 2], 1.3, 1750, 4788, "[Rn] 6d² 7s²"],
  [91, "Pa", "Protactinium", "/ˌprəʊtækˈtɪniəm/", 231.04, 3, 7, "actinide", [2, 8, 18, 32, 20, 9, 2], 1.5, 1568, 4027, "[Rn] 5f² 6d¹ 7s²"],
  [92, "U", "Uranium", "/jʊəˈreɪniəm/", 238.03, 3, 7, "actinide", [2, 8, 18, 32, 21, 9, 2], 1.38, 1132, 4131, "[Rn] 5f³ 6d¹ 7s²"],
  [93, "Np", "Neptunium", "/nɛpˈtjuːniəm/", 237, 3, 7, "actinide", [2, 8, 18, 32, 22, 9, 2], 1.36, 644, 3902, "[Rn] 5f⁴ 6d¹ 7s²"],
  [94, "Pu", "Plutonium", "/pluːˈtəʊniəm/", 244, 3, 7, "actinide", [2, 8, 18, 32, 24, 8, 2], 1.28, 639, 3228, "[Rn] 5f⁶ 7s²"],
  [95, "Am", "Americium", "/ˌæməˈrɪʃiəm/", 243, 3, 7, "actinide", [2, 8, 18, 32, 25, 8, 2], 1.3, 1176, 2607, "[Rn] 5f⁷ 7s²"],
  [96, "Cm", "Curium", "/ˈkjʊəriəm/", 247, 3, 7, "actinide", [2, 8, 18, 32, 25, 9, 2], 1.3, 1340, 3110, "[Rn] 5f⁷ 6d¹ 7s²"],
  [97, "Bk", "Berkelium", "/bɜːrˈkiːliəm/", 247, 3, 7, "actinide", [2, 8, 18, 32, 27, 8, 2], 1.3, 986, 2627, "[Rn] 5f⁹ 7s²"],
  [98, "Cf", "Californium", "/ˌkælɪˈfɔːrniəm/", 251, 3, 7, "actinide", [2, 8, 18, 32, 28, 8, 2], 1.3, 900, 1470, "[Rn] 5f¹⁰ 7s²"],
  [99, "Es", "Einsteinium", "/aɪnˈstaɪniəm/", 252, 3, 7, "actinide", [2, 8, 18, 32, 29, 8, 2], 1.3, 860, 996, "[Rn] 5f¹¹ 7s²"],
  [100, "Fm", "Fermium", "/ˈfɜːrmiəm/", 257, 3, 7, "actinide", [2, 8, 18, 32, 30, 8, 2], 1.3, 1527, null, "[Rn] 5f¹² 7s²"],
  [101, "Md", "Mendelevium", "/ˌmɛndəˈliːviəm/", 258, 3, 7, "actinide", [2, 8, 18, 32, 31, 8, 2], 1.3, 827, null, "[Rn] 5f¹³ 7s²"],
  [102, "No", "Nobelium", "/nəʊˈbiːliəm/", 259, 3, 7, "actinide", [2, 8, 18, 32, 32, 8, 2], 1.3, 827, null, "[Rn] 5f¹⁴ 7s²"],
  [103, "Lr", "Lawrencium", "/lɔːˈrɛnsiəm/", 266, 3, 7, "actinide", [2, 8, 18, 32, 32, 8, 3], 1.3, 1627, null, "[Rn] 5f¹⁴ 7s² 7p¹"],
  [104, "Rf", "Rutherfordium", "/ˌrʌðərˈfɔːrdiəm/", 267, 4, 7, "transition", [2, 8, 18, 32, 32, 10, 2], null, null, null, "[Rn] 5f¹⁴ 6d² 7s²"],
  [105, "Db", "Dubnium", "/ˈduːbniəm/", 268, 5, 7, "transition", [2, 8, 18, 32, 32, 11, 2], null, null, null, "[Rn] 5f¹⁴ 6d³ 7s²"],
  [106, "Sg", "Seaborgium", "/siːˈbɔːrɡiəm/", 269, 6, 7, "transition", [2, 8, 18, 32, 32, 12, 2], null, null, null, "[Rn] 5f¹⁴ 6d⁴ 7s²"],
  [107, "Bh", "Bohrium", "/ˈbɔːriəm/", 270, 7, 7, "transition", [2, 8, 18, 32, 32, 13, 2], null, null, null, "[Rn] 5f¹⁴ 6d⁵ 7s²"],
  [108, "Hs", "Hassium", "/ˈhæsiəm/", 277, 8, 7, "transition", [2, 8, 18, 32, 32, 14, 2], null, null, null, "[Rn] 5f¹⁴ 6d⁶ 7s²"],
  [109, "Mt", "Meitnerium", "/maɪtˈnɪəriəm/", 278, 9, 7, "transition", [2, 8, 18, 32, 32, 15, 2], null, null, null, "[Rn] 5f¹⁴ 6d⁷ 7s²"],
  [110, "Ds", "Darmstadtium", "/dɑːrmˈʃtætiəm/", 281, 10, 7, "transition", [2, 8, 18, 32, 32, 17, 1], null, null, null, "[Rn] 5f¹⁴ 6d⁸ 7s²"],
  [111, "Rg", "Roentgenium", "/rɛntˈɡɛniəm/", 282, 11, 7, "transition", [2, 8, 18, 32, 32, 18, 1], null, null, null, "[Rn] 5f¹⁴ 6d⁹ 7s²"],
  [112, "Cn", "Copernicium", "/ˌkəʊpərˈnɪsiəm/", 285, 12, 7, "transition", [2, 8, 18, 32, 32, 18, 2], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s²"],
  [113, "Nh", "Nihonium", "/nɪˈhəʊniəm/", 286, 13, 7, "post-transition", [2, 8, 18, 32, 32, 18, 3], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹"],
  [114, "Fl", "Flerovium", "/flɪˈrəʊviəm/", 289, 14, 7, "post-transition", [2, 8, 18, 32, 32, 18, 4], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²"],
  [115, "Mc", "Moscovium", "/mɒˈskəʊviəm/", 290, 15, 7, "post-transition", [2, 8, 18, 32, 32, 18, 5], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³"],
  [116, "Lv", "Livermorium", "/ˌlɪvərˈmɔːriəm/", 293, 16, 7, "post-transition", [2, 8, 18, 32, 32, 18, 6], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴"],
  [117, "Ts", "Tennessine", "/ˈtɛnəsiːn/", 294, 17, 7, "halogen", [2, 8, 18, 32, 32, 18, 7], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵"],
  [118, "Og", "Oganesson", "/ˌəʊɡəˈnɛsɒn/", 294, 18, 7, "noble", [2, 8, 18, 32, 32, 18, 8], null, null, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶"],
];

const SPECIAL_APPS: Record<number, { ox: string; app: string; mol: Element118["molecule"] }> = {
  1: { ox: "-1, +1", app: "Nhiên liệu tên lửa, pin nhiên liệu xanh, tổng hợp NH₃ và nước (H₂O).", mol: { formula: "H₂O", name: "Phân tử Nước", geometry: "bent", bondInfo: "Góc liên kết 104,5° • Liên kết cộng hóa trị phân cực" } },
  6: { ox: "-4, +2, +4", app: "Cốt lõi mọi hợp chất hữu cơ, kim cương, than chì và vật liệu graphene.", mol: { formula: "CH₄", name: "Phân tử Methane", geometry: "tetrahedral", bondInfo: "Hình học tứ diện đều • Góc 109,5°" } },
  7: { ox: "-3, +1..+5", app: "Chiếm 78% không khí, sản xuất phân đạm NH₃, HNO₃ và bảo quản lạnh.", mol: { formula: "NH₃", name: "Phân tử Ammonia", geometry: "trigonal", bondInfo: "Chóp tam giác • Góc 107° • Có cặp e chưa liên kết" } },
  8: { ox: "-2, -1", app: "Duy trì sự hô hấp, sự cháy, tầng ozone (O₃) bảo vệ Trái Đất.", mol: { formula: "O₂", name: "Phân tử Oxygen", geometry: "diatomic", bondInfo: "Liên kết đôi O=O • Phân tử thẳng không phân cực" } },
  11: { ox: "+1", app: "Muối ăn NaCl, xút NaOH, đèn hơi natri và điều chế kim loại hiếm.", mol: { formula: "NaCl", name: "Tinh thể Muối ăn", geometry: "cubic", bondInfo: "Mạng tinh thể ion lập phương Na⁺ / Cl⁻" } },
  17: { ox: "-1, +1, +3, +5, +7", app: "Khử trùng nước sinh hoạt, sản xuất nhựa PVC, nước Javel và HCl.", mol: { formula: "Cl₂", name: "Phân tử Chlorine", geometry: "diatomic", bondInfo: "Liên kết đơn Cl–Cl • Cộng hóa trị không phân cực" } },
  26: { ox: "+2, +3", app: "Chế tạo gang, thép xây dựng và thành phần hemoglobin vận chuyển O₂ trong máu.", mol: { formula: "Fe (Mạng tinh thể)", name: "Mạng tinh thể Kim loại Sắt", geometry: "metallic", bondInfo: "Liên kết kim loại • Ion Fe²⁺/Fe³⁺ và biển electron tự do" } },
  29: { ox: "+1, +2", app: "Dây dẫn điện, hợp kim đồng thau, đồng thanh và thuốc trừ nấm CuSO₄.", mol: { formula: "Cu (Mạng tinh thể)", name: "Mạng tinh thể Đồng", geometry: "metallic", bondInfo: "Lập phương tâm diện • Dẫn điện & dẫn nhiệt cực tốt" } },
  79: { ox: "+1, +3", app: "Trang sức, dự trữ tài chính, tiếp điểm vi mạch điện tử siêu bền.", mol: { formula: "Au (Mạng tinh thể)", name: "Mạng tinh thể Vàng", geometry: "metallic", bondInfo: "Kim loại quý siêu dẻo, không bị oxi hóa ngoài không khí" } },
};

function buildMolecule(z: number, sym: string, name: string, cat: ElementCategory): Element118["molecule"] {
  if (SPECIAL_APPS[z]) return SPECIAL_APPS[z].mol;
  if (cat === "noble") {
    return {
      formula: sym,
      name: `Đơn nguyên tử ${name}`,
      geometry: "monatomic",
      bondInfo: "Lớp vỏ electron bão hòa (Octet bền vững), tồn tại dạng khí đơn nguyên tử",
    };
  }
  if (cat === "halogen") {
    return {
      formula: `${sym}₂`,
      name: `Phân tử ${name}`,
      geometry: "diatomic",
      bondInfo: `Liên kết cộng hóa trị đơn ${sym}–${sym} không phân cực`,
    };
  }
  if (cat === "alkali" || cat === "alkaline") {
    return {
      formula: cat === "alkali" ? `${sym}Cl` : `${sym}O`,
      name: cat === "alkali" ? `Muối ion ${sym}Cl` : `Oxide ion ${sym}O`,
      geometry: "cubic",
      bondInfo: "Liên kết ion bền vững giữa cation kim loại và anion phi kim",
    };
  }
  if (cat === "nonmetal" || cat === "metalloid") {
    return {
      formula: `${sym}O₂`,
      name: `Oxide của ${name}`,
      geometry: "linear",
      bondInfo: "Liên kết cộng hóa trị phân cực đặc trưng của phi kim / á kim",
    };
  }
  return {
    formula: `${sym} (Kim loại)`,
    name: `Mạng tinh thể ${name}`,
    geometry: "metallic",
    bondInfo: "Liên kết kim loại — các nút mạng ion dương và electron tự do chuyển động",
  };
}

function defaultOxidation(cat: ElementCategory): string {
  switch (cat) {
    case "alkali": return "+1";
    case "alkaline": return "+2";
    case "halogen": return "-1, +1, +3, +5, +7";
    case "noble": return "0";
    case "transition": return "+2, +3 (biến đổi)";
    case "lanthanide": return "+3";
    case "actinide": return "+3, +4, +5, +6";
    default: return "Đa hóa trị";
  }
}

export const ELEMENTS_118: Element118[] = RAW_118.map((t) => {
  const [z, symbol, name, ipa, mass, group, period, category, shells, electronegativity, meltC, boilC, config] = t;
  let gridRow = period;
  let gridCol = group;

  if (z >= 57 && z <= 71) {
    gridRow = 9;
    gridCol = z - 57 + 4; // cols 4..18
  } else if (z >= 89 && z <= 103) {
    gridRow = 10;
    gridCol = z - 89 + 4; // cols 4..18
  }

  const sp = SPECIAL_APPS[z];
  return {
    z,
    symbol,
    name,
    ipa,
    mass,
    group,
    period,
    gridRow,
    gridCol,
    category,
    shells,
    electronegativity,
    meltC,
    boilC,
    config,
    oxidationStates: sp?.ox || defaultOxidation(category),
    application:
      sp?.app ||
      `${name} (${symbol}) thuộc ${CATEGORY_META[category].label}, chu kỳ ${period}, có ${shells[shells.length - 1]} electron lớp ngoài cùng — ứng dụng trong nghiên cứu vật liệu và công nghiệp hóa chất.`,
    molecule: buildMolecule(z, symbol, name, category),
  };
});

export function getStateAtTemperature(
  el: Element118,
  tempC: number
): "Rắn" | "Lỏng" | "Khí" | "Chưa rõ" {
  if (el.meltC === null && el.boilC === null) return "Chưa rõ";
  if (el.boilC !== null && tempC >= el.boilC) return "Khí";
  if (el.meltC !== null && tempC >= el.meltC) return "Lỏng";
  return "Rắn";
}
