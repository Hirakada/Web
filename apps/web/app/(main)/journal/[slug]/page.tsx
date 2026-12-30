import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import AdSenseUnit from "@/components/blog/AdSenseUnit";
import BlogArticleActions from "@/components/blog/BlogArticleActions";
import BlogArticleBody from "@/components/blog/BlogArticleBody";
import BlogCard from "@/components/blog/BlogCard";
import {
  getPublishedPostBySlug,
  getPublishedPostIndex,
  type BlogPostSummary,
} from "@/lib/blog";
import { formatBlogDate, getReadingMinutes } from "@/lib/blog-content";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPublishedPostBySlug(slug);
    if (!post) {
      return {};
    }

    const authorName =
      post.author?.name.trim() || post.author_name?.trim();
    const canonical = `https://hirakada.com/journal/${post.slug}`;
    const image = post.cover_image ?? "/brand/web-app-manifest-512x512.png";

    return {
      title: post.title,
      description: post.excerpt,
      alternates: { canonical },
      openGraph: {
        title: post.title,
        description: post.excerpt,
        url: canonical,
        type: "article",
        publishedTime: post.created_at,
        modifiedTime: post.updated_at,
        ...(authorName ? { authors: [authorName] } : {}),
        images: [{ url: image, alt: post.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.excerpt,
        images: [image],
      },
    };
  } catch {
    return {};
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  let post;

  try {
    post = await getPublishedPostBySlug(slug);
  } catch {
    notFound();
  }

  if (!post) {
    notFound();
  }

  let publishedPosts: BlogPostSummary[] = [];
  try {
    publishedPosts = await getPublishedPostIndex();
  } catch {
    publishedPosts = [];
  }

  const currentIndex = publishedPosts.findIndex(
    (article) => article.slug === post.slug,
  );
  const previousPost =
    currentIndex >= 0 ? publishedPosts[currentIndex + 1] ?? null : null;
  const nextPost =
    currentIndex > 0 ? publishedPosts[currentIndex - 1] ?? null : null;
  const relatedPosts = post.category
    ? publishedPosts
        .filter(
          (article) =>
            article.slug !== post.slug &&
            article.category === post.category,
        )
        .slice(0, 3)
    : [];

  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim();
  const substantial = post.content.trim().length >= 1500;
  const readingMinutes = getReadingMinutes(post.content);
  const articleUrl = `https://hirakada.com/journal/${post.slug}`;
  const publishedDate = formatBlogDate(post.created_at);
  const updatedDate = formatBlogDate(post.updated_at);
  const authorName = post.author?.name.trim() || post.author_name?.trim();
  const authorUrl = post.author
    ? `https://hirakada.com/blog/author/${encodeURIComponent(post.author.slug)}`
    : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.created_at,
    dateModified: post.updated_at,
    image: post.cover_image
      ? [post.cover_image]
      : ["https://hirakada.com/brand/web-app-manifest-512x512.png"],
    ...(post.author
      ? {
          author: {
            "@type": "Person",
            name: post.author.name,
            url: authorUrl,
            ...(post.author.avatar_url ? { image: post.author.avatar_url } : {}),
            sameAs: Array.from(
              new Set([
                ...Object.values(post.author.social_links),
                post.author.website,
              ].filter((url): url is string => Boolean(url))),
            ),
          },
        }
      : authorName
        ? { author: { "@type": "Person", name: authorName } }
        : {}),
    publisher: {
      "@type": "Organization",
      name: "Hirakada",
      url: "https://hirakada.com",
    },
    mainEntityOfPage: `https://hirakada.com/journal/${post.slug}`,
  };

  return (
    <article className="px-(--global-padding-x) pb-(--section-padding-y)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto w-full max-w-6xl">
        <nav
          aria-label="Breadcrumb"
          className="py-5 text-xs text-(--text-muted) md:py-7"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-(--text-high-emphasis)"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/journal"
                className="transition-colors hover:text-(--text-high-emphasis)"
              >
                Journal
              </Link>
            </li>
            {post.category && (
              <>
                <li aria-hidden="true">/</li>
                <li className="text-(--text-medium-emphasis)">
                  {post.category}
                </li>
              </>
            )}
          </ol>
        </nav>

        <header className="relative top-auto z-auto mx-auto flex-col items-start justify-start border-b border-(--color-border) bg-transparent pb-9 pt-8 backdrop-blur-none md:pb-14 md:pt-12">
          <div className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
            <span>Journal</span>
            {post.category && (
              <>
                <span aria-hidden="true" className="text-(--color-border-strong)">/</span>
                <span className="text-(--text-high-emphasis)">{post.category}</span>
              </>
            )}
          </div>
          <h1 className="mt-5 max-w-5xl font-[var(--font-heading)] text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-(--text-heading) sm:text-5xl md:mt-7 md:text-7xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-6 max-w-3xl border-l-2 border-(--color-border-strong) pl-5 text-lg leading-8 text-(--text-medium-emphasis) md:mt-8 md:pl-6 md:text-xl">
              {post.excerpt}
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-(--text-muted)">
            <time dateTime={post.created_at}>{publishedDate}</time>
            <span aria-hidden="true">/</span>
            <span>{readingMinutes} min read</span>
            {updatedDate !== publishedDate && (
              <span className="inline-flex items-center gap-3">
                <span aria-hidden="true">/</span>
                <span>
                  Updated{" "}
                  <time dateTime={post.updated_at}>{updatedDate}</time>
                </span>
              </span>
            )}
          </div>
          {post.cover_image && (
            <div className="relative mt-9 aspect-[16/9] overflow-hidden bg-(--color-surface)">
              <Image
                src={post.cover_image}
                alt={post.title}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
                priority
              />
            </div>
          )}
        </header>

        {substantial && slot && (
          <div className="mx-auto max-w-4xl">
            <AdSenseUnit slot={slot} className="mt-8" />
          </div>
        )}

        {post.content.trim() && (
          <div className="mx-auto mt-10 max-w-6xl md:mt-14">
            <BlogArticleActions articleUrl={articleUrl} title={post.title}>
              <BlogArticleBody content={post.content} title={post.title} />
            </BlogArticleActions>
          </div>
        )}

        {(previousPost || nextPost) && (
          <nav
            aria-label="Article navigation"
            className="mx-auto mt-16 grid max-w-4xl gap-5 border-y border-(--color-border) py-6 sm:grid-cols-2 md:mt-20"
          >
            {previousPost ? (
              <Link
                href={`/journal/${previousPost.slug}`}
                className="group min-h-20"
              >
                <span className="text-xs uppercase tracking-[0.14em] text-(--text-muted)">
                  Previous article
                </span>
                <span className="mt-2 block font-semibold text-(--text-high-emphasis) transition-colors group-hover:text-(--text-medium-emphasis)">
                  {previousPost.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {nextPost && (
              <Link
                href={`/journal/${nextPost.slug}`}
                className="group min-h-20 text-left sm:text-right"
              >
                <span className="text-xs uppercase tracking-[0.14em] text-(--text-muted)">
                  Next article
                </span>
                <span className="mt-2 block font-semibold text-(--text-high-emphasis) transition-colors group-hover:text-(--text-medium-emphasis)">
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="mx-auto mt-16 max-w-6xl border-t border-(--color-border) pt-8 md:mt-20"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
              {post.category}
            </p>
            <h2
              id="related-articles-heading"
              className="mt-2 text-2xl font-semibold text-(--text-heading) md:text-3xl"
            >
              Related articles
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((article) => (
                <BlogCard key={article.id} post={article} />
              ))}
            </div>
          </section>
        )}

        <div className="mx-auto mt-12 max-w-4xl border-t border-(--color-border) pt-6">
          <Link
            href="/journal"
            className="text-sm font-semibold text-(--text-high-emphasis) underline decoration-(--color-border-strong) underline-offset-4 transition-colors hover:text-(--text-medium-emphasis)"
          >
            Return to all articles
          </Link>
        </div>

        {substantial && slot && (
          <div className="mx-auto max-w-4xl">
            <AdSenseUnit slot={slot} className="mt-10" />
          </div>
        )}
      </div>
    </article>
  );
}
