import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service | Devlix" };
  }
  return {
    title: `${service.title} | Devlix`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
