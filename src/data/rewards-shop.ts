export type ShopCategory =
  | "bg-static"
  | "bg-3d"
  | "frame"
  | "title";

export type FrameEffectType =
  | "classic"
  | "sakura"
  | "ocean"
  | "phoenix"
  | "rainbow"
  | "atomic"
  | "crystal"
  | "royal"
  | "cyber"
  | "galaxy";

export interface AvatarPreset {
  id: string;
  label: string;
  url: string;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  { id: "av-default", label: "Cún Hóa Học", url: "/images/sidebar/avatar.png" },
  { id: "av-atom", label: "Nguyên Tử Tím", url: "/images/mascot-atom.png" },
  { id: "av-flask", label: "Bình Cầu Xanh", url: "/images/mascot-flask.png" },
  { id: "av-beaker", label: "Cốc Đong Cam", url: "/images/mascot-beaker.png" },
  { id: "av-logo", label: "Logo Lớp Hóa", url: "/images/logo-flask.png" },
];

export interface ShopItem {
  id: string;
  name: string;
  desc: string;
  category: ShopCategory;
  price: number;
  badge?: string;
  previewStyle: string; // CSS background/gradient for card preview
  cssBg?: string; // Applied to /app wrapper for static wallpapers
  frameRingClass?: string; // Applied around avatar
  frameEffect?: FrameEffectType;
  frameSpin?: boolean;
  titleLabel?: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  // ============== HÌNH NỀN TĨNH (GIÁ RẺ) ==============
  {
    id: "bg-paper",
    name: "Giấy Sổ Tay Kem",
    desc: "Nền giấy kem ấm dịu mắt mặc định của Lớp Hóa Thầy Huy.",
    category: "bg-static",
    price: 0,
    badge: "Mặc định",
    previewStyle: "linear-gradient(135deg, #F6F6F2 0%, #EFECE1 100%)",
    cssBg:
      "radial-gradient(circle at 60% 3%, rgba(227, 218, 196, 0.45) 0%, transparent 28%), radial-gradient(circle at 24% 30%, rgba(226, 234, 246, 0.35) 0%, transparent 26%)",
  },
  {
    id: "bg-sakura",
    name: "Vườn Anh Đào Pastel",
    desc: "Sắc hồng phấn ngọt ngào, học Hóa nhẹ nhàng thư giãn.",
    category: "bg-static",
    price: 20,
    badge: "Giá rẻ",
    previewStyle: "linear-gradient(135deg, #FFF0F5 0%, #FCE7F3 52%, #FFF5F8 100%)",
    cssBg:
      "linear-gradient(155deg, #FFF1F6 0%, #FCE7F3 48%, #FFF7FA 100%)",
  },
  {
    id: "bg-sky",
    name: "Bầu Trời Mây Xanh",
    desc: "Xanh pastel tươi mát, giúp tập trung giải bài tập cực tốt.",
    category: "bg-static",
    price: 25,
    badge: "Giá rẻ",
    previewStyle: "linear-gradient(135deg, #EFF8FF 0%, #DCEEFF 55%, #F2F9FF 100%)",
    cssBg:
      "linear-gradient(155deg, #EEF7FF 0%, #DDEEFF 50%, #F4FAFF 100%)",
  },
  {
    id: "bg-mint",
    name: "Phòng Lab Trà Xanh",
    desc: "Tông xanh bạc hà êm dịu, bảo vệ mắt khi học lâu.",
    category: "bg-static",
    price: 30,
    badge: "Dịu mắt",
    previewStyle: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 55%, #F0FDF9 100%)",
    cssBg:
      "linear-gradient(155deg, #ECFDF5 0%, #D7F8E8 50%, #F2FDF8 100%)",
  },
  {
    id: "bg-sunset",
    name: "Hoàng Hôn Lavender",
    desc: "Chuyển sắc cam đào pha tím oải hương đầy thơ mộng.",
    category: "bg-static",
    price: 40,
    badge: "Hot",
    previewStyle: "linear-gradient(135deg, #FFF3E8 0%, #F3E8FF 55%, #FCE7F3 100%)",
    cssBg:
      "linear-gradient(150deg, #FFF4E8 0%, #F3E8FF 52%, #FCE7F3 100%)",
  },

  // ============== HÌNH NỀN 3D CHUYỂN ĐỘNG ==============
  {
    id: "bg-3d-aurora",
    name: "Cực Quang 3D Dập Dìu",
    desc: "Các dải cực quang pastel xanh – tím – hồng chuyển động mượt mà 60fps.",
    category: "bg-3d",
    price: 60,
    badge: "3D Động",
    previewStyle:
      "linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 48%, #FCE7F3 100%)",
  },
  {
    id: "bg-3d-bubbles",
    name: "Bong Bóng Phân Tử 3D",
    desc: "Các khối cầu nguyên tử 3D óng ánh bay lơ lửng nối liên kết hóa học.",
    category: "bg-3d",
    price: 75,
    badge: "3D Động",
    previewStyle:
      "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 50%, #DDD6FE 100%)",
  },
  {
    id: "bg-3d-petals",
    name: "Mưa Cánh Hoa Đêm Hồng",
    desc: "Cánh hoa đào & đom đóm phát sáng rơi nhẹ nhàng đầy nghệ thuật.",
    category: "bg-3d",
    price: 90,
    badge: "3D Động",
    previewStyle:
      "linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 50%, #EDE9FE 100%)",
  },
  {
    id: "bg-3d-cosmos",
    name: "Vũ Trụ Nguyên Tử 3D",
    desc: "Chòm sao nguyên tử 3D xoay nhẹ cùng tinh vân xanh tím cực cuốn.",
    category: "bg-3d",
    price: 120,
    badge: "3D VIP",
    previewStyle:
      "linear-gradient(135deg, #E0E7FF 0%, #C7D2FE 45%, #F5D0FE 100%)",
  },

  // ============== KIỂU VÒNG KHUNG AVATAR ==============
  {
    id: "frame-classic",
    name: "Vòng Sổ Tay Cổ Điển",
    desc: "Khung tròn giấy kem tinh giản mặc định.",
    category: "frame",
    price: 0,
    badge: "Mặc định",
    previewStyle: "linear-gradient(135deg, #E5DFD2, #C9C0AD)",
    frameRingClass: "p-[2px] bg-[#D8D0C0]",
    frameEffect: "classic",
  },
  {
    id: "frame-sakura",
    name: "Vòng Hoa Anh Đào",
    desc: "Viền hồng phấn phát sáng kèm cánh hoa anh đào 🌸 xoay nhẹ quanh avatar.",
    category: "frame",
    price: 25,
    badge: "Dễ thương",
    previewStyle: "linear-gradient(135deg, #F472B6, #FB7185, #FBCFE8)",
    frameRingClass:
      "p-[3px] bg-gradient-to-tr from-[#EC4899] via-[#FB7185] to-[#F9A8D4] shadow-[0_0_14px_rgba(236,72,153,0.48)]",
    frameEffect: "sakura",
  },
  {
    id: "frame-ocean",
    name: "Vòng Sóng Biển Xanh",
    desc: "Khung xanh đại dương phát sáng mát mắt, phong cách học giả hiện đại.",
    category: "frame",
    price: 35,
    badge: "Giá rẻ",
    previewStyle: "linear-gradient(135deg, #06B6D4, #2563EB, #60A5FA)",
    frameRingClass:
      "p-[3px] bg-gradient-to-tr from-[#06B6D4] via-[#2563EB] to-[#60A5FA] shadow-[0_0_14px_rgba(37,99,235,0.48)]",
    frameEffect: "ocean",
  },
  {
    id: "frame-phoenix",
    name: "Vòng Lửa Phượng Hoàng",
    desc: "Vòng lửa đỏ cam rực cháy xoay liên tục kèm tia lửa nóng bỏng 🔥!",
    category: "frame",
    price: 55,
    badge: "Cháy 🔥",
    previewStyle:
      "conic-gradient(from 0deg, #EF4444, #F97316, #FACC15, #EA580C, #EF4444)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#EF4444,#F97316,#FACC15,#EA580C,#EF4444)] shadow-[0_0_18px_rgba(249,115,22,0.6)]",
    frameEffect: "phoenix",
    frameSpin: true,
  },
  {
    id: "frame-neon-spin",
    name: "Vòng Cầu Vồng Xoay 3D",
    desc: "Vòng ánh sáng 7 sắc cầu vồng xoay mượt 360° nổi bật ở mọi góc nhìn!",
    category: "frame",
    price: 65,
    badge: "Xoay 3D",
    previewStyle:
      "conic-gradient(from 0deg, #EC4899, #8B5CF6, #3B82F6, #10B981, #F59E0B, #EC4899)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#EC4899,#8B5CF6,#3B82F6,#10B981,#F59E0B,#EC4899)] shadow-[0_0_16px_rgba(139,92,246,0.55)]",
    frameEffect: "rainbow",
    frameSpin: true,
  },
  {
    id: "frame-atomic-orbit",
    name: "Vòng Quỹ Đạo Nguyên Tử",
    desc: "2 quỹ đạo electron phát sáng quay quanh ảnh đại diện chuẩn dân chuyên Hóa ⚛️!",
    category: "frame",
    price: 75,
    badge: "Độc quyền",
    previewStyle: "linear-gradient(135deg, #38BDF8, #6366F1, #A855F7)",
    frameRingClass:
      "p-[3px] bg-gradient-to-tr from-[#0EA5E9] via-[#6366F1] to-[#A855F7] shadow-[0_0_16px_rgba(99,102,241,0.55)]",
    frameEffect: "atomic",
    frameSpin: true,
  },
  {
    id: "frame-crystal-ice",
    name: "Vòng Băng Tinh Kim Cương",
    desc: "Vòng pha lê băng giá lấp lánh tia sáng kim cương sang trọng ❄️💎.",
    category: "frame",
    price: 85,
    badge: "Lấp lánh",
    previewStyle:
      "conic-gradient(from 0deg, #E0F2FE, #38BDF8, #BAE6FD, #0284C7, #E0F2FE)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#E0F2FE,#38BDF8,#BAE6FD,#0284C7,#E0F2FE)] shadow-[0_0_18px_rgba(56,189,248,0.65)]",
    frameEffect: "crystal",
    frameSpin: true,
  },
  {
    id: "frame-royal-gold",
    name: "Vòng Hoàng Kim Vương Miện",
    desc: "Khung vàng ròng quý tộc xoay sáng kèm vương miện 👑 nổi dành cho cao thủ!",
    category: "frame",
    price: 95,
    badge: "Hiếm 👑",
    previewStyle:
      "conic-gradient(from 0deg, #FDE047, #F59E0B, #FEF08A, #D97706, #FDE047)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#FDE047,#F59E0B,#FEF08A,#D97706,#FDE047)] shadow-[0_0_18px_rgba(245,158,11,0.65)]",
    frameEffect: "royal",
    frameSpin: true,
  },
  {
    id: "frame-cyber-neon",
    name: "Vòng Cyber Neon Điện Quang",
    desc: "Hào quang kép xanh cyan – tím magenta phát xung điện cực chất ⚡!",
    category: "frame",
    price: 110,
    badge: "Cyber ⚡",
    previewStyle:
      "conic-gradient(from 0deg, #00F5FF, #7C3AED, #FF2E93, #00F5FF)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#00F5FF,#7C3AED,#FF2E93,#00F5FF)] shadow-[0_0_20px_rgba(255,46,147,0.6)]",
    frameEffect: "cyber",
    frameSpin: true,
  },
  {
    id: "frame-galaxy-vip",
    name: "Vòng Tinh Vân Vũ Trụ VIP",
    desc: "Thiết kế tối thượng: vòng thiên hà đa tầng xoay 3D kèm chòm sao ✨ lấp lánh!",
    category: "frame",
    price: 150,
    badge: "Huyền thoại ✨",
    previewStyle:
      "conic-gradient(from 0deg, #312E81, #7C3AED, #EC4899, #F59E0B, #38BDF8, #312E81)",
    frameRingClass:
      "p-[4px] bg-[conic-gradient(from_0deg,#312E81,#7C3AED,#EC4899,#F59E0B,#38BDF8,#312E81)] shadow-[0_0_22px_rgba(124,58,237,0.72)]",
    frameEffect: "galaxy",
    frameSpin: true,
  },

  // ============== DANH HIỆU CÁ NHÂN ==============
  {
    id: "title-default",
    name: "Học viên Lớp Hóa",
    desc: "Danh hiệu mặc định hiển thị dưới tên của em.",
    category: "title",
    price: 0,
    badge: "Mặc định",
    previewStyle: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
    titleLabel: "Học viên Lớp Hóa",
  },
  {
    id: "title-alchemist",
    name: "Nhà Giả Kim Tập Sự",
    desc: "Danh hiệu lấp lánh cho những bạn mê thí nghiệm & phản ứng.",
    category: "title",
    price: 30,
    badge: "Dễ đổi",
    previewStyle: "linear-gradient(135deg, #F3E8FF, #DDD6FE)",
    titleLabel: "⚗️ Nhà Giả Kim",
  },
  {
    id: "title-balancer",
    name: "Chiến Thần Cân Bằng PT",
    desc: "Khẳng định đẳng cấp cân bằng mọi phương trình oxi hóa – khử!",
    category: "title",
    price: 50,
    badge: "Chất",
    previewStyle: "linear-gradient(135deg, #FCE7F3, #FBCFE8)",
    titleLabel: "⚡ Chiến Thần Hóa",
  },
  {
    id: "title-valedictorian",
    name: "Thủ Khoa Hóa Học 10đ",
    desc: "Danh hiệu đỉnh cao hướng tới mục tiêu điểm 10 THPTQG!",
    category: "title",
    price: 80,
    badge: "VIP",
    previewStyle: "linear-gradient(135deg, #FEF3C7, #FDE68A)",
    titleLabel: "👑 Thủ Khoa 10đ",
  },
];

export function getShopItemById(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((it) => it.id === id);
}
