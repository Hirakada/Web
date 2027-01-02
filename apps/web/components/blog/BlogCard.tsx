import Image from "next/image";
import Link from "next/link";

import type { BlogPost, BlogPostSummary } from "@/lib/blog";
import { formatBlogDate, getReadingMinutes } from "@/lib/blog-content";

export default function BlogCard({
  post,
  className = "",
}: {
  post: BlogPost | BlogPostSummary;
  className?: string;
}) {
  const readingMinutes =
    "content" in post ? getReadingMinutes(post.content) : null;

  return (
    <article className={`group ${className}`}>
      <Link
        href={`/journal/en/${post.slug}`}
        className="block h-full overflow-hidden rounded-(--radius-lg)"
      >
        <div className="relative h-full aspect-[16/10] overflow-hidden bg-(--color-surface-elevated)">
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

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-white/75">
              {post.category && (
                <span className="font-semibold uppercase tracking-[0.14em] text-white">
                  {post.category}
                </span>
              )}
              {post.category && <span aria-hidden="true">/</span>}
              <time dateTime={post.updated_at}>
                {formatBlogDate(post.updated_at)}
              </time>
              {post.author?.name && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{post.author.name}</span>
                </>
              )}
              {readingMinutes !== null && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{readingMinutes} min read</span>
                </>
              )}
            </div>
            <h2 className="line-clamp-2 text-xl font-semibold leading-snug drop-shadow-sm md:text-2xl">
              {post.title}
            </h2>
            {post.excerpt && (
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/90">
                {post.excerpt}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
