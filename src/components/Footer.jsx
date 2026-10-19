import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiGithub, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const QUICK_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Packages", href: "/#packages" },
  { label: "Blogs", href: "/#blogs" },
  { label: "Contact", href: "/#contact" },
];

const SOCIALS = [
  { href: "#", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "#", label: "X", Icon: FaXTwitter },
  { href: "#", label: "GitHub", Icon: FiGithub },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/images/devlix-logo.png"
                alt="Devlix"
                width={120}
                height={36}
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Software, websites, and growth solutions that help modern
              businesses ship faster and scale with confidence.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIALS.map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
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
                Lahore, Pakistan
              </li>
              <li>
                <a
                  href="mailto:hello@devlix.com"
                  className="link-underline link-underline--primary inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <FiMail size={16} className="shrink-0 text-primary" />
                  hello@devlix.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923000000000"
                  className="link-underline link-underline--primary inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <FiPhone size={16} className="shrink-0 text-primary" />
                  +92 300 0000000
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-white/55 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© {year} Devlix. All rights reserved.</p>
          <p>Built with care for modern brands.</p>
        </div>
      </div>
    </footer>
  );
}
