import { Suspense } from "react";
import Hero from "@/components/Hero";
import HomeRest from "@/components/HomeRest";
import ScrollAnimations from "@/components/ScrollAnimations";
import { getHomeSection } from "@/lib/content";
import { optimizeImageUrl } from "@/lib/imageUrl";

export const revalidate = 60;

export default async function Home() {
  const hero = await getHomeSection("hero");
  const heroSrc = optimizeImageUrl(hero?.image || "/images/hero-img.webp", {
    width: 960,
    quality: 68,
  });

  return (
    <main className="flex flex-1 flex-col">
      {/* Direct preload of LCP candidate (Cloudinary or local) */}
      <link rel="preload" as="image" href={heroSrc} fetchPriority="high" />
      <ScrollAnimations />
      <Hero content={hero} />
      <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
        <HomeRest />
      </Suspense>
    </main>
  );
}
