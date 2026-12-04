import { cache } from "react";

import { createBlogClient } from "@/lib/Supabase/server";

type BlogQueryStage =
  | "listing"
  | "detail"
  | "index"
  | "sitemap"
  | "homepage";

export interface BlogDataErrorDetails {
  message: string;
  details: string | null;
  hint: string | null;
  code: string | null;
  stage: "client" | "query";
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
}

export interface BlogPost extends BlogPostSummary {
  content: string;
  author_name?: string | null;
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
    table: "posts",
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
    table: "posts",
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
      .select("*")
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

  const posts = (result.data ?? []) as BlogPost[];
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
      .select("*")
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

  return result.data as BlogPost;
});
