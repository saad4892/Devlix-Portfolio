"use client";

import Link from "next/link";
import { useState } from "react";
import { FiCheck } from "react-icons/fi";

const PLANS = [
  {
    name: "Starter",
    description: "Perfect for small projects",
    monthly: 99,
    weekly: 29,
    features: ["1 Website", "Responsive Design", "Basic SEO", "Contact Form"],
    featured: false,
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses",
    monthly: 199,
    weekly: 59,
    features: [
      "5 Pages Website",
      "Advanced SEO",
      "Speed Optimization",
      "Priority Support",
    ],
    featured: true,
  },
  {
    name: "Business",
    description: "Advanced solution for teams",
    monthly: 399,
    weekly: 119,
    features: [
      "Unlimited Pages",
      "E-commerce Ready",
      "Analytics Integration",
      "Dedicated Support",
    ],
    featured: false,
  },
];

export default function Packages() {
  const [billing, setBilling] = useState("monthly");
  const periodLabel = billing === "monthly" ? "Month" : "Week";

  return (
    <section id="packages" className="section-shell bg-bg-light">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Pricing Plans
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Flexible Plans for Every Business
          </h2>
        </div>

        <div
          className="mt-8 flex justify-center"
          data-reveal="fade"
        >
          <div
            className="inline-flex rounded-full border border-border bg-bg-main p-1 shadow-sm"
            role="group"
            aria-label="Billing period"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                billing === "monthly"
                  ? "bg-primary text-white shadow-sm"
                  : "text-text-secondary hover:text-secondary"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("weekly")}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                billing === "weekly"
                  ? "bg-primary text-white shadow-sm"
                  : "text-text-secondary hover:text-secondary"
              }`}
            >
              Weekly
            </button>
          </div>
        </div>

        <div
          className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-end lg:gap-7"
          data-reveal-stagger="up"
        >
          {PLANS.map((plan, index) => {
            const price = billing === "monthly" ? plan.monthly : plan.weekly;

            return (
              <article
                key={plan.name}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 110}ms` }}
                className={`package-card group relative flex flex-col rounded-[1.75rem] border p-7 sm:p-8 ${
                  plan.featured
                    ? "z-10 border-transparent bg-primary pt-[calc(1.75rem+24px)] text-white shadow-[0_18px_44px_rgba(54,178,204,0.3)] sm:pt-[calc(2rem+24px)]"
                    : "border-border bg-bg-main text-secondary shadow-none"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute top-5 right-5 rounded-full bg-secondary px-3 py-1 text-[11px] font-medium tracking-wide text-white uppercase sm:top-6 sm:right-6">
                    Best Selling
                  </span>
                ) : null}

                <h3
                  className={`text-xl font-medium tracking-tight ${
                    plan.featured ? "text-white pr-24" : "text-secondary"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm ${
                    plan.featured ? "text-white/85" : "text-text-secondary"
                  }`}
                >
                  {plan.description}
                </p>

                <p className="mt-6 flex items-end gap-1.5">
                  <span
                    key={`${plan.name}-${billing}`}
                    className={`package-price text-4xl font-medium tracking-tight sm:text-5xl ${
                      plan.featured ? "text-white" : "text-secondary"
                    }`}
                  >
                    ${price}
                  </span>
                  <span
                    className={`mb-1.5 text-sm ${
                      plan.featured ? "text-white/80" : "text-text-secondary"
                    }`}
                  >
                    /{periodLabel}
                  </span>
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          plan.featured
                            ? "bg-white/20 text-white"
                            : "bg-bg-cyan text-primary"
                        }`}
                      >
                        <FiCheck size={14} strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span
                        className={
                          plan.featured ? "text-white/95" : "text-secondary"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#contact"
                  className={`btn-scale-fill mt-9 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium ${
                    plan.featured
                      ? "btn-scale-fill--secondary"
                      : "btn-scale-fill--primary"
                  }`}
                >
                  <span className="relative z-10">Get Started</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
