import type { Metadata } from "next";

import BlogArticleGrid from "@/components/blog/BlogArticleGrid";
import BlogFeaturedArticle from "@/components/blog/BlogFeaturedArticle";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Editorial notes on UI/UX design, frontend development, and building meaningful digital products.",
  alternates: {
    canonical: "https://hirakada.com/blog",
  },
  openGraph: {
    title: "Blog | Hirakada",
    description:
      "Articles about UI/UX design, frontend development, brand identity, and digital strategy.",
    url: "https://hirakada.com/blog",
  },
};

export default async function BlogPage() {
  let posts;

  try {
    posts = await getPublishedPosts();
  } catch {
    return (
      <section className="px-(--global-padding-x) py-(--section-padding-y)">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
            Hirakada / Journal
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Blog
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-(--text-medium-emphasis)">
            Articles are temporarily unavailable. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  const featuredPost = posts[0];

  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto w-full max-w-6xl">
        <header className="relative top-auto z-auto flex-col items-start justify-start border-b border-(--color-border) bg-transparent pb-9 pt-0 backdrop-blur-none md:pb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
            Hirakada / Journal
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Blog
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-(--text-medium-emphasis) md:text-lg md:leading-8">
            Ideas on interface design, frontend craft, and building meaningful
            digital products.
          </p>
        </header>

        {!featuredPost ? (
          <p className="mt-8 border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
            There are no published articles yet.
          </p>
        ) : (
          <>
            <div className="mt-8">
              <BlogFeaturedArticle post={featuredPost} />
            </div>

            <section
              aria-labelledby="latest-articles-heading"
              className="mt-14 border-t border-(--color-border) pt-8 md:mt-20"
            >
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
                    The archive
                  </p>
                  <h2
                    id="latest-articles-heading"
                    className="mt-2 text-2xl font-semibold text-(--text-heading) md:text-3xl"
                  >
                    More articles
                  </h2>
                </div>
                <p className="text-sm text-(--text-muted)">
                  {posts.length - 1}{" "}
                  {posts.length === 2 ? "article" : "articles"}
                </p>
              </div>
              <BlogArticleGrid posts={posts.slice(1)} />
            </section>
          </>
        )}
      </div>
    </section>
  );
}
