import Image from "next/image";
import Link from "next/link";
import { FaGlobe, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const TEAM = [
  {
    name: "Haseeb Ahmad",
    role: "Frontend",
    image: "/images/team-2.jpeg",
    socials: {
      twitter: "#",
      linkedin: "#",
      website: "#",
    },
  },
  {
    name: "James Carter",
    role: "UI Designer",
    image: "/images/men-1.webp",
    socials: {
      twitter: "#",
      linkedin: "#",
      website: "#",
    },
  },
  {
    name: "Sophie Bennett",
    role: "Backend",
    image: "/images/men-2.webp",
    socials: {
      twitter: "#",
      linkedin: "#",
      website: "#",
    },
  },
  {
    name: "Daniel Brooks",
    role: "Full Stack",
    image: "/images/men-3.webp",
    socials: {
      twitter: "#",
      linkedin: "#",
      website: "#",
    },
  },
];

export default function Team() {
  return (
    <section
      id="team"
      className="section-shell overflow-hidden rounded-t-[2rem] bg-bg-light sm:rounded-t-[2.5rem]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Our Team
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Meet the People Behind The Magic
          </h2>
        </div>

        <div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-stagger="up"
        >
          {TEAM.map((member, index) => (
            <article
              key={member.name}
              className="team-card card-scale-fill group items-center rounded-3xl border border-border px-6 py-10 text-center shadow-[0_12px_40px_rgba(39,55,62,0.06)] hover:border-transparent"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 110}ms` }}
            >
              <div className="relative z-10 mx-auto flex h-44 w-44 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full bg-bg-cyan transition-colors duration-300 group-hover:bg-white/15"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-1 left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary ring-2 ring-bg-main transition-colors duration-300 group-hover:bg-white group-hover:ring-primary"
                  aria-hidden="true"
                />
                <div className="relative h-36 w-36 overflow-hidden rounded-full ring-4 ring-bg-main shadow-md">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="144px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <h3 className="relative z-10 mt-6 text-lg font-medium tracking-tight text-secondary transition-colors duration-300 group-hover:text-white">
                {member.name}
              </h3>
              <p className="relative z-10 mt-1.5 text-sm text-text-secondary transition-colors duration-300 group-hover:text-white/85">
                {member.role}
              </p>

              <div className="relative z-10 mt-6 flex items-center justify-center gap-3">
                <SocialLink href={member.socials.twitter} label={`${member.name} on X`}>
                  <FaXTwitter size={14} />
                </SocialLink>
                <SocialLink href={member.socials.linkedin} label={`${member.name} on LinkedIn`}>
                  <FaLinkedinIn size={14} />
                </SocialLink>
                <SocialLink href={member.socials.website} label={`${member.name} website`}>
                  <FaGlobe size={14} />
                </SocialLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-main text-text-secondary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white"
    >
      {children}
    </Link>
  );
}
