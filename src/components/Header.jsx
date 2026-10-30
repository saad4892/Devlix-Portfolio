"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { optimizeImageUrl } from "@/lib/imageUrl";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Team", href: "/team" },
  { label: "Packages", href: "/#packages" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

const UTILITY_LINKS = [
  { label: "FAQ", href: "/#faq" },
  { label: "Newsletter", href: "/#newsletter" },
];

export default function Header({ settings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const onServices = pathname === "/services";
  const email = settings?.email || "hello@devlix.com";
  const hours = settings?.hours || "Mon – Fri: 9:00 AM – 6:00 PM";
  const logoUrl = optimizeImageUrl(
    settings?.logoUrl || "/images/devlix-logo.png",
    { width: 280, quality: 65 }
  );
  const navLinks = settings?.navLinks?.length ? settings.navLinks : NAV_LINKS;
  const headerCta = {
    label: settings?.headerCta?.label || "Get Consultation",
    href: settings?.headerCta?.href || "/#contact",
  };
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return undefined;
    lastY.current = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (open || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const delta = y - lastY.current;
        setScrolled(y > 24);
        if (y < 80) setNavHidden(false);
        else if (delta > 6) setNavHidden(true);
        else if (delta < -6) setNavHidden(false);
        lastY.current = y;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, isAdmin]);

  useEffect(() => {
    if (isAdmin) return undefined;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, isAdmin]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Top utility bar — scrolls away, never sticky */}
      <div className="bg-secondary text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6 lg:px-8 sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/90">
            <a
              href={`mailto:${email}`}
              className="link-underline link-underline--primary inline-flex items-center gap-2 leading-none transition-colors hover:text-primary"
            >
              <MailIcon />
              <span>{email}</span>
            </a>
            <span className="inline-flex items-center gap-2 leading-none">
              <ClockIcon />
              <span>{hours}</span>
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

      {/* Main nav — sticky only when scrolling back up */}
      <header
        className={`site-header sticky top-0 z-50 w-full border-b border-border bg-bg-main transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          navHidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "site-header--scrolled" : ""}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="Devlix home">
            <Image
              src={logoUrl}
              alt="Devlix Solution"
              width={150}
              height={42}
              className="h-9 w-auto object-contain sm:h-10"
              sizes="150px"
              quality={65}
              unoptimized={logoUrl.includes("res.cloudinary.com")}
            />
          </Link>

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                className={`link-underline link-underline--primary text-[15px] font-medium transition-colors hover:text-primary ${
                  (onServices && link.href === "/services") ||
                  (!onServices && link.href === "/#home")
                    ? "text-primary"
                    : "text-text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={headerCta.href}
              className="btn-scale-fill btn-scale-fill--primary hidden rounded-full px-5 py-2.5 text-sm font-medium sm:inline-flex"
            >
              {headerCta.label}
            </Link>

            <button
              type="button"
              className="menu-toggle inline-flex h-10 w-10 items-center justify-center text-secondary lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <span className="flex w-[22px] flex-col items-start gap-[5px]" aria-hidden="true">
                <span className="h-[2px] w-full rounded-full bg-secondary" />
                <span className="h-[2px] w-[70%] rounded-full bg-secondary" />
                <span className="h-[2px] w-[45%] rounded-full bg-secondary" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu — slides in from right */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-secondary/45 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Close menu backdrop"
          onClick={closeMenu}
        />

        <aside
          id="mobile-nav"
          className={`mobile-menu-panel absolute inset-y-0 right-0 flex w-full max-w-none flex-col bg-bg-main shadow-[-12px_0_40px_rgba(39,55,62,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <Link href="/" onClick={closeMenu} aria-label="Devlix home">
              <Image
                src={logoUrl}
                alt="Devlix Solution"
                width={140}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <button
              type="button"
              className="menu-close inline-flex h-11 w-11 items-center justify-center rounded-full bg-bg-cyan text-primary transition-colors hover:bg-primary hover:text-white"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6" aria-label="Mobile">
            {navLinks.map((link) => {
              const active =
                (onServices && link.href === "/services") ||
                (!onServices && link.href === "/#home");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-3.5 text-lg font-medium transition-colors ${
                    active
                      ? "bg-bg-cyan text-primary"
                      : "text-secondary hover:bg-bg-light hover:text-primary"
                  }`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-4 border-t border-border pt-4">
              {UTILITY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-text-secondary transition-colors hover:bg-bg-light hover:text-primary"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="border-t border-border px-5 py-5">
            <Link
              href={headerCta.href}
              className="btn-scale-fill btn-scale-fill--primary flex w-full items-center justify-center rounded-full px-5 py-3.5 text-sm font-medium"
              onClick={closeMenu}
            >
              {headerCta.label}
            </Link>
          </div>
        </aside>
      </div>
    </>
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
