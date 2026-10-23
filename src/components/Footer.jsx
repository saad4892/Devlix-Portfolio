"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { getSocialIcon, normalizeSocialLinks } from "@/lib/socialIcons";

const QUICK_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Team", href: "/team" },
  { label: "Packages", href: "/#packages" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer({ settings }) {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const email = settings?.email || "hello@devlix.com";
  const phone = settings?.phone || "+92 300 0000000";
  const address = settings?.address || "Lahore, Pakistan";
  const footerText =
    settings?.footerText ||
    "Software, websites, and growth solutions that help modern businesses ship faster and scale with confidence.";
  const copyrightText =
    settings?.copyrightText || "Built with care for modern brands.";
  const logoUrl =
    settings?.footerLogoUrl || "/images/devlix-logo-white.png";
  const socialLinks = normalizeSocialLinks(settings);
  const quickLinks = settings?.footerLinks?.length
    ? settings.footerLinks
    : settings?.navLinks?.length
      ? settings.navLinks.filter((l) => l.href !== "/#home")
      : QUICK_LINKS;

  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src={logoUrl}
                alt="Devlix"
                width={120}
                height={36}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {footerText}
            </p>
            {socialLinks.length ? (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {socialLinks.map((item, index) => {
                  const Icon = getSocialIcon(item.icon);
                  const href = item.href.startsWith("mailto:")
                    ? item.href
                    : item.href;
                  return (
                    <Link
                      key={`${item.label}-${index}`}
                      href={href || "#"}
                      aria-label={item.label || "Social link"}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                    >
                      <Icon size={15} />
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div>
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="link-underline link-underline--primary text-sm text-white/75 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Get in Touch
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <FiMapPin size={16} className="mt-0.5 shrink-0 text-primary" />
                {address}
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="link-underline link-underline--primary inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <FiMail size={16} className="shrink-0 text-primary" />
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="link-underline link-underline--primary inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <FiPhone size={16} className="shrink-0 text-primary" />
                  {phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-white/55 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© {year} Devlix. All rights reserved.</p>
          <p>{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}
