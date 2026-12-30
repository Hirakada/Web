import { cache } from "react";

import { createBlogClient } from "@/lib/Supabase/server";

type BlogQueryStage =
  | "listing"
  | "detail"
  | "index"
  | "sitemap"
  | "homepage"
  | "author"
  | "authorArticles";

export interface BlogDataErrorDetails {
  message: string;
  details: string | null;
  hint: string | null;
  code: string | null;
  stage: "client" | "query";
}

export const AUTHOR_SOCIAL_PLATFORMS = [
  "instagram",
  "linkedin",
  "github",
  "behance",
  "dribbble",
  "x",
  "twitter",
  "youtube",
  "portfolio",
  "project_portfolio",
] as const;

export type AuthorSocialPlatform =
  (typeof AUTHOR_SOCIAL_PLATFORMS)[number];

export type AuthorSocialLinks = Partial<
  Record<AuthorSocialPlatform, string>
>;

export interface BlogAuthor {
  id: string;
  name: string;
  slug: string;
  bio: string | null;
  avatar_url: string | null;
  website: string | null;
  social_links: AuthorSocialLinks;
}

export class BlogDataError extends Error {
  readonly details: BlogDataErrorDetails;

  constructor(details: BlogDataErrorDetails) {
    super(details.message);
    this.name = "BlogDataError";
    this.details = details;
  }
}

export interface BlogPostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  category: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
  author?: BlogAuthor | null;
}

export interface BlogPost extends BlogPostSummary {
  content: string;
  author_name?: string | null;
}

export interface BlogPostTranslation {
  id: string;
  post_id: string;
  locale: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

const AUTHOR_FIELDS =
  "id, name, slug, bio, avatar_url, website, social_links";

function getRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

function getOptionalString(value: unknown): string | null {
  return typeof value === "string" && value.trim()
    ? value.trim()
    : null;
}

export function getSafeExternalUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function parseSocialLinks(value: unknown): AuthorSocialLinks {
  const record = getRecord(value);
  if (!record) {
    return {};
  }

  const links: AuthorSocialLinks = {};
  for (const platform of AUTHOR_SOCIAL_PLATFORMS) {
    const url = getSafeExternalUrl(record[platform]);
    if (url) {
      links[platform] = url;
    }
  }

  return links;
}

function parseBlogAuthor(value: unknown): BlogAuthor | null {
  const relation = Array.isArray(value) ? value[0] : value;
  const record = getRecord(relation);
  const id = getOptionalString(record?.id);
  const name = getOptionalString(record?.name);
  const slug = getOptionalString(record?.slug);

  if (!id || !name || !slug) {
    return null;
  }

  return {
    id,
    name,
    slug,
    bio: getOptionalString(record?.bio),
    avatar_url: getSafeExternalUrl(record?.avatar_url),
    website: getSafeExternalUrl(record?.website),
    social_links: parseSocialLinks(record?.social_links),
  };
}

function getSafeSupabaseUrl() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.HIRAKADA_SUPABASE_URL;

  if (!supabaseUrl) {
    return null;
  }

  try {
    return new URL(supabaseUrl).origin;
  } catch {
    return "invalid URL";
  }
}

function getErrorField(error: unknown, field: string): string | null {
  if (
    typeof error !== "object" ||
    error === null ||
    !(field in error)
  ) {
    return null;
  }

  const value = Reflect.get(error, field);
  return typeof value === "string" ? value : null;
}

function failBlogQuery(
  stage: BlogQueryStage,
  error: unknown,
  errorStage: BlogDataErrorDetails["stage"] = "query",
  slug?: string,
): never {
  const details: BlogDataErrorDetails = {
    message:
      error instanceof Error
        ? error.message
        : getErrorField(error, "message") ?? "Supabase blog query failed",
    details: getErrorField(error, "details"),
    hint: getErrorField(error, "hint"),
    code: getErrorField(error, "code"),
    stage: errorStage,
  };

  console.error("[Hirakada Blog] ERROR", {
    status: "FAILED",
    stage,
    schema: "blog",
    table: stage === "author" ? "authors" : "posts",
    supabaseUrl: getSafeSupabaseUrl(),
    ...(slug ? { slug } : {}),
    code: details.code,
    message: details.message,
    details: details.details,
    hint: details.hint,
  });

  throw new BlogDataError(details);
}

function logBlogSuccess(
  stage: BlogQueryStage,
  fields: Record<string, unknown>,
) {
  console.info("[Hirakada Blog] SUCCESS", {
    status: "SUCCESS",
    stage,
    schema: "blog",
    table: stage === "author" ? "authors" : "posts",
    supabaseUrl: getSafeSupabaseUrl(),
    ...fields,
  });
}

export async function getPublishedPosts(
  limit?: number,
  stage: "listing" | "sitemap" | "homepage" = "listing",
) {
  const supabase = await createBlogClient().catch((error: unknown) =>
    failBlogQuery(stage, error, "client"),
  );
  let result;

  try {
    let query = supabase
      .from("posts")
      .select(`*, author:authors(${AUTHOR_FIELDS})`)
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (limit) {
      query = query.limit(limit);
    }

    result = await query;
  } catch (error) {
    failBlogQuery(stage, error);
  }

  if (result.error) {
    failBlogQuery(stage, result.error);
  }

  const posts = ((result.data ?? []) as BlogPost[]).map((post) => ({
    ...post,
    author: parseBlogAuthor(post.author),
  }));
  logBlogSuccess(stage, {
    published: true,
    count: posts.length,
  });

  return posts;
}

export async function getPublishedPostIndex() {
  const supabase = await createBlogClient().catch((error: unknown) =>
    failBlogQuery("index", error, "client"),
  );
  let result;

  try {
    result = await supabase
      .from("posts")
      .select(
        "id, title, slug, excerpt, cover_image, category, published, created_at, updated_at",
      )
      .eq("published", true)
      .order("created_at", { ascending: false });
  } catch (error) {
    failBlogQuery("index", error);
  }

  if (result.error) {
    failBlogQuery("index", result.error);
  }

  const posts = (result.data ?? []) as BlogPostSummary[];
  logBlogSuccess("index", {
    published: true,
    count: posts.length,
  });

  return posts;
}

export const getPublishedPostBySlug = cache(async (slug: string) => {
  const supabase = await createBlogClient().catch((error: unknown) =>
    failBlogQuery("detail", error, "client", slug),
  );
  let result;

  try {
    result = await supabase
      .from("posts")
      .select(`*, author:authors(${AUTHOR_FIELDS})`)
      .eq("published", true)
      .eq("slug", slug)
      .maybeSingle();
  } catch (error) {
    failBlogQuery("detail", error, "query", slug);
  }

  if (result.error) {
    failBlogQuery("detail", result.error, "query", slug);
  }

  if (!result.data) {
    console.warn("[Hirakada Blog] NOT_FOUND", {
      status: "NOT_FOUND",
      stage: "detail",
      schema: "blog",
      table: "posts",
      supabaseUrl: getSafeSupabaseUrl(),
      slug,
    });
    return null;
  }

  logBlogSuccess("detail", {
    slug,
    found: true,
  });

  const post = result.data as BlogPost;
  return {
    ...post,
    author: parseBlogAuthor(post.author),
  };
});

export async function getPublishedPostTranslation(
  postId: string,
  locale: "id",
) {
  let supabase;

  try {
    supabase = await createBlogClient();
  } catch (error) {
    console.warn("[Hirakada Blog] Translation unavailable", {
      postId,
      locale,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return null;
  }

  let result;

  try {
    result = await supabase
      .from("post_translations")
      .select("*")
      .eq("post_id", postId)
      .eq("locale", locale)
      .eq("published", true)
      .maybeSingle();
  } catch (error) {
    console.warn("[Hirakada Blog] Translation unavailable", {
      postId,
      locale,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return null;
  }

  if (result.error) {
    console.warn("[Hirakada Blog] Translation unavailable", {
      postId,
      locale,
      code: getErrorField(result.error, "code"),
      message: getErrorField(result.error, "message"),
    });
    return null;
  }

  return (result.data as BlogPostTranslation | null) ?? null;
}

export const getPublishedAuthorBySlug = cache(async (slug: string) => {
  const supabase = await createBlogClient().catch((error: unknown) =>
    failBlogQuery("author", error, "client", slug),
  );
  let result;

  try {
    result = await supabase
      .from("authors")
      .select(AUTHOR_FIELDS)
      .eq("slug", slug)
      .maybeSingle();
  } catch (error) {
    failBlogQuery("author", error, "query", slug);
  }

  if (result.error) {
    failBlogQuery("author", result.error, "query", slug);
  }

  const author = parseBlogAuthor(result.data);
  if (!author) {
    console.warn("[Hirakada Blog] AUTHOR_NOT_FOUND", {
      status: "NOT_FOUND",
      stage: "author",
      schema: "blog",
      table: "authors",
      supabaseUrl: getSafeSupabaseUrl(),
      slug,
    });
    return null;
  }

  logBlogSuccess("author", {
    slug: author.slug,
    found: true,
  });

  return author;
});

export async function getPublishedPostsByAuthor(authorId: string) {
  const supabase = await createBlogClient().catch((error: unknown) =>
    failBlogQuery("authorArticles", error, "client"),
  );
  let result;

  try {
    result = await supabase
      .from("posts")
      .select(
        "id, title, slug, excerpt, cover_image, category, published, created_at, updated_at",
      )
      .eq("author_id", authorId)
      .eq("published", true)
      .order("created_at", { ascending: false });
  } catch (error) {
    failBlogQuery("authorArticles", error);
  }

  if (result.error) {
    failBlogQuery("authorArticles", result.error);
  }

  const posts = (result.data ?? []) as BlogPostSummary[];
  logBlogSuccess("authorArticles", {
    authorId,
    published: true,
    count: posts.length,
  });

  return posts;
}
