import Image from "next/image";
import Link from "next/link";
import HeroParticles from "@/components/HeroParticles";
import TypeWriter from "@/components/TypeWriter";

const CHECKLIST = [
  "Website & UI Audit",
  "SEO Growth Plan",
  "Custom Software Roadmap",
];

const AVATARS = [
  { src: "/images/men-1.webp", alt: "Client 1" },
  { src: "/images/men-2.webp", alt: "Client 2" },
  { src: "/images/men-3.webp", alt: "Client 3" },
  { src: "/images/men-1.webp", alt: "Client 4" },
];

const HERO_HEADLINE = "Digital Products & Growth Solutions for Modern Businesses";

export default function Hero() {
  return (
    <section id="home" className="hero-section relative overflow-hidden">
      {/* Left: brand color wash */}
      <div
        className="hero-left-glow pointer-events-none absolute inset-y-0 left-0 z-0 w-full lg:w-[58%]"
        aria-hidden="true"
      />

      {/* Right: white + particles only */}
      <div className="hero-right-panel pointer-events-none absolute inset-y-0 right-0 z-0 w-full lg:w-[55%]">
        <HeroParticles />
      </div>

      <div className="section-shell relative z-10 mx-auto max-w-7xl py-8 sm:py-10 lg:py-6">
        {/* Mobile: stack (text → image). Desktop: side by side */}
        <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[640px] lg:grid-cols-2 lg:gap-8">
          {/* Left / top copy */}
          <div className="hero-fade-up relative z-10 flex max-w-xl flex-col">
            <p
              className="hero-line flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-primary uppercase sm:text-[13px]"
              style={{ "--hero-line-delay": "0.05s" }}
            >
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Software, Websites & SEO That Scale
            </p>

            <TypeWriter
              text={HERO_HEADLINE}
              className="mt-4 min-h-[3.2em] text-4xl font-medium leading-[1.2] tracking-tight text-secondary sm:min-h-[2.6em] sm:text-5xl lg:text-[3.15rem]"
              speed={26}
              startDelay={280}
            />

            <p
              className="hero-line mt-5 max-w-lg text-base font-normal leading-relaxed text-text-secondary sm:text-lg"
              style={{ "--hero-line-delay": "1.85s" }}
            >
              Devlix builds custom software, high-performing websites, and SEO
              strategies that help brands get discovered, convert visitors, and
              grow with confidence.
            </p>

            <div
              className="hero-line mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
              style={{ "--hero-line-delay": "2.15s" }}
            >
              <Link
                href="/services"
                className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium"
              >
                Explore Services
              </Link>
              <Link
                href="#contact"
                className="btn-scale-fill btn-scale-fill--outline inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium"
              >
                Book a Consultation
              </Link>
            </div>

            <div
              className="hero-trusted hero-line mt-10 flex flex-wrap items-center gap-4 lg:mt-12"
              style={{ "--hero-line-delay": "2.4s" }}
            >
              <div className="flex items-center">
                {AVATARS.map((avatar, index) => (
                  <span
                    key={`${avatar.src}-${index}`}
                    className={`relative h-10 w-10 overflow-hidden rounded-full border-2 border-white ${
                      index > 0 ? "-ml-2.5" : ""
                    }`}
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5">
                  <Stars />
                  <span className="text-sm font-medium text-white">4.8/5</span>
                </div>
                <p className="text-sm font-normal text-white">
                  Trusted by 1,000+ Businesses
                </p>
              </div>
            </div>
          </div>

          {/* Image + schedule — below text on mobile, right on desktop */}
          <div className="hero-fade-up-delayed relative z-0 w-full">
            <div className="pointer-events-none relative aspect-[4/3] max-h-[300px] w-full overflow-hidden sm:aspect-[3/4] sm:max-h-none lg:aspect-auto lg:min-h-[560px]">
              <Image
                src="/images/hero-img.webp"
                alt="Devlix software and web development workspace"
                fill
                className="hero-media-fade object-cover object-[center_35%]"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <div className="hero-glass-card pointer-events-auto absolute inset-x-3 bottom-3 z-20 rounded-xl p-3.5 sm:inset-x-auto sm:right-[30px] sm:bottom-[30px] sm:w-[min(100%,260px)] sm:p-5">
                <h2 className="text-sm font-medium text-white sm:text-lg">
                  Free Consultation
                </h2>

                <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
                  {CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-normal text-white sm:gap-2.5 sm:text-sm"
                    >
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#contact"
                  className="btn-scale-fill btn-scale-fill--primary mt-3 flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-medium sm:mt-4 sm:py-2.5"
                >
                  Schedule Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/25 text-mint">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 13l4 4L19 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Stars() {
  return (
    <span className="flex items-center gap-0.5 text-white" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.4 6.5L12 16.9 6 20.3l1.4-6.5L2.5 9.3l6.6-.7L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}
