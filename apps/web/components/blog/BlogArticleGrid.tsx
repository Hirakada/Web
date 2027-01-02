"use client";

import { useDeferredValue, useMemo, useState } from "react";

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
  const deferredSearch = useDeferredValue(search);

  const filteredPosts = useMemo(
    () => {
      const query = deferredSearch.trim().toLocaleLowerCase();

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
    [activeCategory, deferredSearch, posts],
  );

  if (posts.length === 0) {
    return (
      <p className="border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
        There are no other published articles yet.
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-(--container-width)">
      <div
        className={`mb-8 grid grid-cols-1 gap-4 ${
          categories.length > 0
            ? "md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.5fr)]"
            : ""
        }`}
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor="journal-search"
            className="text-sm font-medium"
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
            placeholder="Search by title, description, category, or content"
            className="
              min-h-10
              rounded-lg
              border
              border-(--color-border)
              bg-(--color-surface)
              px-3.5
              text-sm
              text-(--text-high-emphasis)
              outline-none
              transition
              focus-visible:ring-2
              focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
            "
          />
        </div>

        {categories.length > 0 && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="journal-category"
              className="text-sm font-medium"
            >
              Category
            </label>
            <div className="relative">
              <select
                id="journal-category"
                value={activeCategory}
                onChange={(event) => {
                  setActiveCategory(event.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="
                  min-h-10
                  w-full
                  appearance-none
                  rounded-lg
                  border
                  border-(--color-border)
                  bg-(--color-surface)
                  px-3.5
                  pr-10
                  text-sm
                  text-(--text-high-emphasis)
                  outline-none
                  transition
                  focus-visible:ring-2
                  focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
                "
              >
                <option value="All articles">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-(--text-medium-emphasis)"
                fill="none"
              >
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div
          className="rounded-2xl border border-(--color-border) bg-(--color-surface) px-6 py-12 text-center"
          role="status"
        >
          <p>No articles found.</p>
          {(search || activeCategory !== "All articles") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All articles");
                setVisibleCount(PAGE_SIZE);
              }}
              className="mt-4 rounded-lg px-3 py-2 text-sm font-medium text-(--text-medium-emphasis) underline underline-offset-4"
            >
              Clear search and filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-flow-dense items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredPosts.slice(0, visibleCount).map((post, index) => {
              const spanClass =
                index === 0
                  ? "sm:col-span-2 lg:col-span-3"
                  : "";

              return (
                <BlogCard
                  key={post.id}
                  post={post}
                  className={spanClass}
                  ratioClassName={
                    index === 0 ? "aspect-[3/2]" : "aspect-[3/2]"
                  }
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
