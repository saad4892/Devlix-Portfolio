import { permanentRedirect } from "next/navigation";

/** Legacy `/pages/:slug` → `/:slug` */
export default async function LegacyCmsPageRedirect({ params }) {
  const { slug } = await params;
  permanentRedirect(`/${slug}`);
}
