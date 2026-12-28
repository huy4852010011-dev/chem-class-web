"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bookmark,
  FlaskConical,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Target,
  Trophy,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Award,
    iconBg: "bg-[#FFF3DA] text-[#D98218]",
    title: "5+ năm luyện thi THPTQG",
    desc: "Cử nhân Sư phạm Hóa học, phương pháp dạy dễ hiểu, học từ gốc rễ.",
  },
  {
    icon: Trophy,
    iconBg: "bg-[#FFF1D6] text-[#E09112]",
    title: "1.000+ học sinh đạt 9+ & 10",
    desc: "Bí quyết giải nhanh trắc nghiệm, phá đảo mọi dạng đề khó môn Hóa học.",
  },
  {
    icon: FlaskConical,
    iconBg: "bg-[#EFEAFF] text-[#7A5CD6]",
    title: "Mô phỏng 3D & Thí nghiệm trực quan",
    desc: "Học qua hình ảnh, thí nghiệm ảo, hiểu sâu bản chất không cần học vẹt.",
  },
  {
    icon: Target,
    iconBg: "bg-[#FFE8EE] text-[#E04F6D]",
    title: "Luyện đề thực chiến • Hỗ trợ 24/7",
    desc: "Chữa đề chi tiết từng câu, giải đáp thắc mắc và lộ trình cá nhân hóa.",
  },
];

export function AboutThayHuy() {
  const [confettiCount, setConfettiCount] = useState(256);
  const [hearts, setHearts] = useState(1200);
  const [following, setFollowing] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const [isDesktop, setIsDesktop] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handlePhoneMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: -py * 16, ry: px * 18 });
  };

  const fireConfetti = () => {
    setConfettiCount((c) => c + 1);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
      "#FF8C42",
      "#FF6584",
      "#9B7CEB",
      "#3888E0",
      "#FFD166",
      "#4ECDC4",
    ];
    const pieces = Array.from({ length: 85 }, () => ({
      x: canvas.width * 0.55 + (Math.random() - 0.5) * 200,
      y: canvas.height * 0.72,
      vx: (Math.random() - 0.5) * 15,
      vy: -8 - Math.random() * 12,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
    }));

    let frame = 0;
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.rot += p.vRot;
        p.life -= 0.014;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive && frame < 115) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <section
      id="about-thay-huy"
      className="dark-about-section relative py-12 sm:py-20 lg:py-28 px-4 sm:px-8 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #FFF7EB 0%, #FFFDF8 46%, #EFF6FF 100%)",
      }}
    >
      {/* Mobile Nền 2 Background (soft warm cream-to-lavender with floating molecules) */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/mobile-bg-2.jpg')",
        }}
      />
      {/* Dark Mode Night Scrim over Nền 2 */}
      <div
        aria-hidden="true"
        className="dark-about-scrim lg:hidden pointer-events-none absolute inset-0 z-[1]"
      />

      {/* Full-viewport confetti canvas overlay */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-50"
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-center">
        {/* Mobile-Only Top Editorial Header (Matches Mẫu 2: Headline & intro above Phone Card) */}
        <div className="lg:hidden text-center space-y-3.5 max-w-xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center p-1.5 shrink-0">
              <img
                src="/images/icons/flask-orange.png"
                alt="Bình thí nghiệm cam"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#FFF0D6]/95 border border-[#FFD699] text-[11px] font-bold text-[#8A4F10]">
              @lophoathayhuy • Chào mừng đến với lớp Hóa Thầy Huy!
            </span>
          </div>

          <h2 className="text-[1.85rem] sm:text-4xl font-extrabold text-[#1B234A] leading-[1.18]">
            Học Hóa vui hết nấc,
            <br />
            điểm số vẫn{" "}
            <span className="font-editorial italic text-[#2B6CB0]">
              chạm đỉnh.
            </span>
          </h2>

          <p className="text-[#4A5578] text-[13px] sm:text-sm leading-relaxed font-medium">
            Từ lộ trình 10–11–12 tinh gọn, phương pháp giải nhanh trắc nghiệm
            THPTQG đến kho mô phỏng 3D trực quan &amp; chuỗi thử thách
            7–14–30 ngày bứt phá – học Hóa chưa bao giờ dễ hiểu đến thế!
          </p>
        </div>

        {/* Left Column: Instagram-style Phone Card + Real Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          style={isDesktop ? { perspective: "1000px" } : undefined}
          className="lg:col-span-5 relative flex justify-center pt-4 sm:pt-2 pb-4 sm:pb-0"
        >
          <motion.div
            onMouseMove={handlePhoneMove}
            onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
            animate={isDesktop ? { rotateX: cardTilt.rx, rotateY: cardTilt.ry } : undefined}
            transition={{ type: "spring", stiffness: 210, damping: 18 }}
            style={isDesktop ? { transformStyle: "preserve-3d" } : undefined}
            className="relative w-full max-w-[310px] sm:max-w-[368px]"
          >
            {/* Floating Decorative PNG Assets (Desktop only so mobile stays crisp) */}
            <img
              src="/images/icons/bubbles.png"
              alt=""
              className="animate-float-slow pointer-events-none hidden lg:block absolute top-16 -left-14 w-14 h-14 object-contain opacity-90"
            />
            <img
              src="/images/icons/molecule-tri.png"
              alt=""
              className="animate-float-reverse pointer-events-none hidden lg:block absolute bottom-32 -left-16 w-16 h-16 object-contain drop-shadow-sm"
            />
            <img
              src="/images/icons/test-tube-purple.png"
              alt=""
              className="animate-float-slow pointer-events-none hidden lg:block absolute bottom-20 -right-12 w-14 h-14 object-contain drop-shadow-sm"
            />

            {/* Top-left floating badge (Visible on Mobile & Desktop matching Mẫu 2) */}
            <div className="animate-float-slow absolute -top-3.5 -left-2 sm:-top-4 sm:-left-4 z-20 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#FFCC4D] to-[#FFA733] text-[#1B234A] font-extrabold text-[10.5px] sm:text-xs shadow-lg">
              ⚡ CHUYÊN HÓA THPTQG • 5+ NĂM
            </div>

            {/* Top-right floating badge (Visible on Mobile & Desktop matching Mẫu 2) */}
            <div className="animate-float-reverse absolute top-9 -right-2.5 sm:top-12 sm:-right-5 z-20 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#5AB2FF] to-[#3B82F6] text-white font-extrabold text-[10.5px] sm:text-xs shadow-lg">
              📘 HÓA HỌC 10–11–12
            </div>

            {/* Outer Phone Frame */}
            <div className="rounded-[2rem] sm:rounded-[2.2rem] bg-white border-4 border-white shadow-[0_20px_48px_-14px_rgba(61,69,141,0.18)] p-3.5 sm:p-4 relative overflow-hidden">
              {/* Background Poster Typography */}
              <div className="text-center font-extrabold text-[1.9rem] sm:text-[2.2rem] tracking-wider text-[#6478B8]/80 select-none leading-none pt-1">
                THẦY HUY
              </div>

              {/* Inner Instagram Card */}
              <div className="mt-2 rounded-2xl bg-white border border-[#3D458D]/12 shadow-sm overflow-hidden">
                <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/thay-huy.jpg"
                      alt="Avatar Thầy Huy"
                      className="w-8 h-8 rounded-full object-cover border border-[#3D458D]/20"
                    />
                    <span className="text-xs font-extrabold text-[#141D42]">
                      @lophoathayhuy
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFollowing((f) => !f)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      following
                        ? "bg-slate-100 text-[#1B234A]"
                        : "bg-[#2563EB] text-white"
                    }`}
                  >
                    {following ? "Following ✓" : "Follow"}
                  </button>
                </div>

                {/* Real Teacher Portrait Photo */}
                <div className="relative h-60 sm:h-56 bg-slate-100 overflow-hidden">
                  <img
                    src="/images/thay-huy.jpg"
                    alt="Thầy Huy - Giáo viên chuyên Hóa"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[10.5px] font-extrabold shadow">
                    Giáo Viên Chuyên Hóa
                  </span>
                  <span
                    className="absolute right-3 top-1/2 -translate-y-1/2 font-extrabold text-3xl tracking-tight text-[#FFD166] select-none"
                    style={{
                      textShadow:
                        "0 2px 0 #1B234A, 2px 0 0 #1B234A, -1px -1px 0 #1B234A",
                    }}
                  >
                    HUY
                  </span>
                </div>

                {/* Action Bar */}
                <div className="px-3.5 pt-2.5 flex items-center justify-between text-[#1B234A]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setHearts((h) => h + 1)}
                      className="text-[#FF4D6D] hover:scale-110 transition-transform cursor-pointer"
                      aria-label="Thả tim"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                    <MessageCircle className="w-5 h-5 text-[#4A5578]" />
                    <Send className="w-5 h-5 text-[#4A5578]" />
                  </div>
                  <Bookmark className="w-5 h-5 text-[#4A5578]" />
                </div>

                {/* About Me Bullets */}
                <div className="p-3.5 space-y-1.5">
                  <h3 className="font-extrabold text-sm text-[#141D42]">
                    Về Thầy Huy (About Me)
                  </h3>
                  <ul className="space-y-1 text-[12px] sm:text-[11px] text-[#3B466C] font-medium leading-snug">
                    <li>• Giáo viên chuyên Hóa nhiệt huyết, tận tâm</li>
                    <li>• Cử nhân Sư phạm Hóa học – ĐH Sư phạm</li>
                    <li>• 5+ năm kinh nghiệm luyện thi THPT Quốc Gia</li>
                    <li>• 1.000+ học sinh đạt điểm 9+, 10 môn Hóa học</li>
                    <li>• Phương pháp sơ đồ 3D &amp; giải nhanh độc quyền</li>
                  </ul>
                </div>
              </div>

              <div className="text-center font-extrabold text-[1.6rem] sm:text-[2rem] tracking-[0.14em] text-[#6478B8]/75 select-none pt-3 pb-1 leading-none">
                CHEMISTRY
              </div>
            </div>

            {/* "Hi lớp mình!" Floating Sticker matching Mẫu 2 */}
            <div className="animate-float-slow absolute bottom-12 -left-3 sm:bottom-14 sm:-left-6 z-20 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#FFF2CC] border border-[#FFE08A] text-[#5C3D00] text-[11px] sm:text-xs font-bold shadow-md -rotate-3">
              👍 Hi lớp mình!
            </div>

            {/* Bottom Action Pills floating neatly at bottom edge of card matching Mẫu 2 */}
            <div className="absolute -bottom-3.5 left-2 right-2 sm:left-3 sm:right-3 z-20 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-3 sm:px-3.5 py-1.5 rounded-full bg-white text-[#141D42] text-[11px] sm:text-xs font-extrabold shadow-sm border border-slate-200/80">
                <MapPin className="w-3.5 h-3.5 text-[#FF6584]" />
                Lớp Hóa Online
              </span>
              <button
                type="button"
                onClick={() => setHearts((h) => h + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FF5E7E] to-[#FF7B9C] text-white text-[11px] sm:text-xs font-extrabold shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Thả tim!</span>
                <span className="px-1.5 py-0.5 rounded-full bg-white/25 text-[10px]">
                  {hearts >= 1200 ? `${(hearts / 1000).toFixed(1)}K` : hearts}
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Editorial Copy (Desktop only) + 2x2 Cards + Confetti Button */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 space-y-5 lg:space-y-6"
        >
          <div className="hidden lg:flex flex-wrap items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center p-1.5">
              <img
                src="/images/icons/flask-orange.png"
                alt="Bình thí nghiệm cam"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#FFF0D6] border border-[#FFD699] text-xs font-bold text-[#8A4F10]">
              🎉 @lophoathayhuy • Chào mừng đến với lớp Hóa Thầy Huy!
            </span>
          </div>

          <h2 className="hidden lg:block text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B234A] leading-[1.15]">
            Học Hóa vui hết nấc,
            <br />
            điểm số vẫn{" "}
            <span className="font-editorial italic text-[#2B6CB0]">
              chạm đỉnh.
            </span>
          </h2>

          <p className="hidden lg:block text-[#4A5578] text-base leading-relaxed max-w-2xl">
            Từ lộ trình 10–11–12 tinh gọn, phương pháp giải nhanh trắc nghiệm
            THPTQG đến kho mô phỏng thí nghiệm 3D trực quan &amp; chuỗi thử
            thách 7–14–30 ngày bứt phá – học Hóa chưa bao giờ dễ hiểu đến thế!
          </p>

          {/* 2x2 Feature Cards (2 columns even on mobile matching Mẫu 2) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="pastel-card rounded-2xl p-3 sm:p-5 flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5"
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="space-y-0.5 sm:space-y-1 min-w-0">
                    <h3 className="font-bold text-[12px] sm:text-sm text-[#1B234A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#4A5578] leading-snug sm:leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Confetti & Join Class Buttons (Side-by-side on mobile matching Mẫu 2) */}
          <div className="flex flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <button
              type="button"
              onClick={fireConfetti}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#FF9933] to-[#FF6B2B] text-white font-extrabold text-[11.5px] sm:text-sm shadow-[0_12px_24px_-8px_rgba(255,107,43,0.55)] hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>🎉 Tung pháo cổ vũ ({confettiCount})</span>
            </button>

            <Link
              href="/auth"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#1B234A] text-white font-extrabold text-[11.5px] sm:text-sm shadow-lg hover:bg-[#2A3468] active:scale-95 transition-all"
            >
              <span>Tham gia lớp ngay</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
