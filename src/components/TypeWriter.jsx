"use client";

import { useEffect, useState } from "react";

/**
 * Starts with full text (good for LCP), then optionally re-plays type effect
 * only when motion is allowed and preferInstant is false.
 */
export default function TypeWriter({
  text,
  as: Tag = "h1",
  className = "",
  speed = 28,
  startDelay = 350,
  cursor = true,
  /** Keep full text immediately — use for home hero LCP */
  preferInstant = false,
}) {
  const [shown, setShown] = useState(text);
  const [done, setDone] = useState(true);

  useEffect(() => {
    setShown(text);
    setDone(true);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (preferInstant || reduceMotion || !text) return undefined;

    // Soft replay after paint so LCP already has content
    let index = 0;
    let intervalId;
    const timeoutId = setTimeout(() => {
      setDone(false);
      setShown("");
      intervalId = setInterval(() => {
        index += 1;
        setShown(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, Math.max(0, startDelay));

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay, preferInstant]);

  return (
    <Tag className={className}>
      {shown}
      {cursor && !done ? (
        <span className="typewriter-cursor" aria-hidden="true">
          |
        </span>
      ) : null}
    </Tag>
  );
}
