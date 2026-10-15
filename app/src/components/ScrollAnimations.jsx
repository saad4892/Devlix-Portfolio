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

export default function ScrollAnimations() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    prepareStaggerParents();

    const targets = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");

    if (reduceMotion) {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        el.classList.add("is-revealed");
      });
      return;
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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    // Prefer observing stagger parents (one trigger → cascade children)
    document.querySelectorAll("[data-reveal-stagger]").forEach((parent) => {
      observer.observe(parent);
    });

    // Standalone reveals (headers, etc.) not inside a stagger group
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.parentElement?.hasAttribute("data-reveal-stagger")) return;
      observer.observe(el);
    });

    const mutation = new MutationObserver(() => {
      prepareStaggerParents();
      document.querySelectorAll("[data-reveal-stagger]").forEach((parent) => {
        if (![...parent.children].every((c) => c.classList.contains("is-revealed"))) {
          observer.observe(parent);
        }
      });
      document.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((el) => {
        if (el.parentElement?.hasAttribute("data-reveal-stagger")) return;
        observer.observe(el);
      });
    });

    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return null;
}
