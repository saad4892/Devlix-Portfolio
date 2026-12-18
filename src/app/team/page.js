import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import ScrollAnimations from "@/components/ScrollAnimations";
import ServicesEstimate from "@/components/ServicesEstimate";
import TeamPageHero from "@/components/TeamPageHero";
import { getHomeSection, getPublishedTeam } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Team | Devlix",
  description:
    "Meet the Devlix team — designers and engineers building software, websites, and growth systems.",
  path: "/team",
});

export default async function TeamPage() {
  const [members, newsletter, contact] = await Promise.all([
    getPublishedTeam(),
    getHomeSection("newsletter"),
    getHomeSection("contact"),
  ]);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />
      <TeamPageHero />

      <section id="team-grid" className="services-page-panel section-shell bg-bg-light">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center" data-reveal="up">
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
              Our People
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
              Meet the team behind the work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              Open a profile for experience, skills, and how to connect.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member, index) => (
              <Link
                key={member.slug}
                href={`/team/${member.slug}`}
                className="team-card card-scale-fill group items-center rounded-3xl border border-border bg-bg-main px-6 py-10 text-center shadow-[0_12px_40px_rgba(39,55,62,0.06)] hover:border-transparent"
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 80}ms` }}
              >
                <div className="relative z-10 mx-auto flex h-40 w-40 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full bg-bg-cyan transition-colors duration-300 group-hover:bg-white/15"
                    aria-hidden="true"
                  />
                  <div className="relative h-32 w-32 overflow-hidden rounded-full ring-4 ring-bg-main shadow-md">
                    <Image
                      src={member.image || "/images/men-1.webp"}
                      alt={member.name}
                      fill
                      sizes="128px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <h2 className="relative z-10 mt-5 text-lg font-medium tracking-tight text-secondary transition-colors group-hover:text-white">
                  {member.name}
                </h2>
                <p className="relative z-10 mt-1 text-sm text-text-secondary transition-colors group-hover:text-white/85">
                  {member.role}
                </p>
                <span className="relative z-10 mt-5 inline-flex text-xs font-medium tracking-[0.12em] text-primary uppercase transition-colors group-hover:text-white">
                  View profile →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServicesEstimate />
      <Newsletter content={newsletter} />
      <Contact content={contact} />
    </main>
  );
}
