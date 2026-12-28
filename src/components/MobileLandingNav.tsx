"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Atom,
  BookOpen,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
  logoutAccount,
} from "@/lib/auth-accounts";
import { useBloomistry } from "@/lib/store";
import { ThemeToggle } from "@/components/ThemeToggle";

export const OPEN_LUMI_EVENT = "open-lumi-assistant";

export function MobileLandingNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useBloomistry();
  const [session, setSession] = useState<AccountRecord | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const syncAuth = () => setSession(getActiveSession());
    syncAuth();
    window.addEventListener(AUTH_EVENT_NAME, syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener(AUTH_EVENT_NAME, syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  // Close sheet on route change
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  // Hide on /app, /dashboard/teacher, and /auth (they have their own dedicated layouts)
  if (
    pathname.startsWith("/app") ||
    pathname.startsWith("/dashboard/teacher") ||
    pathname.startsWith("/auth")
  ) {
    return null;
  }

  const isLoggedIn = Boolean(session);
  const classHref =
    session?.role === "teacher" ? "/dashboard/teacher" : isLoggedIn ? "/app?tab=journey" : "/auth";

  const handleAboutClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      setMoreOpen(false);
      document
        .getElementById("about-thay-huy")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenLumi = () => {
    setMoreOpen(false);
    window.dispatchEvent(new CustomEvent(OPEN_LUMI_EVENT));
  };

  const handleSignOut = () => {
    logoutAccount();
    signOut();
    setMoreOpen(false);
    router.refresh();
  };

  const secondaryLinks = [
    {
      label: "Lộ trình 10–11–12",
      desc: "Bài học theo chương",
      href: isLoggedIn ? "/app?tab=roadmap" : "/courses",
      icon: BookOpen,
      color: "bg-[#E5F1FF] text-[#286EC7]",
    },
    {
      label: "Bảng tuần hoàn",
      desc: "118 nguyên tố & IUPAC",
      href: isLoggedIn ? "/app?tab=iupac" : "/discover",
      icon: Atom,
      color: "bg-[#E2F7EC] text-[#1D8F5A]",
    },
    {
      label: "Luyện đề THPTQG",
      desc: "Đề 3 phần chuẩn 2025+",
      href: isLoggedIn ? "/app?tab=exam" : "/practice",
      icon: ClipboardCheck,
      color: "bg-[#FFF2DF] text-[#D47A1E]",
    },
    {
      label: "Khám phá lớp học",
      desc: "Giới thiệu & tài liệu",
      href: "/discover",
      icon: Compass,
      color: "bg-[#F3E8FF] text-[#7E3AF2]",
    },
  ];

  return (
    <>
      {/* Fixed Bottom Tab Bar (Mobile <md) */}
      <nav
        aria-label="Điều hướng chính trên điện thoại"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#3D458D]/12 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_-10px_rgba(20,29,66,0.16)]"
      >
        <div className="grid grid-cols-5 items-end gap-1 max-w-md mx-auto">
          {/* Tab 1: Trang chủ */}
          <Link
            href="/"
            onClick={() => setMoreOpen(false)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[10.5px] font-extrabold transition-colors ${
              pathname === "/" && !moreOpen
                ? "text-[#44489B] bg-[#EEF2FF]"
                : "text-[#4A5578] hover:text-[#141D42]"
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Trang chủ</span>
          </Link>

          {/* Tab 2: Thầy Huy */}
          <Link
            href="/#about-thay-huy"
            onClick={handleAboutClick}
            className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[10.5px] font-extrabold text-[#4A5578] hover:text-[#141D42] transition-colors"
          >
            <UserCheck className="w-5 h-5" />
            <span>Thầy Huy</span>
          </Link>

          {/* Tab 3 (Center Highlight): Vào lớp */}
          <Link
            href={classHref}
            onClick={() => setMoreOpen(false)}
            className="flex flex-col items-center justify-center -mt-4 group"
          >
            <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#44489B] via-[#3D458D] to-[#0EA5A4] text-white flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(68,72,155,0.55)] ring-4 ring-white group-active:scale-95 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </span>
            <span className="text-[10.5px] font-extrabold text-[#44489B] mt-1">
              {isLoggedIn ? "Vào lớp" : "Học ngay"}
            </span>
          </Link>

          {/* Tab 4: Đề thi */}
          <Link
            href={isLoggedIn ? "/app?tab=exam" : "/practice"}
            onClick={() => setMoreOpen(false)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[10.5px] font-extrabold transition-colors ${
              pathname.startsWith("/practice") && !moreOpen
                ? "text-[#0EA5A4] bg-[#E6FFFA]"
                : "text-[#4A5578] hover:text-[#141D42]"
            }`}
          >
            <ClipboardCheck className="w-5 h-5" />
            <span>Đề thi</span>
          </Link>

          {/* Tab 5: Thêm (Bottom Sheet Drawer) */}
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            aria-label="Mở menu thêm tính năng"
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[10.5px] font-extrabold transition-colors cursor-pointer ${
              moreOpen
                ? "text-[#44489B] bg-[#EEF2FF]"
                : "text-[#4A5578] hover:text-[#141D42]"
            }`}
          >
            {moreOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <LayoutGrid className="w-5 h-5" />
            )}
            <span>Thêm</span>
          </button>
        </div>
      </nav>

      {/* Bottom Sheet Drawer for Secondary Features */}
      <AnimatePresence>
        {moreOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMoreOpen(false)}
              className="absolute inset-0 bg-[#0D132B]/45 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="relative z-10 rounded-t-[28px] bg-[#F7F9FF] border-t border-[#3D458D]/15 shadow-2xl max-h-[82vh] flex flex-col overflow-hidden pb-[max(1rem,env(safe-area-inset-bottom))]"
            >
              {/* Drag Handle */}
              <div className="flex justify-center pt-3 pb-1 shrink-0">
                <span className="w-11 h-1.5 rounded-full bg-[#CBD5E1]" />
              </div>

              {/* Header */}
              <div className="px-5 py-3 flex items-center justify-between gap-3 border-b border-[#3D458D]/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/images/logo-flask.png"
                    alt="Lớp Hóa Thầy Huy"
                    className="w-9 h-9 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#141D42] truncate">
                      {isLoggedIn ? session?.name : "Lớp Hóa Thầy Huy"}
                    </div>
                    <div className="text-[11px] font-semibold text-[#4A5578] truncate">
                      {isLoggedIn
                        ? session?.role === "teacher"
                          ? "Tài khoản Giảng viên"
                          : `Học viên • Lớp ${session?.assignedGrade || 10}`
                        : "Học Hóa 10–11–12 & Luyện thi THPTQG"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <ThemeToggle compact />
                  <button
                    type="button"
                    onClick={() => setMoreOpen(false)}
                    aria-label="Đóng menu"
                    className="p-2 rounded-full bg-white border border-[#E2E8F0] text-[#4A5578] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Grid of Modules */}
              <div className="p-4 space-y-3 overflow-y-auto">
                <div className="grid grid-cols-2 gap-2.5">
                  {secondaryLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs active:scale-[0.98] transition-transform"
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#141D42] truncate">
                            {item.label}
                          </div>
                          <div className="text-[10px] font-semibold text-[#4A5578] truncate mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Ask Lumi AI */}
                <button
                  type="button"
                  onClick={handleOpenLumi}
                  className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-[#1C1526] to-[#2B2040] text-[#F5EFE2] shadow-md active:scale-[0.99] transition-transform cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7656C8] via-[#B49AE8] to-[#FFC48C] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-[#09070D]" />
                    </span>
                    <div className="text-left">
                      <div className="text-xs font-extrabold">
                        Hỏi Trợ lý Lumi AI
                      </div>
                      <div className="text-[10.5px] text-[#C8BED9]">
                        Giải đáp nhanh công thức, cân bằng phương trình
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/10">
                    Mở →
                  </span>
                </button>

                {/* Auth Action */}
                {isLoggedIn ? (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <Link
                      href={classHref}
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-[#44489B] text-white text-xs font-extrabold shadow-xs"
                    >
                      <GraduationCap className="w-4 h-4" />
                      <span>Vào khu học tập</span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-white border border-rose-200 text-rose-600 text-xs font-extrabold cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setMoreOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#44489B] text-white text-xs font-extrabold shadow-md"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Đăng nhập / Đăng ký lớp học</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
