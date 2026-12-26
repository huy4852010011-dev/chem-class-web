"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowDown, Volume2, VolumeX, FlaskConical, Sparkles } from "lucide-react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  depth: number;
  opacity: number;
  color: string;
  phase: number;
}

const PETAL_COLORS = [
  "#DCC8FF",
  "#B49AE8",
  "#FF9FC5",
  "#D8466E",
  "#FFC48C",
  "#F0A060",
];

function createSoftParticleTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.85)");
  grad.addColorStop(0.7, "rgba(255,255,255,0.25)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function FloralCanopyHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const petalCanvasRef = useRef<HTMLCanvasElement>(null);

  const [isReady, setIsReady] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isDispersing, setIsDispersing] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const disperseTargetRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    disperseTargetRef.current = isDispersing ? 1 : 0;
  }, [isDispersing]);

  // Optional gentle ambient sound (Web Audio API harmonic drone, initially muted)
  const toggleAmbientSound = () => {
    if (!soundOn) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.value = 0.001;
          master.connect(ctx.destination);

          // Soft dreamy botanical chord (D3, A3, F#4, C#5)
          const freqs = [146.83, 220.0, 369.99, 554.37];
          freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = idx % 2 === 0 ? "sine" : "triangle";
            osc.frequency.value = f;
            g.gain.value = idx === 0 ? 0.08 : 0.035;
            osc.connect(g);
            g.connect(master);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainNodeRef.current = master;
        }
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        gainNodeRef.current?.gain.setTargetAtTime(
          0.16,
          audioCtxRef.current.currentTime,
          0.6
        );
        setSoundOn(true);
      } catch {
        setSoundOn(false);
      }
    } else {
      if (audioCtxRef.current && gainNodeRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(
          0.0001,
          audioCtxRef.current.currentTime,
          0.4
        );
      }
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  // Main 3D Canopy + 2D Falling Petals Effect
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const container = containerRef.current;
    const webglCanvas = webglCanvasRef.current;
    const petalCanvas = petalCanvasRef.current;
    if (!container || !webglCanvas || !petalCanvas) return;

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: webglCanvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglSupported(false);
      setIsReady(true);
      return;
    }

    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.4 : 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0e0b13, 0.038);

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 13);

    // Particle texture
    const spriteTex = createSoftParticleTexture();

    // Build Lilac Arbor hanging-flower canopy arch around open center
    const count = isMobile ? 1400 : 3200;
    const basePositions = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const disperseDirs = new Float32Array(count * 3);
    const baseColors = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const palette = [
      new THREE.Color("#B49AE8"), // Lavender
      new THREE.Color("#DCC8FF"), // Light lilac
      new THREE.Color("#7656C8"), // Violet
      new THREE.Color("#D8466E"), // Rose pink
      new THREE.Color("#FF9FC5"), // Soft pink
      new THREE.Color("#F0A060"), // Peach
      new THREE.Color("#FFC48C"), // Warm highlight
      new THREE.Color("#762648"), // Wine foliage
      new THREE.Color("#4E2860"), // Plum foliage
    ];
    const glowColors = [
      new THREE.Color("#FF9FC5"),
      new THREE.Color("#DCC8FF"),
      new THREE.Color("#FFC48C"),
    ];

    // Create hanging wisteria clusters & arch framing top + sides
    const clusterCount = isMobile ? 28 : 54;
    const clusters: { x: number; y: number; z: number; len: number; colorIdx: number }[] = [];
    for (let c = 0; c < clusterCount; c++) {
      // Arch angle: cover top and left/right sides, leaving center open
      const t = c / (clusterCount - 1);
      const angle = -0.18 * Math.PI + t * 1.36 * Math.PI;
      const archRx = isMobile ? 5.8 : 9.4;
      const archRy = isMobile ? 4.4 : 5.4;
      const radiusJitter = 0.85 + Math.random() * 0.45;
      const cx = Math.cos(angle) * archRx * radiusJitter;
      const cy = Math.sin(angle) * archRy * radiusJitter + 0.8;
      const cz = (Math.random() - 0.5) * 14 - 1.5;
      const len = 1.6 + Math.random() * 3.4;
      const colorIdx = Math.floor(Math.random() * palette.length);
      clusters.push({ x: cx, y: cy, z: cz, len, colorIdx });
    }

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const cluster = clusters[i % clusterCount];
      const drop = Math.random();
      const taper = 1 - drop * 0.72;
      const spread = (0.35 + Math.random() * 0.65) * taper;
      const theta = Math.random() * Math.PI * 2;

      const x = cluster.x + Math.cos(theta) * spread * 1.1;
      const y = cluster.y - drop * cluster.len;
      const z = cluster.z + Math.sin(theta) * spread;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      // Outward dispersal vector
      const lenVec = Math.hypot(x, y, z) || 1;
      disperseDirs[i3] = (x / lenVec) * (5.5 + Math.random() * 5) + (Math.random() - 0.5) * 2.5;
      disperseDirs[i3 + 1] = (y / lenVec) * (4.5 + Math.random() * 4) + (Math.random() - 0.5) * 2;
      disperseDirs[i3 + 2] = (Math.random() - 0.3) * 7;

      // Color selection: wisteria gradient from plum/violet top to soft pink/peach tips
      const baseCol =
        drop > 0.75 && Math.random() > 0.45
          ? palette[5 + Math.floor(Math.random() * 2)]
          : palette[cluster.colorIdx];
      baseColors[i3] = baseCol.r;
      baseColors[i3 + 1] = baseCol.g;
      baseColors[i3 + 2] = baseCol.b;

      colors[i3] = baseCol.r;
      colors[i3 + 1] = baseCol.g;
      colors[i3 + 2] = baseCol.b;

      sizes[i] = (0.28 + Math.random() * 0.52) * (isMobile ? 0.85 : 1);
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.44 : 0.52,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const flowerPoints = new THREE.Points(geometry, material);
    scene.add(flowerPoints);

    // Subtle glowing molecular structures integrated artistically in background
    const molGroup = new THREE.Group();
    const createSubtleMolecule = (
      ox: number,
      oy: number,
      oz: number,
      scale: number
    ) => {
      const g = new THREE.Group();
      g.position.set(ox, oy, oz);
      // Hexagonal benzene-like ring + nodes
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * scale, Math.sin(a) * scale, 0));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xdcc8ff,
        transparent: true,
        opacity: 0.22,
      });
      g.add(new THREE.Line(lineGeo, lineMat));

      const sphereGeo = new THREE.SphereGeometry(scale * 0.11, 10, 10);
      const sphereMat = new THREE.MeshBasicMaterial({
        color: 0xffc48c,
        transparent: true,
        opacity: 0.45,
      });
      pts.forEach((p) => {
        const m = new THREE.Mesh(sphereGeo, sphereMat);
        m.position.copy(p);
        g.add(m);
      });
      return g;
    };

    const mol1 = createSubtleMolecule(-6.4, 1.8, -4.5, 1.25);
    const mol2 = createSubtleMolecule(6.6, -1.2, -5.2, 1.1);
    const mol3 = createSubtleMolecule(0.4, 4.1, -7.5, 1.5);
    molGroup.add(mol1, mol2, mol3);
    scene.add(molGroup);

    // 2D Falling Petals setup
    const petalCtx = petalCanvas.getContext("2d");
    const resizePetals = () => {
      petalCanvas.width = container.clientWidth;
      petalCanvas.height = container.clientHeight;
    };
    resizePetals();

    const petalCount = isMobile ? 32 : 62;
    const petals: Petal[] = Array.from({ length: petalCount }, () => {
      const depth = 0.35 + Math.random() * 0.85;
      return {
        x: Math.random() * petalCanvas.width,
        y: Math.random() * petalCanvas.height,
        vx: (Math.random() - 0.5) * 0.45 * depth,
        vy: (0.45 + Math.random() * 0.9) * depth,
        size: (5 + Math.random() * 9) * depth,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        depth,
        opacity: 0.25 + depth * 0.45,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Pointer & scroll state
    const pointer = { x: 0, y: 0, screenX: -999, screenY: -999, active: false };
    let scrollProgress = 0;
    let disperseFactor = 0;
    let isPageVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.screenX = e.clientX - rect.left;
      pointer.screenY = e.clientY - rect.top;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.screenX = -999;
      pointer.screenY = -999;
    };

    const onScroll = () => {
      const maxScroll = Math.max(container.clientHeight, 1);
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1.2);
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      resizePetals();
    };

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Graceful loading reveal
    const readyTimer = window.setTimeout(() => setIsReady(true), 420);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isPageVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      // Smooth dispersal interpolation
      const targetDisperse = disperseTargetRef.current;
      disperseFactor += (targetDisperse - disperseFactor) * Math.min(dt * 2.6, 0.12);

      // Smooth camera breathing & scroll drift (slows down when dispersing)
      const moveScale = 1 - disperseFactor * 0.85;
      const targetCamZ = 13 - scrollProgress * 6.5 - Math.sin(elapsed * 0.32) * 0.45 * moveScale;
      const targetCamX = pointer.x * 0.65 * moveScale + Math.sin(elapsed * 0.2) * 0.25 * moveScale;
      const targetCamY = 0.2 + pointer.y * 0.45 * moveScale + Math.cos(elapsed * 0.25) * 0.18 * moveScale;

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0, 0, -2);

      // Update flower canopy particles
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const colAttr = geometry.attributes.color as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const colArr = colAttr.array as Float32Array;

      const cursorWorldX = pointer.x * 8.5;
      const cursorWorldY = pointer.y * 5.2;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        const bz = basePositions[i3 + 2];

        // Gentle hanging sway
        const swayX = Math.sin(elapsed * 0.75 + phases[i] + by * 0.35) * 0.16;
        const swayY = Math.cos(elapsed * 0.55 + phases[i]) * 0.07;

        let tx = bx + swayX + disperseDirs[i3] * disperseFactor;
        let ty = by + swayY + disperseDirs[i3 + 1] * disperseFactor;
        const tz = bz + disperseDirs[i3 + 2] * disperseFactor;

        // Cursor gentle repulsion & brightening
        let cursorGlow = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dx = tx - cursorWorldX;
          const dy = ty - cursorWorldY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 7.5) {
            const dist = Math.sqrt(distSq) || 0.001;
            const push = (1 - dist / 2.74) * 0.95;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
            cursorGlow = Math.max(0, 1 - dist / 2.74) * 0.45;
          }
        }

        posArr[i3] = tx;
        posArr[i3 + 1] = ty;
        posArr[i3 + 2] = tz;

        // Transform to warm glowing lights during dispersal
        const glowTarget = glowColors[i % glowColors.length];
        const r =
          baseColors[i3] +
          (glowTarget.r - baseColors[i3]) * disperseFactor +
          cursorGlow * 0.35;
        const g =
          baseColors[i3 + 1] +
          (glowTarget.g - baseColors[i3 + 1]) * disperseFactor +
          cursorGlow * 0.28;
        const b =
          baseColors[i3 + 2] +
          (glowTarget.b - baseColors[i3 + 2]) * disperseFactor +
          cursorGlow * 0.3;

        colArr[i3] = Math.min(1, r);
        colArr[i3 + 1] = Math.min(1, g);
        colArr[i3 + 2] = Math.min(1, b);
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // Subtle rotation for background molecular structures
      mol1.rotation.z = elapsed * 0.08;
      mol1.rotation.y = Math.sin(elapsed * 0.15) * 0.3;
      mol2.rotation.z = -elapsed * 0.06;
      mol3.rotation.x = Math.cos(elapsed * 0.12) * 0.25;

      renderer?.render(scene, camera);

      // Render 2D Falling Petals
      if (petalCtx) {
        const w = petalCanvas.width;
        const h = petalCanvas.height;
        petalCtx.clearRect(0, 0, w, h);

        for (const p of petals) {
          if (!prefersReducedMotion) {
            // Gust outward when dispersing
            if (disperseFactor > 0.05) {
              const cx = w * 0.5;
              const cy = h * 0.55;
              const dx = p.x - cx;
              const dy = p.y - cy;
              const d = Math.hypot(dx, dy) || 1;
              p.x += (dx / d) * disperseFactor * 3.8 * p.depth;
              p.y += (dy / d) * disperseFactor * 2.6 * p.depth;
            } else {
              p.x += p.vx + Math.sin(elapsed * 1.1 + p.phase) * 0.45 * p.depth;
              p.y += p.vy;
            }
            p.rotation += p.rotSpeed;

            // Cursor gentle push on petals
            if (pointer.active) {
              const dx = p.x - pointer.screenX;
              const dy = p.y - pointer.screenY;
              const dist = Math.hypot(dx, dy);
              if (dist < 110 && dist > 1) {
                const force = (1 - dist / 110) * 2.4;
                p.x += (dx / dist) * force;
                p.y += (dy / dist) * force;
              }
            }

            // Wrap around screen
            if (p.y > h + 20) {
              p.y = -20;
              p.x = Math.random() * w;
            }
            if (p.x < -30) p.x = w + 20;
            if (p.x > w + 30) p.x = -20;
          }

          petalCtx.save();
          petalCtx.translate(p.x, p.y);
          petalCtx.rotate(p.rotation);
          petalCtx.globalAlpha = p.opacity;
          petalCtx.fillStyle = p.color;
          // Soft petal silhouette
          petalCtx.beginPath();
          petalCtx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          petalCtx.fill();
          petalCtx.restore();
        }
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.clearTimeout(readyTimer);
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      geometry.dispose();
      material.dispose();
      spriteTex.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#09070D]"
    >
      {/* Initial Elegant Loading Curtain */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09070D] transition-opacity duration-700 pointer-events-none ${
          isReady ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden={isReady}
      >
        <div className="relative flex items-center justify-center mb-5">
          <span className="h-4 w-4 rounded-full bg-[#B49AE8] animate-ping absolute opacity-60" />
          <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-[#D8466E] via-[#DCC8FF] to-[#FFC48C]" />
        </div>
        <p className="font-editorial text-xl tracking-[0.35em] text-[#F5EFE2]">
          BLOOMISTRY
        </p>
        <p className="text-xs tracking-[0.22em] text-[#B8AEC9] mt-2">
          WHERE NATURE MEETS CHEMISTRY
        </p>
      </div>

      {/* Volumetric Night Garden Radial Backdrop (also serves as graceful CSS fallback) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 42%, rgba(78, 40, 96, 0.34) 0%, rgba(14, 11, 19, 0.92) 62%, #09070D 100%)",
        }}
      />
      {!webglSupported && (
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            background:
              "radial-gradient(circle at 18% 18%, rgba(180,154,232,0.35), transparent 36%), radial-gradient(circle at 82% 20%, rgba(216,70,110,0.3), transparent 36%), radial-gradient(circle at 50% 5%, rgba(240,160,96,0.22), transparent 40%)",
          }}
        />
      )}

      {/* 3D WebGL Flower Canopy Layer */}
      <canvas
        ref={webglCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* 2D Falling Petals Layer */}
      <canvas
        ref={petalCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Soft dark vignette around center text for crisp legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(9, 7, 13, 0.58) 0%, rgba(9, 7, 13, 0.15) 45%, transparent 72%)",
        }}
      />

      {/* Center Editorial Hero Content */}
      <div
        className={`relative z-10 max-w-4xl mx-auto px-6 text-center pt-20 pb-16 transition-all duration-1000 ${
          isReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <p className="inline-flex items-center gap-2 text-xs tracking-[0.32em] uppercase text-[#DCC8FF] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#FFC48C]" />
          <span>Vườn Hoa Khoa Học • Lớp 8 – 12</span>
        </p>

        <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.06] tracking-tight text-[#F5EFE2] font-normal">
          Where Nature Meets{" "}
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#DCC8FF] via-[#FF9FC5] to-[#FFC48C]">
            Chemistry.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#F5EFE2]/82 max-w-2xl mx-auto leading-relaxed font-light">
          Khám phá vẻ đẹp của hóa học qua từng nguyên tử, phân tử và phản ứng kỳ
          diệu trong thế giới tự nhiên.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/courses"
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7656C8] via-[#B49AE8] to-[#D8466E] text-[#09070D] font-semibold text-sm tracking-wide hover:brightness-110 transition-all duration-300 shadow-[0_0_30px_rgba(180,154,232,0.3)]"
          >
            Explore Learning
          </Link>
          <Link
            href="/lab"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#15101D]/80 border border-[#DCC8FF]/35 text-[#F5EFE2] text-sm tracking-wide hover:border-[#FFC48C]/70 hover:bg-[#1C1526] transition-all duration-300"
          >
            <FlaskConical className="w-4 h-4 text-[#FFC48C]" />
            <span>Enter the Laboratory</span>
          </Link>
        </div>

        {/* Circular Particle Dispersal Interaction Button */}
        <div className="mt-12 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onMouseEnter={() => setIsDispersing(true)}
            onMouseLeave={() => setIsDispersing(false)}
            onFocus={() => setIsDispersing(true)}
            onBlur={() => setIsDispersing(false)}
            onTouchStart={() => setIsDispersing((v) => !v)}
            onClick={() => {
              const nextEl = document.getElementById("welcome-bloomistry");
              nextEl?.scrollIntoView({ behavior: "smooth" });
            }}
            aria-label="Khuếch tán hạt hoa và cuộn xuống khám phá"
            className={`group relative w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-500 cursor-pointer ${
              isDispersing
                ? "border-[#FFC48C] bg-[#FFC48C]/15 scale-110 shadow-[0_0_35px_rgba(255,196,140,0.45)]"
                : "border-[#DCC8FF]/40 bg-[#15101D]/60 hover:border-[#FF9FC5]"
            }`}
          >
            <ArrowDown
              className={`w-5 h-5 transition-transform duration-500 ${
                isDispersing
                  ? "text-[#FFC48C] translate-y-0.5"
                  : "text-[#DCC8FF]"
              }`}
            />
          </button>
          <span className="text-[11px] tracking-[0.22em] uppercase text-[#B8AEC9]/80">
            {isDispersing ? "Đang khuếch tán ánh sáng..." : "Di chuột hoặc chạm để khuếch tán"}
          </span>
        </div>
      </div>

      {/* Bottom Corner Elements: Scroll cue + Optional Ambient Sound Toggle */}
      <div className="absolute bottom-6 left-6 sm:left-8 z-10 hidden sm:flex items-center gap-3 text-[11px] tracking-[0.28em] text-[#B8AEC9]/80">
        <span className="w-8 h-[1px] bg-[#B49AE8]/50" />
        <span>SCROLL TO DISCOVER</span>
      </div>

      <button
        type="button"
        onClick={toggleAmbientSound}
        className="absolute bottom-6 right-6 sm:right-8 z-10 flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#15101D]/75 border border-[#DCC8FF]/20 text-xs text-[#DCC8FF] hover:border-[#FFC48C]/50 transition-colors cursor-pointer"
        aria-label={soundOn ? "Tắt âm thanh không gian" : "Bật âm thanh không gian"}
      >
        {soundOn ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#FFC48C]" />
            <span className="hidden sm:inline">Ambient On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#B8AEC9]" />
            <span className="hidden sm:inline">Ambient Muted</span>
          </>
        )}
      </button>
    </section>
  );
}
