"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const DEFAULT_FEATURES = [
  "Custom Software & Web Apps",
  "Clean, Scalable Code",
  "On-Time Project Delivery",
  "Dedicated Tech Support",
];

export default function About({ content, statsItems = [] }) {
  const data = content || {};
  const FEATURES = data.features?.length ? data.features : DEFAULT_FEATURES;
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const projectStat =
    statsItems.find((s) =>
      /project/i.test(String(s.label || ""))
    ) || statsItems[0];
  const overlayValue = projectStat
    ? `${projectStat.value ?? ""}${projectStat.suffix || ""}`
    : data.overlayStat || "50+";
  const overlayLabel =
    projectStat?.label || data.overlayLabel || "Projects Completed";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const showFirstFrame = () => {
      try {
        video.currentTime = 0.15;
      } catch {
        /* ignore */
      }
    };

    video.addEventListener("loadeddata", showFirstFrame);
    if (video.readyState >= 2) showFirstFrame();
    return () => video.removeEventListener("loadeddata", showFirstFrame);
  }, [data.video]);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    video.muted = false;
    try {
      await video.play();
    } catch {
      /* user can tap controls */
    }
  };

  return (
    <section id="about" className="section-shell bg-bg-main">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left media */}
        <div
          className="about-media relative mx-auto w-full max-w-lg py-3 sm:py-4 lg:max-w-none"
          data-reveal="left"
        >
          {/* Soft brand wash behind collage */}
          <div
            className="pointer-events-none absolute -inset-x-4 -inset-y-6 rounded-[2rem] bg-gradient-to-br from-bg-cyan/80 via-bg-light to-transparent sm:-inset-x-6 sm:-inset-y-8"
            aria-hidden="true"
          />

          <div className="relative pt-14 pl-9 pb-1 sm:pt-16 sm:pl-16 sm:pb-0">
            {/* Main video — larger frame */}
            <div className="about-video relative aspect-[5/4] w-full overflow-hidden rounded-[1.75rem] bg-secondary sm:aspect-[4/3]">
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                src={data.video || "/hero-video-lg.mp4"}
                playsInline
                preload="auto"
                muted={!playing}
                controls={playing}
                onEnded={() => setPlaying(false)}
              />

              {/* Dim overlay so play reads clearly */}
              {!playing ? (
                <div
                  className="pointer-events-none absolute inset-0 bg-secondary/25"
                  aria-hidden="true"
                />
              ) : null}

              {!playing ? (
                <button
                  type="button"
                  onClick={handlePlay}
                  className="about-play-btn absolute top-1/2 left-[58%] z-40 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-primary text-white sm:h-20 sm:w-20"
                  aria-label="Play about video"
                >
                  <svg
                    className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                    viewBox="0 0 384 512"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 42.5s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                  </svg>
                </button>
              ) : null}
            </div>

            {/* Overlay card — smaller on mobile only */}
            <div className="absolute top-0 left-0 z-30 w-[30%] max-w-[108px] sm:w-[40%] sm:max-w-[200px]">
              <div className="relative aspect-square overflow-hidden rounded-[1rem] ring-4 ring-bg-main sm:aspect-[4/5] sm:rounded-[1.35rem]">
                <Image
                  src={data.overlayImage || "/images/team-members.webp"}
                  alt="Devlix team members"
                  fill
                  className="object-cover object-[center_30%]"
                  sizes="(max-width: 640px) 108px, 200px"
                  priority
                />

                <div className="absolute inset-0 flex items-center justify-center bg-secondary/10 p-1.5 sm:p-2.5">
                  <div className="flex min-h-[64px] w-[90%] max-w-[88px] flex-col items-center justify-center rounded-xl bg-primary px-1.5 py-1.5 text-center sm:min-h-[88px] sm:max-w-[110px] sm:rounded-2xl sm:px-2.5 sm:py-2.5">
                    <p className="text-lg font-medium leading-none tracking-tight text-white sm:text-3xl">
                      {overlayValue}
                    </p>
                    <p className="mt-1 text-[8px] font-normal leading-snug text-white/95 sm:mt-1.5 sm:text-[11px]">
                      {overlayLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right content */}
        <div className="lg:pl-2" data-reveal="right">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {data.eyebrow || "About Us"}
          </p>

          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {data.title || "Software That Ships."}
            <span className="mt-1 block text-primary">
              {data.titleAccent || "Results That Scale."}
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {data.description ||
              "Devlix is a software house of engineers, designers, and growth specialists. We build websites, custom software, and SEO systems that help businesses launch faster and grow with confidence."}
          </p>

          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3.5">
            {FEATURES.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[15px] text-secondary">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            href={data.ctaHref || "#contact"}
            className="btn-scale-fill btn-scale-fill--primary mt-9 inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
          >
            {data.ctaLabel || "Learn More About Us"}
          </Link>
        </div>
      </div>
    </section>
  );
}
