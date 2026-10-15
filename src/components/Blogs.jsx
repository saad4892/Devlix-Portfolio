import Image from "next/image";
import Link from "next/link";
import { FiCalendar } from "react-icons/fi";

const BLOGS = [
  {
    title: "How to Build a Fast WordPress Website in 2024",
    date: "March 12, 2024",
    image: "/images/work-1.webp",
  },
  {
    title: "UI/UX Trends Every Startup Should Know",
    date: "April 3, 2024",
    image: "/images/work-2.webp",
  },
  {
    title: "Scaling Next.js Apps Without Slowing Down",
    date: "May 18, 2024",
    image: "/images/work-3.webp",
  },
  {
    title: "SEO Basics That Actually Grow Traffic",
    date: "June 7, 2024",
    image: "/images/work-4.webp",
  },
  {
    title: "Custom Software vs Off-the-Shelf Tools",
    date: "July 22, 2024",
    image: "/images/work-5.webp",
  },
  {
    title: "Why Brand Consistency Wins Client Trust",
    date: "August 9, 2024",
    image: "/images/team-members.webp",
  },
];

export default function Blogs() {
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
          {BLOGS.map((blog, index) => (
            <Link
              key={blog.title}
              href="#contact"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` }}
              className="blog-card group relative block aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[5/4]"
            >
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Theme light overlay — scales up from bottom-right like buttons */}
              <span className="blog-card-fill" aria-hidden="true" />

              <div className="blog-card-glass absolute inset-x-3 bottom-3 z-10 rounded-xl px-4 py-3.5 sm:inset-x-4 sm:bottom-4 sm:px-5 sm:py-4">
                <p className="flex items-center gap-2 text-xs font-medium text-primary">
                  <FiCalendar size={13} aria-hidden="true" />
                  {blog.date}
                </p>
                <h3 className="mt-2 text-[15px] font-medium leading-snug tracking-tight text-secondary sm:text-base">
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
