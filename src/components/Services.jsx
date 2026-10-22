import Link from "next/link";
import ServiceIcon from "@/components/ServiceIcon";
import { HOME_SECTIONS } from "@/lib/seed-data";

export default function Services({ content, services = [] }) {
  const intro = { ...HOME_SECTIONS.servicesIntro, ...content };

  return (
    <section
      id="services"
      className="services-panel section-shell rounded-t-[2rem] sm:rounded-t-[2.5rem]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {intro.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            {intro.title}
          </h2>
        </div>

        <div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          data-reveal-stagger="up"
        >
          {services.map((service) => (
            <Link
              key={service.slug || service._id}
              href={`/services/${service.slug}`}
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
            href={intro.buttonHref || "/services"}
            className="btn-scale-fill inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-white"
          >
            <span className="relative z-10">{intro.buttonLabel || "See More"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
