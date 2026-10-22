import { notFound } from "next/navigation";
import TeamDetail from "@/components/TeamDetail";
import { getPublishedTeam, getTeamMemberBySlug } from "@/lib/content";

export async function generateStaticParams() {
  try {
    const members = await getPublishedTeam();
    return members.map((m) => ({ slug: m.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) return { title: "Team | Devlix" };
  return {
    title: `${member.name} | Devlix Team`,
    description: member.headline || member.about || member.role,
  };
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) notFound();
  return <TeamDetail member={member} />;
}
