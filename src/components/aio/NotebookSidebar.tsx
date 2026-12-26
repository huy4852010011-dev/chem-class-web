"use client";

import React from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { getShopItemById } from "@/data/rewards-shop";

export type WorkspaceTab =
  | "journey"
  | "roadmap"
  | "formula"
  | "knowledge"
  | "typing"
  | "iupac"
  | "lab"
  | "exam"
  | "mistakes"
  | "rewards"
  | "profile";

interface NotebookSidebarProps {
  activeTab: WorkspaceTab;
  activeNavId: string;
  onSelect: (navId: string, tab?: WorkspaceTab) => void;
  dark: boolean;
  onToggleDark: () => void;
  userName: string;
  gradeGoal: 10 | 11 | 12;
  mistakeCount: number;
  equippedFrame?: string;
  equippedTitle?: string;
}

const GROUP_1: {
  id: string;
  label: string;
  icon: string;
  tab?: WorkspaceTab;
  href?: string;
}[] = [
  { id: "home", label: "Trang chủ", icon: "/images/sidebar/nav-1.png", tab: "journey" },
  { id: "typing", label: "Gõ phương trình", icon: "/images/sidebar/nav-2.png", tab: "typing" },
  { id: "formula", label: "Công thức", icon: "/images/sidebar/nav-3.png", tab: "formula" },
  { id: "theory", label: "Sơ đồ & Lý thuyết", icon: "/images/sidebar/nav-4.png", tab: "knowledge" },
  { id: "iupac", label: "Tra IUPAC", icon: "/images/sidebar/nav-5.png", tab: "iupac" },
  { id: "lab", label: "Thí nghiệm ảo", icon: "/images/sidebar/nav-6.png", tab: "lab" },
  { id: "exam", label: "Đề THPTQG", icon: "/images/sidebar/nav-7.png", tab: "exam" },
  { id: "flashcard", label: "Flashcard & Lỗi sai", icon: "/images/sidebar/nav-8.png", tab: "mistakes" },
];

const GROUP_2: {
  id: string;
  label: string;
  icon: string;
  tab: WorkspaceTab;
}[] = [
  { id: "friends", label: "Hồ sơ & bạn bè", icon: "/images/sidebar/nav-9.png", tab: "profile" },
  { id: "roadmap", label: "Lộ trình học tập", icon: "/images/sidebar/nav-10.png", tab: "roadmap" },
  { id: "rewards", label: "Đổi quà", icon: "/images/sidebar/nav-11.png", tab: "rewards" },
];

export function NotebookSidebar({
  activeNavId,
  onSelect,
  dark,
  onToggleDark,
  userName,
  gradeGoal,
  mistakeCount,
  equippedFrame = "frame-classic",
  equippedTitle = "title-default",
}: NotebookSidebarProps) {
  const frameItem = getShopItemById(equippedFrame);
  const titleItem = getShopItemById(equippedTitle);
  const sheetBg = dark
    ? "bg-[#2A2722] border-[#3E3A33] text-[#F4F1EA]"
    : "bg-[#F5F2E9] border-[#E2DACB] text-[#201F1B]";

  const renderItem = (item: {
    id: string;
    label: string;
    icon: string;
    tab?: WorkspaceTab;
    href?: string;
  }) => {
    const isActive = activeNavId === item.id;
    const baseCls = `group w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[14px] text-[13.5px] transition-all duration-200 cursor-pointer ${
      isActive
        ? dark
          ? "bg-[#3C372E] border-[1.5px] border-[#8A7F6B] font-extrabold text-[#FAF7F0] shadow-[0_2px_0_rgba(0,0,0,0.25)]"
          : "bg-[#EAE2CE] border-[1.5px] border-[#5B5343] font-extrabold text-[#1E1D19] shadow-[0_2px_0_rgba(32,31,27,0.12)]"
        : dark
        ? "border-[1.5px] border-transparent font-bold text-[#CFC9BC] hover:bg-[#343029]"
        : "border-[1.5px] border-transparent font-bold text-[#3B3831] hover:bg-[#ECE7DA]/80"
    }`;

    const content = (
      <>
        <span className="flex items-center gap-3 min-w-0">
          <img
            src={item.icon}
            alt={item.label}
            className="w-8 h-8 rounded-[10px] object-contain shrink-0 drop-shadow-[0_2px_3px_rgba(32,31,27,0.1)] group-hover:scale-110 group-hover:-rotate-3 transition-transform"
          />
          <span className="truncate">{item.label}</span>
        </span>
        {item.id === "flashcard" && mistakeCount > 0 && (
          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white shrink-0">
            {mistakeCount}
          </span>
        )}
      </>
    );

    if (item.href) {
      return (
        <Link key={item.id} href={item.href} className={baseCls}>
          {content}
        </Link>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelect(item.id, item.tab)}
        className={baseCls}
      >
        {content}
      </button>
    );
  };

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-30 w-[252px] p-3">
      <div
        className={`w-full h-full rounded-[26px] border paper-grain shadow-[0_8px_28px_-10px_rgba(32,31,27,0.12)] flex flex-col overflow-hidden ${sheetBg}`}
      >
        {/* 4 Punched Binder Holes at Top (Loose-leaf notebook style) */}
        <div className="flex items-center justify-evenly pt-3.5 pb-1 px-4 shrink-0">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`w-3 h-3 rounded-full border ${
                dark
                  ? "bg-[#1F1D19] border-[#3E3A33] shadow-inner"
                  : "bg-[#E8E2D5] border-[#D8D0C0] shadow-[inset_0_1.5px_2px_rgba(0,0,0,0.14)]"
              }`}
            />
          ))}
        </div>

        {/* Horizontal Brand Logo */}
        <div className="px-5 pt-2 pb-3 shrink-0">
          <Link
            href="/"
            className="block hover:opacity-90 transition-opacity"
            title="Về trang giới thiệu Lớp Hóa Thầy Huy"
          >
            <img
              src="/images/sidebar/logo-ngang.png"
              alt="Lớp Hóa Thầy Huy"
              className="w-full max-h-10 object-contain object-left"
            />
          </Link>
        </div>

        {/* Scrollable Navigation Groups */}
        <nav
          aria-label="Điều hướng sổ tay"
          className="flex-1 overflow-y-auto px-3 pb-3 space-y-1"
        >
          <div className="space-y-1">{GROUP_1.map(renderItem)}</div>

          <hr
            className={`my-3 mx-2 border-t ${
              dark ? "border-[#3E3A33]" : "border-[#E3DCCD]"
            }`}
          />

          <div className="space-y-1">{GROUP_2.map(renderItem)}</div>
        </nav>

        {/* Bottom Frosted User Profile Card */}
        <div className="p-2.5 shrink-0">
          <div
            className={`rounded-[20px] border p-3 flex items-center justify-between gap-2.5 ${
              dark
                ? "bg-[#23211D]/95 border-[#3E3A33]"
                : "bg-[#FAF8F2]/95 border-[#E5DEC9] shadow-xs"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect("friends", "profile")}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer hover:opacity-85 transition-opacity"
              title="Mở Hồ sơ cá nhân & Đổi mật khẩu"
            >
              <div
                className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center ${
                  frameItem?.frameRingClass || "p-[2px] bg-[#D8D0C0]"
                } ${
                  frameItem?.frameSpin
                    ? "animate-[spin_6s_linear_infinite]"
                    : ""
                }`}
              >
                <img
                  src="/images/sidebar/avatar.png"
                  alt={userName}
                  className={`w-full h-full rounded-full object-cover bg-white ${
                    frameItem?.frameSpin
                      ? "animate-[spin_6s_linear_infinite_reverse]"
                      : ""
                  }`}
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold leading-tight truncate">
                  {userName}
                </div>
                <div
                  className={`text-[10.5px] font-bold truncate mt-0.5 ${
                    dark ? "text-[#A9A396]" : "text-[#6B675E]"
                  }`}
                >
                  {titleItem?.titleLabel && titleItem.id !== "title-default"
                    ? titleItem.titleLabel
                    : `Hóa lớp ${gradeGoal} • Hồ sơ`}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              title={dark ? "Chuyển chế độ Sáng" : "Chuyển Học đêm (Dark Mode)"}
              aria-label="Cài đặt giao diện Sáng / Tối"
              className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
                dark
                  ? "hover:bg-[#38342D] text-[#C8C2B6]"
                  : "hover:bg-[#ECE7DA] text-[#5B5343]"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
