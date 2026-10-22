"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  FiBriefcase,
  FiBookOpen,
  FiMapPin,
  FiMessageCircle,
  FiUserPlus,
} from "react-icons/fi";
import ScrollAnimations from "@/components/ScrollAnimations";

function SocialChip({ href, label, children }) {
  if (!href || href === "#") return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-main text-text-secondary transition hover:border-primary hover:bg-primary hover:text-white"
    >
      {children}
    </a>
  );
}

function ProfileCard({ title, children, action }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-bg-main">
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-4 sm:px-6">
        <h2 className="text-lg font-medium tracking-tight text-secondary sm:text-xl">
          {title}
        </h2>
        {action || null}
      </div>
      <div className="px-5 py-5 sm:px-6 sm:py-6">{children}</div>
    </section>
  );
}

export default function TeamDetail({ member }) {
  const socials = member.socials || {};
  const cover = member.coverImage || "/images/portfolio-bg-1.webp";
  const photo = member.image || "/images/men-1.webp";
  const experience = member.experience || [];
  const education = member.education || [];
  const skills = member.skills || [];
  const connectHref =
    socials.linkedin && socials.linkedin !== "#"
      ? socials.linkedin
      : "/#contact";
  const connectExternal = connectHref.startsWith("http");

  return (
    <main className="flex flex-1 flex-col bg-bg-light">
      <ScrollAnimations />

      <div className="section-shell !pt-6 !pb-12 sm:!pt-8">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[1fr_300px] lg:items-start lg:gap-6">
          <div className="space-y-5">
            {/* Profile header — LinkedIn / Facebook style */}
            <section
              className="overflow-hidden rounded-2xl border border-border bg-bg-main"
              data-reveal="up"
            >
              <div className="relative h-40 sm:h-52 md:h-56">
                <Image
                  src={cover}
                  alt=""
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1152px) 100vw, 852px"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-secondary/50 via-secondary/10 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="relative px-5 pb-6 sm:px-7 sm:pb-7">
                <div className="-mt-[4.25rem] flex flex-col gap-4 sm:-mt-20 sm:flex-row sm:items-end sm:justify-between">
                  <div className="relative h-[7.5rem] w-[7.5rem] shrink-0 overflow-hidden rounded-full border-[5px] border-bg-main bg-bg-cyan sm:h-36 sm:w-36">
                    <Image
                      src={photo}
                      alt={member.name}
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="144px"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:pb-1">
                    {connectExternal ? (
                      <a
                        href={connectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-scale-fill btn-scale-fill--primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                      >
                        <FiUserPlus size={16} />
                        Connect
                      </a>
                    ) : (
                      <Link
                        href={connectHref}
                        className="btn-scale-fill btn-scale-fill--primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                      >
                        <FiUserPlus size={16} />
                        Connect
                      </Link>
                    )}
                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-2 rounded-full border border-primary bg-bg-cyan px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-primary hover:text-white"
                    >
                      <FiMessageCircle size={16} />
                      Message
                    </Link>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5">
                  <h1 className="text-2xl font-medium tracking-tight text-secondary sm:text-3xl">
                    {member.name}
                  </h1>
                  <p className="mt-1.5 text-[15px] leading-snug text-text-secondary sm:text-base">
                    {member.headline || member.role}
                  </p>
                  {member.location ? (
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-text-secondary">
                      <FiMapPin size={14} className="text-primary" />
                      {member.location}
                      <span className="text-border">·</span>
                      <span className="font-medium text-primary">Devlix</span>
                    </p>
                  ) : (
                    <p className="mt-2 text-sm font-medium text-primary">Devlix</p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <SocialChip href={socials.linkedin} label="LinkedIn">
                      <FaLinkedinIn size={14} />
                    </SocialChip>
                    <SocialChip href={socials.twitter} label="X / Twitter">
                      <FaXTwitter size={14} />
                    </SocialChip>
                    <SocialChip href={socials.github} label="GitHub">
                      <FaGithub size={14} />
                    </SocialChip>
                    <SocialChip href={socials.website} label="Website">
                      <FaGlobe size={14} />
                    </SocialChip>
                  </div>
                </div>
              </div>
            </section>

            {/* About */}
            {member.about ? (
              <div data-reveal="up">
                <ProfileCard title="About">
                  <p className="text-[15px] leading-relaxed text-text-secondary whitespace-pre-line sm:text-base">
                    {member.about}
                  </p>
                </ProfileCard>
              </div>
            ) : null}

            {/* Experience */}
            {experience.length ? (
              <div data-reveal="up">
                <ProfileCard title="Experience">
                  <ul className="space-y-0">
                    {experience.map((exp, index) => (
                      <li
                        key={`${exp.title}-${index}`}
                        className={`flex gap-4 ${
                          index < experience.length - 1
                            ? "border-b border-border pb-5 mb-5"
                            : ""
                        }`}
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-cyan text-primary">
                          <FiBriefcase size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[15px] font-medium text-secondary sm:text-base">
                            {exp.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-text-secondary">
                            {exp.company}
                            {exp.location ? ` · ${exp.location}` : ""}
                          </p>
                          {(exp.startDate || exp.endDate) && (
                            <p className="mt-1 text-xs text-text-secondary/75">
                              {[exp.startDate, exp.endDate || "Present"]
                                .filter(Boolean)
                                .join(" – ")}
                            </p>
                          )}
                          {exp.description ? (
                            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                              {exp.description}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </ProfileCard>
              </div>
            ) : null}

            {/* Education */}
            {education.length ? (
              <div data-reveal="up">
                <ProfileCard title="Education">
                  <ul className="space-y-0">
                    {education.map((edu, index) => (
                      <li
                        key={`${edu.school}-${index}`}
                        className={`flex gap-4 ${
                          index < education.length - 1
                            ? "border-b border-border pb-5 mb-5"
                            : ""
                        }`}
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-cyan text-primary">
                          <FiBookOpen size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[15px] font-medium text-secondary sm:text-base">
                            {edu.school}
                          </h3>
                          <p className="mt-0.5 text-sm text-text-secondary">
                            {[edu.degree, edu.field].filter(Boolean).join(" · ")}
                          </p>
                          {(edu.startDate || edu.endDate) && (
                            <p className="mt-1 text-xs text-text-secondary/75">
                              {[edu.startDate, edu.endDate]
                                .filter(Boolean)
                                .join(" – ")}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </ProfileCard>
              </div>
            ) : null}

            {/* Skills */}
            {skills.length ? (
              <div data-reveal="up">
                <ProfileCard title="Skills">
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-bg-light px-4 py-1.5 text-sm font-medium text-secondary transition hover:border-primary hover:text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </ProfileCard>
              </div>
            ) : null}
          </div>

          {/* Right sidebar — LinkedIn style */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <section
              className="overflow-hidden rounded-2xl border border-border bg-bg-main p-5"
              data-reveal="right"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-primary/25">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-secondary">
                    {member.name}
                  </p>
                  <p className="truncate text-xs text-text-secondary">
                    {member.role}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                Want to collaborate with {member.name.split(" ")[0]} on your next
                project?
              </p>
              <Link
                href="/#contact"
                className="btn-scale-fill btn-scale-fill--primary mt-4 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium"
              >
                Get in touch
              </Link>
            </section>

            {skills.length ? (
              <section
                className="overflow-hidden rounded-2xl border border-border bg-bg-main p-5"
                data-reveal="right"
              >
                <h3 className="text-sm font-medium text-secondary">Top skills</h3>
                <ul className="mt-3 space-y-2">
                  {skills.slice(0, 5).map((skill) => (
                    <li
                      key={skill}
                      className="rounded-xl border border-border/80 bg-bg-light px-3 py-2 text-sm text-text-secondary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section
              className="overflow-hidden rounded-2xl border border-border bg-bg-main p-5"
              data-reveal="right"
            >
              <h3 className="text-sm font-medium text-secondary">More from Devlix</h3>
              <div className="mt-3 space-y-2">
                <Link
                  href="/team"
                  className="block rounded-xl border border-border/80 bg-bg-light px-3 py-2.5 text-sm text-text-secondary transition hover:border-primary hover:text-primary"
                >
                  View full team →
                </Link>
                <Link
                  href="/portfolio"
                  className="block rounded-xl border border-border/80 bg-bg-light px-3 py-2.5 text-sm text-text-secondary transition hover:border-primary hover:text-primary"
                >
                  See our work →
                </Link>
                <Link
                  href="/services"
                  className="block rounded-xl border border-border/80 bg-bg-light px-3 py-2.5 text-sm text-text-secondary transition hover:border-primary hover:text-primary"
                >
                  Our services →
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
