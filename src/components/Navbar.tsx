"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User, LogOut, ArrowRight } from "lucide-react";
import { useBloomistry } from "@/lib/store";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
  logoutAccount,
} from "@/lib/auth-accounts";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/courses", label: "Lộ trình 10-11-12" },
  { href: "/discover", label: "Mô phỏng 3D" },
  { href: "/lab", label: "Thí nghiệm ảo" },
  { href: "/practice", label: "Luyện đề" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut } = useBloomistry();
  const [session, setSession] = useState<AccountRecord | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
          ? "bg-white/85 backdrop-blur-lg border-b border-[#3D458D]/10 py-2.5 shadow-xs"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Exact Brand Logo from uploaded PNG */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/images/logo-flask.png"
            alt="Logo Lớp Hóa Thầy Huy"
            className="w-11 h-11 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
          />
          <span className="font-extrabold text-sm sm:text-[15px] tracking-[0.04em] text-[#1B234A]">
            LỚP{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5A4] to-[#10B981] bg-clip-text text-transparent">
              HÓA HỌC
            </span>{" "}
            THẦY HUY{" "}
            <span className="hidden sm:inline font-bold text-[#1B234A]/80">
              • CHEMISTRY CLASS
            </span>
          </span>
        </Link>

        {/* Center Nav (hidden on homepage to keep the 2-section landing super clean) */}
        {!isHome && (
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#3D458D]"
                      : "text-[#4A5578] hover:text-[#1B234A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right Actions matching reference image */}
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-xl bg-white/85 text-[#1B234A] shadow-xs"
          aria-label="Mở menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-[#3D458D]/10 px-6 py-5 space-y-3 shadow-lg">
          {!isHome &&
            NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-sm font-semibold py-1.5 ${
                  pathname === item.href ? "text-[#3D458D]" : "text-[#4A5578]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          <div
            className={`${
              !isHome ? "pt-3 border-t border-[#3D458D]/10" : ""
            } flex items-center gap-3`}
          >
            {isLoggedIn ? (
              <Link
                href={dashboardHref}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-bold text-[#3D458D]"
              >
                Vào học ({activeName})
              </Link>
            ) : (
              <>
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#3D458D]/20 text-sm font-semibold text-[#1B234A]"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 rounded-full bg-[#3D458D] text-white text-sm font-semibold"
                >
                  Bắt đầu ngay →
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
