"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import NewsletterVisual from "@/components/NewsletterVisual";

export default function Newsletter() {
  const [value, setValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section id="newsletter" className="section-shell bg-bg-main">
      <div
        className="newsletter-panel mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] lg:grid-cols-2"
        data-reveal="up"
      >
        <div className="relative flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.06) 10px, rgba(255,255,255,0.06) 11px)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10" data-reveal-stagger="up">
            <p
              className="text-xs font-medium tracking-[0.16em] text-primary uppercase"
              data-reveal="up"
              style={{ "--reveal-delay": "0ms" }}
            >
              Newsletter
            </p>
            <h2
              className="mt-3 max-w-md text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.45rem] lg:leading-tight"
              data-reveal="up"
              style={{ "--reveal-delay": "100ms" }}
            >
              Get insights into project pricing
            </h2>
            <p
              className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base"
              data-reveal="up"
              style={{ "--reveal-delay": "200ms" }}
            >
              Tell us what you need built — we&apos;ll share a clear estimate range
              and how Devlix can help you ship faster.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:bg-white sm:p-1.5 sm:shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
              data-reveal="up"
              style={{ "--reveal-delay": "320ms" }}
            >
              <label htmlFor="newsletter-need" className="sr-only">
                Describe what you need
              </label>
              <input
                id="newsletter-need"
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="To start, describe what you need done."
                className="w-full rounded-full border border-white/15 bg-white px-5 py-3.5 text-sm text-secondary outline-none placeholder:text-text-secondary/70 sm:border-0 sm:bg-transparent sm:py-2.5"
              />
              <button
                type="submit"
                className="btn-scale-fill btn-scale-fill--primary inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium sm:py-2.5"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  Next
                  <FiArrowRight size={16} aria-hidden="true" />
                </span>
              </button>
            </form>
          </div>
        </div>

        <div className="relative p-4 sm:p-6 lg:p-8" data-reveal="right">
          <NewsletterVisual />
        </div>
      </div>
    </section>
  );
}
