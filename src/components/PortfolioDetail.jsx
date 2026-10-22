"use client";

import Image from "next/image";
import Link from "next/link";
import { FiCheck, FiExternalLink } from "react-icons/fi";
import Contact from "@/components/Contact";
import HtmlContent from "@/components/HtmlContent";
import Newsletter from "@/components/Newsletter";
import ScrollAnimations from "@/components/ScrollAnimations";
import { resolvePortfolioDetail } from "@/lib/portfolioDetail";

function FramedImage({ src, alt, aspect = "aspect-[4/3]", sizes }) {
  if (!src) return null;
  return (
    <div className="service-detail-media">
      <div className={`service-detail-frame w-full ${aspect}`}>
        <div className="service-detail-frame__inner">
          <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
        </div>
      </div>
    </div>
  );
}

function TextImageBlock({ block, altFallback }) {
  const imageLeft = block.imageSide === "left";
  const list = (block.list || []).filter(Boolean);

  const text = (
    <div data-reveal={imageLeft ? "right" : "left"}>
      {block.eyebrow ? (
        list.length ? (
          <span className="inline-flex rounded-full border border-primary/25 bg-bg-cyan px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
            {block.eyebrow}
          </span>
        ) : (
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {block.eyebrow}
          </p>
        )
      ) : null}
      {block.title ? (
        <h2
          className={`${block.eyebrow ? (list.length ? "mt-5" : "mt-3") : ""} text-3xl font-medium tracking-tight text-secondary sm:text-4xl ${list.length ? "lg:text-[2.6rem] lg:leading-[1.15]" : ""}`}
        >
          {block.title}
        </h2>
      ) : null}
      {block.body ? (
        <HtmlContent
          className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          html={block.body}
        />
      ) : null}
      {list.length ? (
        <ul className="mt-8 space-y-3.5" data-reveal-stagger="up">
          {list.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="group flex items-center gap-3.5"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 50}ms` }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-cyan text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <FiCheck size={18} strokeWidth={2.4} />
              </span>
              <span className="font-mono text-xs text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[15px] font-medium tracking-tight text-secondary sm:text-base">
                {item}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
      {block.meta ? (
        <p className="mt-4 text-sm font-medium text-primary">{block.meta}</p>
      ) : null}
    </div>
  );

  const media = (
    <div data-reveal={imageLeft ? "left" : "right"}>
      <FramedImage
        src={block.image}
        alt={block.title || altFallback}
        aspect={list.length ? "aspect-[5/4]" : "aspect-[4/3]"}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );

  return (
    <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {imageLeft ? (
        <>
          {media}
          {text}
        </>
      ) : (
        <>
          {text}
          {media}
        </>
      )}
    </div>
  );
}

const CTA_POINTS = [
  "Clear scope & timeline",
  "Dedicated project lead",
  "Free estimate call",
];

export default function PortfolioDetail({ project, newsletter, contact }) {
  const { hero, overviewBlocks, stackBlocks, gallerySection, factsSection } =
    resolvePortfolioDetail(project);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />

      <section className="relative min-h-[52vh] overflow-hidden sm:min-h-[58vh]">
        <Image
          src={hero}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="service-detail-hero-overlay absolute inset-0" aria-hidden="true" />

        <div className="section-shell relative z-10 flex min-h-[52vh] flex-col items-center justify-center py-16 text-center sm:min-h-[58vh]">
          <nav className="flex items-center gap-2 text-xs font-medium text-white/70 sm:text-[13px]">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-white/35">/</span>
            <Link href="/portfolio" className="transition-colors hover:text-primary">
              Portfolio
            </Link>
            <span className="text-white/35">/</span>
            <span className="text-primary">{project.title}</span>
          </nav>

          <h1 className="mt-5 max-w-4xl text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.15]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {project.description || project.meta}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {project.liveLink ? (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-scale-fill btn-scale-fill--primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                View Live Site
                <FiExternalLink size={16} />
              </a>
            ) : (
              <Link
                href="/#contact"
                className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Get Free Proposal
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Overview-style blocks */}
      {overviewBlocks.map((block, index) => (
        <section
          key={`overview-${index}`}
          className={`section-shell ${index % 2 === 1 ? "bg-bg-light" : "bg-bg-main"}`}
        >
          <TextImageBlock block={block} altFallback={project.title} />
        </section>
      ))}

      {/* Project Facts — original spot: after overview, before stack/gallery */}
      {factsSection.items?.length || factsSection.image ? (
        <section className="section-shell bg-bg-light">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {factsSection.imageSide === "left" ? (
              <>
                <div data-reveal="left">
                  <FramedImage
                    src={factsSection.image}
                    alt={`${project.title} facts`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div data-reveal="right">
                  <FactsCopy section={factsSection} />
                </div>
              </>
            ) : (
              <>
                <div data-reveal="left">
                  <FactsCopy section={factsSection} />
                </div>
                <div data-reveal="right">
                  <FramedImage
                    src={factsSection.image}
                    alt={`${project.title} facts`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </>
            )}
          </div>
        </section>
      ) : null}

      {/* Stack / numbered-list blocks */}
      {stackBlocks.map((block, index) => (
        <section
          key={`stack-${index}`}
          className={`section-shell ${index % 2 === 0 ? "bg-bg-main" : "bg-bg-light"}`}
        >
          <TextImageBlock block={block} altFallback={project.title} />
        </section>
      ))}

      {gallerySection.items?.length ? (
        <section className="service-detail-approach section-shell">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center" data-reveal="up">
              <span className="inline-flex rounded-full border border-primary/30 bg-bg-cyan px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
                {gallerySection.eyebrow || "Gallery"}
              </span>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
                {gallerySection.title || `More from ${project.title}`}
              </h2>
            </div>

            <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-20">
              {gallerySection.items.map((item, index) => {
                const imageLeft = item.imageSide === "left";
                const number =
                  item.number || String(index + 1).padStart(2, "0");
                const text = (
                  <div>
                    <span className="service-detail-step-badge">
                      <span className="service-detail-step-badge__dot" aria-hidden="true" />
                      <span className="service-detail-step-badge__num process-step-circle">
                        {number}
                      </span>
                    </span>
                    {item.title ? (
                      <h3 className="mt-4 text-2xl font-medium tracking-tight text-secondary sm:text-[1.75rem]">
                        {item.title}
                      </h3>
                    ) : null}
                    {item.description ? (
                      <p className="mt-3 max-w-lg text-base leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                );
                const media = (
                  <FramedImage
                    src={item.image}
                    alt={item.title || `${project.title} gallery ${index + 1}`}
                    aspect="aspect-[16/10]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                );
                return (
                  <div
                    key={`gallery-${index}`}
                    className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
                    data-reveal="up"
                  >
                    {imageLeft ? (
                      <>
                        <div>{media}</div>
                        <div>{text}</div>
                      </>
                    ) : (
                      <>
                        <div>{text}</div>
                        <div>{media}</div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className="testimonials-section section-shell overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.5rem]">
        <div className="relative mx-auto max-w-7xl">
          <div
            className="testimonials-arc pointer-events-none absolute top-4 left-1/2 h-[200px] w-[110%] max-w-4xl -translate-x-1/2 opacity-80"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl text-center" data-reveal="up">
            <span className="inline-flex rounded-full border border-primary/35 bg-primary/15 px-4 py-1.5 text-xs font-medium tracking-wide text-primary">
              Client Review
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              Results that speak for themselves
            </h2>
          </div>

          <div className="relative z-10 mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch lg:gap-8">
            <article
              className="flex flex-col rounded-[1.75rem] border border-primary/40 bg-[#2a3a42] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-8"
              data-reveal="left"
            >
              <QuoteIcon />
              {project.clientReview ? (
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">
                  “{project.clientReview}”
                </blockquote>
              ) : (
                <p className="mt-5 flex-1 text-base leading-relaxed text-white/75">
                  Want a case study like this for your brand? Let’s map scope, timeline,
                  and the right stack for launch.
                </p>
              )}

              <div className="mt-6 flex items-center gap-0.5 text-amber" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-primary/50 shadow-lg">
                  <Image
                    src={project.image || hero}
                    alt={project.clientName || project.title}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-base font-medium text-white">
                    {project.clientName || "Happy Client"}
                  </p>
                  <p className="mt-0.5 text-sm text-white/55">
                    {[project.title, project.category].filter(Boolean).join(" · ")}
                  </p>
                </div>
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-4 py-2 text-xs font-medium text-primary transition hover:bg-primary hover:text-white sm:inline-flex"
                  >
                    Live site
                    <FiExternalLink size={13} />
                  </a>
                ) : null}
              </div>
            </article>

            <aside
              className="faq-cta flex flex-col rounded-[1.75rem] border border-white/10 bg-[#1e2c33] p-7 text-white sm:p-8"
              data-reveal="right"
            >
              <p className="text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
                Start a project
              </p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-[1.65rem]">
                Let&apos;s build your next {project.category || "digital"} project
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Share your goals and we&apos;ll send a clear proposal with timeline and pricing.
              </p>

              <ul className="mt-8 flex-1 space-y-3.5">
                {CTA_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/25 text-primary">
                      <FiCheck size={14} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                href="/#contact"
                className="btn-scale-fill btn-scale-fill--primary mt-9 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium"
              >
                <span className="relative z-10">Get Free Proposal</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <Newsletter content={newsletter} />
      <Contact content={contact} />
    </main>
  );
}

function FactsCopy({ section }) {
  return (
    <>
      {section.eyebrow ? (
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          {section.eyebrow}
        </p>
      ) : null}
      {section.title ? (
        <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
          {section.title}
        </h2>
      ) : null}
      {(section.items || []).length ? (
        <ul className="mt-6 space-y-3.5">
          {section.items.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-[15px] text-secondary"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bg-cyan text-primary">
                <FiCheck size={14} strokeWidth={2.6} aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

function QuoteIcon() {
  return (
    <svg
      width="32"
      height="26"
      viewBox="0 0 28 22"
      fill="none"
      aria-hidden="true"
      className="text-primary"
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.4 6.5L12 16.9 6 20.3l1.4-6.5L2.5 9.3l6.6-.7L12 2.5z" />
    </svg>
  );
}
