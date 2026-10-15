import Link from "next/link";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    description: "Understand your business goals",
  },
  {
    num: "02",
    title: "Analyze",
    description: "Evaluate tech needs & opportunities",
  },
  {
    num: "03",
    title: "Plan",
    description: "Design tailored digital strategies",
  },
  {
    num: "04",
    title: "Execute",
    description: "Build, launch & support growth",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="section-shell bg-bg-main">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            A Clear Look At How We Guide You To Success
          </h2>
        </div>

        <div className="relative mt-14 sm:mt-16">
          {/* Connector line — desktop */}
          <div
            className="pointer-events-none absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-border md:block lg:top-7"
            aria-hidden="true"
          />

          <ol
            className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-6"
            data-reveal-stagger="up"
          >
            {STEPS.map((step) => (
              <li key={step.num} className="relative flex flex-col items-center text-center">
                <span className="process-step-circle relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-medium text-white lg:h-14 lg:w-14 lg:text-base">
                  {step.num}
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-tight text-secondary">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[200px] text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex justify-center sm:mt-14" data-reveal="fade">
          <Link
            href="#contact"
            className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
