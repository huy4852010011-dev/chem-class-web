"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BellRing,
  BookOpenCheck,
  Check,
  Clock,
  Copy,
  MessageSquareHeart,
  Smartphone,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const ANDROID_STEPS = [
  {
    step: 1,
    title: "Mở trang lớp học bằng trình duyệt Chrome",
    desc: "Truy cập trang web CHEM'S CLASS trên điện thoại Android bằng Google Chrome.",
  },
  {
    step: 2,
    title: "Nhấn biểu tượng 3 chấm (⋮) ở góc trên bên phải",
    desc: "Mở menu tùy chọn nhanh của trình duyệt Chrome.",
  },
  {
    step: 3,
    title: "Chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”",
    desc: "Biểu tượng CHEM Class sẽ xuất hiện gọn gàng ngay trên màn hình chính như app thật.",
  },
  {
    step: 4,
    title: "Mở app & bấm “Bật thông báo”",
    desc: "Chrome trên Android hỗ trợ nhận thông báo đẩy ngay cả khi chưa cài ra màn hình chính.",
  },
];

const IOS_STEPS = [
  {
    step: 1,
    title: "Mở trang lớp học bằng trình duyệt Safari",
    desc: "Bắt buộc dùng Safari trên iPhone / iPad (không dùng trình duyệt trong Zalo hay Messenger).",
  },
  {
    step: 2,
    title: "Nhấn nút Chia sẻ (Share) ở thanh dưới cùng",
    desc: "Biểu tượng ô vuông có mũi tên hướng lên ở giữa thanh công cụ Safari.",
  },
  {
    step: 3,
    title: "Cuộn xuống và chọn “Thêm vào MH chính”",
    desc: "Giữ nguyên tên CHEM Class rồi nhấn “Thêm” ở góc trên bên phải.",
  },
  {
    step: 4,
    title: "Mở biểu tượng CHEM Class từ màn hình chính",
    desc: "Từ nay bạn vào lớp 1 chạm toàn màn hình, không cần gõ lại địa chỉ web.",
  },
  {
    step: 5,
    title: "Đăng nhập & bấm “Bật thông báo”",
    desc: "Cho phép nhận thông báo để không bỏ lỡ lịch kiểm tra và góp ý bài tập từ Thầy Minh.",
  },
];

const NOTIFICATION_TRIGGERS = [
  {
    icon: BellRing,
    color: "bg-rose-50 text-rose-500",
    title: "Thông báo mới từ Thầy Minh",
    desc: "Tin nhắn riêng cho bạn hoặc thông báo đổi lịch, lịch ôn tập chung của cả lớp.",
  },
  {
    icon: BookOpenCheck,
    color: "bg-amber-50 text-amber-600",
    title: "Khi có bài tập Hóa học tuần mới",
    desc: "Nhận ngay thông báo khi phiếu bài tập Este, Ancol hay đề luyện mới được mở.",
  },
  {
    icon: MessageSquareHeart,
    color: "bg-emerald-50 text-emerald-600",
    title: "Bài đã được chấm & có góp ý",
    desc: "Biết ngay điểm số và các câu cần sửa để nắm chắc phương trình trước buổi sau.",
  },
  {
    icon: Clock,
    color: "bg-sky-50 text-sky-600",
    title: "Nhắc hạn nộp lúc 8:00 sáng",
    desc: "Nhắc nhẹ nhàng trước hạn nộp bài tập tuần để bạn giữ vững chuỗi streak học tập.",
  },
];

export default function InstallAppPage() {
  const [platform, setPlatform] = useState<"android" | "ios">("android");
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const steps = platform === "android" ? ANDROID_STEPS : IOS_STEPS;

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#eef6ff] via-[#f7fbff] to-[#ffffff] text-[#10243f] pb-16">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#10243f] hover:text-[#256fe5] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Trang chủ
        </Link>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#10243f] shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Đã sao chép link!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#256fe5]" />
              Sao chép đường dẫn gửi lớp
            </>
          )}
        </button>
      </header>

      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1658cc] via-[#256fe5] to-[#54a8ff] p-6 sm:p-8 text-white shadow-lg shadow-blue-900/15">
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2">
              <BrandLogo size="sm" />
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight pt-1">
                Cài app lên điện thoại
              </h1>
              <p className="text-sm text-white/90 max-w-xl">
                Thêm <strong>CHEM Class</strong> ra màn hình chính để vào lớp 1 chạm, xem bài tập
                nhanh và nhận thông báo chấm bài tức thì — không cần tải qua App Store hay CH Play.
              </p>
            </div>
            <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md ring-1 ring-white/30">
              <Smartphone className="h-8 w-8 text-[#fff4cc]" />
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 sm:p-7 shadow-[0_14px_34px_-14px_rgba(16,36,63,0.12)] ring-1 ring-slate-100">
          <div className="mx-auto grid max-w-sm grid-cols-2 rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setPlatform("android")}
              className={`rounded-xl py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                platform === "android"
                  ? "bg-white text-[#10243f] shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Android
            </button>
            <button
              type="button"
              onClick={() => setPlatform("ios")}
              className={`rounded-xl py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                platform === "ios"
                  ? "bg-white text-[#10243f] shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              iPhone / iPad
            </button>
          </div>

          <div className="mt-6 space-y-3.5">
            {steps.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3.5 rounded-2xl bg-slate-50/80 p-4 ring-1 ring-slate-100"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#256fe5] text-xs font-extrabold text-white shadow-sm">
                  {item.step}
                </span>
                <div>
                  <h2 className="text-sm sm:text-[15px] font-bold text-[#10243f]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {platform === "ios" && (
            <div className="mt-5 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-xs sm:text-[13px] text-amber-900 ring-1 ring-amber-200/80">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Lưu ý trên iPhone / iPad:</strong> Cần iOS 16.4 trở lên và phải mở ứng
                dụng từ biểu tượng <strong>CHEM Class</strong> ngoài màn hình chính thì nút{" "}
                <em>Bật thông báo</em> mới hoạt động.
              </p>
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-white p-5 sm:p-7 shadow-[0_14px_34px_-14px_rgba(16,36,63,0.12)] ring-1 ring-slate-100">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#10243f]">
            Bạn sẽ được báo khi
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Chỉ gửi thông báo quan trọng cho việc học Hóa của bạn — không làm phiền.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {NOTIFICATION_TRIGGERS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-slate-50/70 p-4 ring-1 ring-slate-100"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#10243f]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
