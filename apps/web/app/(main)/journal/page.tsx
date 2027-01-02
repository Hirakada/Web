import type { Metadata } from "next";

import BlogArticleGrid from "@/components/blog/BlogArticleGrid";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Editorial notes on UI/UX design, frontend development, and building meaningful digital products.",
  alternates: {
    canonical: "https://hirakada.com/journal",
  },
  openGraph: {
    title: "Journal | Hirakada",
    description:
      "Editorial notes on UI/UX design, frontend development, and building meaningful digital products.",
    url: "https://hirakada.com/journal",
  },
};

export default async function BlogPage() {
  let posts;

  try {
    posts = await getPublishedPosts();
  } catch {
    return (
      <section className="px-(--global-padding-x) py-(--section-padding-y)">
        <header className="relative top-auto z-auto mx-auto flex-col items-center justify-center bg-transparent text-center backdrop-blur-none">
          <h1 className="text-display mt-6">Journal</h1>
          <p className="text-body text-muted mx-auto mt-8 max-w-2xl">
            Articles are temporarily unavailable. Please try again later.
          </p>
        </header>
      </section>
    );
  }

  return (
    <section className="w-full px-(--global-padding-x) py-(--section-padding-y)">
      <div className="w-full">
        <header className="relative top-auto z-auto flex-col items-center justify-center border-b border-(--color-border) bg-transparent pb-9 pt-0 text-center backdrop-blur-none md:pb-12">
          <h1 className="text-display mt-6">Journal</h1>
          <p className="text-body text-muted mx-auto mt-8 max-w-3xl">
            Notes on design, technology, and the craft of building meaningful
            digital experiences.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="mt-8 border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
            There are no published articles yet.
          </p>
        ) : (
          <div className="mt-8">
            <BlogArticleGrid posts={posts} />
          </div>
        )}
      </div>
    </section>
  );
}
