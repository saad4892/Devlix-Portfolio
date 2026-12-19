import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import TeamDetail from "@/components/TeamDetail";
import { getPublishedTeam, getTeamMemberBySlug } from "@/lib/content";
import { JsonLd, personSchema } from "@/lib/schema";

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
  return pageMetadata({
    title: `${member.name} | Devlix Team`,
    description: member.headline || member.about || member.role,
    path: `/team/${slug}`,
  });
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) notFound();
  return (<><JsonLd data={personSchema(member)} /><TeamDetail member={member} /></>);
}
