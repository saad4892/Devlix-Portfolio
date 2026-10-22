"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULT_STATS = [
  { value: 50, suffix: "+", label: "Companies Served" },
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 80, suffix: "+", label: "Happy Clients" },
  { value: 8, suffix: "+", label: "Years Experience" },
];

export default function Stats({ content }) {
  const STATS = content?.items?.length ? content.items : DEFAULT_STATS;
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    let framed = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !framed) {
          framed = true;
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-shell bg-bg-main"
      aria-label="Company statistics"
    >
      <div
        className="stats-panel mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-12"
        data-reveal="scale"
      >
        <div
          className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-6"
          data-reveal-stagger="up"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="text-4xl font-medium tracking-tight text-white sm:text-5xl">
                <CountUp to={stat.value} active={inView} />
                <span>{stat.suffix}</span>
              </p>
              <p className="mt-2 text-sm font-normal text-white/80 sm:text-[15px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CountUp({ to, active }) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setValue(to);
      return;
    }

    setValue(0);
    const duration = 1600;
    const start = performance.now();
    let frame = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, to]);

  return <span>{value}</span>;
}
