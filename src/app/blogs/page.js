import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { FiCalendar } from "react-icons/fi";
import Contact from "@/components/Contact";
import Newsletter from "@/components/Newsletter";
import ScrollAnimations from "@/components/ScrollAnimations";
import { getHomeSection, getPublishedBlogs } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Blogs | Devlix",
  description:
    "Insights on web development, design, SEO, and digital growth from Devlix.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const [blogs, newsletter, contact] = await Promise.all([
    getPublishedBlogs(),
    getHomeSection("newsletter"),
    getHomeSection("contact"),
  ]);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />

      <section className="services-page-hero section-shell relative overflow-hidden">
        <div className="services-page-hero__grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl py-16 text-center sm:py-20">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Insights
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-secondary sm:text-5xl">
            Our Blogs
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Thoughts, tips and practical guidance on product, design, and growth.
          </p>
        </div>
      </section>

      <section className="section-shell bg-bg-main">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {blogs.map((blog) => (
              <Link
                key={blog._id || blog.slug}
                href={`/blogs/${blog.slug}`}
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
                  <h2 className="mt-2 text-base font-medium leading-snug text-white sm:text-lg">
                    {blog.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter content={newsletter} />
      <Contact content={contact} />
    </main>
  );
}
