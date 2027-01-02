"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import type { BlogPost, BlogPostSummary } from "@/lib/blog";
import { formatBlogDate, getReadingMinutes } from "@/lib/blog-content";

export default function BlogCard({
  post,
  className = "",
  ratioClassName = "aspect-[3/2]",
}: {
  post: BlogPost | BlogPostSummary;
  className?: string;
  ratioClassName?: string;
}) {
  const readingMinutes =
    "content" in post ? getReadingMinutes(post.content) : null;

  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      variants={{
        rest: { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" },
        hover: {
          y: -4,
          boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
        },
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group/card h-auto w-full self-start min-w-0 overflow-hidden rounded-(--radius-lg) ${ratioClassName} ${className}`}
    >
      <Link
        href={`/journal/en/${post.slug}`}
        className="block h-full w-full overflow-hidden rounded-(--radius-lg) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-border-strong)"
      >
        <div className="relative h-full w-full overflow-hidden bg-(--color-surface-elevated)">
          {!post.cover_image && (
            <div
              aria-hidden="true"
              className="flex h-full items-center justify-center border border-(--color-border-subtle) transition-colors duration-300 group-hover/card:bg-(--color-surface)"
            >
              <span className="font-[var(--font-heading)] text-5xl font-semibold tracking-[-0.08em] text-(--text-muted)">
                H.
              </span>
            </div>
          )}

          <motion.div
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.04 },
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {post.cover_image && (
              <Image
                src={post.cover_image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            )}
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[clamp(0.625rem,0.85vw,0.75rem)] text-white/75">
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
            <motion.h2
              variants={{
                rest: { y: 0 },
                hover: { y: -2 },
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="line-clamp-2 font-semibold leading-snug drop-shadow-sm text-[clamp(1.125rem,1.25vw,1.5rem)]"
            >
              {post.title}
            </motion.h2>
            {post.excerpt && (
              <motion.p
                variants={{
                  rest: { height: 0, opacity: 0, y: 12 },
                  hover: { height: "auto", opacity: 1, y: 0 },
                }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 line-clamp-2 overflow-hidden leading-6 text-white/90 text-[clamp(0.75rem,0.9vw,0.875rem)]"
              >
                {post.excerpt}
              </motion.p>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
