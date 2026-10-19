"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import TypeWriter from "@/components/TypeWriter";

const ServicesHeroVisual = dynamic(() => import("@/components/ServicesHeroVisual"), {
  ssr: false,
});

export default function ServicesPageHero() {
  return (
    <section className="services-page-hero relative overflow-hidden">
      <div className="services-page-hero__grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="services-page-hero__orb services-page-hero__orb--a" aria-hidden="true" />
      <div className="services-page-hero__orb services-page-hero__orb--b" aria-hidden="true" />

      <ServicesHeroVisual />

      <div className="section-shell relative z-10 flex min-h-[58vh] items-center justify-center py-10 sm:min-h-[62vh] sm:py-12">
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
            <span className="text-primary">Services</span>
          </nav>

          <h1
            className="services-hero-line mt-4 text-4xl font-medium leading-[1.2] tracking-tight text-secondary sm:text-5xl lg:text-[3.15rem]"
            style={{ "--services-hero-delay": "0.12s" }}
          >
            Specialized Digital Solutions
            <span className="mt-1 block">
              Built For{" "}
              <TypeWriter
                as="span"
                text="Accelerated Growth"
                className="text-primary"
                speed={32}
                startDelay={700}
              />
            </span>
          </h1>

          <p
            className="services-hero-line mx-auto mt-5 max-w-xl text-base font-normal leading-relaxed text-text-secondary sm:text-lg"
            style={{ "--services-hero-delay": "2.1s" }}
          >
            We design, build, and scale custom software products, modern web
            platforms, and data-driven digital strategies tailored to elevate
            your business.
          </p>

          <div
            className="services-hero-line mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            style={{ "--services-hero-delay": "2.35s" }}
          >
            <Link
              href="/#contact"
              className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium"
            >
              Request Free Quote
            </Link>
            <a
              href="#services-list"
              className="btn-scale-fill btn-scale-fill--outline inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              Explore Services
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
