"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Bell,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  FlaskConical,
} from "lucide-react";
import { DreamyHeroParticles } from "@/components/DreamyHeroParticles";
import {
  AccountRecord,
  AUTH_EVENT_NAME,
  getActiveSession,
} from "@/lib/auth-accounts";

const FEATURE_CARDS = [
  {
    href: "/app?tab=journey",
    badge: "Thông báo cá nhân",
    badgeBg: "bg-[#FFE8EA] text-[#D94B64]",
    tag: "Cá nhân hóa",
    title: "Đăng nhập xem thông báo của bạn",
    desc: "Lịch học, bài nộp cần sửa và mục tiêu điểm 9, 10",
    icon: Bell,
    iconBg: "bg-[#FFF0F2] text-[#E0536C]",
    offsetClass: "lg:ml-14",
  },
  {
    href: "/app?tab=iupac",
    badge: "Thực hành & Thí nghiệm",
    badgeBg: "bg-[#E2F7EC] text-[#1D8F5A]",
    tag: "Phát âm IUPAC",
    title: "Bảng Tuần Hoàn & Dãy Hoạt Động",
    desc: "Nhấn 1 chạm nghe phát âm chuẩn & xem chuỗi phản ứng",
    icon: FlaskConical,
    iconBg: "bg-[#E8FBF0] text-[#1D8F5A]",
    offsetClass: "lg:ml-6",
  },
  {
    href: "/app?tab=exam",
    badge: "Bài tập theo tuần",
    badgeBg: "bg-[#FFF2DF] text-[#D47A1E]",
    tag: "Đề THPT Quốc Gia",
    title: "Luyện Đề 3 Phần chuẩn 2025+",
    desc: "Theo dõi chi tiết điểm số, lời giải chi tiết từng câu",
    icon: ClipboardCheck,
    iconBg: "bg-[#FFF4E4] text-[#D47A1E]",
    offsetClass: "lg:mr-2",
  },
  {
    href: "/app?tab=knowledge",
    badge: "Lộ trình theo tuần",
    badgeBg: "bg-[#E5F1FF] text-[#286EC7]",
    tag: "Giáo trình chuẩn",
    title: "Sơ đồ tư duy & Sổ tay Kiến thức",
    desc: "Mỗi tuần 2 buổi tinh gọn, bám sát cấu trúc đề thi",
    icon: Calendar,
    iconBg: "bg-[#EAF3FF] text-[#286EC7]",
    offsetClass: "lg:mr-10",
  },
];

const CHEER_MESSAGES = [
  "Cố lên lớp ơi! 🎉",
  "Hóa học dễ ợt! ⚛️",
  "Chạm đỉnh 9+, 10 nhé! ✨",
  "Bứt phá THPTQG! 🚀",
];

function TiltCard3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <div style={{ perspective: "900px" }} className={className}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative rounded-[1.6rem]"
      >
        {/* Subtle 3D glossy highlight following pointer */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[1.6rem] z-10 opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.45), transparent 60%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

export function PastelChemistryHero() {
  const [session, setSession] = useState<AccountRecord | null>(null);
  const [cheerCount, setCheerCount] = useState(0);
  const [cheerTick, setCheerTick] = useState(0);
  const [activeBubble, setActiveBubble] = useState<string | null>(null);
  const [roaming, setRoaming] = useState<{
    atom: boolean;
    flask: boolean;
    beaker: boolean;
  }>({ atom: false, flask: false, beaker: false });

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

  // Normalized pointer (-1 left to +1 right, -1 top to +1 bottom)
  const [look, setLook] = useState({ x: 0, y: 0 });

  const launchMascotTour = (
    who: "atom" | "flask" | "beaker" | "all",
    customMsg?: string
  ) => {
    const nextCount = cheerCount + 1;
    setCheerCount(nextCount);
    setCheerTick((t) => t + 1);

    const msg =
      customMsg || CHEER_MESSAGES[(nextCount - 1) % CHEER_MESSAGES.length];
    setActiveBubble(msg);

    if (who === "all") {
      setRoaming({ atom: true, flask: true, beaker: true });
      window.setTimeout(() => {
        setRoaming({ atom: false, flask: false, beaker: false });
      }, 3600);
    } else {
      setRoaming((prev) => ({ ...prev, [who]: true }));
      window.setTimeout(() => {
        setRoaming((prev) => ({ ...prev, [who]: false }));
      }, 3400);
    }

    window.setTimeout(() => {
      setActiveBubble((cur) => (cur === msg ? null : cur));
    }, 2600);
  };

  const handleHeroPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setLook({ x: nx, y: ny });
  };

  return (
    <section
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={() => setLook({ x: 0, y: 0 })}
      className="relative min-h-screen w-full overflow-hidden pt-24 pb-8 flex flex-col justify-between"
    >
      {/* Layer 0: Crisp Parallax Background Sky & Meadow */}
      <motion.div
        animate={{
          x: -look.x * 16,
          y: -look.y * 10,
          scale: [1.05, 1.08, 1.05],
        }}
        transition={{
          x: { type: "spring", stiffness: 60, damping: 22 },
          y: { type: "spring", stiffness: 60, damping: 22 },
          scale: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        }}
        className="pointer-events-none absolute -inset-6 z-0 bg-cover bg-bottom bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          filter: "contrast(1.04) saturate(1.07)",
        }}
      />

      {/* Layer 1: Floating 3D Chemistry Icons in Mid-Space (High-Speed 3D Parallax) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden hidden md:block"
        style={{ perspective: "1000px" }}
      >
        <motion.img
          src="/images/icons/atom-orbit.png"
          alt=""
          animate={{
            x: look.x * 28,
            y: look.y * 20,
            rotateY: [0, 24, 0, -24, 0],
            rotateZ: [0, 12, 0, -12, 0],
          }}
          transition={{
            x: { type: "spring", stiffness: 80, damping: 18 },
            y: { type: "spring", stiffness: 80, damping: 18 },
            rotateY: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: 9, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute top-28 left-[46%] w-16 h-16 object-contain drop-shadow-[0_10px_14px_rgba(122,92,214,0.28)] opacity-90"
        />

        <motion.img
          src="/images/icons/molecule-tri.png"
          alt=""
          animate={{
            x: look.x * 36,
            y: look.y * 24,
            rotateX: [0, 20, 0, -20, 0],
            rotateY: [0, -28, 0, 28, 0],
          }}
          transition={{
            x: { type: "spring", stiffness: 70, damping: 18 },
            y: { type: "spring", stiffness: 70, damping: 18 },
            rotateX: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
            rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute top-48 left-[4%] w-14 h-14 object-contain drop-shadow-[0_10px_14px_rgba(61,69,141,0.2)] opacity-85"
        />

        <motion.img
          src="/images/icons/benzene-ring.png"
          alt=""
          animate={{
            x: look.x * 30,
            y: look.y * 22,
            rotateY: [0, -30, 0, 30, 0],
            rotateZ: [0, -10, 0, 10, 0],
          }}
          transition={{
            x: { type: "spring", stiffness: 75, damping: 18 },
            y: { type: "spring", stiffness: 75, damping: 18 },
            rotateY: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute bottom-36 right-[4%] w-16 h-16 object-contain drop-shadow-[0_10px_16px_rgba(255,140,66,0.25)] opacity-85"
        />
      </div>

      {/* Layer 2: Dreamy Snow, Petals & Iridescent Bubbles Canvas */}
      <DreamyHeroParticles />

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto pt-4">
        {/* Left Column: Hero Copy + CTAs + 3D Directional Mascots */}
        <div className="lg:col-span-6 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white shadow-xs text-[11px] sm:text-xs font-bold tracking-wider text-[#3D458D]"
          >
            <span>🧪</span>
            <span>CHÀO MỪNG CẢ LỚP ĐẾN VỚI LỚP HÓA ONLINE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-[3.55rem] font-extrabold leading-[1.12] tracking-tight text-[#1B234A] drop-shadow-[0_2px_12px_rgba(255,255,255,0.65)]"
          >
            Học{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5A4] to-[#10B981] bg-clip-text text-transparent">
              Hóa
            </span>{" "}
            nhẹ nhàng,
            <br />
            hiểu sâu, điểm chạm đỉnh.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-sm sm:text-base text-[#2E385C] max-w-xl leading-relaxed font-medium"
          >
            Đăng nhập để xem thông báo cá nhân, lộ trình học tập, tài liệu luyện
            thi THPT Quốc Gia và khám phá Hóa học cùng 3 bạn mascot phân tử.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <Link
              href={session ? "/app?tab=journey" : "/auth"}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#44489B] text-white font-bold text-sm shadow-[0_12px_28px_-8px_rgba(68,72,155,0.6)] hover:bg-[#373B85] hover:-translate-y-0.5 transition-all"
            >
              <span>Đăng nhập lớp học</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={session ? "/app?tab=roadmap" : "/auth"}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/92 text-[#1B234A] font-bold text-sm border border-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>✨ Học ngay</span>
              <ArrowRight className="w-4 h-4 text-[#44489B]" />
            </Link>
          </motion.div>

          {/* Crisp User PNG Mascots */}
          <div
            className="pt-5 sm:pt-7 relative"
            style={{ perspective: "950px" }}
          >
            {/* Speech Bubble on Cheer */}
            <AnimatePresence>
              {activeBubble && (
                <motion.div
                  key={cheerTick}
                  initial={{ opacity: 0, y: 12, scale: 0.82 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  className="absolute -top-6 left-14 sm:left-24 z-30 px-4 py-1.5 rounded-full bg-white/95 border border-[#3D458D]/15 shadow-lg text-xs font-extrabold text-[#3D458D]"
                >
                  {activeBubble}
                </motion.div>
              )}
            </AnimatePresence>

            {/* 3 Crisp Mascots with Continuous Playful Animation + Cute Screen-Wide Adventure Tour on Click */}
            <div className="relative inline-flex items-end -space-x-2 sm:space-x-3 select-none">
              {/* Mascot 1: Purple Atom */}
              <motion.button
                type="button"
                onClick={() =>
                  launchMascotTour("atom", "Nguyên tử bay dạo khắp lớp đây! ⚛️✨")
                }
                aria-label="Cho bạn Nguyên tử tím bay dạo"
                className={`relative cursor-pointer focus:outline-none flex flex-col items-center ${
                  roaming.atom ? "z-50" : "z-10"
                }`}
                animate={
                  roaming.atom
                    ? {
                        x: [0, 220, 520, 360, 80, -30, 0],
                        y: [0, -230, -160, -330, -110, -40, 0],
                        rotate: [0, 14, -14, 360, -10, 6, 0],
                        scale: [1, 1.16, 1.08, 1.18, 1.08, 1.02, 1],
                      }
                    : {
                        y: [0, -14, 0, -7, 0],
                        rotate: [-4, 5, -3, 3, -4],
                        scaleX: [1, 0.94, 1.06, 0.98, 1],
                        scaleY: [1, 1.08, 0.92, 1.03, 1],
                      }
                }
                transition={
                  roaming.atom
                    ? { duration: 3.3, ease: "easeInOut" }
                    : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                }
                whileHover={{ scale: 1.12, y: -14 }}
                whileTap={{ scale: 0.92 }}
              >
                <img
                  src="/images/mascot-atom.png"
                  alt="Mascot Nguyên tử tím"
                  className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-[0_14px_16px_rgba(61,69,141,0.24)]"
                />
                <span
                  className={`w-20 h-3 rounded-full bg-[#3D458D]/18 blur-[5px] -mt-2 transition-opacity ${
                    roaming.atom ? "opacity-0" : "opacity-100"
                  }`}
                />
              </motion.button>

              {/* Mascot 2: Blue Flask */}
              <motion.button
                type="button"
                onClick={() =>
                  launchMascotTour("flask", "Bình xanh đi cổ vũ cả lớp! 🧪💫")
                }
                aria-label="Cho bạn Bình tam giác xanh đi dạo"
                className={`relative cursor-pointer focus:outline-none flex flex-col items-center ${
                  roaming.flask ? "z-50" : "z-10"
                }`}
                animate={
                  roaming.flask
                    ? {
                        x: [0, 290, 560, 260, -110, 0],
                        y: [0, -80, -280, -350, -140, 0],
                        rotate: [0, -14, 16, -360, 12, 0],
                        scale: [1, 1.14, 1.12, 1.18, 1.08, 1],
                      }
                    : {
                        y: [0, -18, 0, -10, 0],
                        rotate: [3, -5, 4, -3, 3],
                        scaleX: [1, 0.92, 1.08, 0.96, 1],
                        scaleY: [1, 1.1, 0.9, 1.05, 1],
                      }
                }
                transition={
                  roaming.flask
                    ? { duration: 3.3, ease: "easeInOut" }
                    : {
                        duration: 2.5,
                        delay: 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                whileHover={{ scale: 1.12, y: -16 }}
                whileTap={{ scale: 0.92 }}
              >
                <img
                  src="/images/mascot-flask.png"
                  alt="Mascot Bình tam giác xanh"
                  className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-[0_14px_16px_rgba(61,69,141,0.24)]"
                />
                <span
                  className={`w-20 h-3 rounded-full bg-[#3D458D]/18 blur-[5px] -mt-2 transition-opacity ${
                    roaming.flask ? "opacity-0" : "opacity-100"
                  }`}
                />
              </motion.button>

              {/* Mascot 3: Golden Beaker */}
              <motion.button
                type="button"
                onClick={() =>
                  launchMascotTour("beaker", "Cốc vàng chạy vòng quanh cổ vũ! ✏️🎉")
                }
                aria-label="Cho bạn Cốc vàng đi dạo"
                className={`relative cursor-pointer focus:outline-none flex flex-col items-center ${
                  roaming.beaker ? "z-50" : "z-10"
                }`}
                animate={
                  roaming.beaker
                    ? {
                        x: [0, -190, 90, 440, 220, 0],
                        y: [0, -170, -340, -210, -70, 0],
                        rotate: [0, -16, 14, 360, -10, 0],
                        scale: [1, 1.12, 1.16, 1.1, 1.06, 1],
                      }
                    : {
                        y: [0, -13, 0, -8, 0],
                        x: [0, 5, 0, -5, 0],
                        rotate: [-3, 5, -3, 4, -3],
                        scaleY: [1, 1.08, 0.93, 1.04, 1],
                      }
                }
                transition={
                  roaming.beaker
                    ? { duration: 3.3, ease: "easeInOut" }
                    : {
                        duration: 2.9,
                        delay: 0.55,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                whileHover={{ scale: 1.12, y: -14 }}
                whileTap={{ scale: 0.92 }}
              >
                <img
                  src="/images/mascot-beaker.png"
                  alt="Mascot Cốc vàng mặc áo blouse"
                  className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-[0_14px_16px_rgba(61,69,141,0.24)]"
                />
                <span
                  className={`w-20 h-3 rounded-full bg-[#3D458D]/18 blur-[5px] -mt-2 transition-opacity ${
                    roaming.beaker ? "opacity-0" : "opacity-100"
                  }`}
                />
              </motion.button>

              {cheerTick > 0 && (
                <motion.img
                  key={`sparkle-${cheerTick}`}
                  src="/images/icons/sparkles.png"
                  alt=""
                  initial={{ opacity: 1, scale: 0.4, y: 8 }}
                  animate={{ opacity: 0, scale: 1.4, y: -56 }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-20 object-contain"
                />
              )}
            </div>
          </div>
        </div>

        {/* Right Column: 4 Staggered 3D-Tilt Floating Cards */}
        <div className="lg:col-span-6 space-y-4">
          {FEATURE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.12 + idx * 0.1 }}
                className={card.offsetClass}
              >
                <TiltCard3D>
                  <Link
                    href={card.href}
                    className="pastel-card rounded-[1.6rem] p-4 sm:p-5 flex items-center gap-4 group"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${card.badgeBg}`}
                        >
                          {card.badge}
                        </span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F1F4FB] text-[#4A5578]">
                          {card.tag}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm sm:text-base text-[#1B234A] group-hover:text-[#3D458D] transition-colors truncate">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#4A5578] truncate mt-0.5">
                        {card.desc}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#4A5578]/60 group-hover:text-[#3D458D] group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar: Left Mascot Cheer Pill + Right Scroll Pill */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            launchMascotTour("all", "Cả 3 bạn cùng bay diễu hành khắp lớp! 🎉✨")
          }
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white/95 shadow-sm text-xs font-bold text-[#1B234A] hover:bg-white hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
        >
          <span>✨</span>
          <span>
            3 bạn mascot Hóa học đang thử nghiệm – Nhấn vào để cổ vũ!
            {cheerCount > 0 ? ` (${cheerCount} 🎉)` : ""}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            document
              .getElementById("about-thay-huy")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/92 border border-white shadow-md text-xs sm:text-sm font-bold text-[#1B234A] hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span>👋 Gặp Thầy Huy • Chuyên Hóa THPTQG</span>
          <ArrowDown className="w-4 h-4 text-[#3D458D]" />
        </button>
      </div>
    </section>
  );
}
