import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/lib/blog";
import { formatBlogDate, getReadingMinutes } from "@/lib/blog-content";

export default function BlogFeaturedArticle({
  post,
}: {
  post: BlogPost;
}) {
  return (
    <article className="grid gap-8 rounded-(--radius-2xl) border border-(--color-border-subtle) bg-(--color-surface) py-7 shadow-(--shadow-base) transition-[box-shadow,border-color] duration-300 hover:border-(--color-border-strong) hover:shadow-(--shadow-lg) md:grid-cols-[1.08fr_0.92fr] md:items-center md:gap-12 md:py-10">
      <Link
        href={`/journal/en/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className="group relative block aspect-[16/10] overflow-hidden rounded-(--radius-card) bg-(--color-surface-elevated) md:aspect-[1.35]"
      >
        {post.cover_image ? (
          <Image
            src={post.cover_image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            priority
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full items-center justify-center border border-(--color-border-subtle)"
          >
            <span className="font-[var(--font-heading)] text-7xl font-semibold tracking-[-0.08em] text-(--text-muted) md:text-9xl">
              H.
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-col items-start">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
          Featured article
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-(--text-muted)">
          {post.category && (
            <span className="font-semibold uppercase tracking-[0.12em] text-(--text-high-emphasis)">
              {post.category}
            </span>
          )}
          {post.category && <span aria-hidden="true">/</span>}
          <time dateTime={post.created_at}>
            {formatBlogDate(post.created_at)}
          </time>
          <span aria-hidden="true">/</span>
          <span>{getReadingMinutes(post.content)} min read</span>
          {post.author?.name && (
            <>
              <span aria-hidden="true">/</span>
              <span>{post.author.name}</span>
            </>
          )}
        </div>

        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-(--text-heading) md:text-4xl">
          <Link
            href={`/journal/en/${post.slug}`}
            className="transition-colors hover:text-(--text-medium-emphasis)"
          >
            {post.title}
          </Link>
        </h2>
        {post.excerpt && (
          <p className="mt-4 max-w-xl text-base leading-7 text-(--text-medium-emphasis)">
            {post.excerpt}
          </p>
        )}
        <Link
          href={`/journal/en/${post.slug}`}
          className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-(--color-border-strong) text-sm font-semibold text-(--text-high-emphasis) transition-colors hover:text-(--text-medium-emphasis)"
        >
          Read article
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
