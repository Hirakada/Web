"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

import type { AuthorSocialPlatform, BlogAuthor } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-content";

const SOCIAL_PROFILES: {
  platform: AuthorSocialPlatform;
  label: string;
  icon: string;
}[] = [
  { platform: "instagram", label: "Instagram", icon: "mdi:instagram" },
  { platform: "linkedin", label: "LinkedIn", icon: "mdi:linkedin" },
  { platform: "github", label: "GitHub", icon: "mdi:github" },
  { platform: "behance", label: "Behance", icon: "mdi:behance" },
  { platform: "dribbble", label: "Dribbble", icon: "mdi:dribbble" },
  { platform: "x", label: "X", icon: "simple-icons:x" },
  { platform: "twitter", label: "X / Twitter", icon: "mdi:twitter" },
  { platform: "youtube", label: "YouTube", icon: "mdi:youtube" },
  { platform: "portfolio", label: "Portfolio", icon: "mdi:briefcase-outline" },
  {
    platform: "project_portfolio",
    label: "Project portfolio",
    icon: "mdi:briefcase-outline",
  },
];

interface BlogAuthorProfileProps {
  author: BlogAuthor | null;
  variant: "byline" | "full";
  fallbackName?: string | null;
  publishedAt?: string;
  readingMinutes?: number;
  showProfileLink?: boolean;
  showName?: boolean;
}

function getInstagramLabel(url: string) {
  try {
    const profile = new URL(url);
    const hostname = profile.hostname.toLowerCase();
    if (
      (hostname === "instagram.com" ||
        hostname.endsWith(".instagram.com")) &&
      profile.pathname.replace(/\/+$/, "").toLowerCase() === "/hirakada"
    ) {
      return "@hirakada";
    }
  } catch {
    return "Instagram";
  }

  return "Instagram";
}

function SocialLinks({ author }: { author: BlogAuthor }) {
  const links = SOCIAL_PROFILES.flatMap((profile) => {
    const href = author.social_links[profile.platform];
    if (!href) {
      return [];
    }

    return [{
      ...profile,
      href,
      label:
        profile.platform === "instagram"
          ? getInstagramLabel(href)
          : profile.label,
    }];
  });

  if (author.website) {
    links.push({
      platform: "portfolio",
      label: "Personal website",
      icon: "mdi:web",
      href: author.website,
    });
  }

  const uniqueLinks = links.filter(
    (link, index) =>
      links.findIndex((candidate) => candidate.href === link.href) === index,
  );

  if (uniqueLinks.length === 0) {
    return null;
  }

  return (
    <nav aria-label={`${author.name} social links`} className="flex flex-wrap gap-4">
      {uniqueLinks.map((link) => (
        <a
          key={`${link.platform}-${link.href}`}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (opens in a new tab)`}
          title={link.label}
          className="inline-flex min-h-8 items-center gap-2 text-sm text-(--text-medium-emphasis) transition-colors hover:text-(--text-high-emphasis) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-border-strong)"
        >
          <Icon icon={link.icon} width="18" height="18" aria-hidden="true" />
          {link.platform === "instagram" ? (
            <span>{link.label}</span>
          ) : (
            <span className="sr-only">{link.label}</span>
          )}
        </a>
      ))}
    </nav>
  );
}

function AuthorAvatar({ author }: { author: BlogAuthor }) {
  return author.avatar_url ? (
    <Image
      src={author.avatar_url}
      alt={author.name}
      width={64}
      height={64}
      unoptimized
      className="size-12 shrink-0 rounded-full object-cover"
    />
  ) : (
    <span
      aria-hidden="true"
      className="flex size-12 shrink-0 items-center justify-center rounded-full border border-(--color-border) text-sm font-semibold text-(--text-medium-emphasis)"
    >
      {author.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase()}
    </span>
  );
}

export default function BlogAuthorProfile({
  author,
  variant,
  fallbackName,
  publishedAt,
  readingMinutes,
  showProfileLink = true,
  showName = true,
}: BlogAuthorProfileProps) {
  if (variant === "byline") {
    const name = author?.name ?? fallbackName;
    if (!name) {
      return null;
    }

    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-(--text-muted)">
        {author ? (
          <Link
            href={`/blog/author/${encodeURIComponent(author.slug)}`}
            className="inline-flex items-center gap-2 font-medium text-(--text-high-emphasis) transition-colors hover:text-(--text-medium-emphasis)"
          >
            <AuthorAvatar author={author} />
            <span>{name}</span>
          </Link>
        ) : (
          <span className="font-medium text-(--text-high-emphasis)">{name}</span>
        )}
        {publishedAt && (
          <>
            <span aria-hidden="true">/</span>
            <time dateTime={publishedAt}>{formatBlogDate(publishedAt)}</time>
          </>
        )}
        {readingMinutes !== undefined && (
          <>
            <span aria-hidden="true">/</span>
            <span>{readingMinutes} min read</span>
          </>
        )}
      </div>
    );
  }

  if (!author) {
    return null;
  }

  return (
    <section className="grid gap-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:items-start">
      <AuthorAvatar author={author} />
      <div>
        {showName && (
          <h2 className="text-lg font-semibold text-(--text-heading)">
            {author.name}
          </h2>
        )}
        {author.bio && (
          <p className={`${showName ? "mt-2" : ""} max-w-3xl text-sm leading-6 text-(--text-medium-emphasis)`}>
            {author.bio}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <SocialLinks author={author} />
          {showProfileLink && (
            <Link
              href={`/blog/author/${encodeURIComponent(author.slug)}`}
              className="text-sm font-medium text-(--text-high-emphasis) underline decoration-(--color-border-strong) underline-offset-4 transition-colors hover:text-(--text-medium-emphasis)"
            >
              Author profile
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
