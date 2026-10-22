import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { getPublishedServices, getServiceBySlug } from "@/lib/content";

export async function generateStaticParams() {
  try {
    const services = await getPublishedServices();
    return services.map((service) => ({ slug: service.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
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
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
