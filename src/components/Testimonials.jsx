"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Devlix rebuilt our website and backend with clean architecture. Load times dropped and our team finally has a platform we can scale.",
    name: "Ayesha Khan",
    role: "Product Manager",
    image: "/images/men-1.webp",
  },
  {
    quote:
      "From discovery to launch, the process was clear. Their frontend and SEO work helped us convert more visitors without redesigning every month.",
    name: "Hassan Ali",
    role: "Founder, Retail Brand",
    image: "/images/men-2.webp",
  },
  {
    quote:
      "Professional, reliable, and fast. The WordPress and custom software delivery matched our timeline and still looks sharp months later.",
    name: "Sara Malik",
    role: "Marketing Lead",
    image: "/images/men-3.webp",
  },
  {
    quote:
      "They treated our product like partners, not vendors. Communication was excellent and the UI/UX quality exceeded expectations.",
    name: "Omar Raza",
    role: "CTO, SaaS Startup",
    image: "/images/men-2.webp",
  },
  {
    quote:
      "Our e-commerce store went live smoothly. Checkout flow is faster, and support after launch has been consistently helpful.",
    name: "Nadia Sheikh",
    role: "Operations Head",
    image: "/images/men-1.webp",
  },
];

export default function Testimonials({ reviews }) {
  const TESTIMONIALS_DATA = reviews?.length ? reviews : TESTIMONIALS;
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS_DATA.length;

  const goTo = useCallback(
    (index) => {
      setActive(((index % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(id);
  }, [total]);

  const prevIndex = (active - 1 + total) % total;
  const nextIndex = (active + 1) % total;

  const slots = [
    { index: prevIndex, position: "left" },
    { index: active, position: "center" },
    { index: nextIndex, position: "right" },
  ];

  const list = TESTIMONIALS_DATA;

  return (
    <section
      id="testimonials"
      className="testimonials-section section-shell overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.5rem]"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div
          className="testimonials-arc pointer-events-none absolute top-8 left-1/2 h-[220px] w-[120%] max-w-5xl -translate-x-1/2"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center" data-reveal="up">
          <span className="inline-flex rounded-full border border-primary/35 bg-primary/15 px-4 py-1.5 text-xs font-medium tracking-wide text-primary">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            Real Stories from Clients Who Grew With Devlix
          </h2>
        </div>

        <div
          className="relative z-10 mx-auto mt-12 h-[320px] w-full max-w-5xl sm:h-[300px]"
          data-reveal="up"
        >
          {slots.map(({ index, position }) => {
            const item = list[index];
            const isCenter = position === "center";

            return (
              <article
                key={position}
                className={`testimonials-card testimonials-card--${position} absolute top-1/2 left-1/2 w-[min(92%,340px)] rounded-2xl border p-5 sm:w-[350px] sm:p-6 ${
                  isCenter
                    ? "z-30 border-primary/45 bg-[#2a3a42]"
                    : "z-10 cursor-pointer border-white/10 bg-[#24343c]/85"
                }`}
                onClick={() => {
                  if (position === "left") goTo(prevIndex);
                  if (position === "right") goTo(nextIndex);
                }}
              >
                <div key={index} className="testimonials-card-content">
                <QuoteIcon />
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                  {item.quote}
                </p>

                <div className="mt-4 flex items-center gap-0.5 text-amber" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="relative h-10 w-10 overflow-hidden rounded-full border border-primary/40">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="text-xs text-white/60">{item.role}</p>
                  </div>
                </div>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="relative z-10 mt-6 flex items-center justify-center gap-2.5"
          data-reveal="fade"
        >
          {list.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to testimonial ${index + 1}`}
              onClick={() => goTo(index)}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                index === active
                  ? "w-7 bg-primary"
                  : "w-2.5 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteIcon() {
  return (
    <svg
      width="28"
      height="22"
      viewBox="0 0 28 22"
      fill="none"
      aria-hidden="true"
      className="text-primary/80"
    >
      <path
        d="M0 22V12.8C0 5.7 3.9 1.5 11.6 0l1.1 2.5C8.2 3.9 6.2 6.5 6 11.2H11V22H0zm16 0V12.8C16 5.7 19.9 1.5 27.6 0L28.7 2.5C24.2 3.9 22.2 6.5 22 11.2H27V22H16z"
        fill="currentColor"
      />
    </svg>
  );
}

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.4 6.5L12 16.9 6 20.3l1.4-6.5L2.5 9.3l6.6-.7L12 2.5z" />
    </svg>
  );
}
