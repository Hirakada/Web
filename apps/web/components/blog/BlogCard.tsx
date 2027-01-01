import Image from "next/image";
import Link from "next/link";

import type { BlogPost, BlogPostSummary } from "@/lib/blog";
import { formatBlogDate, getReadingMinutes } from "@/lib/blog-content";

export default function BlogCard({
  post,
}: {
  post: BlogPost | BlogPostSummary;
}) {
  const readingMinutes =
    "content" in post ? getReadingMinutes(post.content) : null;

  return (
    <article className="group rounded-(--radius-card) border border-(--color-border-subtle) bg-(--color-surface) shadow-(--shadow-base) transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-(--color-border-strong) hover:shadow-(--shadow-lg)">
      <Link href={`/journal/en/${post.slug}`} className="block">
        <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-t-(--radius-card) bg-(--color-surface-elevated)">
          {post.cover_image ? (
            <Image
              src={post.cover_image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full items-center justify-center border border-(--color-border-subtle)"
            >
              <span className="font-[var(--font-heading)] text-5xl font-semibold tracking-[-0.08em] text-(--text-muted)">
                H.
              </span>
            </div>
          )}
        </div>

        <div className="flex min-h-5 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-(--text-muted)">
          {post.category && (
            <span className="font-semibold uppercase tracking-[0.14em] text-(--text-high-emphasis)">
              {post.category}
            </span>
          )}
          {post.category && <span aria-hidden="true">/</span>}
          <time dateTime={post.created_at}>
            {formatBlogDate(post.created_at)}
          </time>
          {post.author?.name && (
            <>
              <span aria-hidden="true">/</span>
              <span>{post.author.name}</span>
            </>
          )}
        </div>

        <h2 className="mt-3 text-xl font-semibold leading-snug text-(--text-heading) transition-colors group-hover:text-(--text-medium-emphasis)">
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-(--text-medium-emphasis)">
            {post.excerpt}
          </p>
        )}

        {readingMinutes !== null && (
          <p className="mt-4 text-xs text-(--text-muted)">
            {readingMinutes} min read
          </p>
        )}
      </Link>
    </article>
  );
}
