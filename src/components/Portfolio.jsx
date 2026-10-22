"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { HOME_SECTIONS } from "@/lib/seed-data";

export default function Portfolio({ content, projects = [], categories = [] }) {
  const data = { ...HOME_SECTIONS.portfolio, ...content };
  const tabs = ["All", ...(categories.length ? categories : [])];
  const [active, setActive] = useState("All");

  const items = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category === active || p.tab === active);
  }, [active, projects]);

  return (
    <section id="portfolio" className="section-shell bg-bg-main">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {data.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            {data.title}
          </h2>
        </div>

        {tabs.length > 1 ? (
          <div
            className="portfolio-tabs mt-2.5 flex flex-nowrap items-center gap-2.5 overflow-x-auto sm:mt-10 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible"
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
        ) : null}

        <div
          key={active}
          className="portfolio-grid mt-[15px] grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          data-reveal-stagger="up"
        >
          {items.map((project, index) => (
            <Link
              key={`${active}-${project.slug || project.title}-${index}`}
              href={project.slug ? `/portfolio/${project.slug}` : "/portfolio"}
              className="portfolio-card group relative block h-[min(48vw,300px)] max-h-[300px] overflow-hidden rounded-2xl sm:h-auto sm:max-h-none sm:aspect-[5/6] sm:rounded-[1.75rem]"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 100}ms` }}
            >
              <Image
                src={project.image || "/images/work-1.webp"}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              />

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/55 via-primary/20 to-transparent transition-opacity duration-300 group-hover:from-primary/65 group-hover:via-primary/25"
                aria-hidden="true"
              />

              <span className="absolute top-2.5 left-2.5 rounded-full border border-primary/25 bg-primary/35 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-md sm:top-4 sm:left-4 sm:px-3 sm:py-1 sm:text-xs">
                {project.year}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6">
                <h3 className="text-base font-medium tracking-tight text-white sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-white/70 sm:mt-1.5 sm:text-sm">
                  {project.meta}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {items.length === 0 ? (
          <p className="mt-10 text-center text-sm text-text-secondary">
            No projects in this category yet.
          </p>
        ) : null}

        <div className="mt-10 flex justify-center sm:mt-12" data-reveal="up">
          <Link
            href="/portfolio"
            className="btn-scale-fill btn-scale-fill--outline inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
