import Link from "next/link";

const SERVICES = [
  {
    title: "Frontend Development",
    description:
      "Fast, responsive interfaces built with modern frameworks for a polished user experience.",
    icon: "frontend",
  },
  {
    title: "Backend Development",
    description:
      "Secure APIs, databases, and server logic that keep your products reliable at scale.",
    icon: "backend",
  },
  {
    title: "WordPress",
    description:
      "Custom WordPress sites and themes that are easy to manage and built to convert.",
    icon: "wordpress",
  },
  {
    title: "E-Commerce",
    description:
      "Secure online stores with smooth checkout flows designed to drive more sales.",
    icon: "ecommerce",
  },
  {
    title: "SEO Optimization",
    description:
      "Technical SEO and content strategy that help you rank and get found by the right audience.",
    icon: "seo",
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered designs that improve usability, clarity, and engagement across every screen.",
    icon: "design",
  },
  {
    title: "Custom Software",
    description:
      "Tailored business tools and web apps built around your workflows and growth goals.",
    icon: "software",
  },
  {
    title: "Web Applications",
    description:
      "Scalable web apps engineered for performance, security, and long-term maintenance.",
    icon: "webapp",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="services-panel section-shell rounded-t-[2rem] sm:rounded-t-[2.5rem]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Everything You Need Under One Roof
          </h2>
        </div>

        <div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          data-reveal-stagger="up"
        >
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              href="#contact"
              className="service-card card-scale-fill group rounded-2xl p-6 sm:p-7"
            >
              <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-bg-cyan text-primary transition-colors group-hover:bg-white/20 group-hover:text-white">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="relative z-10 mt-5 text-[17px] font-medium tracking-tight text-secondary transition-colors group-hover:text-white">
                {service.title}
              </h3>

              <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-text-secondary transition-colors group-hover:text-white/85">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center" data-reveal="fade">
          <Link
            href="#contact"
            className="btn-scale-fill inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-white"
          >
            <span className="relative z-10">See More</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ type }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  };

  switch (type) {
    case "frontend":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 8.5h18M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "backend":
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="11" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 6h.01M8 14h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 20h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "wordpress":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M6.8 14.8l3.4-8.2h.9L14.5 15M8.6 12h3.4M15.2 8.2c1.7.6 2.8 2.1 2.8 4.1 0 2.7-1.8 4.7-4.2 4.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ecommerce":
      return (
        <svg {...props}>
          <path
            d="M3.5 5h2.2l1.6 10.2a1.8 1.8 0 0 0 1.8 1.5h8.2a1.8 1.8 0 0 0 1.8-1.5L20.5 8H7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="19.5" r="1.15" fill="currentColor" />
          <circle cx="17" cy="19.5" r="1.15" fill="currentColor" />
        </svg>
      );
    case "seo":
      return (
        <svg {...props}>
          <circle cx="10.5" cy="10.5" r="5.75" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15.2 15.2L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M8.2 12.2l1.6-3.2 1.2 2.2 1.4-2.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "design":
      return (
        <svg {...props}>
          <path
            d="M12 3.5l1.7 4.8h5.1l-4.1 3 1.6 4.9L12 13.8 7.7 16.2l1.6-4.9-4.1-3h5.1L12 3.5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "software":
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M9 9.5L6.5 12 9 14.5M15 9.5l2.5 2.5L15 14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path
            d="M8 8.5L5 12l3 3.5M16 8.5l3 3.5-3 3.5M13.2 6.5l-2.4 11"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
