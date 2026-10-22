"use client";

import Link from "next/link";
import { useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";

const FAQS = [
  {
    q: "How long does it take to build a website?",
    a: "It usually takes between 2 to 6 weeks depending on the size and complexity of the project.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. We provide maintenance, updates, and priority support packages after launch so your product stays fast and secure.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. We audit your current site, keep what works, and rebuild the experience with modern UI, performance, and SEO in mind.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Every project we ship is fully responsive — tested across phones, tablets, and desktops for a smooth experience.",
  },
];

const CTA_POINTS = ["Web Design", "Development", "Digital Marketing"];

export default function FAQ({ content }) {
  const [open, setOpen] = useState(0);
  const faqs = content?.items?.length ? content.items : FAQS;
  const ctaPoints = content?.ctaPoints?.length ? content.ctaPoints : CTA_POINTS;

  return (
    <section
      id="faq"
      className="section-shell overflow-hidden rounded-t-[2rem] bg-bg-light sm:rounded-t-[2.5rem]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:items-start">
        <div data-reveal="left">
          <h2 className="text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            {content?.title || "Frequently Asked Questions"}
          </h2>

          <div className="mt-8 space-y-3" data-reveal-stagger="up">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={item.q}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 80}ms` }}
                  className="overflow-hidden rounded-2xl border border-border bg-bg-main"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15px] font-medium text-secondary sm:text-base">
                      {item.q}
                    </span>
                    <FiChevronDown
                      size={18}
                      className={`shrink-0 text-primary transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary sm:px-6">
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
          <h3 className="text-2xl font-medium tracking-tight sm:text-[1.65rem]">
            Have a Project in Mind?
          </h3>
          <p className="mt-2 text-sm text-white/70">
            Let&apos;s turn your ideas into digital reality.
          </p>

          <ul className="mt-8 space-y-3.5">
            {ctaPoints.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/25 text-primary">
                  <FiCheck size={14} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <Link
            href="#contact"
            className="btn-scale-fill btn-scale-fill--primary mt-9 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium"
          >
            <span className="relative z-10">Get a Free Quote</span>
          </Link>
        </aside>
      </div>
    </section>
  );
}
