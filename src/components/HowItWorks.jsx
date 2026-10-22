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

export default function HowItWorks({ content }) {
  const steps = content?.steps?.length ? content.steps : STEPS;
  return (
    <section id="process" className="section-shell bg-bg-main">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {content?.eyebrow || "How It Works"}
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            {content?.title || "A Clear Look At How We Guide You To Success"}
          </h2>
        </div>

        <div className="relative mt-14 sm:mt-16">
          {/* Connector line — desktop horizontal */}
          <div
            className="pointer-events-none absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-border md:block lg:top-7"
            aria-hidden="true"
          />

          {/* Connector line — mobile vertical timeline */}
          <div
            className="pointer-events-none absolute top-6 bottom-6 left-1/2 w-px -translate-x-1/2 bg-border md:hidden"
            aria-hidden="true"
          />

          <ol
            className="grid gap-10 md:grid-cols-4 md:gap-6"
            data-reveal-stagger="up"
          >
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={step.num}
                  className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 md:flex md:flex-col md:items-center md:text-center"
                >
                  {/* Left text (odd steps on mobile) */}
                  <div
                    className={`md:hidden ${
                      isLeft ? "text-right" : "invisible pointer-events-none"
                    }`}
                    aria-hidden={!isLeft}
                  >
                    {isLeft ? (
                      <StepCopy title={step.title} description={step.description} align="right" />
                    ) : null}
                  </div>

                  {/* Center circle */}
                  <span className="process-step-circle relative z-10 mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-white lg:h-14 lg:w-14 lg:text-base">
                    {step.num}
                  </span>

                  {/* Right text (even steps on mobile) */}
                  <div
                    className={`md:hidden ${
                      !isLeft ? "text-left" : "invisible pointer-events-none"
                    }`}
                    aria-hidden={isLeft}
                  >
                    {!isLeft ? (
                      <StepCopy title={step.title} description={step.description} align="left" />
                    ) : null}
                  </div>

                  {/* Desktop copy under circle */}
                  <div className="mt-5 hidden md:block">
                    <h3 className="text-lg font-medium tracking-tight text-secondary">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[200px] text-sm leading-relaxed text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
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

function StepCopy({ title, description, align }) {
  return (
    <>
      <h3 className="text-base font-medium tracking-tight text-secondary sm:text-lg">
        {title}
      </h3>
      <p
        className={`mt-1.5 text-sm leading-relaxed text-text-secondary ${
          align === "right" ? "ml-auto" : "mr-auto"
        } max-w-[9.5rem] sm:max-w-[11rem]`}
      >
        {description}
      </p>
    </>
  );
}
