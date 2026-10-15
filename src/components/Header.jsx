"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Packages", href: "#packages" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact", href: "#contact" },
];

const UTILITY_LINKS = [
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
  { label: "Newsletter", href: "#newsletter" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="bg-secondary text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6 lg:px-8 sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/90">
            <a
              href="mailto:hello@devlix.com"
              className="link-underline link-underline--primary inline-flex items-center gap-2 leading-none transition-colors hover:text-primary"
            >
              <MailIcon />
              <span>hello@devlix.com</span>
            </a>
            <span className="inline-flex items-center gap-2 leading-none">
              <ClockIcon />
              <span>Mon – Fri: 9:00 AM – 6:00 PM</span>
            </span>
          </div>

          <div className="hidden items-center gap-5 sm:flex">
            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-underline link-underline--primary text-white/85 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-border bg-bg-main">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="#home" className="shrink-0" aria-label="Devlix home">
            <Image
              src="/images/devlix-logo.png"
              alt="Devlix Solution"
              width={150}
              height={42}
              className="h-9 w-auto object-contain sm:h-10"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`link-underline link-underline--primary text-[15px] font-medium transition-colors hover:text-primary ${
                  link.href === "#home" ? "text-primary" : "text-text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className="btn-scale-fill btn-scale-fill--primary hidden rounded-md px-5 py-2.5 text-sm font-medium sm:inline-flex"
            >
              Get Consultation
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-text-primary lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((prev) => !prev)}
            >
              <span className="relative block h-3.5 w-4">
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-secondary transition-all ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 w-full rounded-full bg-secondary transition-opacity ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-secondary transition-all ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="border-t border-border bg-bg-main px-4 py-3 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`link-underline link-underline--primary w-fit rounded-md px-3 py-2.5 text-sm font-medium ${
                    link.href === "#home"
                      ? "bg-bg-cyan text-primary"
                      : "text-text-primary hover:bg-bg-light"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href="#contact"
              className="btn-scale-fill btn-scale-fill--primary mt-2 flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              Get Consultation
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6h16v12H4V6z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4 7l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 8v4.5l3 2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
