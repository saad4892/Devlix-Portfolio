"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Soft glass/IT accents — kept at edges so center copy stays clear */
export default function ServicesHeroVisual() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.15);
    key.position.set(2, 5, 6);
    scene.add(key);
    const cyan = new THREE.PointLight(0x36b2cc, 1.6, 28);
    cyan.position.set(4, 1, 2);
    scene.add(cyan);
    const mint = new THREE.PointLight(0x52d6b5, 1.2, 24);
    mint.position.set(-4, -1, 2);
    scene.add(mint);

    const glass = (hex, opacity = 0.72) =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(hex),
        metalness: 0.25,
        roughness: 0.15,
        transmission: 0.45,
        thickness: 0.7,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity,
        iridescence: 0.6,
        iridescenceIOR: 1.2,
        iridescenceThicknessRange: [80, 320],
      });

    const group = new THREE.Group();
    scene.add(group);

    // Right: glass ring (network / connectivity)
    const ringR = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.12, 40, 100),
      glass("#36b2cc", 0.78)
    );
    ringR.position.set(4.35, 1.15, -2.2);
    ringR.rotation.set(0.85, -0.3, 0.1);
    group.add(ringR);

    // Left: smaller ring
    const ringL = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.08, 32, 80),
      glass("#52d6b5", 0.7)
    );
    ringL.position.set(-4.2, -1.1, -2);
    ringL.rotation.set(-0.5, 0.4, 0.2);
    group.add(ringL);

    // Right bottom: icosahedron (data / crystal)
    const crystal = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 0),
      glass("#4776e6", 0.75)
    );
    crystal.position.set(4.1, -1.45, -1.8);
    group.add(crystal);

    // Left top: thin torus knot (code / complexity) — small
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.38, 0.09, 100, 16, 2, 3),
      glass("#36b2cc", 0.68)
    );
    knot.position.set(-4.0, 1.55, -2.3);
    group.add(knot);

    // Soft node orbs
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#36b2cc"),
      emissive: new THREE.Color("#36b2cc"),
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.45,
      roughness: 0.25,
    });
    const nodes = [
      [3.2, 2.2, -3],
      [-3.4, 0.2, -2.8],
      [3.8, 0.15, -3.2],
    ].map(([x, y, z]) => {
      const n = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), nodeMat.clone());
      n.position.set(x, y, z);
      group.add(n);
      return n;
    });

    // Subtle connection lines between nodes (IT network feel)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x36b2cc,
      transparent: true,
      opacity: 0.22,
    });
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(3.2, 2.2, -3),
      new THREE.Vector3(3.8, 0.15, -3.2),
      new THREE.Vector3(4.35, 1.15, -2.2),
    ]);
    group.add(new THREE.Line(lineGeo, lineMat));

    let frame = 0;
    const resize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!reduceMotion) {
        ringR.rotation.y = -0.3 + t * 0.15;
        ringR.position.y = 1.15 + Math.sin(t * 0.5) * 0.1;

        ringL.rotation.x = -0.5 + t * 0.12;
        ringL.position.y = -1.1 + Math.cos(t * 0.45) * 0.08;

        crystal.rotation.y = t * 0.35;
        crystal.rotation.x = Math.sin(t * 0.4) * 0.15;
        crystal.position.y = -1.45 + Math.sin(t * 0.6 + 1) * 0.1;

        knot.rotation.x = t * 0.28;
        knot.rotation.y = t * 0.22;
        knot.position.y = 1.55 + Math.cos(t * 0.55) * 0.08;

        nodes.forEach((n, i) => {
          n.material.emissiveIntensity = 0.3 + Math.sin(t * 1.4 + i) * 0.15;
        });
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
