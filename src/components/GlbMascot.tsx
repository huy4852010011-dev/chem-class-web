"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface GlbMascotProps {
  src: string;
  lookX: number;
  lookY: number;
  leanDir: -1 | 0 | 1;
  cheerTick: number;
  onClick?: () => void;
  sizeClassName?: string;
}

export function GlbMascot({
  src,
  lookX,
  lookY,
  leanDir,
  cheerTick,
  onClick,
  sizeClassName = "w-36 h-36 sm:w-44 sm:h-44",
}: GlbMascotProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const lookRef = useRef({ x: lookX, y: lookY });
  const leanRef = useRef<-1 | 0 | 1>(leanDir);
  const cheerRef = useRef({ tick: cheerTick, time: 0 });

  useEffect(() => {
    lookRef.current = { x: lookX, y: lookY };
  }, [lookX, lookY]);

  useEffect(() => {
    leanRef.current = leanDir;
  }, [leanDir]);

  useEffect(() => {
    if (cheerTick > cheerRef.current.tick) {
      cheerRef.current = { tick: cheerTick, time: 1.0 };
    }
  }, [cheerTick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 176;
    const height = container.clientHeight || 176;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 3.6);
    camera.lookAt(0, 0, 0);

    // Bright soft studio pastel lighting so TRELLIS GLB textures pop cleanly
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8e4ff, 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff8eb, 1.6);
    key.position.set(3, 5, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd9c6ff, 0.9);
    rim.position.set(-4, 3, -3);
    scene.add(rim);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const loader = new GLTFLoader();
    let disposed = false;

    loader.load(
      src,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Normalize scale & center model cleanly
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 1.65 / maxDim;
        model.scale.setScalar(scale);
        model.position.sub(center.multiplyScalar(scale));

        // Ensure textures render bright & crisp
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat && "metalness" in mat) {
              mat.metalness = Math.min(mat.metalness ?? 0, 0.25);
              mat.roughness = Math.max(mat.roughness ?? 0.5, 0.35);
            }
          }
        });

        pivot.add(model);
      },
      undefined,
      () => {
        // Ignore load errors silently
      }
    );

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 176;
      const h = container.clientHeight || 176;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let t = 0;
    let last = performance.now();
    let visible = true;
    const onVis = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!visible) {
        last = now;
        return;
      }

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      if (cheerRef.current.time > 0) {
        cheerRef.current.time = Math.max(0, cheerRef.current.time - dt * 1.2);
      }
      const cheer = cheerRef.current.time;
      const jump = Math.sin(cheer * Math.PI);

      const lx = lookRef.current.x;
      const ly = lookRef.current.y;
      const lDir = leanRef.current;

      // Smooth 3D rotation toward cursor + directional left/right lean + joyful jump
      const targetRotY = lx * 0.55 + lDir * 0.52 + (cheer > 0 && lDir === 0 ? cheer * Math.PI * 2 : 0);
      const targetRotX = ly * 0.28;
      const targetRotZ = -(lx * 0.08 + lDir * 0.22) + Math.sin(t * 2.2) * 0.05;
      const targetY = Math.sin(t * 2.4) * 0.08 + jump * 0.34;
      const targetX = lDir * 0.22;

      pivot.rotation.y += (targetRotY - pivot.rotation.y) * 0.14;
      pivot.rotation.x += (targetRotX - pivot.rotation.x) * 0.14;
      pivot.rotation.z += (targetRotZ - pivot.rotation.z) * 0.14;
      pivot.position.y += (targetY - pivot.position.y) * 0.18;
      pivot.position.x += (targetX - pivot.position.x) * 0.16;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
    };
  }, [src]);

  return (
    <div
      ref={mountRef}
      onClick={onClick}
      className={`${sizeClassName} cursor-pointer select-none`}
      title="Nhấn để cổ vũ nhân vật 3D!"
    />
  );
}
