import Link from "next/link";

import type { BlogPost } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";

export default function LatestArticles({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto w-full">
        <div className="flex flex-wrap items-end justify-between gap-5 pt-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
              From the journal
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-(--text-heading) md:text-3xl">
              Latest articles
            </h2>
          </div>
          <Link
            href="/journal"
            className="min-h-11 shrink-0 border-b border-(--color-border-strong) py-3 text-sm font-semibold text-(--text-high-emphasis) transition-colors hover:text-(--text-medium-emphasis)"
          >
            View all articles
          </Link>
        </div>
        <div className="mt-8 grid items-start gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, index) => (
            <BlogCard
              key={post.id}
              post={post}
              ratioClassName={
                index === 0 ? "aspect-[3/2]" : "aspect-[3/2]"
              }
              className={
                index === 0
                  ? "sm:col-span-2 lg:col-span-3"
                  : ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
