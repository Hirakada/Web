import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/lib/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  const date = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(post.created_at));

  return (
    <article className="group overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface)">
      <Link href={`/blog/${post.slug}`} className="block">
        {post.cover_image ? (
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src={post.cover_image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <div className="aspect-[16/9] bg-(--color-primary-subtle)" />
        )}
        <div className="p-6">
          {post.category && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--text-medium-emphasis)">
              {post.category}
            </p>
          )}
          <h2 className="mt-3 text-xl font-semibold text-(--text-heading)">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm text-(--text-medium-emphasis)">
              {post.excerpt}
            </p>
          )}
          <time
            dateTime={post.created_at}
            className="mt-5 block text-xs text-(--text-muted)"
          >
            {date}
          </time>
        </div>
      </Link>
    </article>
  );
}
