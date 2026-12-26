"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Crown,
  Dices,
  Gem,
  Image as ImageIcon,
  Shield,
  Sparkles,
} from "lucide-react";
import { SHOP_ITEMS, ShopCategory, ShopItem } from "@/data/rewards-shop";
import {
  addDiamonds,
  buyStreakShield,
  equipShopItem,
  purchaseShopItem,
  updateLearningState,
} from "@/lib/learning-progress";

interface RewardsShopTabProps {
  dark: boolean;
  diamonds: number;
  streakShields: number;
  ownedItems: string[];
  equippedBg: string;
  equippedFrame: string;
  equippedTitle: string;
  onToast: (msg: string) => void;
}

const TABS: { id: ShopCategory | "all"; label: string }[] = [
  { id: "all", label: "✨ Tất cả quà" },
  { id: "bg-3d", label: "🌌 Hình nền 3D Động" },
  { id: "bg-static", label: "🖼️ Hình nền Tĩnh (Giá rẻ)" },
  { id: "frame", label: "💍 Vòng Khung Avatar" },
  { id: "title", label: "🏷️ Danh hiệu" },
];

export function RewardsShopTab({
  dark,
  diamonds,
  streakShields,
  ownedItems,
  equippedBg,
  equippedFrame,
  equippedTitle,
  onToast,
}: RewardsShopTabProps) {
  const [cat, setCat] = useState<ShopCategory | "all">("all");
  const [gachaRolling, setGachaRolling] = useState(false);

  const visibleItems =
    cat === "all"
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((it) => it.category === cat);

  const isEquipped = (item: ShopItem) => {
    if (item.category === "bg-static" || item.category === "bg-3d") {
      return equippedBg === item.id;
    }
    if (item.category === "frame") return equippedFrame === item.id;
    return equippedTitle === item.id;
  };

  const getSlot = (item: ShopItem): "bg" | "frame" | "title" => {
    if (item.category === "bg-static" || item.category === "bg-3d") return "bg";
    if (item.category === "frame") return "frame";
    return "title";
  };

  const handleBuyOrEquip = (item: ShopItem) => {
    const owned = ownedItems.includes(item.id) || item.price === 0;
    if (owned) {
      equipShopItem(getSlot(item), item.id);
      onToast(`✨ Đã trang bị "${item.name}" ngay lập tức!`);
      return;
    }
    const res = purchaseShopItem(item.id, item.price);
    if (!res.ok) {
      onToast(res.error);
      return;
    }
    equipShopItem(getSlot(item), item.id);
    onToast(`🎉 Đổi thành công "${item.name}" (−${item.price} 💎) & đã áp dụng!`);
  };

  const handleBuyShield = () => {
    const res = buyStreakShield(40);
    if (!res.ok) {
      onToast(res.error);
      return;
    }
    onToast("🛡️ Đã mua +1 Khiên Bảo Vệ Chuỗi Lửa (−40 💎)!");
  };

  const handleOpenMysteryBox = () => {
    const cost = 35;
    if (diamonds < cost) {
      onToast(`Em cần ${cost} 💎 để mở Hộp Quà Bí Ẩn (hiện có ${diamonds} 💎).`);
      return;
    }
    if (gachaRolling) return;
    setGachaRolling(true);
    addDiamonds(-cost);

    window.setTimeout(() => {
      const roll = Math.random();
      if (roll < 0.25) {
        updateLearningState((prev) => ({
          ...prev,
          streakShields: prev.streakShields + 1,
        }));
        onToast("🎁 Hộp Quà Bí Ẩn: Trúng ngay 1 🛡️ Khiên Bảo Vệ Chuỗi Lửa!");
      } else if (roll < 0.65) {
        addDiamonds(50);
        onToast("🎁 Hộp Quà Bí Ẩn: Chúc mừng trúng hũ +50 💎 Kim cương!");
      } else if (roll < 0.9) {
        addDiamonds(25);
        onToast("🎁 Hộp Quà Bí Ẩn: Nhận lại +25 💎 Kim cương may mắn!");
      } else {
        addDiamonds(90);
        onToast("🌟 JACKPOT! Hộp Quà Bí Ẩn nổ hũ +90 💎 Kim cương rực rỡ!");
      }
      setGachaRolling(false);
    }, 650);
  };

  const cardBg = dark
    ? "bg-[#2A2722]/95 border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#FDFCF9]/95 border-[#E4DEC9] text-[#201F1B]";
  const mutedText = dark ? "text-[#A9A396]" : "text-[#6B675E]";

  return (
    <div className="space-y-6 pb-12">
      {/* Top Diamond Wallet Banner */}
      <div
        className={`rounded-[26px] border-2 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
          dark
            ? "bg-[#2A2722]/95 border-[#464138] text-[#F4F1EA]"
            : "bg-gradient-to-r from-[#EFF6FF] via-[#FDFCF9] to-[#FFF5F8] border-[#CFE3F8] text-[#1E293B] shadow-[0_6px_0_#CFE3F8]"
        }`}
      >
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-xs font-extrabold">
            <Gem className="w-3.5 h-3.5" />
            <span>Cửa Hàng Đổi Quà Kim Cương • Lớp Hóa Thầy Huy</span>
          </span>
          <h1 className="font-notebook-display text-2xl sm:text-3xl font-extrabold">
            Đổi Hình nền 3D, Vòng Avatar & Quà Hay Ho
          </h1>
          <p className={`text-xs sm:text-sm font-semibold ${mutedText}`}>
            Tích lũy <strong>💎 Kim cương</strong> mỗi khi điểm danh (+15💎), làm trạm nhiệm vụ (+10💎), hoàn thành bài học & nộp bài tập (+25💎) để trang trí góc học tập thật đẹp!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#2563EB] text-white px-5 py-3 shadow-md flex items-center gap-3">
            <Gem className="w-7 h-7 text-sky-100" />
            <div>
              <div className="font-notebook-display text-2xl font-extrabold leading-none">
                {diamonds}
              </div>
              <div className="text-[11px] font-bold text-sky-100 mt-0.5">
                Kim cương hiện có
              </div>
            </div>
          </div>

          <div
            className={`rounded-2xl border px-4 py-3 flex items-center gap-2.5 ${
              dark
                ? "bg-[#23211D] border-[#3E3A33]"
                : "bg-white border-[#E4DEC9]"
            }`}
          >
            <Shield className="w-6 h-6 text-amber-500" />
            <div>
              <div className="font-notebook-display text-xl font-extrabold leading-none">
                {streakShields}
              </div>
              <div className={`text-[11px] font-bold mt-0.5 ${mutedText}`}>
                Khiên chuỗi
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fun Special Perks Row: Mystery Box Gacha + Streak Shield */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className={`rounded-[24px] border-2 p-5 flex items-center justify-between gap-4 ${
            dark
              ? "bg-[#2E2635] border-[#523E66]"
              : "bg-gradient-to-r from-[#FFF0F6] to-[#F5F0FF] border-[#F3C4DC]"
          }`}
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#BE185D]">
              <Dices className="w-4 h-4" />
              <span>Hộp Quà Bí Ẩn Hóa Học</span>
            </div>
            <h2 className="font-notebook-display text-lg font-extrabold">
              Quay nhận 25–90 💎 hoặc Khiên Chuỗi!
            </h2>
            <p className={`text-xs font-semibold ${mutedText}`}>
              Thử vận may sau khi học xong — cơ hội nổ hũ tới 90 Kim cương!
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            animate={gachaRolling ? { rotate: [0, -12, 12, -8, 8, 0] } : undefined}
            onClick={handleOpenMysteryBox}
            className="px-4 py-3 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white text-xs font-extrabold shadow-md hover:brightness-105 cursor-pointer shrink-0"
          >
            {gachaRolling ? "Đang mở..." : "Mở hộp • 35 💎"}
          </motion.button>
        </div>

        <div
          className={`rounded-[24px] border-2 p-5 flex items-center justify-between gap-4 ${
            dark
              ? "bg-[#2D2A22] border-[#544A34]"
              : "bg-gradient-to-r from-[#FFFBEB] to-[#FFF7ED] border-[#FDE68A]"
          }`}
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
              <Shield className="w-4 h-4" />
              <span>Vật phẩm bảo vệ</span>
            </div>
            <h2 className="font-notebook-display text-lg font-extrabold">
              Khiên Bảo Vệ Chuỗi Lửa
            </h2>
            <p className={`text-xs font-semibold ${mutedText}`}>
              Giữ nguyên ngọn lửa 3D nếu lỡ bận thi 1 ngày chưa kịp điểm danh.
            </p>
          </div>
          <button
            type="button"
            onClick={handleBuyShield}
            className="px-4 py-3 rounded-2xl bg-[#F59E0B] text-white text-xs font-extrabold shadow-md hover:bg-[#D97706] cursor-pointer shrink-0"
          >
            Đổi ngay • 40 💎
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setCat(t.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
              cat === t.id
                ? "bg-[#2563EB] text-white shadow-sm"
                : dark
                ? "bg-[#2A2722] border border-[#3E3A33] text-[#CFC9BC]"
                : "bg-white border border-[#DCE7F5] text-[#475569] hover:bg-[#EFF6FF]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Shop Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visibleItems.map((item) => {
          const owned = ownedItems.includes(item.id) || item.price === 0;
          const active = isEquipped(item);

          return (
            <div
              key={item.id}
              className={`rounded-[24px] border-2 p-4 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 ${
                active
                  ? "border-[#2563EB] ring-2 ring-[#2563EB]/20 " + cardBg
                  : cardBg
              }`}
            >
              <div className="space-y-3">
                {/* Live Visual Preview Box */}
                <div
                  className="relative h-28 rounded-2xl border border-black/5 flex items-center justify-center overflow-hidden"
                  style={{ background: item.previewStyle }}
                >
                  {item.badge && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-[#1E293B] text-[10px] font-extrabold shadow-2xs">
                      {item.badge}
                    </span>
                  )}

                  {item.category === "frame" ? (
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center ${
                        item.frameRingClass || ""
                      } ${item.frameSpin ? "animate-[spin_6s_linear_infinite]" : ""}`}
                    >
                      <img
                        src="/images/sidebar/avatar.png"
                        alt="Xem trước khung avatar"
                        className={`w-full h-full rounded-full object-cover bg-white ${
                          item.frameSpin
                            ? "animate-[spin_6s_linear_infinite_reverse]"
                            : ""
                        }`}
                      />
                    </div>
                  ) : item.category === "title" ? (
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 border border-black/10 text-xs font-extrabold text-[#1E293B] shadow-xs flex items-center gap-1">
                      <Crown className="w-3.5 h-3.5 text-amber-500" />
                      {item.titleLabel}
                    </span>
                  ) : item.category === "bg-3d" ? (
                    <div className="flex flex-col items-center gap-1 text-[#1E3A8A]">
                      <Sparkles className="w-6 h-6 animate-pulse text-[#7C3AED]" />
                      <span className="text-[11px] font-extrabold bg-white/85 px-2.5 py-0.5 rounded-full">
                        Hiệu ứng 3D Chuyển động
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#334155] bg-white/80 px-3 py-1 rounded-full">
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Hình nền Tĩnh</span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-extrabold leading-snug">
                    {item.name}
                  </h3>
                  <p className={`text-xs font-semibold mt-1 leading-relaxed ${mutedText}`}>
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => handleBuyOrEquip(item)}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white"
                    : owned
                    ? "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] hover:bg-[#DBEAFE]"
                    : diamonds >= item.price
                    ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-xs"
                    : "bg-slate-200 text-slate-500 hover:bg-slate-300"
                }`}
              >
                {active ? (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Đang sử dụng</span>
                  </>
                ) : owned ? (
                  <span>Trang bị ngay</span>
                ) : (
                  <>
                    <Gem className="w-3.5 h-3.5" />
                    <span>Đổi với {item.price} 💎</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
