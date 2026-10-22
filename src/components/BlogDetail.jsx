"use client";

import Image from "next/image";
import Link from "next/link";
import { FiCalendar } from "react-icons/fi";
import HtmlContent from "@/components/HtmlContent";
import ScrollAnimations from "@/components/ScrollAnimations";

export default function BlogDetail({ blog, related = [] }) {
  const hero = blog.image || "/images/work-1.webp";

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
        <div className="service-detail-hero-overlay absolute inset-0" aria-hidden="true" />

        <div className="section-shell relative z-10 flex min-h-[48vh] flex-col items-center justify-center py-16 text-center sm:min-h-[54vh]">
          <nav className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/70 sm:text-[13px]">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-white/35">/</span>
            <Link href="/blogs" className="transition-colors hover:text-primary">
              Blogs
            </Link>
            <span className="text-white/35">/</span>
            <span className="max-w-[14rem] truncate text-primary sm:max-w-md">
              {blog.title}
            </span>
          </nav>

          <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-white/75">
            <FiCalendar size={14} />
            {blog.date || "Recent"}
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3rem] lg:leading-[1.15]">
            {blog.title}
          </h1>
          {blog.excerpt ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {blog.excerpt}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-shell bg-bg-main">
        <div className="mx-auto max-w-7xl" data-reveal="up">
          <article className="cms-html-wrap">
            <HtmlContent
              className="text-base leading-relaxed text-text-secondary sm:text-lg"
              html={blog.content || blog.excerpt || ""}
            />
          </article>
        </div>
      </section>

      {related.length ? (
        <section className="section-shell bg-bg-light">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center" data-reveal="up">
              <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
                Keep reading
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
                Related posts
              </h2>
            </div>

            <div
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              data-reveal-stagger="up"
            >
              {related.map((item, index) => (
                <Link
                  key={item._id || item.slug}
                  href={`/blogs/${item.slug}`}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 80}ms` }}
                  className="blog-card group relative block aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={item.image || "/images/work-1.webp"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="blog-card-fill" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                    <p className="inline-flex items-center gap-1.5 text-xs text-white/80">
                      <FiCalendar size={13} />
                      {item.date}
                    </p>
                    <h3 className="mt-2 text-base font-medium leading-snug text-white sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
