"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function PortfolioPageGrid({ projects = [], categories = [] }) {
  const tabs = ["All", ...categories];
  const [active, setActive] = useState("All");

  const items = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category === active);
  }, [active, projects]);

  return (
    <section
      id="portfolio-grid"
      className="services-page-panel section-shell bg-bg-main"
      aria-label="Portfolio projects"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Case Studies
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Work We&apos;re Proud Of
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Filter by category and open any project for the full story — stack,
            timeline, and client results.
          </p>
        </div>

        <div
          className="portfolio-tabs mt-10 flex flex-nowrap items-center gap-2.5 overflow-x-auto sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible"
          data-reveal="fade"
        >
          {tabs.map((tab) => {
            const isActive = active === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
                className={`portfolio-tab shrink-0 cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-white"
                    : "border border-border bg-bg-main text-secondary hover:border-primary hover:text-primary"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div
          key={active}
          className="portfolio-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          data-reveal-stagger="up"
        >
          {items.map((project, index) => (
            <Link
              key={`${active}-${project.slug}`}
              href={`/portfolio/${project.slug}`}
              className="portfolio-card group relative block aspect-[5/6] overflow-hidden rounded-[1.75rem]"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 80}ms` }}
            >
              <Image
                src={project.image || "/images/work-1.webp"}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                {project.category || project.year}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium tracking-[0.12em] text-white/70 uppercase">
                  {project.year}
                </p>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/75">{project.meta}</p>
              </div>
            </Link>
          ))}
        </div>

        {items.length === 0 ? (
          <p className="mt-12 text-center text-sm text-text-secondary">
            No projects in this category yet.
          </p>
        ) : null}
      </div>
    </section>
  );
}
