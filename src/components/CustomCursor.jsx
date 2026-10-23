"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(0);

  useEffect(() => {
    if (isAdmin) return undefined;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    document.documentElement.classList.remove("has-custom-cursor");
    dot.classList.add("is-ready");
    ring.classList.add("is-ready");

    const isInteractive = (target) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          "a, button, [role='button'], .btn-scale-fill, .card-scale-fill, .portfolio-tab, .blog-card, .portfolio-card, .link-underline, summary"
        )
      );
    };

    const onMove = (event) => {
      mouse.current.x = event.clientX;
      mouse.current.y = event.clientY;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    };

    const onOver = (event) => {
      if (isInteractive(event.target)) {
        dot.classList.add("is-hover");
        ring.classList.add("is-hover");
      }
    };

    const onOut = (event) => {
      const next = event.relatedTarget;
      if (isInteractive(event.target) && !isInteractive(next)) {
        dot.classList.remove("is-hover");
        ring.classList.remove("is-hover");
      }
    };

    const onLeaveWindow = () => {
      dot.classList.remove("is-visible", "is-hover");
      ring.classList.remove("is-visible", "is-hover");
    };

    const animate = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.16;
      ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mouseleave", onLeaveWindow);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeaveWindow);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <div className="custom-cursor-root" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring">
        <span className="custom-cursor-ring-inner" />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
