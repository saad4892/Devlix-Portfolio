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

      <div className="section-shell relative z-10 mx-auto min-h-[560px] max-w-7xl sm:min-h-[620px] lg:min-h-[640px]">
        {/* Image + glass card (30px from image bottom-right) */}
        <div className="hero-fade-up-delayed absolute top-0 right-4 bottom-0 z-0 w-[calc(100%-2rem)] sm:right-6 sm:w-[calc(100%-3rem)] lg:right-8 lg:w-[min(62%,calc(100%-4rem))]">
          <div className="pointer-events-none relative h-full min-h-[320px] w-full lg:min-h-full">
            <Image
              src="/images/hero-img.webp"
              alt="Devlix software and web development workspace"
              fill
              className="hero-media-fade object-cover object-center"
              priority
              sizes="(max-width: 1024px) 100vw, 62vw"
            />

            <div className="hero-glass-card pointer-events-auto absolute right-[30px] bottom-[30px] z-20 w-[min(100%,260px)] rounded-xl p-4 sm:p-5">
              <h2 className="text-base font-medium text-white sm:text-lg">
                Free Consultation
              </h2>

              <ul className="mt-3 space-y-2.5">
                {CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-white"
                  >
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className="btn-scale-fill btn-scale-fill--primary mt-4 flex w-full items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium"
              >
                Schedule Now
              </Link>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[1] hero-text-veil lg:hidden"
          aria-hidden="true"
        />

        <div className="hero-fade-up relative z-10 flex max-w-xl flex-col pt-2 lg:min-h-[520px] lg:pt-6">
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
              href="#services"
              className="btn-scale-fill btn-scale-fill--primary inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium"
            >
              Explore Services
            </Link>
            <Link
              href="#contact"
              className="btn-scale-fill btn-scale-fill--outline inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Trusted row — bottom left, white text/icons, real photos */}
          <div
            className="hero-trusted hero-line mt-10 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-12"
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
