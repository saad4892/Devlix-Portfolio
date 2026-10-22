import Link from "next/link";

const FALLBACK = [
  {
    title: "Web Design",
    description:
      "Modern, responsive websites that represent your brand beautifully across every device.",
    icon: "design",
    slug: "ui-ux-design",
  },
  {
    title: "Web Development",
    description:
      "High-performance websites and web applications built with the latest technologies.",
    icon: "frontend",
    featured: true,
    slug: "frontend-development",
  },
  {
    title: "SEO & Marketing",
    description:
      "Data-driven SEO and marketing strategies that boost traffic, leads, and conversions.",
    icon: "seo",
    slug: "seo-optimization",
  },
];

function mapIcon(icon) {
  if (icon === "design" || icon === "frontend") return icon === "design" ? "design" : "dev";
  if (icon === "dev" || icon === "webapp" || icon === "software") return "dev";
  if (icon === "seo") return "seo";
  return "seo";
}

export default function BenefitCards({ content, featuredServices = [] }) {
  const items = featuredServices.length
    ? featuredServices.map((service) => ({
        title: service.title,
        description: service.description,
        icon: mapIcon(service.icon),
        featured: Boolean(service.homeHighlight),
        href: `/services/${service.slug}`,
      }))
    : FALLBACK.map((item) => ({
        ...item,
        href: item.slug ? `/services/${item.slug}` : "#services",
      }));

  return (
    <section className="section-shell bg-bg-main" aria-label="Key benefits">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
            {content?.eyebrow || "What We Offer"}
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            {content?.title || "Services that grow your business"}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3" data-reveal-stagger="up">
          {items.map((item) => (
            <Link
              key={item.title}
              href={item.href || "#services"}
              className={`benefit-card card-scale-fill group rounded-3xl border p-7 sm:p-8 ${
                item.featured
                  ? "card-scale-fill--featured border-transparent"
                  : "border-border hover:border-transparent"
              }`}
            >
              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                  item.featured
                    ? "bg-white/20 text-white"
                    : "bg-bg-cyan text-primary group-hover:bg-white/20 group-hover:text-white"
                }`}
              >
                <BenefitIcon type={item.icon} />
              </div>

              <h3
                className={`relative z-10 mt-6 text-xl font-medium tracking-tight transition-colors ${
                  item.featured ? "text-white" : "text-secondary group-hover:text-white"
                }`}
              >
                {item.title}
              </h3>

              <p
                className={`relative z-10 mt-3 text-sm leading-relaxed sm:text-[15px] ${
                  item.featured
                    ? "text-white/85"
                    : "text-text-secondary transition-colors group-hover:text-white/85"
                }`}
              >
                {item.description}
              </p>

              <span
                className={`relative z-10 mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                  item.featured
                    ? "text-white"
                    : "text-primary group-hover:text-white"
                }`}
              >
                Learn More
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitIcon({ type }) {
  if (type === "design") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 20l5.5-1.5L19 9a2.5 2.5 0 0 0-3.5-3.5L6 14.5 4 20z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M13.5 7.5l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "dev") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 8L4 12l4 4M16 8l4 4-4 4M13 5l-2 14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
