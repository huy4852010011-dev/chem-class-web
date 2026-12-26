"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ZoomIn, ZoomOut, RotateCcw, Sparkles } from "lucide-react";
import { MOLECULES } from "@/data/molecules";
import { formatFormulaUnicode } from "@/lib/chemistry";

export function MolecularViewer3D() {
  const [selectedId, setSelectedId] = useState(MOLECULES[0].id);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(5.2);
  const mountRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef(zoom);
  const autoRotateRef = useRef(autoRotate);

  const molecule =
    MOLECULES.find((m) => m.id === selectedId) || MOLECULES[0];

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.z = zoomRef.current;

    const ambient = new THREE.AmbientLight(0xdcc8ff, 0.75);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffc48c, 1.35);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xd8466e, 0.75);
    rimLight.position.set(-5, -4, -3);
    scene.add(rimLight);

    const group = new THREE.Group();
    const atomMap = new Map<string, THREE.Vector3>();

    molecule.atoms.forEach((a) => {
      const geo = new THREE.SphereGeometry(a.radius, 28, 28);
      const mat = new THREE.MeshStandardMaterial({
        color: a.color,
        roughness: 0.25,
        metalness: 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(a.x, a.y, a.z);
      group.add(mesh);
      atomMap.set(a.id, new THREE.Vector3(a.x, a.y, a.z));
    });

    molecule.bonds.forEach((b) => {
      const start = atomMap.get(b.from);
      const end = atomMap.get(b.to);
      if (!start || !end) return;

      const dir = new THREE.Vector3().subVectors(end, start);
      const length = dir.length();
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

      const offsets =
        b.order === 2 ? [-0.07, 0.07] : b.order === 3 ? [-0.1, 0, 0.1] : [0];

      const perp = new THREE.Vector3(0, 0, 1);
      if (Math.abs(dir.clone().normalize().dot(perp)) > 0.9) {
        perp.set(0, 1, 0);
      }
      const side = new THREE.Vector3().crossVectors(dir, perp).normalize();

      offsets.forEach((off) => {
        const cylGeo = new THREE.CylinderGeometry(0.055, 0.055, length, 12);
        const cylMat = new THREE.MeshStandardMaterial({
          color: 0xdcc8ff,
          roughness: 0.4,
          metalness: 0.1,
        });
        const cyl = new THREE.Mesh(cylGeo, cylMat);
        cyl.position.copy(mid).addScaledVector(side, off);
        cyl.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.clone().normalize()
        );
        group.add(cyl);
      });
    });

    scene.add(group);

    // Drag to rotate
    let dragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      group.rotation.y += dx * 0.01;
      group.rotation.x += dy * 0.01;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!dragging && autoRotateRef.current) {
        group.rotation.y += 0.006;
        group.rotation.x += 0.002;
      }
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [molecule]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Molecule Selector & 3D Canvas */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap gap-2">
          {MOLECULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`px-4 py-2 rounded-full text-xs transition-colors cursor-pointer ${
                m.id === selectedId
                  ? "bg-[#B49AE8] text-[#09070D] font-semibold"
                  : "bg-[#15101D] text-[#B8AEC9] border border-[#DCC8FF]/15 hover:border-[#B49AE8]/40"
              }`}
            >
              {formatFormulaUnicode(m.formula)} • {m.nameVi.split(" ")[0]}
            </button>
          ))}
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-[#DCC8FF]/20 bg-[#09070D] h-[380px] sm:h-[440px]">
          <div
            ref={mountRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          />
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-[#15101D]/80 border border-[#DCC8FF]/15 text-[11px] text-[#B8AEC9]">
            Kéo thả để xoay mô hình 3D
          </div>
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(3.2, z - 0.7))}
              className="p-2 rounded-full bg-[#15101D]/85 border border-[#DCC8FF]/20 text-[#F5EFE2] hover:border-[#FFC48C] cursor-pointer"
              aria-label="Phóng to"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(8.5, z + 0.7))}
              className="p-2 rounded-full bg-[#15101D]/85 border border-[#DCC8FF]/20 text-[#F5EFE2] hover:border-[#FFC48C] cursor-pointer"
              aria-label="Thu nhỏ"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`px-3 py-2 rounded-full border text-xs flex items-center gap-1.5 cursor-pointer ${
                autoRotate
                  ? "bg-[#4E2860]/70 border-[#B49AE8] text-[#F5EFE2]"
                  : "bg-[#15101D]/85 border-[#DCC8FF]/20 text-[#B8AEC9]"
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tự xoay</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scientific Info Card */}
      <div className="lg:col-span-5 floral-card rounded-3xl p-6 sm:p-7 space-y-5">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#FFC48C]">
            Cấu trúc phân tử 3D
          </span>
          <h3 className="font-editorial text-3xl text-[#F5EFE2] mt-1">
            {molecule.nameVi}
          </h3>
          <p className="text-lg text-[#DCC8FF] chem-formula mt-0.5">
            {formatFormulaUnicode(molecule.formula)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/12">
            <span className="text-[#B8AEC9] block">Hình học phân tử</span>
            <span className="text-[#F5EFE2] font-medium mt-0.5 block">
              {molecule.geometry}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/12">
            <span className="text-[#B8AEC9] block">Góc liên kết</span>
            <span className="text-[#FFC48C] font-medium mt-0.5 block">
              {molecule.bondAngle}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0E0B13] border border-[#DCC8FF]/12 col-span-2">
            <span className="text-[#B8AEC9] block">Khối lượng mol</span>
            <span className="text-[#DCC8FF] font-medium mt-0.5 block">
              {molecule.molarMass}
            </span>
          </div>
        </div>

        <p className="text-sm text-[#F5EFE2]/85 leading-relaxed">
          {molecule.description}
        </p>

        <div className="p-4 rounded-2xl bg-[#4E2860]/25 border border-[#B49AE8]/25 text-xs text-[#F5EFE2]/90 leading-relaxed">
          <span className="inline-flex items-center gap-1.5 text-[#FFC48C] font-medium mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Hóa học trong thiên nhiên
          </span>
          <p>{molecule.natureConnection}</p>
        </div>
      </div>
    </div>
  );
}
