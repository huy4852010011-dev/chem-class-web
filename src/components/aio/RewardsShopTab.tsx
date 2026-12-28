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
import { StudentAvatarWithRing } from "./StudentAvatarWithRing";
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
  avatarUrl?: string;
  equippedBg: string;
  equippedFrame: string;
  equippedTitle: string;
  initialCategory?: ShopCategory;
  onToast: (msg: string) => void;
}

const TABS: { id: ShopCategory; label: string }[] = [
  { id: "bg-3d", label: "🌌 Nền Hồ sơ 3D" },
  { id: "bg-static", label: "🎨 Nền Hồ sơ Tĩnh" },
  { id: "frame", label: "💍 Vòng Khung Avatar" },
  { id: "title", label: "🏷️ Danh hiệu" },
];

export function RewardsShopTab({
  dark,
  diamonds,
  streakShields,
  ownedItems,
  avatarUrl = "/images/sidebar/avatar.png",
  equippedBg,
  equippedFrame,
  equippedTitle,
  initialCategory = "bg-3d",
  onToast,
}: RewardsShopTabProps) {
  const [cat, setCat] = useState<ShopCategory>(initialCategory);
  const [gachaRolling, setGachaRolling] = useState(false);

  const visibleItems = SHOP_ITEMS.filter((it) => it.category === cat);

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
      const isBg = item.category === "bg-3d" || item.category === "bg-static";
      onToast(
        isBg
          ? `✨ Đã áp dụng "${item.name}" làm nền Thẻ Hồ sơ của em!`
          : `✨ Đã trang bị "${item.name}" ngay lập tức!`
      );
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
    ? "bg-[#111A2E] border-2 border-[#243659] text-[#F1F5F9] shadow-[0_4px_0_rgba(0,0,0,0.35)]"
    : "bg-[#FFFDF8] border-2 border-[#E4DCCB] text-[#201F1B] shadow-[0_4px_0_rgba(32,31,27,0.08)]";
  const mutedText = dark ? "text-[#94A3B8]" : "text-[#5C574D]";

  return (
    <div className="space-y-6 pb-12 font-notebook-body">
      {/* Top Diamond Wallet Banner */}
      <div
        className={`relative rounded-[28px] border-2 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
          dark
            ? "bg-[#111A2E] border-[#243659] text-[#F1F5F9] shadow-[0_4px_0_rgba(0,0,0,0.35)]"
            : "bg-[#FFFDF8] border-[#E4DCCB] text-[#201F1B] shadow-[0_5px_0_rgba(32,31,27,0.08)]"
        }`}
        style={
          dark
            ? undefined
            : {
                backgroundImage:
                  "radial-gradient(rgba(180,165,140,0.16) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }
        }
      >
        <span className="hidden sm:block absolute -top-2.5 left-8 w-16 h-4 rounded-sm bg-[#F9A8D4] opacity-90 -rotate-2" />

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[13px] font-extrabold">
            <Gem className="w-4 h-4" />
            <span>Cửa Hàng Đổi Quà Kim Cương • Lớp Hóa Thầy Huy</span>
          </span>
          <h1 className="font-notebook-display text-[26px] sm:text-[32px] font-extrabold leading-tight">
            Trang Trí Thẻ Hồ Sơ: Nền, Khung Avatar &amp; Danh Hiệu
          </h1>
          <p className={`text-[14.5px] sm:text-[15px] font-bold leading-relaxed ${mutedText}`}>
            Đổi <strong>💎 Kim cương</strong> để chọn <strong>Nền riêng cho Thẻ Hồ sơ</strong>, Vòng Avatar và Danh hiệu — nền trang học vẫn giữ nguyên sạch đẹp!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-3 shrink-0">
          <div className="rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#2563EB] text-white px-4 sm:px-5 py-3.5 shadow-[0_4px_0_#1D4ED8] flex items-center gap-3">
            <Gem className="w-7 h-7 text-sky-100 shrink-0" />
            <div>
              <div className="font-notebook-display text-2xl font-extrabold leading-none">
                {diamonds}
              </div>
              <div className="text-[12px] font-extrabold text-sky-100 mt-1">
                Kim cương
              </div>
            </div>
          </div>

          <div
            className={`rounded-2xl border-2 px-4 py-3.5 flex items-center gap-2.5 shadow-[0_3px_0_rgba(32,31,27,0.06)] ${
              dark
                ? "bg-[#16223B] border-[#243659]"
                : "bg-[#FFFBEB] border-[#FDE68A]"
            }`}
          >
            <Shield className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <div className="font-notebook-display text-2xl font-extrabold leading-none">
                {streakShields}
              </div>
              <div className={`text-[12px] font-extrabold mt-1 ${mutedText}`}>
                Khiên chuỗi
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fun Special Perks Row: Mystery Box Gacha + Streak Shield */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className={`rounded-[26px] border-2 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_4px_0_rgba(32,31,27,0.07)] ${
            dark
              ? "bg-[#161D35] border-[#3B2E5A]"
              : "bg-[#FFF0F6] border-[#F3C4DC]"
          }`}
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#BE185D] dark:text-pink-300">
              <Dices className="w-4 h-4" />
              <span>Hộp Quà Bí Ẩn Hóa Học</span>
            </div>
            <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold leading-snug">
              Quay nhận 25–90 💎 hoặc Khiên Chuỗi!
            </h2>
            <p className={`text-[14px] font-semibold ${mutedText}`}>
              Thử vận may sau khi học xong — cơ hội nổ hũ tới 90 Kim cương!
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            animate={gachaRolling ? { rotate: [0, -12, 12, -8, 8, 0] } : undefined}
            onClick={handleOpenMysteryBox}
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white text-[14px] font-extrabold shadow-[0_4px_0_#9D174D] active:translate-y-0.5 hover:brightness-105 cursor-pointer shrink-0"
          >
            {gachaRolling ? "Đang mở..." : "Mở hộp • 35 💎"}
          </motion.button>
        </div>

        <div
          className={`rounded-[26px] border-2 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_4px_0_rgba(32,31,27,0.07)] ${
            dark
              ? "bg-[#1A2135] border-[#4A3D22]"
              : "bg-[#FFFBEB] border-[#FDE0A6]"
          }`}
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#B45309] dark:text-amber-300">
              <Shield className="w-4 h-4" />
              <span>Vật phẩm bảo vệ</span>
            </div>
            <h2 className="font-notebook-display text-lg sm:text-xl font-extrabold leading-snug">
              Khiên Bảo Vệ Chuỗi Lửa
            </h2>
            <p className={`text-[14px] font-semibold ${mutedText}`}>
              Giữ nguyên ngọn lửa 3D nếu lỡ bận thi 1 ngày chưa kịp điểm danh.
            </p>
          </div>
          <button
            type="button"
            onClick={handleBuyShield}
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-[#F59E0B] text-white text-[14px] font-extrabold shadow-[0_4px_0_#B45309] active:translate-y-0.5 hover:bg-[#D97706] cursor-pointer shrink-0"
          >
            Đổi ngay • 40 💎
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setCat(t.id)}
            className={`px-4 py-2.5 rounded-2xl border-2 text-[14px] font-extrabold shrink-0 cursor-pointer transition-all ${
              cat === t.id
                ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]"
                : dark
                ? "bg-[#111A2E] border-[#243659] text-[#CBD5E1]"
                : "bg-[#FFFDF8] border-[#E4DCCB] text-[#3B3831] shadow-[0_3px_0_rgba(32,31,27,0.05)]"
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
                    <StudentAvatarWithRing
                      avatarUrl={avatarUrl}
                      frameId={item.id}
                      alt={item.name}
                      size="lg"
                    />
                  ) : item.category === "title" ? (
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 border border-black/10 text-xs font-extrabold text-[#1E293B] shadow-xs flex items-center gap-1">
                      <Crown className="w-3.5 h-3.5 text-amber-500" />
                      {item.titleLabel}
                    </span>
                  ) : item.category === "bg-3d" ? (
                    <div className="flex flex-col items-center gap-1 text-[#1E3A8A]">
                      <Sparkles className="w-6 h-6 animate-pulse text-[#7C3AED]" />
                      <span className="text-[11px] font-extrabold bg-white/85 px-2.5 py-0.5 rounded-full">
                        Nền Hồ sơ 3D
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#334155] bg-white/80 px-3 py-1 rounded-full">
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Nền Hồ sơ Tĩnh</span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-notebook-display text-[16px] font-extrabold leading-snug">
                    {item.name}
                  </h3>
                  <p className={`text-[13.5px] font-semibold mt-1 leading-relaxed ${mutedText}`}>
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => handleBuyOrEquip(item)}
                className={`w-full py-3 px-4 rounded-2xl border-2 text-[14px] font-extrabold flex items-center justify-center gap-1.5 transition-all active:translate-y-0.5 cursor-pointer ${
                  active
                    ? "bg-[#059669] border-[#059669] text-white shadow-[0_3px_0_#047857]"
                    : owned
                    ? "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE] hover:bg-[#DBEAFE]"
                    : diamonds >= item.price
                    ? "bg-[#2563EB] border-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-[0_3px_0_#1E40AF]"
                    : "bg-slate-200 border-slate-300 text-slate-500"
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
