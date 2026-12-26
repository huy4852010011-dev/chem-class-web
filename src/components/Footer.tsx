"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/app") || pathname.startsWith("/dashboard/teacher"))
    return null;

  return (
    <footer className="bg-white border-t border-[#3D458D]/10 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-flask.png"
                alt="Logo Lớp Hóa Thầy Huy"
                className="w-10 h-10 object-contain"
              />
              <span className="font-extrabold text-base text-[#1B234A]">
                LỚP HÓA THẦY HUY • CHEMISTRY CLASS
              </span>
            </div>
            <p className="text-sm text-[#4A5578] max-w-md leading-relaxed">
              Học Hóa nhẹ nhàng, hiểu sâu, điểm chạm đỉnh. Lộ trình 10–11–12 tinh
              gọn, mô phỏng thí nghiệm 3D trực quan và luyện thi THPT Quốc Gia.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D458D]">
              Học tập
            </h4>
            <ul className="space-y-2 text-sm text-[#4A5578]">
              <li>
                <Link href="/courses" className="hover:text-[#1B234A]">
                  Lộ trình Hóa 10–11–12
                </Link>
              </li>
              <li>
                <Link href="/discover" className="hover:text-[#1B234A]">
                  Mô phỏng 3D & Bảng tuần hoàn
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#1B234A]">
                  Phòng Thí Nghiệm Ảo
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-[#1B234A]">
                  Luyện đề THPT Quốc Gia
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D458D]">
              Tài khoản
            </h4>
            <ul className="space-y-2 text-sm text-[#4A5578]">
              <li>
                <Link href="/auth" className="hover:text-[#1B234A]">
                  Đăng nhập lớp học
                </Link>
              </li>
              <li>
                <Link href="/dashboard/student" className="hover:text-[#1B234A]">
                  Góc học sinh
                </Link>
              </li>
              <li>
                <Link href="/dashboard/teacher" className="hover:text-[#1B234A]">
                  Quản lý giảng viên
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#3D458D]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A5578]">
          <p>© {new Date().getFullYear()} Lớp Hóa Thầy Huy (@lophoathayhuy). All rights reserved.</p>
          <p>Học Hóa vui hết nấc, điểm số vẫn chạm đỉnh.</p>
        </div>
      </div>
    </footer>
  );
}
