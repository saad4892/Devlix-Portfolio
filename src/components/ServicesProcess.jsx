import Link from "next/link";
import {
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiLayout,
  FiSearch,
  FiServer,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";

const STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "We analyze requirements, goals, market dynamics, and tech scope.",
    Icon: FiSearch,
  },
  {
    num: "02",
    title: "UI/UX Planning",
    description:
      "Designing wireframes, visual prototypes, and system architecture.",
    Icon: FiLayout,
  },
  {
    num: "03",
    title: "Development",
    description:
      "Agile sprints with clean code, modern stacks, and continuous integration.",
    Icon: FiCode,
  },
  {
    num: "04",
    title: "QA & Launch",
    description:
      "Thorough testing, performance audit, security check, and live deployment.",
    Icon: FiCheckCircle,
  },
  {
    num: "05",
    title: "Growth & Support",
    description:
      "24/7 maintenance, performance monitoring, and iterative feature updates.",
    Icon: FiTrendingUp,
  },
  {
    num: "06",
    title: "System Architecture",
    description:
      "Scalable backend design, APIs, and cloud infrastructure planned for growth.",
    Icon: FiServer,
  },
  {
    num: "07",
    title: "Security Hardening",
    description:
      "Access controls, audits, and protection layers built into every release.",
    Icon: FiShield,
  },
  {
    num: "08",
    title: "Optimization",
    description:
      "Performance tuning, SEO refinements, and conversion-focused improvements.",
    Icon: FiCpu,
  },
];

export default function ServicesProcess() {
  return (
    <section
      id="process"
      className="services-process section-shell overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.5rem]"
      aria-label="Development process"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <span className="inline-flex rounded-full border border-primary/35 bg-primary/15 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
            Step-by-Step Success
          </span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            How We Bring Your Vision To Life
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/65 sm:text-lg">
            A streamlined, transparent development process ensuring predictable
            results.
          </p>
        </div>

        <div className="relative mt-12 sm:mt-14" data-reveal="fade">
          {/* Row 1 connector */}
          <div
            className="pointer-events-none absolute top-[1.4rem] left-[12.5%] z-0 hidden h-px w-[75%] bg-primary/40 lg:block"
            aria-hidden="true"
          />
          {/* Row 2 connector */}
          <div
            className="pointer-events-none absolute top-[calc(50%+0.35rem)] left-[12.5%] z-0 hidden h-px w-[75%] bg-primary/40 lg:block"
            aria-hidden="true"
          />

          <ol className="relative z-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const { Icon } = step;
              return (
                <li
                  key={step.num}
                  className="relative flex flex-col items-center"
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="services-process-node flex h-11 w-11 items-center justify-center rounded-full bg-primary text-xs font-medium text-white lg:h-12 lg:w-12 lg:text-sm">
                      {step.num}
                    </span>
                    <span className="h-5 w-px bg-primary/45" aria-hidden="true" />
                  </div>

                  <Link
                    href="/#contact"
                    className="service-card card-scale-fill group flex w-full flex-col rounded-2xl p-5 lg:p-6"
                  >
                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-bg-cyan text-primary transition-colors group-hover:bg-white/20 group-hover:text-white">
                      <Icon size={20} strokeWidth={2.1} aria-hidden="true" />
                    </div>
                    <h3 className="relative z-10 mt-4 text-[15px] font-medium tracking-tight text-secondary transition-colors group-hover:text-white lg:text-[16px]">
                      {step.title}
                    </h3>
                    <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-text-secondary transition-colors group-hover:text-white/85">
                      {step.description}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
