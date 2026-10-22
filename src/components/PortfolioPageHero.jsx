"use client";

import Link from "next/link";
import TypeWriter from "@/components/TypeWriter";

export default function PortfolioPageHero() {
  return (
    <section className="services-page-hero relative overflow-hidden">
      <div className="services-page-hero__grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="services-page-hero__orb services-page-hero__orb--a" aria-hidden="true" />
      <div className="services-page-hero__orb services-page-hero__orb--b" aria-hidden="true" />

      <div className="section-shell relative z-10 flex min-h-[48vh] items-center justify-center py-14 sm:min-h-[52vh] sm:py-16">
        <div className="mx-auto w-full max-w-3xl text-center">
          <nav
            className="services-hero-line flex items-center justify-center gap-2 text-xs font-medium tracking-[0.04em] text-text-secondary sm:text-[13px]"
            style={{ "--services-hero-delay": "0.05s" }}
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-text-secondary/40" aria-hidden="true">
              /
            </span>
            <span className="text-primary">Portfolio</span>
          </nav>

          <h1
            className="services-hero-line mt-4 text-4xl font-medium leading-[1.2] tracking-tight text-secondary sm:text-5xl lg:text-[3.15rem]"
            style={{ "--services-hero-delay": "0.12s" }}
          >
            Selected Work
            <span className="mt-1 block">
              Built For{" "}
              <TypeWriter
                as="span"
                text="Real Results"
                className="text-primary"
                speed={32}
                startDelay={700}
              />
            </span>
          </h1>

          <p
            className="services-hero-line mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            style={{ "--services-hero-delay": "0.2s" }}
          >
            Browse case studies across design, development, WordPress, and growth —
            each project crafted with clear scope, timelines, and measurable outcomes.
          </p>

          <div
            className="services-hero-line mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ "--services-hero-delay": "0.28s" }}
          >
            <Link
              href="#portfolio-grid"
              className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Explore Projects
            </Link>
            <Link
              href="/#contact"
              className="btn-scale-fill btn-scale-fill--outline inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Get Free Proposal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
