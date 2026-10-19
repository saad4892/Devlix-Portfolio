import Link from "next/link";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES } from "@/data/services";

export default function ServicesPageList() {
  return (
    <section
      id="services-list"
      className="services-page-panel section-shell"
      aria-label="All services"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Everything You Need Under One Roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Explore our full suite of services built to launch, grow, and scale
            modern businesses.
          </p>
        </div>

        <div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          data-reveal-stagger="up"
        >
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="service-page-card service-card card-scale-fill group rounded-2xl border border-primary/10 p-6 sm:p-7"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-bg-cyan text-primary transition-colors group-hover:bg-white/20 group-hover:text-white">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="relative z-10 mt-5 text-[17px] font-medium tracking-tight text-secondary transition-colors group-hover:text-white">
                {service.title}
              </h3>

              <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-text-secondary transition-colors group-hover:text-white/85">
                {service.description}
              </p>

              <span className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors group-hover:text-white">
                Get started
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
