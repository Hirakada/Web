"use client";

import { useMemo, useState } from "react";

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
      Array.from(
        posts.reduce((categoryLabels, post) => {
          const category = post.category?.trim();
          if (category) {
            const normalizedCategory = category.toLocaleLowerCase();
            if (!categoryLabels.has(normalizedCategory)) {
              categoryLabels.set(normalizedCategory, category);
            }
          }
          return categoryLabels;
        }, new Map<string, string>()),
        ([, category]) => category,
      ).sort((a, b) => a.localeCompare(b)),
    [posts],
  );
  const [activeCategory, setActiveCategory] = useState("All articles");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredPosts = useMemo(
    () => {
      const query = search.trim().toLocaleLowerCase();

      return posts.filter((post) => {
        const matchesCategory =
          activeCategory === "All articles" ||
          post.category?.trim().toLocaleLowerCase() ===
            activeCategory.toLocaleLowerCase();
        if (!matchesCategory) {
          return false;
        }

        if (!query) {
          return true;
        }

        return [
          post.title,
          post.excerpt,
          post.category,
          post.content,
        ]
          .filter(Boolean)
          .join(" ")
          .toLocaleLowerCase()
          .includes(query);
      });
    },
    [activeCategory, posts, search],
  );

  if (posts.length === 0) {
    return (
      <p className="border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
        There are no other published articles yet.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-6 max-w-xl">
        <label
          htmlFor="journal-search"
          className="text-sm font-medium text-(--text-high-emphasis)"
        >
          Search articles
        </label>
        <input
          id="journal-search"
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search by title, excerpt, or category"
          className="mt-2 min-h-11 w-full border border-(--color-border) bg-transparent px-3 text-sm text-(--text-high-emphasis) outline-none transition-colors placeholder:text-(--text-muted) focus-visible:border-(--color-border-strong)"
        />
      </div>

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
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(PAGE_SIZE);
                }}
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
          No articles match your search and category filter.
        </p>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {filteredPosts.slice(0, visibleCount).map((post, index) => {
              const spanClass =
                index === 0
                  ? "lg:col-span-7"
                  : index === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-4";

              return (
                <BlogCard
                  key={post.id}
                  post={post}
                  className={`h-full overflow-hidden rounded-(--radius-2xl) border border-(--color-border-subtle) bg-(--color-surface) p-5 transition-[border-color,background-color] duration-300 hover:border-(--color-border-strong) hover:bg-(--color-surface-elevated) ${spanClass}`}
                />
              );
            })}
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
