"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Atom,
  BarChart3,
  CheckCircle2,
  GitCompare,
  HelpCircle,
  Pause,
  Play,
  RotateCw,
  Volume2,
  X,
} from "lucide-react";
import {
  CATEGORY_META,
  Element118,
  getStateAtTemperature,
} from "@/data/periodic-118";

interface ElementInspectorModalProps {
  element: Element118 | null;
  tempC: number;
  onClose: () => void;
  onSpeak: (text: string, slow?: boolean) => void;
  onAddCompare: (el: Element118) => void;
  onGainXp?: (amount: number) => void;
}

const SHELL_NAMES = ["K", "L", "M", "N", "O", "P", "Q"];

/** Live 60fps Bohr Atom Orbit Canvas showing nucleus & orbiting electrons */
function AtomOrbitCanvas({
  element,
  playing,
  speed,
  showLabels,
}: {
  element: Element118;
  playing: boolean;
  speed: number;
  showLabels: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const angleRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 320;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    const shells = element.shells;
    const numShells = shells.length;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size / 2 - 22;
    const minR = 34;

    const draw = () => {
      if (playing) {
        angleRef.current += 0.015 * speed;
      }
      ctx.clearRect(0, 0, size, size);

      // Soft radial background glow
      const bgGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, maxR + 18);
      bgGrad.addColorStop(0, "rgba(59, 130, 246, 0.16)");
      bgGrad.addColorStop(0.55, "rgba(139, 92, 246, 0.06)");
      bgGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR + 18, 0, Math.PI * 2);
      ctx.fill();

      // Orbit rings & electrons
      shells.forEach((eCount, sIdx) => {
        const t = numShells === 1 ? 0.45 : sIdx / (numShells - 1);
        const r = minR + t * (maxR - minR);
        const isValence = sIdx === numShells - 1;

        ctx.strokeStyle = isValence
          ? "rgba(236, 72, 153, 0.48)"
          : "rgba(59, 130, 246, 0.28)";
        ctx.lineWidth = isValence ? 1.8 : 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        if (showLabels) {
          ctx.fillStyle = isValence ? "#BE185D" : "#64748B";
          ctx.font = "700 10px sans-serif";
          ctx.fillText(SHELL_NAMES[sIdx] || "", cx + 3, cy - r + 11);
        }

        // Orbit angular velocity (inner shells slightly faster, alternating directions)
        const dir = sIdx % 2 === 0 ? 1 : -1;
        const shellVel = dir * (1.25 - sIdx * 0.12);
        const baseAngle = angleRef.current * shellVel;

        for (let i = 0; i < eCount; i++) {
          const theta = baseAngle + (i * Math.PI * 2) / eCount;
          const ex = cx + Math.cos(theta) * r;
          const ey = cy + Math.sin(theta) * r;

          // Glow halo
          ctx.fillStyle = isValence
            ? "rgba(236, 72, 153, 0.28)"
            : "rgba(37, 99, 235, 0.25)";
          ctx.beginPath();
          ctx.arc(ex, ey, isValence ? 7.5 : 6, 0, Math.PI * 2);
          ctx.fill();

          // Electron core
          ctx.fillStyle = isValence ? "#EC4899" : "#2563EB";
          ctx.beginPath();
          ctx.arc(ex, ey, isValence ? 4.2 : 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Glowing Nucleus
      const nucGrad = ctx.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, 22);
      nucGrad.addColorStop(0, "#FDE68A");
      nucGrad.addColorStop(0.55, "#F97316");
      nucGrad.addColorStop(1, "#DC2626");
      ctx.fillStyle = nucGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`+${element.z}`, cx, cy);
      ctx.textAlign = "start";

      raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [element, playing, speed, showLabels]);

  return (
    <canvas
      ref={canvasRef}
      className="w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] mx-auto block"
    />
  );
}

interface Atom3D {
  x: number;
  y: number;
  z: number;
  label: string;
  color: string;
  radius: number;
}

/** Interactive Drag-to-Rotate 3D Molecular / Crystal Structure Viewer */
function Molecule3DCanvas({ element }: { element: Element118 }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ rx: 0.35, ry: 0.5 });
  const dragRef = useRef<{ active: boolean; lx: number; ly: number }>({
    active: false,
    lx: 0,
    ly: 0,
  });

  const { atoms, bonds } = useMemo(() => {
    const geom = element.molecule.geometry;
    const sym = element.symbol;
    const a: Atom3D[] = [];
    const b: [number, number][] = [];

    if (geom === "bent") {
      // H2O bent 104.5 deg
      a.push({ x: 0, y: -15, z: 0, label: "O", color: "#EF4444", radius: 22 });
      a.push({ x: -58, y: 32, z: 12, label: "H", color: "#3B82F6", radius: 15 });
      a.push({ x: 58, y: 32, z: -12, label: "H", color: "#3B82F6", radius: 15 });
      b.push([0, 1], [0, 2]);
    } else if (geom === "tetrahedral") {
      // CH4 tetrahedral
      a.push({ x: 0, y: 0, z: 0, label: sym, color: "#334155", radius: 22 });
      const d = 62;
      a.push({ x: 0, y: -d, z: 0, label: "H", color: "#3B82F6", radius: 14 });
      a.push({ x: d * 0.94, y: d * 0.33, z: 0, label: "H", color: "#3B82F6", radius: 14 });
      a.push({ x: -d * 0.47, y: d * 0.33, z: d * 0.81, label: "H", color: "#3B82F6", radius: 14 });
      a.push({ x: -d * 0.47, y: d * 0.33, z: -d * 0.81, label: "H", color: "#3B82F6", radius: 14 });
      b.push([0, 1], [0, 2], [0, 3], [0, 4]);
    } else if (geom === "trigonal") {
      // NH3 trigonal pyramidal
      a.push({ x: 0, y: -22, z: 0, label: sym, color: "#6366F1", radius: 22 });
      const d = 58;
      a.push({ x: d, y: 24, z: 0, label: "H", color: "#38BDF8", radius: 14 });
      a.push({ x: -d * 0.5, y: 24, z: d * 0.86, label: "H", color: "#38BDF8", radius: 14 });
      a.push({ x: -d * 0.5, y: 24, z: -d * 0.86, label: "H", color: "#38BDF8", radius: 14 });
      b.push([0, 1], [0, 2], [0, 3]);
    } else if (geom === "diatomic") {
      a.push({ x: -46, y: 0, z: 0, label: sym, color: "#0EA5E9", radius: 24 });
      a.push({ x: 46, y: 0, z: 0, label: sym, color: "#0EA5E9", radius: 24 });
      b.push([0, 1]);
    } else if (geom === "linear") {
      a.push({ x: 0, y: 0, z: 0, label: sym, color: "#6366F1", radius: 22 });
      a.push({ x: -68, y: 0, z: 0, label: "O", color: "#EF4444", radius: 18 });
      a.push({ x: 68, y: 0, z: 0, label: "O", color: "#EF4444", radius: 18 });
      b.push([0, 1], [0, 2]);
    } else if (geom === "cubic" || geom === "metallic") {
      // 2x2x2 3D crystal lattice cube
      const s = 44;
      const coords = [
        [-s, -s, -s],
        [s, -s, -s],
        [-s, s, -s],
        [s, s, -s],
        [-s, -s, s],
        [s, -s, s],
        [-s, s, s],
        [s, s, s],
      ];
      coords.forEach(([x, y, z], idx) => {
        const alt = geom === "cubic" && (idx === 1 || idx === 2 || idx === 4 || idx === 7);
        a.push({
          x,
          y,
          z,
          label: alt ? (element.category === "alkaline" ? "O" : "Cl") : sym,
          color: alt
            ? "#10B981"
            : geom === "metallic"
            ? "#F59E0B"
            : "#8B5CF6",
          radius: alt ? 15 : 17,
        });
      });
      b.push(
        [0, 1], [2, 3], [4, 5], [6, 7],
        [0, 2], [1, 3], [4, 6], [5, 7],
        [0, 4], [1, 5], [2, 6], [3, 7]
      );
    } else {
      // Monatomic noble gas
      a.push({ x: 0, y: 0, z: 0, label: sym, color: "#A855F7", radius: 34 });
    }
    return { atoms: a, bonds: b };
  }, [element]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 300;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    const draw = () => {
      if (!dragRef.current.active) {
        rotRef.current.ry += 0.012;
      }
      const { rx, ry } = rotRef.current;
      ctx.clearRect(0, 0, size, size);

      const cosX = Math.cos(rx), sinX = Math.sin(rx);
      const cosY = Math.cos(ry), sinY = Math.sin(ry);

      const projected = atoms.map((at, idx) => {
        // Rotate Y then X
        const x1 = at.x * cosY - at.z * sinY;
        const z1 = at.x * sinY + at.z * cosY;
        const y2 = at.y * cosX - z1 * sinX;
        const z2 = at.y * sinX + z1 * cosX;
        const fov = 320 / (320 + z2);
        return {
          idx,
          sx: size / 2 + x1 * fov,
          sy: size / 2 + y2 * fov,
          z: z2,
          scale: fov,
          atom: at,
        };
      });

      // Draw bonds first
      ctx.strokeStyle = "rgba(100, 116, 139, 0.55)";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      bonds.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      });

      // Painter's algorithm (back to front)
      projected
        .sort((a, b) => b.z - a.z)
        .forEach((p) => {
          const r = p.atom.radius * p.scale;
          const grad = ctx.createRadialGradient(
            p.sx - r * 0.35,
            p.sy - r * 0.35,
            r * 0.15,
            p.sx,
            p.sy,
            r
          );
          grad.addColorStop(0, "#FFFFFF");
          grad.addColorStop(0.35, p.atom.color);
          grad.addColorStop(1, "#1E293B");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#FFFFFF";
          ctx.font = `800 ${Math.max(10, Math.round(12 * p.scale))}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.atom.label, p.sx, p.sy);
        });

      raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [atoms, bonds]);

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          dragRef.current = { active: true, lx: e.clientX, ly: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lx;
          const dy = e.clientY - dragRef.current.ly;
          rotRef.current.ry += dx * 0.012;
          rotRef.current.rx += dy * 0.012;
          dragRef.current.lx = e.clientX;
          dragRef.current.ly = e.clientY;
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
        className="w-[280px] h-[280px] sm:w-[300px] sm:h-[300px] cursor-grab active:cursor-grabbing touch-none"
      />
      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#64748B] -mt-2">
        <RotateCw className="w-3 h-3" />
        <span>Kéo chuột / chạm để xoay mô hình 3D</span>
      </span>
    </div>
  );
}

export function ElementInspectorModal({
  element,
  tempC,
  onClose,
  onSpeak,
  onAddCompare,
  onGainXp,
}: ElementInspectorModalProps) {
  const [modalTab, setModalTab] = useState<
    "atom" | "molecule" | "props" | "quiz"
  >("atom");
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [showLabels, setShowLabels] = useState(true);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  useEffect(() => {
    setQuizChoice(null);
    setModalTab("atom");
  }, [element?.z]);

  const quiz = useMemo(() => {
    if (!element) return null;
    const valence = element.shells[element.shells.length - 1];
    const distractors = [valence + 1, Math.max(1, valence - 1), (valence + 2) % 8 || 8]
      .filter((v, idx, arr) => v !== valence && arr.indexOf(v) === idx)
      .slice(0, 3);
    while (distractors.length < 3) {
      distractors.push(distractors.length + 3);
    }
    const opts = [valence, ...distractors].sort((a, b) => a - b);
    return {
      question: `Nguyên tố ${element.name} (${element.symbol}, Z = ${element.z}) có bao nhiêu electron ở lớp ngoài cùng?`,
      options: opts.map((n) => `${n} electron`),
      correctIdx: opts.indexOf(valence),
      explanation: `${element.name} có phân bố lớp electron là [${element.shells.join(", ")}] ⇒ lớp ngoài cùng có ${valence} electron.`,
    };
  }, [element]);

  if (!element) return null;
  const meta = CATEGORY_META[element.category];
  const neutrons = Math.max(0, Math.round(element.mass) - element.z);
  const currentState = getStateAtTemperature(element, tempC);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-[#0F172A]/55 backdrop-blur-[4px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.78, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.85, y: 16, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[740px] rounded-[28px] bg-[#FDFCF9] border-2 border-[#DCE7F5] shadow-[0_28px_70px_rgba(15,23,42,0.45)] overflow-hidden my-auto text-[#1E293B]"
        >
          {/* Top Element Hero Header */}
          <div className={`p-5 sm:p-6 border-b border-[#E2E8F0] ${meta.bg}`}>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết nguyên tố"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#334155] cursor-pointer shadow-xs"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-4 pr-10">
              {/* Zoomed Element Tile */}
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border-2 ${meta.border} shadow-md flex flex-col items-center justify-center shrink-0`}
              >
                <span className="text-[11px] font-extrabold text-[#64748B]">
                  {element.z}
                </span>
                <span
                  className={`font-notebook-display text-3xl sm:text-4xl font-extrabold leading-none ${meta.text}`}
                >
                  {element.symbol}
                </span>
                <span className="text-[10px] font-bold text-[#64748B] mt-0.5">
                  {element.mass}
                </span>
              </div>

              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-extrabold ${meta.badge}`}
                  >
                    {meta.label}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/85 text-[#334155] text-[11px] font-extrabold">
                    Chu kỳ {element.period} • Nhóm {element.group}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/85 text-[#1D4ED8] text-[11px] font-extrabold">
                    {tempC}°C: {currentState}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h2 className="font-notebook-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {element.name}
                  </h2>
                  <span className="text-sm font-mono font-bold text-[#475569]">
                    {element.ipa}
                  </span>
                </div>

                {/* Audio & Compare Controls */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onSpeak(element.name, false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2563EB] text-white text-xs font-extrabold hover:bg-[#1D4ED8] cursor-pointer shadow-xs"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Phát âm chuẩn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSpeak(element.name, true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#CBD5E1] text-[#334155] text-xs font-extrabold hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    <span>🐢 Đọc chậm 0.7x</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddCompare(element)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#CBD5E1] text-[#1D4ED8] text-xs font-extrabold hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span>So sánh</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Interactive Feature Tabs */}
          <div className="px-5 pt-3 bg-white border-b border-[#E2E8F0] flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                { id: "atom", label: "⚛️ Chuyển động Electron", icon: Atom },
                { id: "molecule", label: "🧬 Dạng Phân tử 3D", icon: RotateCw },
                { id: "props", label: "📊 Tính chất & Cấu hình", icon: BarChart3 },
                { id: "quiz", label: "🎯 Đố nhanh (+10 XP)", icon: HelpCircle },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setModalTab(t.id)}
                className={`px-3.5 py-2.5 text-xs font-extrabold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
                  modalTab === t.id
                    ? "border-[#2563EB] text-[#1D4ED8]"
                    : "border-transparent text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab Body */}
          <div className="p-5 sm:p-6 bg-[#FDFCF9]">
            {modalTab === "atom" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-7 flex flex-col items-center">
                  <AtomOrbitCanvas
                    element={element}
                    playing={playing}
                    speed={speed}
                    showLabels={showLabels}
                  />
                  <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold cursor-pointer"
                    >
                      {playing ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Tạm dừng</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Chạy tiếp</span>
                        </>
                      )}
                    </button>
                    {([0.5, 1, 2] as const).map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setSpeed(sp)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                          speed === sp
                            ? "bg-[#2563EB] text-white"
                            : "bg-white border border-[#CBD5E1] text-[#475569]"
                        }`}
                      >
                        {sp}x
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setShowLabels((v) => !v)}
                      className="px-2.5 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-[#475569] text-xs font-extrabold cursor-pointer"
                    >
                      {showLabels ? "Ẩn lớp K–Q" : "Hiện lớp K–Q"}
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-3">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 space-y-2">
                    <div className="text-xs font-extrabold text-[#1D4ED8]">
                      Thành phần hạt cơ bản
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl bg-rose-50 p-2">
                        <div className="text-[10px] font-bold text-rose-600">
                          Proton (+)
                        </div>
                        <div className="text-lg font-extrabold text-rose-700">
                          {element.z}
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-100 p-2">
                        <div className="text-[10px] font-bold text-slate-600">
                          Neutron (0)
                        </div>
                        <div className="text-lg font-extrabold text-slate-800">
                          {neutrons}
                        </div>
                      </div>
                      <div className="rounded-xl bg-blue-50 p-2">
                        <div className="text-[10px] font-bold text-blue-600">
                          Electron (-)
                        </div>
                        <div className="text-lg font-extrabold text-blue-700">
                          {element.z}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 space-y-2">
                    <div className="text-xs font-extrabold text-[#1D4ED8]">
                      Phân bố electron từng lớp
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {element.shells.map((cnt, i) => (
                        <span
                          key={i}
                          className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                            i === element.shells.length - 1
                              ? "bg-pink-100 text-pink-700 border border-pink-300"
                              : "bg-[#EFF6FF] text-[#1D4ED8]"
                          }`}
                        >
                          {SHELL_NAMES[i]}: {cnt}e
                        </span>
                      ))}
                    </div>
                    <div className="text-xs font-mono font-bold text-[#334155] pt-1">
                      Cấu hình: {element.config}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {modalTab === "molecule" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-6">
                  <Molecule3DCanvas element={element} />
                </div>
                <div className="md:col-span-6 space-y-3">
                  <div className="inline-flex px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold">
                    Cấu trúc tiêu biểu
                  </div>
                  <h3 className="font-notebook-display text-2xl font-extrabold text-[#0F172A]">
                    {element.molecule.formula} — {element.molecule.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#475569] leading-relaxed">
                    {element.molecule.bondInfo}
                  </p>
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 text-xs font-semibold text-[#334155] leading-relaxed">
                    <strong>Ứng dụng thực tế:</strong> {element.application}
                  </div>
                </div>
              </div>
            )}

            {modalTab === "props" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5">
                    <div className="text-[#64748B] font-bold">Cấu hình electron</div>
                    <div className="text-sm font-mono font-extrabold text-[#0F172A] mt-1">
                      {element.config}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5">
                    <div className="text-[#64748B] font-bold">Độ âm điện (Pauling)</div>
                    <div className="text-sm font-extrabold text-[#0F172A] mt-1">
                      {element.electronegativity ?? "Chưa xác định"}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5">
                    <div className="text-[#64748B] font-bold">Số oxi hóa phổ biến</div>
                    <div className="text-sm font-extrabold text-[#0F172A] mt-1">
                      {element.oxidationStates}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5">
                    <div className="text-[#64748B] font-bold">Nhiệt độ nóng chảy</div>
                    <div className="text-sm font-extrabold text-[#0F172A] mt-1">
                      {element.meltC !== null ? `${element.meltC} °C` : "—"}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5">
                    <div className="text-[#64748B] font-bold">Nhiệt độ sôi</div>
                    <div className="text-sm font-extrabold text-[#0F172A] mt-1">
                      {element.boilC !== null ? `${element.boilC} °C` : "—"}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5">
                    <div className="text-[#64748B] font-bold">Nguyên tử khối</div>
                    <div className="text-sm font-extrabold text-[#0F172A] mt-1">
                      {element.mass} amu
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-sm font-semibold text-[#1E3A8A]">
                  <strong>Vai trò & Ứng dụng:</strong> {element.application}
                </div>
              </div>
            )}

            {modalTab === "quiz" && quiz && (
              <div className="space-y-4">
                <p className="text-base font-extrabold text-[#0F172A]">
                  {quiz.question}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {quiz.options.map((opt, idx) => {
                    const picked = quizChoice === idx;
                    const isCorrect = idx === quiz.correctIdx;
                    let cls =
                      "bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#2563EB]";
                    if (quizChoice !== null) {
                      if (isCorrect)
                        cls =
                          "bg-emerald-50 border-emerald-500 text-emerald-800 font-extrabold";
                      else if (picked)
                        cls =
                          "bg-rose-50 border-rose-400 text-rose-800 font-extrabold";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={quizChoice !== null}
                        onClick={() => {
                          setQuizChoice(idx);
                          if (isCorrect && onGainXp) onGainXp(10);
                        }}
                        className={`px-4 py-3 rounded-xl border-2 text-sm font-bold text-left cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizChoice !== null && (
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] p-3.5 text-xs sm:text-sm font-semibold text-[#334155] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{quiz.explanation}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
