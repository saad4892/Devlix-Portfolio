import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/Contact";
import HtmlContent from "@/components/HtmlContent";
import Newsletter from "@/components/Newsletter";
import Portfolio from "@/components/Portfolio";
import ScrollAnimations from "@/components/ScrollAnimations";
import Testimonials from "@/components/Testimonials";
import { normalizePageSections } from "@/lib/pageSections";

export default function CmsPageDetail({
  page,
  portfolioProjects = [],
  portfolioCategories = [],
  portfolioContent = {},
  reviews = [],
  newsletter = {},
  contact = {},
}) {
  const hero = page.image || "/images/work-1.webp";
  const sections = normalizePageSections(page.sections);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />

      <section className="relative min-h-[48vh] overflow-hidden sm:min-h-[54vh]">
        <Image
          src={hero}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="service-detail-hero-overlay absolute inset-0"
          aria-hidden="true"
        />

        <div className="section-shell relative z-10 flex min-h-[48vh] flex-col items-center justify-center py-16 text-center sm:min-h-[54vh]">
          <nav className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/70 sm:text-[13px]">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-white/35">/</span>
            <span className="max-w-[14rem] truncate text-primary sm:max-w-md">
              {page.title}
            </span>
          </nav>

          <h1 className="mt-6 max-w-4xl text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3rem] lg:leading-[1.15]">
            {page.title}
          </h1>
          {page.excerpt ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {page.excerpt}
            </p>
          ) : null}
        </div>
      </section>

      {sections.map((section) => {
        if (section.type === "content") {
          if (!page.content) return null;
          return (
            <section
              key="content"
              className="section-shell bg-bg-main"
            >
              <div className="mx-auto max-w-7xl" data-reveal="up">
                <article className="cms-html-wrap">
                  <HtmlContent
                    className="text-base leading-relaxed text-text-secondary sm:text-lg"
                    html={page.content || ""}
                  />
                </article>
              </div>
            </section>
          );
        }

        if (section.type === "portfolio") {
          return (
            <Portfolio
              key="portfolio"
              content={portfolioContent}
              projects={portfolioProjects}
              categories={portfolioCategories}
            />
          );
        }

        if (section.type === "reviews") {
          return <Testimonials key="reviews" reviews={reviews} />;
        }

        if (section.type === "newsletter") {
          return <Newsletter key="newsletter" content={newsletter} />;
        }

        if (section.type === "contact") {
          return <Contact key="contact" content={contact} />;
        }

        return null;
      })}
    </main>
  );
}
