"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PHASE = {
  IDLE: "idle",
  LABEL: "label",
  ATOM: "atom",
  GRAPH: "graph",
};

const BARS = [
  { h: 38, delay: 0 },
  { h: 55, delay: 70 },
  { h: 72, delay: 140 },
  { h: 95, delay: 210 },
  { h: 78, delay: 280 },
  { h: 60, delay: 350 },
  { h: 42, delay: 420 },
];

const LABEL_EXIT_MS = 480;
const ATOM_IN_MS = 1300;
const ATOM_HOLD_MS = 1000;
const ATOM_OUT_MS = 750;

export default function NewsletterVisual() {
  const rootRef = useRef(null);
  const mountRef = useRef(null);
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState(PHASE.IDLE);
  const [labelOn, setLabelOn] = useState(false);
  const [labelExit, setLabelExit] = useState(false);
  const [graphReady, setGraphReady] = useState(false);
  const [typed, setTyped] = useState("");
  const [showAtom, setShowAtom] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setActive(true);
      setPhase(PHASE.GRAPH);
      setGraphReady(true);
      setTyped("Describe your project");
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Timeline:
  // label in → exit starts → at ~90% exit → atom from center
  // atom scale-up+rotate → hold 1s → scale-down+rotate-back + graph together
  useEffect(() => {
    if (!active) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    let cancelled = false;
    const timers = [];
    const fullLabel = "Describe your project";

    const later = (fn, ms) => {
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    };

    const runCycle = () => {
      if (cancelled) return;
      timers.splice(0).forEach(clearTimeout);

      setGraphReady(false);
      setLabelExit(false);
      setShowAtom(false);
      setPhase(PHASE.LABEL);
      setLabelOn(false);
      setTyped("");

      // 1) Label enter + type
      later(() => {
        setLabelOn(true);
        let i = 0;
        const typeId = setInterval(() => {
          if (cancelled) {
            clearInterval(typeId);
            return;
          }
          i += 1;
          setTyped(fullLabel.slice(0, i));
          if (i >= fullLabel.length) clearInterval(typeId);
        }, 28);
        timers.push(typeId);
      }, 180);

      // Hold readable label, then start exit
      const labelHoldEnd = 180 + fullLabel.length * 28 + 700;

      later(() => {
        setLabelExit(true);
      }, labelHoldEnd);

      // 2) When label ~90% removed → start atom from center
      const atomStartAt = labelHoldEnd + LABEL_EXIT_MS * 0.9;

      later(() => {
        setShowAtom(true);
        setPhase(PHASE.ATOM);
      }, atomStartAt);

      later(() => {
        setLabelOn(false);
        setLabelExit(false);
      }, labelHoldEnd + LABEL_EXIT_MS);

      // 3) After atom intro + 1s hold → reverse out + graph together
      const atomOutAt = atomStartAt + ATOM_IN_MS + ATOM_HOLD_MS;

      later(() => {
        // Graph fades in while atom scales down
        setPhase(PHASE.GRAPH);
        setGraphReady(true);
      }, atomOutAt);

      // Hide atom canvas after exit finishes
      later(() => {
        setShowAtom(false);
      }, atomOutAt + ATOM_OUT_MS);

      // Loop
      later(runCycle, atomOutAt + ATOM_OUT_MS + 3200);
    };

    runCycle();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [active]);

  // Three.js: tiny → scale up + rotate → hold → rotate back + scale down
  useEffect(() => {
    if (!showAtom) return undefined;

    const mount = mountRef.current;
    if (!mount) return undefined;

    const width = mount.clientWidth || 420;
    const height = mount.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const primary = new THREE.Color("#36b2cc");
    const mint = new THREE.Color("#52d6b5");
    const atom = new THREE.Group();

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 48, 48),
      new THREE.MeshStandardMaterial({
        color: primary,
        emissive: primary,
        emissiveIntensity: 0.9,
        roughness: 0.22,
        metalness: 0.45,
      })
    );
    atom.add(core);

    const coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 32, 32),
      new THREE.MeshBasicMaterial({ color: primary, transparent: true, opacity: 0.2 })
    );
    atom.add(coreGlow);

    for (let i = 0; i < 5; i += 1) {
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(1.32 + i * 0.035, 0.026, 16, 128),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? primary : mint,
          emissive: i % 2 === 0 ? primary : mint,
          emissiveIntensity: 0.6,
          roughness: 0.3,
          metalness: 0.55,
          transparent: true,
          opacity: 0.92,
        })
      );
      torus.rotation.x = Math.PI / 2.2 + i * 0.07;
      torus.rotation.y = (i * Math.PI) / 5;
      torus.rotation.z = (i * Math.PI) / 3.1;
      atom.add(torus);
    }

    const electrons = [];
    for (let i = 0; i < 6; i += 1) {
      const e = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 16, 16),
        new THREE.MeshStandardMaterial({
          color: mint,
          emissive: mint,
          emissiveIntensity: 1.15,
        })
      );
      electrons.push({
        mesh: e,
        angle: (i / 6) * Math.PI * 2,
        speed: 1 + i * 0.07,
        radius: 1.4,
      });
      atom.add(e);
    }

    scene.add(atom);
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.PointLight(0x36b2cc, 2.4, 16);
    key.position.set(0.8, 1.2, 3);
    scene.add(key);
    const fill = new THREE.PointLight(0x52d6b5, 1.1, 12);
    fill.position.set(-1.2, -0.6, 2.2);
    scene.add(fill);

    // Start tiny in exact center
    const startScale = 0.04;
    const fullScale = 1.15;
    const startRotY = 0;
    const peakRotY = Math.PI * 1.65;
    const startRotX = 0.35;

    atom.scale.setScalar(startScale);
    atom.rotation.set(startRotX, startRotY, 0);
    atom.position.set(0, 0, 0);

    atom.traverse((o) => {
      if (o.material && "opacity" in o.material) {
        o.userData.baseOpacity = o.material.opacity ?? 1;
        o.material.transparent = true;
        o.material.opacity = 0;
      }
    });

    let frameId = 0;
    const t0 = performance.now();
    const inEnd = ATOM_IN_MS;
    const holdEnd = ATOM_IN_MS + ATOM_HOLD_MS;
    const outEnd = holdEnd + ATOM_OUT_MS;

    const easeOutCubic = (t) => 1 - (1 - t) ** 3;
    const easeInCubic = (t) => t * t * t;

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const setOpacity = (factor) => {
      atom.traverse((o) => {
        if (o.material && "opacity" in o.material) {
          o.material.opacity = (o.userData.baseOpacity ?? 1) * factor;
        }
      });
    };

    const tick = (now) => {
      frameId = requestAnimationFrame(tick);
      const elapsed = now - t0;

      if (elapsed < inEnd) {
        // Scale up from center + fade in + rotate forward
        const t = easeOutCubic(elapsed / inEnd);
        atom.scale.setScalar(startScale + (fullScale - startScale) * t);
        atom.rotation.y = startRotY + peakRotY * t;
        atom.rotation.x = startRotX * (1 - t * 0.45);
        setOpacity(t);
      } else if (elapsed < holdEnd) {
        // Hold 1s — gentle spin
        atom.scale.setScalar(fullScale);
        atom.rotation.y += 0.012;
        atom.rotation.z += 0.004;
        coreGlow.scale.setScalar(1 + Math.sin(now * 0.005) * 0.07);
        setOpacity(1);
      } else if (elapsed < outEnd) {
        // Scale down + rotate back + fade out (graph appears in sync via timeline)
        const t = easeInCubic((elapsed - holdEnd) / ATOM_OUT_MS);
        atom.scale.setScalar(fullScale * (1 - t) + startScale * t);
        atom.rotation.y = peakRotY * (1 - t) + startRotY * t;
        atom.rotation.x = startRotX * 0.55 * t;
        setOpacity(1 - t);
      } else {
        atom.scale.setScalar(startScale);
        setOpacity(0);
      }

      electrons.forEach((e) => {
        e.angle += 0.02 * e.speed;
        e.mesh.position.set(
          Math.cos(e.angle) * e.radius,
          Math.sin(e.angle * 0.65) * 0.32,
          Math.sin(e.angle) * e.radius * 0.32
        );
      });

      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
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
  }, [showAtom]);

  return (
    <div
      ref={rootRef}
      className="newsletter-visual relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl bg-[#1a272e] sm:min-h-[400px]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 52% at 50% 50%, rgba(54,178,204,0.34) 0%, transparent 68%)",
        }}
        aria-hidden="true"
      />

      {/* Label — exits ~90% then loader starts */}
      <div
        className={`absolute z-20 transition-all ease-out ${
          labelOn && phase === PHASE.LABEL && !labelExit
            ? "nl-label-enter translate-y-0 scale-100 opacity-100"
            : labelExit
              ? "nl-label-exit pointer-events-none -translate-y-4 scale-[0.82] opacity-0"
              : "pointer-events-none translate-y-4 scale-90 opacity-0"
        }`}
        style={{
          transitionDuration: labelExit ? `${LABEL_EXIT_MS}ms` : "500ms",
        }}
      >
        <span className="newsletter-label-pill inline-flex min-w-[210px] items-center justify-center gap-2 rounded-full border border-primary/90 bg-[#24343c]/92 px-5 py-2.5 text-sm font-medium tracking-wide text-white">
          <span className="nl-loader-dot" aria-hidden="true" />
          <span>
            {typed}
            <span className="nl-caret">|</span>
          </span>
        </span>
      </div>

      {/* Atom — exact center */}
      <div
        ref={mountRef}
        className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-200 ${
          showAtom ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Graph — appears as atom scales down */}
      <div
        className={`absolute inset-5 z-20 flex items-center justify-center transition-all duration-700 ease-out sm:inset-7 ${
          phase === PHASE.GRAPH
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-5 scale-95 opacity-0"
        }`}
      >
        <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#24343c]/95 p-5 shadow-[0_0_48px_rgba(54,178,204,0.3)] backdrop-blur-md sm:p-6">
          <p
            className={`text-xs font-medium tracking-wide text-white/50 transition-all duration-500 ${
              graphReady ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            Cost estimate
          </p>

          <div className="relative mt-4 h-36 w-full sm:h-40">
            <div className="absolute inset-x-2 bottom-8 flex h-24 items-end justify-between gap-1.5 px-2 sm:inset-x-4">
              {BARS.map((bar, i) => (
                <span
                  key={i}
                  className={`nl-bar flex-1 rounded-t-md ${
                    i === 3 ? "bg-primary shadow-[0_0_14px_rgba(54,178,204,0.55)]" : "bg-primary/35"
                  }`}
                  style={{
                    height: graphReady ? `${bar.h}%` : "0%",
                    transitionDelay: graphReady ? `${bar.delay}ms` : "0ms",
                  }}
                />
              ))}
            </div>

            <svg viewBox="0 0 320 140" className="relative z-10 h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="nl-curve" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
                  <stop offset="48%" stopColor="#36b2cc" />
                  <stop offset="58%" stopColor="#52d6b5" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              <path
                className={`nl-curve-draw ${graphReady ? "is-on" : ""}`}
                d="M10 120 C 60 118, 90 40, 160 28 C 230 40, 260 118, 310 120"
                fill="none"
                stroke="url(#nl-curve)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <span
              className={`nl-chip absolute top-1 left-[24%] rounded-full border border-primary/70 bg-[#1c2a31]/92 px-2.5 py-0.5 text-[11px] font-medium text-primary ${
                graphReady ? "is-on" : ""
              }`}
              style={{ transitionDelay: "380ms" }}
            >
              $30/hr
            </span>
            <span
              className={`nl-chip absolute top-1 right-[18%] rounded-full border border-mint/70 bg-[#1c2a31]/92 px-2.5 py-0.5 text-[11px] font-medium text-mint ${
                graphReady ? "is-on" : ""
              }`}
              style={{ transitionDelay: "500ms" }}
            >
              $50/hr
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] sm:text-xs">
            {["Affordable", "Typical", "Experts"].map((label, i) => (
              <div
                key={label}
                className={`nl-chip rounded-lg border px-2 py-2 ${
                  i === 1
                    ? "border-primary/45 bg-primary/15 font-medium text-primary shadow-[0_0_18px_rgba(54,178,204,0.28)]"
                    : "border-white/10 bg-white/5 text-white/55"
                } ${graphReady ? "is-on" : ""}`}
                style={{ transitionDelay: `${580 + i * 110}ms` }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
