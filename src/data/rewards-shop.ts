export type ShopCategory =
  | "bg-static"
  | "bg-3d"
  | "frame"
  | "title";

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
  },
  {
    id: "frame-sakura",
    name: "Vòng Hoa Anh Đào",
    desc: "Viền chuyển sắc hồng cánh sen phát sáng dịu dàng quanh ảnh đại diện.",
    category: "frame",
    price: 25,
    badge: "Giá rẻ",
    previewStyle: "linear-gradient(135deg, #F472B6, #FB7185, #FBCFE8)",
    frameRingClass:
      "p-[3px] bg-gradient-to-tr from-[#EC4899] via-[#FB7185] to-[#F9A8D4] shadow-[0_0_12px_rgba(236,72,153,0.45)]",
  },
  {
    id: "frame-ocean",
    name: "Vòng Sóng Biển Xanh",
    desc: "Khung xanh đại dương mát mắt, phong cách học giả hiện đại.",
    category: "frame",
    price: 35,
    badge: "Giá rẻ",
    previewStyle: "linear-gradient(135deg, #06B6D4, #2563EB, #60A5FA)",
    frameRingClass:
      "p-[3px] bg-gradient-to-tr from-[#06B6D4] via-[#2563EB] to-[#60A5FA] shadow-[0_0_12px_rgba(37,99,235,0.45)]",
  },
  {
    id: "frame-neon-spin",
    name: "Vòng Cầu Vồng Xoay 3D",
    desc: "Vòng ánh sáng đa sắc xoay liên tục nổi bật ở mọi góc nhìn!",
    category: "frame",
    price: 65,
    badge: "Xoay 3D",
    previewStyle:
      "conic-gradient(from 0deg, #EC4899, #8B5CF6, #3B82F6, #10B981, #F59E0B, #EC4899)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#EC4899,#8B5CF6,#3B82F6,#10B981,#F59E0B,#EC4899)] shadow-[0_0_14px_rgba(139,92,246,0.5)]",
    frameSpin: true,
  },
  {
    id: "frame-royal-gold",
    name: "Vòng Hoàng Kim Lấp Lánh",
    desc: "Khung vàng ròng quý tộc xoay nhẹ dành cho cao thủ Hóa học.",
    category: "frame",
    price: 95,
    badge: "Hiếm",
    previewStyle:
      "conic-gradient(from 0deg, #FDE047, #F59E0B, #FEF08A, #D97706, #FDE047)",
    frameRingClass:
      "p-[3.5px] bg-[conic-gradient(from_0deg,#FDE047,#F59E0B,#FEF08A,#D97706,#FDE047)] shadow-[0_0_16px_rgba(245,158,11,0.55)]",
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
