import type { Metadata } from "next";

import BlogCard from "@/components/blog/BlogCard";
import BlogFetchDebug from "@/components/blog/BlogFetchDebug";
import { BlogDataError, getPublishedPosts } from "@/lib/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles about UI/UX design, frontend development, brand identity, and digital strategy.",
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

  console.info("[Hirakada Blog Listing]", {
    schema: "blog",
    table: "posts",
    source: "blog_page",
    stage: "fetch",
    status: "started",
  });

  try {
    posts = await getPublishedPosts();
    console.info("[Hirakada Blog Listing]", {
      schema: "blog",
      table: "posts",
      source: "blog_page",
      stage: "fetch",
      status: "success",
      count: posts.length,
    });
  } catch (error) {
    console.error("[Hirakada Blog Listing]", {
      schema: "blog",
      table: "posts",
      source: "blog_page",
      stage: "fetch",
      status: "failed",
      error:
        error instanceof BlogDataError
          ? error.details
          : {
              message:
                error instanceof Error ? error.message : "Unknown blog listing error",
            },
    });
    return (
      <section className="px-(--global-padding-x) py-(--section-padding-y)">
        <BlogFetchDebug status="failed" />
        <div className="mx-auto w-full max-w-7xl">
          <h1>Blog</h1>
          <p className="mt-4 text-(--text-medium-emphasis)">
            Articles are temporarily unavailable. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <BlogFetchDebug status="success" count={posts.length} />
      <div className="mx-auto w-full max-w-7xl">
        <h1>Blog</h1>
        {posts.length === 0 ? (
          <p className="mt-6 text-(--text-medium-emphasis)">
            There are no published articles yet.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
