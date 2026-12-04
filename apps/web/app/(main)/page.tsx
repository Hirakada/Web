import { createClient } from "@/lib/Supabase/server";

import {
  getCachedAttributes,
  getCachedProjectCards,
} from "@hirakada/cache";

import {
  Hero,
  Skills,
  FeaturedProject,
  About,
} from "@/components/home";
import { principles } from "./journey/data/principles";
import { Principles } from "@/components/home/Principles";
import LatestArticles from "@/components/home/LatestArticles";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createClient();


  const [
    attributes,
    projects,
    latestArticles,
  ] = await Promise.all([
    getCachedAttributes(supabase),
    getCachedProjectCards(supabase),
    getPublishedPosts(3).catch((error) => {
      console.error("Unable to load latest blog articles:", error);
      return [];
    }),
  ]);


  return (
    <>
      <Hero />

      <Skills
        attributes={attributes}
      />

      <About/>

      <FeaturedProject
        projects={projects}
      />

      <Principles
        principles={principles}
      />

      <LatestArticles posts={latestArticles} />
    </>
  );
}