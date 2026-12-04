"use client";

import { useEffect, useMemo, useState } from "react";

import BlogCard from "@/components/blog/BlogCard";
import type { BlogPost } from "@/lib/blog";

const PAGE_SIZE = 6;

export default function BlogArticleGrid({
  posts,
}: {
  posts: BlogPost[];
}) {
  const categories = useMemo(
    () =>
      [...new Set(posts.map((post) => post.category).filter(
        (category): category is string => Boolean(category),
      ))].sort((a, b) => a.localeCompare(b)),
    [posts],
  );
  const [activeCategory, setActiveCategory] = useState("All articles");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredPosts = useMemo(
    () =>
      activeCategory === "All articles"
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [activeCategory, posts],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory]);

  if (posts.length === 0) {
    return (
      <p className="border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
        There are no other published articles yet.
      </p>
    );
  }

  return (
    <div>
      {categories.length > 0 && (
        <nav
          aria-label="Filter articles by category"
          className="mb-8 flex gap-2 overflow-x-auto border-b border-(--color-border) pb-4"
        >
          {["All articles", ...categories].map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 shrink-0 border px-3 text-xs font-medium transition-colors ${
                  active
                    ? "border-(--color-border-strong) bg-(--color-primary-subtle) text-(--text-high-emphasis)"
                    : "border-transparent text-(--text-muted) hover:text-(--text-high-emphasis)"
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>
      )}

      {filteredPosts.length === 0 ? (
        <p className="border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
          There are no published articles in this category yet.
        </p>
      ) : (
        <>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.slice(0, visibleCount).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          {visibleCount < filteredPosts.length && (
            <button
              type="button"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + PAGE_SIZE, filteredPosts.length),
                )
              }
              className="mt-10 min-h-11 border border-(--color-border) px-5 text-sm font-medium text-(--text-high-emphasis) transition-colors hover:bg-(--color-primary-subtle)"
            >
              Load more articles
            </button>
          )}
        </>
      )}
    </div>
  );
}
