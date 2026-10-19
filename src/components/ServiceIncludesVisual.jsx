"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Compact tech atom — orb + rings for What's Included stage */
export default function ServiceIncludesVisual() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0, 4.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);

    const primary = new THREE.Color("#36b2cc");
    const mint = new THREE.Color("#52d6b5");

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 1.05);
    key.position.set(2, 3, 4);
    scene.add(key);
    const p1 = new THREE.PointLight(0x36b2cc, 2.1, 14);
    p1.position.set(2, 1, 2);
    scene.add(p1);
    const p2 = new THREE.PointLight(0x52d6b5, 1.2, 12);
    p2.position.set(-2, -1, 2);
    scene.add(p2);

    const atom = new THREE.Group();
    scene.add(atom);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 48, 48),
      new THREE.MeshStandardMaterial({
        color: primary,
        emissive: primary,
        emissiveIntensity: 0.45,
        metalness: 0.35,
        roughness: 0.2,
      })
    );
    atom.add(core);

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 32, 32),
      new THREE.MeshBasicMaterial({
        color: primary,
        transparent: true,
        opacity: 0.16,
      })
    );
    atom.add(glow);

    const rings = [0, 1, 2].map((i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.05 + i * 0.08, 0.022, 16, 120),
        new THREE.MeshStandardMaterial({
          color: i === 1 ? mint : primary,
          metalness: 0.5,
          roughness: 0.25,
          transparent: true,
          opacity: 0.85,
        })
      );
      ring.rotation.x = Math.PI / 2.2 + i * 0.35;
      ring.rotation.y = i * 0.55;
      atom.add(ring);
      return ring;
    });

    const electrons = rings.map((ring, i) => {
      const e = new THREE.Mesh(
        new THREE.SphereGeometry(0.07, 16, 16),
        new THREE.MeshStandardMaterial({
          color: i === 1 ? mint : primary,
          emissive: i === 1 ? mint : primary,
          emissiveIntensity: 0.8,
        })
      );
      atom.add(e);
      return { mesh: e, ring, speed: 0.9 + i * 0.35, phase: i * 1.8 };
    });

    let frame = 0;
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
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
        atom.rotation.y = t * 0.22;
        core.rotation.y = t * 0.4;
        glow.scale.setScalar(1 + Math.sin(t * 1.8) * 0.04);
        rings.forEach((ring, i) => {
          ring.rotation.z = t * (0.35 + i * 0.12) * (i % 2 ? -1 : 1);
        });
        electrons.forEach(({ mesh, ring, speed, phase }) => {
          const a = t * speed + phase;
          const r = ring.geometry.parameters.radius;
          mesh.position.set(Math.cos(a) * r, Math.sin(a) * 0.15, Math.sin(a) * r);
        });
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      atom.traverse((obj) => {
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

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
