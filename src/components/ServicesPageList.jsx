import Link from "next/link";
import ServiceIcon from "@/components/ServiceIcon";

export default function ServicesPageList({ services = [] }) {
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
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="service-page-card group rounded-2xl p-6 sm:p-7"
            >
              <div className="service-page-card__icon relative z-10 flex h-12 w-12 items-center justify-center rounded-xl">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="relative z-10 mt-5 text-[17px] font-medium tracking-tight">
                {service.title}
              </h3>

              <p className="relative z-10 mt-2.5 text-sm leading-relaxed">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
