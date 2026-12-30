import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cookies, headers } from "next/headers";

import { Card, CardContent } from "@hirakada/ui";

import AdSenseUnit from "@/components/blog/AdSenseUnit";
import BlogArticleActions from "@/components/blog/BlogArticleActions";
import BlogArticleBody from "@/components/blog/BlogArticleBody";
import BlogCard from "@/components/blog/BlogCard";
import BlogLanguageToggle from "@/components/blog/BlogLanguageToggle";
import LocalizedBlogText from "@/components/blog/LocalizedBlogText";
import {
  getPublishedPostBySlug,
  getPublishedPostIndex,
  getPublishedPostTranslation,
  type BlogPostSummary,
} from "@/lib/blog";
import { formatBlogDate, getReadingMinutes } from "@/lib/blog-content";

interface ArticlePageProps {
  params: Promise<{ segments: string[] }>;
}

export const revalidate = 60;

type ArticleLocale = "en" | "id";

async function getArticleLocale(
  routeLocale?: string,
): Promise<ArticleLocale> {
  if (routeLocale === "id" || routeLocale === "en") {
    return routeLocale;
  }

  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("hirakada-blog-language")?.value;

  if (savedLocale === "id" || savedLocale === "en") {
    return savedLocale;
  }

  const requestHeaders = await headers();
  const primaryLanguage = requestHeaders
    .get("accept-language")
    ?.split(",")[0]
    ?.split(";")[0]
    ?.trim()
    .toLowerCase()
    .slice(0, 2);

  return primaryLanguage === "id" ? "id" : "en";
}

function getArticlePresentation(
  post: Awaited<ReturnType<typeof getPublishedPostBySlug>>,
  translation: Awaited<ReturnType<typeof getPublishedPostTranslation>>,
) {
  if (!post) {
    return null;
  }

  if (!translation) {
    return post;
  }

  return {
    ...post,
    title: translation.title.trim() || post.title,
    excerpt: translation.excerpt?.trim() || post.excerpt,
    content: translation.content.trim() || post.content,
    cover_image: translation.cover_image || post.cover_image,
  };
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { segments } = await params;
  const routeLocale =
    segments.length === 2 ? segments[0] : undefined;
  const slug = segments.at(-1);
  const locale = await getArticleLocale(routeLocale);

  try {
    if (!slug) {
      return {};
    }

    const post = await getPublishedPostBySlug(slug);
    if (!post) {
      return {};
    }
    const translation =
      locale === "id"
        ? await getPublishedPostTranslation(post.id, "id")
        : null;
    const presentation = getArticlePresentation(post, translation);

    if (!presentation) {
      return {};
    }

    const authorName =
      presentation.author?.name.trim() || presentation.author_name?.trim();
    const canonical = `https://hirakada.com/journal/${locale}/${post.slug}`;
    const image =
      presentation.cover_image ?? "/brand/web-app-manifest-512x512.png";

    return {
      title: presentation.title,
      description: presentation.excerpt,
      alternates: { canonical },
      openGraph: {
        title: presentation.title,
        description: presentation.excerpt,
        url: canonical,
        type: "article",
        publishedTime: presentation.created_at,
        modifiedTime: presentation.updated_at,
        ...(authorName ? { authors: [authorName] } : {}),
        images: [{ url: image, alt: presentation.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: presentation.title,
        description: presentation.excerpt,
        images: [image],
      },
    };
  } catch {
    return {};
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { segments } = await params;
  const routeLocale =
    segments.length === 2 ? segments[0] : undefined;
  const slug = segments.at(-1);
  const locale = await getArticleLocale(routeLocale);

  if (!slug) {
    notFound();
  }

  if (segments.length === 1) {
    redirect(`/journal/${locale}/${slug}`);
  }

  let post;

  try {
    post = await getPublishedPostBySlug(slug);
  } catch {
    notFound();
  }

  if (!post) {
    notFound();
  }

  const translation =
    locale === "id"
      ? await getPublishedPostTranslation(post.id, "id")
      : null;
  const presentation = getArticlePresentation(post, translation);

  if (!presentation) {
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
  const substantial = presentation.content.trim().length >= 1500;
  const readingMinutes = getReadingMinutes(presentation.content);
  const articleUrl = `https://hirakada.com/journal/${locale}/${post.slug}`;
  const updatedDate = formatBlogDate(presentation.updated_at);
  const authorName =
    presentation.author?.name.trim() || presentation.author_name?.trim();
  const authorUrl = presentation.author
    ? `https://hirakada.com/blog/author/${encodeURIComponent(presentation.author.slug)}`
    : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: presentation.title,
    description: presentation.excerpt,
    datePublished: presentation.created_at,
    dateModified: presentation.updated_at,
    image: presentation.cover_image
      ? [presentation.cover_image]
      : ["https://hirakada.com/brand/web-app-manifest-512x512.png"],
    ...(presentation.author
      ? {
          author: {
            "@type": "Person",
            name: presentation.author.name,
            url: authorUrl,
            ...(presentation.author.avatar_url
              ? { image: presentation.author.avatar_url }
              : {}),
            sameAs: Array.from(
              new Set([
                ...Object.values(presentation.author.social_links),
                presentation.author.website,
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
    mainEntityOfPage: `https://hirakada.com/journal/${locale}/${post.slug}`,
  };

  const localizedValues = {
    en: {
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      cover_image: post.cover_image,
    },
    id:
      translation && translation.published
        ? {
            title: translation.title,
            excerpt: translation.excerpt ?? "",
            content: translation.content,
            cover_image: translation.cover_image,
          }
        : {
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            cover_image: post.cover_image,
          },
  };

  return (
    <article className="pb-(--section-padding-y)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto w-full max-w-(--container-width) px-(--global-padding-x)">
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
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
              <span>Journal</span>
              {post.category && (
                <>
                  <span aria-hidden="true" className="text-(--color-border-strong)">/</span>
                  <span className="text-(--text-high-emphasis)">{post.category}</span>
                </>
              )}
            </div>
            <BlogLanguageToggle locale={locale} slug={post.slug} />
          </div>
          <h1 className="mt-5 w-full break-words font-[var(--font-heading)] text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-(--text-heading) sm:text-5xl md:mt-7 md:text-7xl">
            <LocalizedBlogText
              initialLocale={locale}
              values={localizedValues}
              field="title"
            />
          </h1>
          {localizedValues[locale].excerpt && (
            <Card className="mt-6 w-full border-(--color-border-subtle) bg-(--color-surface) shadow-none hover:translate-y-0 hover:border-(--color-border-subtle) hover:shadow-none md:mt-8">
              <CardContent className="gap-0 p-5 md:p-6">
                <p className="text-base leading-7 text-(--text-medium-emphasis) md:text-lg md:leading-8">
                  <LocalizedBlogText
                    initialLocale={locale}
                    values={localizedValues}
                    field="excerpt"
                  />
                </p>
              </CardContent>
            </Card>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-(--text-muted)">
            <span>
              Last updated{" "}
              <time dateTime={post.updated_at}>{updatedDate}</time>
            </span>
            <span aria-hidden="true">/</span>
            <span>{readingMinutes} min read</span>
          </div>
          {presentation.cover_image && (
            <div className="relative mt-9 aspect-[16/9] overflow-hidden bg-(--color-surface)">
              <Image
                src={presentation.cover_image}
                alt={presentation.title}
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

        {presentation.content.trim() && (
          <div className="mt-10 w-full md:mt-14">
            <BlogArticleActions
              articleUrl={articleUrl}
              title={presentation.title}
            >
              <BlogArticleBody
                content={presentation.content}
                title={presentation.title}
                initialLocale={locale}
                localizedValues={localizedValues}
              />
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
                href={`/journal/${locale}/${previousPost.slug}`}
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
                href={`/journal/${locale}/${nextPost.slug}`}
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
