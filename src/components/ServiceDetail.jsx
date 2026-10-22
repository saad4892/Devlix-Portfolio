"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiCheck, FiMinus, FiPlus } from "react-icons/fi";
import HtmlContent from "@/components/HtmlContent";
import ScrollAnimations from "@/components/ScrollAnimations";
import ServiceIcon from "@/components/ServiceIcon";
import ServiceIncludesVisual from "@/components/ServiceIncludesVisual";

function FramedImage({ src, alt, aspect = "aspect-[4/3]", sizes }) {
  return (
    <div className="service-detail-media">
      <div className={`service-detail-frame w-full ${aspect}`}>
        <div className="service-detail-frame__inner">
          <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
        </div>
      </div>
    </div>
  );
}

const FAQ_CTA_POINTS = [
  "Clear scope & timeline",
  "Dedicated project lead",
  "Free estimate call",
];

export default function ServiceDetail({ service }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />

      {/* Hero */}
      <section className="relative min-h-[52vh] overflow-hidden sm:min-h-[58vh]">
        <Image
          src={service.heroImage}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="service-detail-hero-overlay absolute inset-0" aria-hidden="true" />

        <div className="section-shell relative z-10 flex min-h-[52vh] flex-col items-center justify-center py-16 text-center sm:min-h-[58vh]">
          <nav className="flex items-center gap-2 text-xs font-medium text-white/70 sm:text-[13px]">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span className="text-white/35">/</span>
            <Link href="/services" className="transition-colors hover:text-primary">
              Services
            </Link>
            <span className="text-white/35">/</span>
            <span className="text-primary">{service.title}</span>
          </nav>

          <h1 className="mt-5 max-w-4xl text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.15]">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {service.description}
          </p>
          <Link
            href="/services#estimate"
            className="btn-scale-fill btn-scale-fill--primary mt-8 inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
          >
            Get Free Proposal
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="section-shell bg-bg-main">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left">
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
              Intro
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
              Built to Perform. Designed to Scale.
            </h2>
              <HtmlContent
              className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg"
              html={service.intro}
            />
          </div>
          <div data-reveal="right">
            <FramedImage
              src={service.introImage}
              alt={`${service.title} overview`}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section-shell bg-bg-light">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1" data-reveal="left">
            <FramedImage
              src={service.whyImage}
              alt={`Why Devlix for ${service.title}`}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 lg:order-2" data-reveal="right">
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
              Why Devlix
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
              {service.whyTitle}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] text-secondary">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bg-cyan text-primary">
                    <FiCheck size={14} strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's Included — excellence-style + Three.js */}
      <section className="section-shell bg-bg-main">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left">
            <span className="inline-flex rounded-full border border-primary/25 bg-bg-cyan px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
              Capabilities
            </span>
            <h2 className="mt-5 text-3xl font-medium tracking-tight text-secondary sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
              What&apos;s Included
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Everything packed into {service.title.toLowerCase()} — clear deliverables,
              no fluff, ready to ship.
            </p>

            <ul className="mt-8 space-y-3.5" data-reveal-stagger="up">
              {service.capabilities.map((item, index) => (
                <li
                  key={item.title}
                  className="group flex items-center gap-3.5"
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 50}ms` }}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-cyan text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <ServiceIcon type={item.icon} size={20} />
                  </span>
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[15px] font-medium tracking-tight text-secondary sm:text-base">
                    {item.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="service-detail-includes-stage" data-reveal="right">
            <div className="service-detail-includes-stage__glow" aria-hidden="true" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] border border-white/10 bg-secondary shadow-[0_24px_60px_rgba(39,55,62,0.28)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                <span className="ml-3 truncate font-mono text-[11px] text-white/45">
                  inclusions.preview
                </span>
              </div>
              <div className="relative h-[min(340px,42vw)] min-h-[240px] w-full sm:h-[320px]">
                <ServiceIncludesVisual />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                <div>
                  <p className="text-2xl font-medium tracking-tight text-primary">
                    {String(service.capabilities.length).padStart(2, "0")}
                  </p>
                  <p className="text-xs text-white/55">core inclusions</p>
                </div>
                <span className="rounded-full border border-primary/35 bg-primary/15 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-primary uppercase">
                  Live stack
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="service-detail-approach section-shell">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center" data-reveal="up">
            <span className="inline-flex rounded-full border border-primary/30 bg-bg-cyan px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
              Our Approach
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
              How We Deliver {service.title}
            </h2>
          </div>

          <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-20">
            {service.process.map((step, index) => {
              const reverse = index % 2 === 1;
              return (
                <div
                  key={step.title}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
                  data-reveal="up"
                >
                  <div className={reverse ? "lg:order-2" : ""}>
                    <span className="service-detail-step-badge">
                      <span className="service-detail-step-badge__dot" aria-hidden="true" />
                      <span className="service-detail-step-badge__num process-step-circle">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <h3 className="mt-4 text-2xl font-medium tracking-tight text-secondary sm:text-[1.75rem]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-base leading-relaxed text-text-secondary">
                      {step.text}
                    </p>
                  </div>
                  <div className={reverse ? "lg:order-1" : ""}>
                    <FramedImage
                      src={step.image}
                      alt={step.title}
                      aspect="aspect-[16/10]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs — two-column with CTA */}
      <section className="section-shell overflow-hidden rounded-t-[2rem] bg-bg-light sm:rounded-t-[2.5rem]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          <div data-reveal="left">
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
              FAQs
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary">
              Quick answers about {service.title.toLowerCase()} — timelines, process, and what to expect.
            </p>

            <div className="mt-8 space-y-3" data-reveal-stagger="up">
              {service.faqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={item.q}
                    data-reveal="up"
                    style={{ "--reveal-delay": `${index * 80}ms` }}
                    className={`service-detail-faq overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-primary/25 bg-bg-main shadow-[0_10px_30px_rgba(39,55,62,0.06)]"
                        : "border-border bg-bg-main"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[15px] font-medium text-secondary sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen ? "bg-primary text-white" : "bg-bg-cyan text-primary"
                        }`}
                      >
                        {isOpen ? (
                          <FiMinus size={16} strokeWidth={2.4} aria-hidden="true" />
                        ) : (
                          <FiPlus size={16} strokeWidth={2.4} aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-border/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-text-secondary sm:px-6">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside
            className="faq-cta rounded-[1.75rem] bg-secondary p-7 text-white sm:p-8 lg:sticky lg:top-28"
            data-reveal="right"
          >
            <p className="text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
              Still unsure?
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-[1.65rem]">
              Let&apos;s scope your {service.title} project
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Share your goals and we&apos;ll send a clear proposal with timeline and pricing.
            </p>

            <ul className="mt-8 space-y-3.5">
              {FAQ_CTA_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/25 text-primary">
                    <FiCheck size={14} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <Link
              href="/services#estimate"
              className="btn-scale-fill btn-scale-fill--primary mt-9 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium"
            >
              <span className="relative z-10">Request Free Quote</span>
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
