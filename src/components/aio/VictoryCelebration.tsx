"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";

interface VictoryCelebrationProps {
  open: boolean;
  stageName: string;
  percent: number;
  onClose: () => void;
  onStartExam: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
  shape: "rect" | "circle" | "star";
  gravity: number;
}

const COLORS = [
  "#FFD166",
  "#FF7597",
  "#7C6CF6",
  "#4EA8DE",
  "#34D399",
  "#F9A826",
  "#F472B6",
  "#A78BFA",
];

function drawStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number
) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a1 = ((i * 72 - 90) * Math.PI) / 180;
    const a2 = (((i * 72 + 36) - 90) * Math.PI) / 180;
    const ox = x + Math.cos(a1) * r;
    const oy = y + Math.sin(a1) * r;
    const ix = x + Math.cos(a2) * (r * 0.45);
    const iy = y + Math.sin(a2) * (r * 0.45);
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
}

export function VictoryCelebration({
  open,
  stageName,
  percent,
  onClose,
  onStartExam,
}: VictoryCelebrationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = [];

    const spawnBurst = (
      ox: number,
      oy: number,
      count: number,
      speedMin: number,
      speedMax: number,
      upwardBias = 0
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const shapes: Particle["shape"][] = ["rect", "circle", "star"];
        particles.push({
          x: ox,
          y: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - upwardBias,
          size: 5 + Math.random() * 8,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          life: 0,
          maxLife: 95 + Math.random() * 75,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          gravity: 0.14 + Math.random() * 0.08,
        });
      }
    };

    const spawnSideCannons = () => {
      const w = canvas.width;
      const h = canvas.height;
      // Left cannon
      for (let i = 0; i < 65; i++) {
        const angle = -Math.PI * (0.22 + Math.random() * 0.25);
        const speed = 9 + Math.random() * 11;
        particles.push({
          x: 20,
          y: h - 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 6 + Math.random() * 7,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.26,
          life: 0,
          maxLife: 110 + Math.random() * 65,
          shape: i % 3 === 0 ? "star" : "rect",
          gravity: 0.19,
        });
      }
      // Right cannon
      for (let i = 0; i < 65; i++) {
        const angle = -Math.PI * (0.53 + Math.random() * 0.25);
        const speed = 9 + Math.random() * 11;
        particles.push({
          x: w - 20,
          y: h - 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 6 + Math.random() * 7,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.26,
          life: 0,
          maxLife: 110 + Math.random() * 65,
          shape: i % 3 === 0 ? "star" : "rect",
          gravity: 0.19,
        });
      }
    };

    // Wave 1: Immediate cannons + center golden burst
    spawnSideCannons();
    spawnBurst(canvas.width * 0.5, canvas.height * 0.36, 90, 3, 12, 2);

    // Wave 2 & 3: Staggered sky fireworks
    const t1 = window.setTimeout(() => {
      spawnBurst(canvas.width * 0.26, canvas.height * 0.26, 65, 2.5, 9.5, 1.5);
      spawnBurst(canvas.width * 0.74, canvas.height * 0.24, 65, 2.5, 9.5, 1.5);
    }, 520);

    const t2 = window.setTimeout(() => {
      spawnSideCannons();
      spawnBurst(canvas.width * 0.5, canvas.height * 0.22, 75, 3, 11, 1);
    }, 1150);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.988;
        p.rotation += p.vRot;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        if (alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawStar(ctx, 0, 0, p.size * 0.75);
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.cancelAnimationFrame(rafId);
    };
  }, [open]);

  const reachedGoal = percent >= 80;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#171422]/60 backdrop-blur-[4px]"
          onClick={onClose}
        >
          {/* Full-screen Fireworks & Confetti Canvas */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 w-full h-full z-[91]"
          />

          {/* Royal Victory Card */}
          <motion.div
            initial={{ scale: 0.72, y: 28, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.85, y: 18, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-[92] w-full max-w-[440px] rounded-[30px] bg-[#FDFCF9] border-2 border-[#E9D7A7] p-7 text-center shadow-[0_24px_60px_rgba(20,16,36,0.45)] overflow-hidden"
          >
            {/* Rotating Soft Golden Glow Rays behind Crown */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[340px] h-[340px] opacity-35"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, #FCD34D 22deg, transparent 45deg, transparent 90deg, #FCD34D 112deg, transparent 135deg, transparent 180deg, #FCD34D 202deg, transparent 225deg, transparent 270deg, #FCD34D 292deg, transparent 315deg)",
                borderRadius: "9999px",
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng thông báo chúc mừng"
              className="absolute top-4 right-4 p-2 rounded-full text-[#6B675E] hover:bg-[#EFECE3] cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Bouncing Golden Crown Hero */}
            <div className="relative z-10 flex justify-center pt-1 pb-3">
              <motion.img
                src="/images/roadmap/finish-crown.png"
                alt="Vương miện về đích"
                animate={{
                  y: [0, -10, 0],
                  rotate: [-5, 5, -5],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-28 h-24 object-contain drop-shadow-[0_12px_20px_rgba(245,158,11,0.45)]"
              />
            </div>

            <div className="relative z-10 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4D6] border border-[#F3D179] text-[#9A5800] text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {reachedGoal
                    ? "CHÚC MỪNG VỀ ĐÍCH XUẤT SẮC!"
                    : "TRẠM ĐÍCH • KIỂM TRA LÊN CẤP"}
                </span>
              </div>

              <h3 className="font-notebook-display text-2xl sm:text-[26px] font-extrabold text-[#1E1D19] leading-tight">
                {reachedGoal
                  ? `Em đã chinh phục ${stageName.replace(".", "")}!`
                  : `Sẵn sàng bứt phá ${stageName.replace(".", "")}?`}
              </h3>

              <p className="text-sm font-semibold text-[#5E5A50] leading-relaxed">
                {reachedGoal
                  ? `Tuyệt vời! Em đã hoàn thành ${percent}% chặng học. Hãy vào làm bài Kiểm tra lên cấp để nhận huy hiệu Vương miện Hóa học nhé!`
                  : `Hiện em đã hoàn thành ${percent}% chặng này (khuyến nghị đạt 80% để tự tin nhất). Em vẫn có thể thử sức ngay bây giờ!`}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartExam();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-2xl bg-[#6E56CF] text-white text-sm font-extrabold hover:bg-[#5B44B8] shadow-[0_6px_16px_rgba(110,86,207,0.35)] cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <span>Vào Kiểm tra lên cấp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-[#F3F0E6] text-[#3B3831] text-sm font-extrabold hover:bg-[#E7E2D4] cursor-pointer"
                >
                  Xem tiếp lộ trình
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
