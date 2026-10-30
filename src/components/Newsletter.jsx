"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";

const NewsletterVisual = dynamic(() => import("@/components/NewsletterVisual"), {
  ssr: false,
  loading: () => (
    <div className="aspect-[4/3] w-full rounded-2xl bg-white/5" aria-hidden="true" />
  ),
});

export default function Newsletter({ content }) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const eyebrow = content?.eyebrow || "Newsletter";
  const title = content?.title || "Get insights into project pricing";
  const description =
    content?.description ||
    "Tell us what you need built — we'll share a clear estimate range and next steps.";
  const placeholder = content?.placeholder || "Enter your email";
  const buttonLabel = content?.buttonLabel || "Subscribe";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("");
    setLoading(true);
    try {
      const res = await fetch("/api/leads/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Subscribe failed");
      }
      setStatus(json.message || "Subscribed successfully");
      setValue("");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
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
              {eyebrow}
            </p>
            <h2
              className="mt-3 max-w-md text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.45rem] lg:leading-tight"
              data-reveal="up"
              style={{ "--reveal-delay": "100ms" }}
            >
              {title}
            </h2>
            <p
              className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base"
              data-reveal="up"
              style={{ "--reveal-delay": "200ms" }}
            >
              {description}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:bg-white sm:p-1.5 sm:shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
              data-reveal="up"
              style={{ "--reveal-delay": "320ms" }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-full border border-white/15 bg-white px-5 py-3.5 text-sm text-secondary outline-none placeholder:text-text-secondary/70 sm:border-0 sm:bg-transparent sm:py-2.5"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-scale-fill btn-scale-fill--primary inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium sm:py-2.5 disabled:opacity-70"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  {loading ? "Sending..." : buttonLabel}
                  <FiArrowRight size={16} aria-hidden="true" />
                </span>
              </button>
            </form>

            {status ? (
              <p className="mt-3 text-sm text-mint">{status}</p>
            ) : null}
            {error ? (
              <p className="mt-3 text-sm text-red-300">{error}</p>
            ) : null}
          </div>
        </div>

        <div className="relative p-4 sm:p-6 lg:p-8" data-reveal="right">
          <NewsletterVisual />
        </div>
      </div>
    </section>
  );
}
