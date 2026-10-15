"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const TABS = ["All", "Web Design", "Development", "WordPress", "SEO"];

const PROJECTS = [
  {
    title: "Atrium Capital",
    meta: "Brand identity · Web",
    tab: "Web Design",
    year: "2025",
    image: "/images/work-1.webp",
  },
  {
    title: "Nova Commerce",
    meta: "E-Commerce · Development",
    tab: "Development",
    year: "2025",
    image: "/images/work-2.webp",
  },
  {
    title: "Pulse Analytics",
    meta: "Dashboard · Web App",
    tab: "Development",
    year: "2024",
    image: "/images/work-3.webp",
  },
  {
    title: "Harbor WordPress",
    meta: "WordPress · CMS",
    tab: "WordPress",
    year: "2024",
    image: "/images/work-4.webp",
  },
  {
    title: "Lift SEO Studio",
    meta: "SEO · Growth",
    tab: "SEO",
    year: "2025",
    image: "/images/work-5.webp",
  },
  {
    title: "Orbit Brand Site",
    meta: "Web Design · UI/UX",
    tab: "Web Design",
    year: "2024",
    image: "/images/work-1.webp",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const items = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.tab === active);
  }, [active]);

  return (
    <section id="portfolio" className="section-shell bg-bg-main">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Our Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Work We&apos;re Proud Of
          </h2>
        </div>

        <div
          className="portfolio-tabs mt-2.5 flex flex-nowrap items-center gap-2.5 overflow-x-auto sm:mt-10 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible"
          data-reveal="fade"
        >
          {TABS.map((tab) => {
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
          className="portfolio-grid mt-[15px] grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          data-reveal-stagger="up"
        >
          {items.map((project, index) => (
            <Link
              key={`${active}-${project.title}-${index}`}
              href="#contact"
              className="portfolio-card group relative block h-[min(48vw,300px)] max-h-[300px] overflow-hidden rounded-2xl sm:h-auto sm:max-h-none sm:aspect-[5/6] sm:rounded-[1.75rem]"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 100}ms` }}
            >
              <Image
                src={project.image}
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
      </div>
    </section>
  );
}
