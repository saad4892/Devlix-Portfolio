import { Suspense } from "react";
import Hero from "@/components/Hero";
import HomeRest from "@/components/HomeRest";
import ScrollAnimations from "@/components/ScrollAnimations";
import { getHomeSection } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const hero = await getHomeSection("hero");

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero Image uses priority/fetchPriority — Next emits the correct
          responsive preload itself; a manual preload only duplicated it. */}
      <ScrollAnimations />
      <Hero content={hero} />
      <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
        <HomeRest />
      </Suspense>
    </main>
  );
}
