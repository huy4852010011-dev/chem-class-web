"use client";

import React, { useEffect, useRef } from "react";
import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";

interface RiveMascotProps {
  src: string;
  className?: string;
  onClick?: () => void;
  cheerTick?: number;
  removeBackground?: boolean;
}

export function RiveMascot({
  src,
  className = "w-44 h-44 sm:w-56 sm:h-56",
  onClick,
  cheerTick = 0,
  removeBackground = true,
}: RiveMascotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const outCanvasRef = useRef<HTMLCanvasElement>(null);

  const { rive, RiveComponent } = useRive({
    src,
    autoplay: true,
    layout: new Layout({
      fit: Fit.Cover,
      alignment: Alignment.Center,
    }),
  });

  useEffect(() => {
    if (!rive) return;
    const smNames = rive.stateMachineNames;
    if (smNames && smNames.length > 0) {
      rive.play(smNames[0]);
    }
  }, [rive]);

  useEffect(() => {
    if (!rive || cheerTick === 0) return;
    const smNames = rive.stateMachineNames;
    if (smNames && smNames.length > 0) {
      const inputs = rive.stateMachineInputs(smNames[0]);
      if (inputs) {
        inputs.forEach((inp) => {
          if (typeof inp.fire === "function") {
            inp.fire();
          }
        });
      }
    }
  }, [rive, cheerTick]);

  // Real-time gradient background removal:
  // Samples left & right border pixels on every scanline y and interpolates the exact gradient color bg(x, y),
  // cleanly keying out smooth gradient backgrounds while keeping the character crisp.
  useEffect(() => {
    if (!removeBackground) return;
    let rafId = 0;
    let visible = true;

    const onVis = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const processFrame = () => {
      rafId = requestAnimationFrame(processFrame);
      if (!visible) return;

      const wrapper = wrapperRef.current;
      const outCanvas = outCanvasRef.current;
      if (!wrapper || !outCanvas) return;

      const riveCanvas = Array.from(wrapper.querySelectorAll("canvas")).find(
        (c) => c !== outCanvas
      ) as HTMLCanvasElement | undefined;

      if (!riveCanvas || riveCanvas.width === 0 || riveCanvas.height === 0) {
        return;
      }

      const w = riveCanvas.width;
      const h = riveCanvas.height;
      if (outCanvas.width !== w || outCanvas.height !== h) {
        outCanvas.width = w;
        outCanvas.height = h;
      }

      const ctx = outCanvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(riveCanvas, 0, 0);

      try {
        const img = ctx.getImageData(0, 0, w, h);
        const data = img.data;

        // Check if artboard actually has an opaque painted background
        if (data[3] > 200) {
          const threshold = 24;
          const feather = 22;

          for (let y = 0; y < h; y++) {
            const rowStart = y * w * 4;
            const leftIdx = rowStart + 2 * 4;
            const rightIdx = rowStart + (w - 3) * 4;

            const lR = data[leftIdx];
            const lG = data[leftIdx + 1];
            const lB = data[leftIdx + 2];

            const rR = data[rightIdx];
            const rG = data[rightIdx + 1];
            const rB = data[rightIdx + 2];

            for (let x = 0; x < w; x++) {
              const t = x / (w - 1);
              const expR = lR + (rR - lR) * t;
              const expG = lG + (rG - lG) * t;
              const expB = lB + (rB - lB) * t;

              const idx = rowStart + x * 4;
              const dr = data[idx] - expR;
              const dg = data[idx + 1] - expG;
              const db = data[idx + 2] - expB;
              const dist = Math.sqrt(dr * dr + dg * dg + db * db);

              // Also fade out outer 4% border cleanly to eliminate any edge artifact
              const edgeFade =
                x < w * 0.04 || x > w * 0.96 || y < h * 0.04 || y > h * 0.96;

              if (edgeFade || dist < threshold) {
                data[idx + 3] = 0;
              } else if (dist < threshold + feather) {
                const ratio = (dist - threshold) / feather;
                data[idx + 3] = Math.round(data[idx + 3] * ratio);
              }
            }
          }
          ctx.putImageData(img, 0, 0);
        }
      } catch {
        // Ignore cross-origin or readback errors
      }
    };

    rafId = requestAnimationFrame(processFrame);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [removeBackground]);

  return (
    <div
      ref={wrapperRef}
      onClick={onClick}
      className={`${className} cursor-pointer select-none relative overflow-visible`}
      title="Tương tác với linh vật!"
    >
      {/* Display canvas with gradient background cleanly stripped */}
      {removeBackground && (
        <canvas
          ref={outCanvasRef}
          className="pointer-events-none absolute inset-0 w-full h-full object-contain scale-[1.42] origin-bottom"
        />
      )}

      {/* Interactive Rive canvas on top (nearly invisible so native hover/click works 100%) */}
      <div
        className={`w-full h-full scale-[1.42] origin-bottom ${
          removeBackground ? "opacity-[0.002]" : "opacity-100"
        }`}
      >
        <RiveComponent className="w-full h-full" />
      </div>
    </div>
  );
}
