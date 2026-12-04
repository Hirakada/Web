import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

import AdSenseUnit from "@/components/blog/AdSenseUnit";
import { getPublishedPostBySlug } from "@/lib/blog";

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

    const canonical = `https://hirakada.com/blog/${post.slug}`;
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
        authors: ["Hizkya Raka Priananda"],
        images: [{ url: image, alt: post.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.excerpt,
        images: [image],
      },
    };
  } catch (error) {
    console.error("[Hirakada Blog Detail]", {
      schema: "blog",
      table: "posts",
      stage: "metadata",
      status: "failed",
      slug,
      message:
        error instanceof Error ? error.message : "Unknown blog metadata error",
    });
    return {};
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  let post;

  try {
    post = await getPublishedPostBySlug(slug);
  } catch (error) {
    console.error("[Hirakada Blog Detail]", {
      schema: "blog",
      table: "posts",
      stage: "render",
      status: "failed",
      slug,
      message:
        error instanceof Error ? error.message : "Unknown blog detail error",
    });
    notFound();
  }

  if (!post) {
    notFound();
  }

  const date = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(post.created_at));

  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim();
  const substantial = post.content.trim().length >= 1500;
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
    author: {
      "@type": "Person",
      name: "Hizkya Raka Priananda",
      url: "https://hirakada.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Hirakada",
      url: "https://hirakada.com",
    },
    mainEntityOfPage: `https://hirakada.com/blog/${post.slug}`,
  };

  return (
    <article className="px-(--global-padding-x) py-(--section-padding-y)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto w-full max-w-4xl">
        <header>
          {post.category && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--text-medium-emphasis)">
              {post.category}
            </p>
          )}
          <h1 className="mt-3">{post.title}</h1>
          {post.excerpt && (
            <p className="mt-5 text-lg text-(--text-medium-emphasis)">
              {post.excerpt}
            </p>
          )}
          <time dateTime={post.created_at} className="mt-5 block text-sm text-(--text-muted)">
            {date}
          </time>
          {post.cover_image && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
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
          {substantial && slot && <AdSenseUnit slot={slot} className="mt-8" />}
        </header>

        {post.content.trim() && (
          <div className="prose prose-invert mt-10 max-w-none text-(--text-medium-emphasis) [&_a]:text-(--text-high-emphasis) [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-(--color-border-strong) [&_blockquote]:pl-5 [&_h2]:mt-10 [&_h2]:text-(--text-heading) [&_h3]:mt-8 [&_h3]:text-(--text-heading) [&_h4]:mt-6 [&_h4]:text-(--text-heading) [&_li]:my-1 [&_p]:my-5 [&_table]:w-full [&_th]:border [&_td]:border [&_th]:p-3 [&_td]:p-3 [&_code]:rounded [&_code]:bg-(--color-primary-subtle) [&_code]:px-1 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-(--color-surface) [&_pre]:p-5">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSanitize]}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        )}

        {substantial && slot && <AdSenseUnit slot={slot} />}
      </div>
    </article>
  );
}
