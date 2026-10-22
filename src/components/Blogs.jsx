import Image from "next/image";
import Link from "next/link";
import { FiCalendar } from "react-icons/fi";
import { BLOG_SEED } from "@/lib/seed-data";

export default function Blogs({ blogs }) {
  const items = blogs?.length ? blogs : BLOG_SEED;

  return (
    <section id="blogs" className="section-shell bg-bg-main">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <h2 className="text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Our Recent{" "}
            <span className="relative inline-block">
              Blogs
              <span
                className="absolute right-0 -bottom-1 left-0 h-[3px] rounded-full bg-primary"
                aria-hidden="true"
              />
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            Thoughts, tips and insights on web development, design and digital growth.
          </p>
        </div>

        <div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          data-reveal-stagger="up"
        >
          {items.map((blog, index) => (
            <Link
              key={blog._id || blog.slug || blog.title}
              href={`/blogs/${blog.slug}`}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` }}
              className="blog-card group relative block aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[5/4]"
            >
              <Image
                src={blog.image || "/images/work-1.webp"}
                alt={blog.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              <span className="blog-card-fill" aria-hidden="true" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                <p className="inline-flex items-center gap-1.5 text-xs text-white/80">
                  <FiCalendar size={13} />
                  {blog.date}
                </p>
                <h3 className="mt-2 text-base font-medium leading-snug text-white sm:text-lg">
                  {blog.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
