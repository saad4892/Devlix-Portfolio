"use client";

import Link from "next/link";
import TypeWriter from "@/components/TypeWriter";

export default function TeamPageHero() {
  return (
    <section className="services-page-hero relative overflow-hidden">
      <div className="services-page-hero__grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="services-page-hero__orb services-page-hero__orb--a" aria-hidden="true" />
      <div className="services-page-hero__orb services-page-hero__orb--b" aria-hidden="true" />

      <div className="section-shell relative z-10 flex min-h-[44vh] items-center justify-center py-14 sm:min-h-[48vh] sm:py-16">
        <div className="mx-auto w-full max-w-3xl text-center">
          <nav
            className="services-hero-line flex items-center justify-center gap-2 text-xs font-medium text-text-secondary sm:text-[13px]"
            style={{ "--services-hero-delay": "0.05s" }}
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-text-secondary/40">/</span>
            <span className="text-primary">Team</span>
          </nav>

          <h1
            className="services-hero-line mt-4 text-4xl font-medium leading-[1.2] tracking-tight text-secondary sm:text-5xl"
            style={{ "--services-hero-delay": "0.12s" }}
          >
            People Who Build
            <span className="mt-1 block">
              With{" "}
              <TypeWriter
                as="span"
                text="Care & Craft"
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
            Meet the designers and engineers behind Devlix — open a profile to see
            experience, skills, and how to connect.
          </p>

          <div
            className="services-hero-line mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ "--services-hero-delay": "0.28s" }}
          >
            <Link
              href="#team-grid"
              className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Meet the Team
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
