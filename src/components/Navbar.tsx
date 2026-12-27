"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, LogOut, ArrowRight } from "lucide-react";
import { useBloomistry } from "@/lib/store";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
  logoutAccount,
} from "@/lib/auth-accounts";

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut } = useBloomistry();
  const [session, setSession] = useState<AccountRecord | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/app") || pathname.startsWith("/dashboard/teacher")) {
    return null;
  }

  const activeName = session?.name || user?.name;
  const isLoggedIn = Boolean(session);

  const dashboardHref =
    session?.role === "teacher"
      ? "/dashboard/teacher"
      : "/app?tab=profile";

  const handleSignOut = () => {
    logoutAccount();
    signOut();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-white/95 md:bg-white/88 md:backdrop-blur-lg border-b border-[#3D458D]/10 py-2.5 shadow-xs"
          : "bg-white/92 md:bg-transparent border-b border-[#3D458D]/8 md:border-b-0 py-2.5 md:py-4 shadow-2xs md:shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-2">
        {/* Exact Brand Logo from uploaded PNG */}
        <Link href="/" className="flex items-center gap-2 group min-w-0">
          <img
            src="/images/logo-flask.png"
            alt="Logo Lớp Hóa Thầy Huy"
            className="w-9 h-9 sm:w-11 sm:h-11 object-contain drop-shadow-sm shrink-0 group-hover:scale-105 transition-transform"
          />
          <span className="font-extrabold text-[13px] sm:text-[15px] tracking-[0.02em] sm:tracking-[0.04em] text-[#1B234A] leading-tight truncate">
            LỚP{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5A4] to-[#10B981] bg-clip-text text-transparent">
              HÓA
            </span>{" "}
            <span className="hidden sm:inline bg-gradient-to-r from-[#0EA5A4] to-[#10B981] bg-clip-text text-transparent">
              HỌC{" "}
            </span>
            THẦY HUY{" "}
            <span className="hidden sm:inline font-bold text-[#1B234A]/80">
              • CHEMISTRY CLASS
            </span>
          </span>
        </Link>

        {/* Mobile Direct Action (No awkward hamburger drawer covering hero) */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          {isLoggedIn ? (
            <Link
              href={dashboardHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#44489B] text-white text-xs font-extrabold shadow-sm"
            >
              <User className="w-3.5 h-3.5" />
              <span>Vào lớp</span>
            </Link>
          ) : (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#44489B] text-white text-xs font-extrabold shadow-sm active:scale-95 transition-transform"
            >
              <span>Đăng nhập</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Right Actions matching reference image (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle compact />
          {isLoggedIn ? (
            <div className="flex items-center gap-2.5">
              <Link
                href={dashboardHref}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#3D458D]/15 text-xs font-bold text-[#1B234A] hover:border-[#3D458D]/40 transition-colors shadow-xs"
              >
                <User className="w-3.5 h-3.5 text-[#3D458D]" />
                <span>{activeName}</span>
              </Link>
              <button
                onClick={handleSignOut}
                title="Đăng xuất"
                className="p-2 rounded-full text-[#4A5578] hover:text-[#FF6584] transition-colors cursor-pointer"
                aria-label="Đăng xuất"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/auth"
                className="text-sm font-semibold text-[#1B234A] hover:text-[#3D458D] px-3 py-2 transition-colors"
              >
                Đăng nhập
              </Link>
              <Link
                href="/auth"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/95 text-[#1B234A] font-bold text-sm shadow-md border border-white hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span>Bắt đầu ngay</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button removed — direct action button shown cleanly above */}
      </div>
    </header>
  );
}
