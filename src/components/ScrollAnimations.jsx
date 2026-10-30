"use client";

import { useEffect } from "react";

function prepareStaggerParents() {
  document.querySelectorAll("[data-reveal-stagger]").forEach((parent) => {
    const type = parent.getAttribute("data-reveal-stagger") || "up";
    [...parent.children].forEach((child, index) => {
      if (!child.hasAttribute("data-reveal")) {
        child.setAttribute("data-reveal", type);
      }
      if (!child.style.getPropertyValue("--reveal-delay")) {
        child.style.setProperty("--reveal-delay", `${index * 100}ms`);
      }
    });
  });
}

function runReveal() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  prepareStaggerParents();
  const targets = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");

  if (reduceMotion) {
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add("is-revealed");
    });
    return () => {};
  }

  const reveal = (el) => {
    if (el.hasAttribute("data-reveal-stagger")) {
      [...el.children].forEach((child) => {
        if (child.hasAttribute("data-reveal")) {
          child.classList.add("is-revealed");
        }
      });
      return;
    }
    el.classList.add("is-revealed");
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach(reveal);
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/** Defer scroll observers until after first paint (cuts TBT). */
export default function ScrollAnimations() {
  useEffect(() => {
    let cleanup = () => {};
    let idleId;
    let timeoutId;

    const start = () => {
      cleanup = runReveal() || (() => {});
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 2000 });
    } else {
      timeoutId = setTimeout(start, 800);
    }

    return () => {
      if (idleId != null) window.cancelIdleCallback(idleId);
      if (timeoutId != null) clearTimeout(timeoutId);
      cleanup();
    };
  }, []);

  return null;
}
