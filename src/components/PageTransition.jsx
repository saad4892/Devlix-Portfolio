"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { parseAppHref, scrollToHash } from "@/lib/hashNav";

const CLOSE_MS = 280; // curtains slam shut
const HOLD_MS = 180; // brief closed beat
const OPEN_MS = 420; // curtains open
const MAX_CLOSED_MS = 900; // never block longer than ~1s total feel

/**
 * Instant cinema on click; opens as soon as the route is ready (capped ~1s).
 */
export default function PageTransition({
  logoUrl = "/images/devlix-logo-white.png",
}) {
  const pathname = usePathname();
  const isAdmin = Boolean(pathname?.startsWith("/admin"));
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState("idle");
  const prevPath = useRef(null);
  const timers = useRef([]);
  const pendingNav = useRef(false);
  const skipNextPathLoader = useRef(false);
  const clickAt = useRef(0);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const finishOpen = (holdMs = HOLD_MS) => {
    clearTimers();
    setPhase("closed");
    const t1 = setTimeout(() => setPhase("opening"), holdMs);
    const t2 = setTimeout(() => setPhase("idle"), holdMs + OPEN_MS);
    timers.current = [t1, t2];
  };

  useEffect(() => {
    setMounted(true);
    prevPath.current = pathname;
  }, []);

  useEffect(() => {
    if (!mounted || isAdmin) return undefined;

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = event.target?.closest?.("a[href]");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      const parsed = parseAppHref(href, window.location.origin);
      if (!parsed) return;
      if (parsed.origin !== window.location.origin) return;
      if (parsed.pathname.startsWith("/admin")) return;

      if (parsed.hash) {
        const samePath = parsed.pathname === window.location.pathname;
        if (samePath) {
          event.preventDefault();
          scrollToHash(parsed.hash);
          return;
        }
        skipNextPathLoader.current = true;
        pendingNav.current = false;
        return;
      }

      if (parsed.pathname === window.location.pathname) return;

      // Instant overlay — no rAF delay
      pendingNav.current = true;
      skipNextPathLoader.current = false;
      clickAt.current = performance.now();
      clearTimers();
      setPhase("closing");
      const toClosed = setTimeout(() => setPhase("closed"), CLOSE_MS);

      // Hard cap so loader never feels stuck
      const failSafe = setTimeout(() => {
        if (pendingNav.current) {
          pendingNav.current = false;
          finishOpen(0);
        }
      }, MAX_CLOSED_MS);
      timers.current = [toClosed, failSafe];
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [mounted, isAdmin]);

  useEffect(() => {
    if (!mounted || isAdmin) {
      if (isAdmin) setPhase("idle");
      return undefined;
    }

    if (prevPath.current === null) {
      prevPath.current = pathname;
      return undefined;
    }
    if (prevPath.current === pathname) return undefined;

    prevPath.current = pathname;
    pendingNav.current = false;

    if (skipNextPathLoader.current) {
      skipNextPathLoader.current = false;
      clearTimers();
      setPhase("idle");
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      if (hash) {
        requestAnimationFrame(() => {
          setTimeout(() => scrollToHash(hash, { behavior: "smooth" }), 40);
        });
      }
      return clearTimers;
    }

    const elapsed = clickAt.current
      ? performance.now() - clickAt.current
      : HOLD_MS;
    const hold = Math.max(0, Math.min(HOLD_MS, HOLD_MS - elapsed + CLOSE_MS));
    finishOpen(hold);
    return clearTimers;
  }, [pathname, isAdmin, mounted]);

  if (!mounted || isAdmin || phase === "idle") return null;

  const busy = phase === "closing" || phase === "closed";

  return createPortal(
    <div
      className={`dx-cinema dx-cinema--${phase}`}
      aria-hidden={!busy && phase !== "opening"}
      aria-busy={busy}
    >
      <div className="dx-cinema__left" />
      <div className="dx-cinema__right" />

      <div className="dx-cinema__center">
        <div className="dx-cinema__loader">
          <div className="dx-cinema__logo-wrap">
            <span className="dx-cinema__ring" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl || "/images/devlix-logo-white.png"}
              alt="Devlix"
              width={120}
              height={34}
              className="dx-cinema__logo"
              decoding="async"
            />
          </div>
          <p className="dx-cinema__label">LOADING...</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
