"use client";

import React from "react";
import Link from "next/link";
import { Shield, Lock, Users, BookOpen, Database } from "lucide-react";
import { useBloomistry } from "@/lib/store";

export default function AdminDashboardPage() {
  const { user, allAccounts, courses, classes, isBackendConfigured } =
    useBloomistry();

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#0E0B13] pt-32 pb-24 px-5 flex items-center justify-center">
        <div className="max-w-md floral-card rounded-3xl p-8 text-center space-y-4">
          <Lock className="w-10 h-10 text-[#FF9FC5] mx-auto" />
          <h1 className="font-editorial text-3xl text-[#F5EFE2]">
            Quyền Quản trị viên
          </h1>
          <p className="text-sm text-[#B8AEC9]">
            Chỉ Quản trị viên hệ thống mới có thể truy cập trang quản lý tài khoản và cấu hình.
          </p>
          <Link
            href="/auth"
            className="inline-block px-6 py-2.5 rounded-full bg-[#B49AE8] text-[#09070D] text-sm font-semibold"
          >
            Đăng nhập Quản trị viên
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0E0B13] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <span className="text-xs tracking-[0.26em] uppercase text-[#FF9FC5] inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            Quản trị Hệ thống Bloomistry
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#F5EFE2] mt-1">
            Tổng quan Nền tảng
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="floral-card rounded-2xl p-5 space-y-1">
            <span className="text-xs text-[#B8AEC9] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#B49AE8]" /> Tài khoản mẫu
            </span>
            <div className="font-editorial text-3xl text-[#F5EFE2]">
              {allAccounts.length}
            </div>
          </div>
          <div className="floral-card rounded-2xl p-5 space-y-1">
            <span className="text-xs text-[#B8AEC9] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#FFC48C]" /> Khóa học hiện có
            </span>
            <div className="font-editorial text-3xl text-[#F5EFE2]">
              {courses.length}
            </div>
          </div>
          <div className="floral-card rounded-2xl p-5 space-y-1">
            <span className="text-xs text-[#B8AEC9] flex items-center gap-1.5">
              <Database className="w-4 h-4 text-[#FF9FC5]" /> Trạng thái Backend
            </span>
            <div className="text-sm font-medium text-[#DCC8FF] mt-2">
              {isBackendConfigured
                ? "Đã kết nối Supabase"
                : "Chế độ Demo (Chưa cấu hình env)"}
            </div>
          </div>
        </div>

        {/* Accounts Table */}
        <div className="floral-card rounded-2xl p-6 space-y-4 overflow-x-auto">
          <h2 className="font-editorial text-2xl text-[#F5EFE2]">
            Danh sách Tài khoản & Phân quyền
          </h2>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCC8FF]/15 text-xs text-[#B8AEC9] uppercase">
                <th className="py-3 pr-4">Họ tên</th>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Vai trò</th>
                <th className="py-3">Ngày tham gia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCC8FF]/10">
              {allAccounts.map((acc) => (
                <tr key={acc.id}>
                  <td className="py-3 pr-4 text-[#F5EFE2]">{acc.name}</td>
                  <td className="py-3 pr-4 text-[#B8AEC9]">{acc.email}</td>
                  <td className="py-3 pr-4">
                    <span className="px-2.5 py-1 rounded-full text-xs bg-[#4E2860]/50 text-[#DCC8FF] capitalize">
                      {acc.role}
                    </span>
                  </td>
                  <td className="py-3 text-[#B8AEC9]">{acc.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Classes Overview */}
        <div className="floral-card rounded-2xl p-6 space-y-3">
          <h2 className="font-editorial text-2xl text-[#F5EFE2]">
            Lớp học đang hoạt động ({classes.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {classes.map((cls) => (
              <div
                key={cls.id}
                className="p-4 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/12 text-sm"
              >
                <div className="text-[#F5EFE2] font-medium">{cls.name}</div>
                <div className="text-xs text-[#B8AEC9] mt-1">
                  {cls.teacherName} • {cls.studentCount} học sinh
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
