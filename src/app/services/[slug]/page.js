import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import ServiceDetail from "@/components/ServiceDetail";
import { getPublishedServices, getServiceBySlug } from "@/lib/content";
import { JsonLd, serviceSchema } from "@/lib/schema";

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
  return pageMetadata({
    title: `${service.title} | Devlix`,
    description: service.description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  return (<><JsonLd data={serviceSchema(service)} /><ServiceDetail service={service} /></>);
}
