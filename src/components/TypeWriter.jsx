"use client";

import { useEffect, useState } from "react";

export default function TypeWriter({
  text,
  as: Tag = "h1",
  className = "",
  speed = 28,
  startDelay = 350,
  cursor = true,
}) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setShown(text);
      setDone(true);
      return;
    }

    let index = 0;
    let intervalId;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setShown(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
      {cursor && !done ? (
        <span className="typewriter-cursor" aria-hidden="true">
          |
        </span>
      ) : null}
    </Tag>
  );
}
