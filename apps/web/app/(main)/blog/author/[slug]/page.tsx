import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BlogAuthorProfile from "@/components/blog/BlogAuthorProfile";
import BlogCard from "@/components/blog/BlogCard";
import {
  getPublishedAuthorBySlug,
  getPublishedPostsByAuthor,
} from "@/lib/blog";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

function getAuthorUrl(slug: string) {
  return `https://hirakada.com/blog/author/${encodeURIComponent(slug)}`;
}

export async function generateMetadata({
  params,
}: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const author = await getPublishedAuthorBySlug(slug);
    if (!author) {
      return {};
    }

    const description =
      author.bio ?? `${author.name} writes on the Hirakada Journal.`;
    const canonical = getAuthorUrl(author.slug);

    return {
      title: `${author.name} | Author`,
      description,
      alternates: { canonical },
      openGraph: {
        title: `${author.name} | Hirakada Journal`,
        description,
        url: canonical,
        ...(author.avatar_url
          ? {
              images: [
                {
                  url: author.avatar_url,
                  alt: author.name,
                },
              ],
            }
          : {}),
      },
      twitter: {
        card: author.avatar_url ? "summary_large_image" : "summary",
        title: `${author.name} | Hirakada Journal`,
        description,
        ...(author.avatar_url ? { images: [author.avatar_url] } : {}),
      },
    };
  } catch {
    return {};
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getPublishedAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const posts = await getPublishedPostsByAuthor(author.id);
  const authorUrl = getAuthorUrl(author.slug);
  const sameAs = Array.from(
    new Set([
      ...Object.values(author.social_links),
      author.website,
    ].filter((url): url is string => Boolean(url))),
  );
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": authorUrl,
    name: author.name,
    url: authorUrl,
    ...(author.bio ? { description: author.bio } : {}),
    ...(author.avatar_url ? { image: author.avatar_url } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    mainEntityOfPage: authorUrl,
  };

  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto w-full max-w-6xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-xs text-(--text-muted)"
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
            <li aria-hidden="true">/</li>
            <li className="text-(--text-medium-emphasis)">Author</li>
          </ol>
        </nav>

        <header className="relative top-auto z-auto flex-col items-start justify-start border-b border-(--color-border) bg-transparent pb-8 pt-0 backdrop-blur-none md:pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
            Author
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-(--text-heading) sm:text-5xl">
            {author.name}
          </h1>
          <div className="mt-7">
            <BlogAuthorProfile
              author={author}
              variant="full"
              showName={false}
              showProfileLink={false}
            />
          </div>
        </header>

        <section
          aria-labelledby="author-articles-heading"
          className="mt-10 md:mt-14"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
                The archive
              </p>
              <h2
                id="author-articles-heading"
                className="mt-2 text-2xl font-semibold text-(--text-heading) md:text-3xl"
              >
                Articles by {author.name}
              </h2>
            </div>
            <p className="text-sm text-(--text-muted)">
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </p>
          </div>

          {posts.length > 0 ? (
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="border-t border-(--color-border) py-8 text-sm text-(--text-medium-emphasis)">
              This author has no published articles yet.
            </p>
          )}
        </section>

        <Link
          href="/journal"
          className="mt-12 inline-flex min-h-11 items-center border-b border-(--color-border-strong) text-sm font-semibold text-(--text-high-emphasis) transition-colors hover:text-(--text-medium-emphasis)"
        >
          Return to Journal
        </Link>
      </div>
    </section>
  );
}
