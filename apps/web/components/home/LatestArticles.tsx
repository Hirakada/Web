import Link from "next/link";

import type { BlogPost } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";

export default function LatestArticles({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <h2>Latest Articles</h2>
          <Link
            href="/blog"
            className="shrink-0 text-sm font-semibold text-(--text-high-emphasis) underline underline-offset-4"
          >
            View All Articles
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
