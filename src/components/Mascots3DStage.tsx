"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface Mascots3DStageProps {
  lookX: number; // -1..1
  lookY: number; // -1..1
  leanDir: -1 | 0 | 1;
  cheerTick: number;
  onMascotClick: (dir: -1 | 0 | 1, msg: string) => void;
}

export function Mascots3DStage({
  lookX,
  lookY,
  leanDir,
  cheerTick,
  onMascotClick,
}: Mascots3DStageProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const lookRef = useRef({ x: lookX, y: lookY });
  const leanRef = useRef<-1 | 0 | 1>(leanDir);
  const cheerRef = useRef({ tick: cheerTick, time: 0 });
  const onClickRef = useRef(onMascotClick);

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
    onClickRef.current = onMascotClick;
  }, [onMascotClick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 220;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.65, 8.8);
    camera.lookAt(0, 0.2, 0);

    // Studio Pastel 3-Point Lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xc9d9ff, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.55);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc2a8ff, 1.0);
    rimLight.position.set(-6, 4, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffd2e5, 0.75, 16);
    fillLight.position.set(0, -1.5, 4);
    scene.add(fillLight);

    // Shared materials
    const darkEyeMat = new THREE.MeshStandardMaterial({
      color: 0x1b234a,
      roughness: 0.15,
      metalness: 0.1,
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
    });
    const blushMat = new THREE.MeshStandardMaterial({
      color: 0xff8fab,
      roughness: 0.5,
      transparent: true,
      opacity: 0.78,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffcc4d,
      roughness: 0.25,
      metalness: 0.35,
    });

    const addEyesAndSmile = (
      parent: THREE.Group,
      y: number,
      z: number,
      spread = 0.28,
      scale = 1
    ) => {
      [-spread, spread].forEach((x) => {
        const eye = new THREE.Mesh(
          new THREE.SphereGeometry(0.11 * scale, 18, 18),
          darkEyeMat
        );
        eye.position.set(x, y, z);
        parent.add(eye);

        const shine = new THREE.Mesh(
          new THREE.SphereGeometry(0.038 * scale, 12, 12),
          whiteMat
        );
        shine.position.set(x + 0.035 * scale, y + 0.04 * scale, z + 0.09 * scale);
        parent.add(shine);

        const blush = new THREE.Mesh(
          new THREE.SphereGeometry(0.08 * scale, 12, 12),
          blushMat
        );
        blush.scale.set(1.3, 0.65, 0.4);
        blush.position.set(x * 1.45, y - 0.12 * scale, z - 0.02);
        parent.add(blush);
      });

      const smile = new THREE.Mesh(
        new THREE.TorusGeometry(0.11 * scale, 0.032 * scale, 10, 20, Math.PI),
        darkEyeMat
      );
      smile.rotation.z = Math.PI;
      smile.position.set(0, y - 0.1 * scale, z + 0.01);
      parent.add(smile);
    };

    const addShadowDisc = (x: number, radius = 0.75) => {
      const geo = new THREE.CircleGeometry(radius, 32);
      const mat = new THREE.MeshBasicMaterial({
        color: 0x3d458d,
        transparent: true,
        opacity: 0.16,
      });
      const disc = new THREE.Mesh(geo, mat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(x, -1.18, 0);
      scene.add(disc);
      return disc;
    };

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // =========================================================
    // 1. LEFT MASCOT: PURPLE ATOM SCHOLAR (Nguyên tử tím 3D)
    // =========================================================
    const atomGroup = new THREE.Group();
    atomGroup.position.set(-2.35, 0.05, 0);
    atomGroup.userData = { mascotId: "atom" };

    const atomBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x9b72f2,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
    });
    const atomBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.82, 32, 32),
      atomBodyMat
    );
    atomGroup.add(atomBody);

    // Spinning 3D Orbital Rings + Electrons
    const orbitSystem = new THREE.Group();
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xcab4ff,
      roughness: 0.25,
      metalness: 0.2,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.055, 16, 48), ringMat);
    ring1.rotation.set(0.55, 0.4, 0.45);
    orbitSystem.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.055, 16, 48), ringMat);
    ring2.rotation.set(-0.55, -0.4, -0.45);
    orbitSystem.add(ring2);

    const elecCyan = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0x4cc9f0, roughness: 0.2 })
    );
    elecCyan.position.set(1.18, 0, 0);
    ring1.add(elecCyan);

    const elecGold = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), goldMat);
    elecGold.position.set(-1.18, 0, 0);
    ring2.add(elecGold);
    atomGroup.add(orbitSystem);

    // Graduation Cap 3D
    const capGroup = new THREE.Group();
    capGroup.position.set(-0.12, 0.78, 0.08);
    capGroup.rotation.z = 0.22;
    const capMat = new THREE.MeshStandardMaterial({ color: 0x353b6e, roughness: 0.35 });
    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.24, 24), capMat);
    capGroup.add(capBase);
    const capBoard = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.92), capMat);
    capBoard.position.y = 0.14;
    capBoard.rotation.y = Math.PI / 4;
    capGroup.add(capBoard);
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.38, 10), goldMat);
    tassel.position.set(-0.42, -0.05, 0.2);
    tassel.rotation.z = 0.25;
    capGroup.add(tassel);
    atomGroup.add(capGroup);

    // Golden Glasses + Face
    [-0.3, 0.3].forEach((gx) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 12, 6), goldMat);
      frame.position.set(gx, 0.06, 0.77);
      atomGroup.add(frame);
    });
    const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), goldMat);
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.08, 0.78);
    atomGroup.add(bridge);
    addEyesAndSmile(atomGroup, 0.05, 0.77, 0.3, 0.95);

    // Arms & Feet
    const atomLeftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 8, 12), atomBodyMat);
    atomLeftArm.position.set(-0.92, -0.08, 0.1);
    atomLeftArm.rotation.z = 1.1;
    atomGroup.add(atomLeftArm);
    const atomRightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 8, 12), atomBodyMat);
    atomRightArm.position.set(0.92, -0.08, 0.1);
    atomRightArm.rotation.z = -1.1;
    atomGroup.add(atomRightArm);
    [-0.28, 0.28].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.28, 8, 12), atomBodyMat);
      leg.position.set(lx, -0.92, 0);
      atomGroup.add(leg);
    });
    stageGroup.add(atomGroup);
    const shadowAtom = addShadowDisc(-2.35, 0.8);

    // =========================================================
    // 2. CENTER MASCOT: BLUE ERLENMEYER FLASK (Bình tam giác xanh 3D)
    // =========================================================
    const flaskGroup = new THREE.Group();
    flaskGroup.position.set(0, -0.05, 0.25);
    flaskGroup.userData = { mascotId: "flask" };

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8f6ff,
      roughness: 0.1,
      metalness: 0.05,
      transmission: 0.55,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
    });
    const blueLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x3eb8ff,
      emissive: 0x1a75d2,
      emissiveIntensity: 0.22,
      roughness: 0.18,
      clearcoat: 0.8,
    });

    const flaskOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.96, 1.38, 32),
      glassMat
    );
    flaskGroup.add(flaskOuter);

    const flaskLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.88, 0.82, 32),
      blueLiquidMat
    );
    flaskLiquid.position.y = -0.24;
    flaskGroup.add(flaskLiquid);

    const flaskNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.32, 0.48, 24),
      glassMat
    );
    flaskNeck.position.y = 0.88;
    flaskGroup.add(flaskNeck);

    const flaskRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.33, 0.065, 14, 32),
      glassMat
    );
    flaskRim.rotation.x = Math.PI / 2;
    flaskRim.position.y = 1.12;
    flaskGroup.add(flaskRim);

    addEyesAndSmile(flaskGroup, -0.14, 0.74, 0.27, 1.05);

    // Cute Coral-Orange 3D Bowtie
    const bowMat = new THREE.MeshStandardMaterial({ color: 0xff7b47, roughness: 0.3 });
    const bowL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.28, 12), bowMat);
    bowL.rotation.z = -Math.PI / 2;
    bowL.position.set(-0.14, -0.48, 0.84);
    flaskGroup.add(bowL);
    const bowR = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.28, 12), bowMat);
    bowR.rotation.z = Math.PI / 2;
    bowR.position.set(0.14, -0.48, 0.84);
    flaskGroup.add(bowR);
    const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), bowMat);
    bowCenter.position.set(0, -0.48, 0.86);
    flaskGroup.add(bowCenter);

    // Arms + 3D Test Tube
    const blueLimbMat = new THREE.MeshStandardMaterial({ color: 0x4ca8f5, roughness: 0.25 });
    const flaskLeftArm = new THREE.Group();
    flaskLeftArm.position.set(-0.78, -0.1, 0.1);
    const fArmMeshL = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.34, 8, 12), blueLimbMat);
    fArmMeshL.rotation.z = 1.15;
    flaskLeftArm.add(fArmMeshL);
    // Test tube in left hand
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.65, 16), glassMat);
    tube.position.set(-0.28, 0.22, 0.06);
    tube.rotation.z = 0.22;
    flaskLeftArm.add(tube);
    const tubeLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.36, 16), blueLiquidMat);
    tubeLiq.position.set(-0.25, 0.1, 0.06);
    tubeLiq.rotation.z = 0.22;
    flaskLeftArm.add(tubeLiq);
    flaskGroup.add(flaskLeftArm);

    const flaskRightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.36, 8, 12), blueLimbMat);
    flaskRightArm.position.set(0.84, 0.02, 0.1);
    flaskRightArm.rotation.z = -0.85;
    flaskGroup.add(flaskRightArm);

    [-0.32, 0.32].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.28, 8, 12), blueLimbMat);
      leg.position.set(lx, -0.88, 0);
      flaskGroup.add(leg);
    });
    stageGroup.add(flaskGroup);
    const shadowFlask = addShadowDisc(0, 0.92);

    // =========================================================
    // 3. RIGHT MASCOT: GOLDEN BEAKER SCIENTIST (Cốc vàng áo blouse 3D)
    // =========================================================
    const beakerGroup = new THREE.Group();
    beakerGroup.position.set(2.35, -0.02, 0);
    beakerGroup.userData = { mascotId: "beaker" };

    const amberMat = new THREE.MeshPhysicalMaterial({
      color: 0xffb733,
      emissive: 0xe07a10,
      emissiveIntensity: 0.18,
      roughness: 0.2,
      clearcoat: 0.8,
    });
    const beakerOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.68, 1.48, 32),
      glassMat
    );
    beakerGroup.add(beakerOuter);

    const beakerLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.63, 1.05, 32),
      amberMat
    );
    beakerLiquid.position.y = -0.18;
    beakerGroup.add(beakerLiquid);

    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.055, 12, 32),
      glassMat
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.y = 0.74;
    beakerGroup.add(beakerRim);

    // White 3D Lab Coat Collar & Wrap
    const coatMat = new THREE.MeshStandardMaterial({ color: 0xf8f9ff, roughness: 0.45 });
    const coatBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.74, 0.78, 0.68, 32, 1, false, Math.PI * 0.25, Math.PI * 1.5),
      coatMat
    );
    coatBody.position.y = -0.4;
    beakerGroup.add(coatBody);

    // Round Brown 3D Glasses
    const brownFrameMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.35 });
    [-0.28, 0.28].forEach((gx) => {
      const gRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.042, 12, 28), brownFrameMat);
      gRing.position.set(gx, 0.14, 0.71);
      beakerGroup.add(gRing);
    });
    addEyesAndSmile(beakerGroup, 0.12, 0.69, 0.28, 0.95);

    // Arms + 3D Yellow Pencil
    const beakerLeftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.34, 8, 12), coatMat);
    beakerLeftArm.position.set(-0.82, -0.15, 0.1);
    beakerLeftArm.rotation.z = 0.9;
    beakerGroup.add(beakerLeftArm);

    const beakerRightArm = new THREE.Group();
    beakerRightArm.position.set(0.82, -0.15, 0.12);
    const bArmR = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.34, 8, 12), coatMat);
    bArmR.rotation.z = -0.85;
    beakerRightArm.add(bArmR);
    // 3D Pencil
    const pencil = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 6), goldMat);
    pencil.position.set(0.26, 0.25, 0.08);
    pencil.rotation.z = -0.25;
    beakerRightArm.add(pencil);
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.18, 6),
      new THREE.MeshStandardMaterial({ color: 0x2b2d42 })
    );
    tip.position.set(0.36, 0.66, 0.08);
    tip.rotation.z = -0.25;
    beakerRightArm.add(tip);
    beakerGroup.add(beakerRightArm);

    [-0.28, 0.28].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.28, 8, 12), amberMat);
      leg.position.set(lx, -0.9, 0);
      beakerGroup.add(leg);
    });
    stageGroup.add(beakerGroup);
    const shadowBeaker = addShadowDisc(2.35, 0.8);

    // Raycaster for clicking individual 3D mascots
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      const hits = raycaster.intersectObjects(
        [atomGroup, flaskGroup, beakerGroup],
        true
      );
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && !obj.userData?.mascotId) {
          obj = obj.parent;
        }
        const id = obj?.userData?.mascotId;
        if (id === "atom") {
          onClickRef.current(-1, "Nguyên tử tím nghiêng trái 3D! ⚛️");
        } else if (id === "flask") {
          onClickRef.current(0, "Bình tam giác xoay 360°! 🧪");
        } else if (id === "beaker") {
          onClickRef.current(1, "Cốc vàng nghiêng phải 3D! ✏️");
        }
      } else {
        const dir: -1 | 0 | 1 = pointerNdc.x < -0.2 ? -1 : pointerNdc.x > 0.2 ? 1 : 0;
        onClickRef.current(
          dir,
          dir === -1
            ? "Cả nhóm nghiêng trái! ⬅️"
            : dir === 1
            ? "Cả nhóm nghiêng phải! ➡️"
            : "Cổ vũ lớp Hóa 10 điểm! 🎉"
        );
      }
    };

    renderer.domElement.addEventListener("click", handleCanvasClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 220;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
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
        cheerRef.current.time = Math.max(0, cheerRef.current.time - dt * 1.25);
      }
      const cheer = cheerRef.current.time;
      const jumpArc = Math.sin(cheer * Math.PI);

      const lx = lookRef.current.x;
      const ly = lookRef.current.y;
      const lDir = leanRef.current;

      // Whole 3-mascot 3D directional shift & lean (left when clicking/moving left!)
      const targetStageX = lx * 0.32 + lDir * 0.55;
      const targetStageRotY = lx * 0.28 + lDir * 0.42;
      const targetStageRotZ = -(lx * 0.06 + lDir * 0.14);

      stageGroup.position.x += (targetStageX - stageGroup.position.x) * 0.12;
      stageGroup.rotation.y += (targetStageRotY - stageGroup.rotation.y) * 0.12;
      stageGroup.rotation.z += (targetStageRotZ - stageGroup.rotation.z) * 0.12;

      // Spin atom orbital rings continuously in 3D
      orbitSystem.rotation.y = t * 1.25;
      orbitSystem.rotation.x = Math.sin(t * 0.8) * 0.35;

      // Individual living 3D idle + cheer bounce + mouse look
      const atomY = 0.12 + Math.sin(t * 2.4) * 0.14 + jumpArc * 0.65;
      atomGroup.position.y = atomY;
      atomGroup.rotation.y += (lx * 0.42 + lDir * 0.45 - atomGroup.rotation.y) * 0.14;
      atomGroup.rotation.x += (ly * 0.22 - atomGroup.rotation.x) * 0.12;
      atomGroup.rotation.z = Math.sin(t * 2.1) * 0.08 - lDir * 0.18;
      shadowAtom.scale.setScalar(1 - (atomY - 0.05) * 0.22);

      const flaskY = -0.05 + Math.abs(Math.sin(t * 2.8 + 0.6)) * 0.12 + jumpArc * 0.8;
      flaskGroup.position.y = flaskY;
      const flaskSpin = cheer > 0 && lDir === 0 ? cheer * Math.PI * 2 : 0;
      flaskGroup.rotation.y +=
        (lx * 0.45 + lDir * 0.4 + flaskSpin - flaskGroup.rotation.y) * 0.15;
      flaskGroup.rotation.x += (ly * 0.2 - flaskGroup.rotation.x) * 0.12;
      flaskGroup.rotation.z = Math.sin(t * 2.6 + 1) * 0.06 - lDir * 0.16;
      flaskRightArm.rotation.z = -0.85 + Math.sin(t * 5.2) * 0.24;
      shadowFlask.scale.setScalar(1 - (flaskY + 0.05) * 0.2);

      const beakerY = -0.02 + Math.sin(t * 2.5 + 1.4) * 0.1 + jumpArc * 0.62;
      beakerGroup.position.y = beakerY;
      beakerGroup.rotation.y += (lx * 0.42 + lDir * 0.45 - beakerGroup.rotation.y) * 0.14;
      beakerGroup.rotation.x += (ly * 0.22 - beakerGroup.rotation.x) * 0.12;
      beakerGroup.rotation.z = Math.cos(t * 2.3) * 0.07 - lDir * 0.18;
      beakerRightArm.rotation.z = Math.sin(t * 4.5) * 0.18;
      shadowBeaker.scale.setScalar(1 - (beakerY + 0.02) * 0.2);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("click", handleCanvasClick);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full max-w-[520px] h-[220px] sm:h-[250px] cursor-pointer"
      title="Nhấn vào từng bạn mascot 3D để tương tác!"
    />
  );
}
