import { createBlogClient } from "@/lib/Supabase/server";

export interface BlogDataErrorDetails {
  message: string;
  details: string | null;
  hint: string | null;
  code: string | null;
  stage: "missing_environment" | "query";
}

export class BlogDataError extends Error {
  readonly details: BlogDataErrorDetails;

  constructor(details: BlogDataErrorDetails) {
    super(details.message);
    this.name = "BlogDataError";
    this.details = details;
  }
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  category: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

function logBlogError(
  prefix: "[Hirakada Blog Listing]" | "[Hirakada Blog Detail]",
  context: Record<string, unknown>,
  details: BlogDataErrorDetails,
) {
  const errorDetails = {
    code: details.code,
    message: details.message,
    details: details.details,
    hint: details.hint,
  };

  console.error(prefix, {
    schema: "blog",
    table: "posts",
    ...context,
    status: "failed",
    error: errorDetails,
  });
  console.error("[Hirakada Blog Error]", {
    schema: "blog",
    table: "posts",
    stage: details.stage,
    ...errorDetails,
  });
}

export async function getPublishedPosts(limit?: number) {
  const queryContext = {
    stage: "query",
    published: true,
    ...(limit ? { limit } : {}),
  };
  console.info("[Hirakada Blog Listing]", {
    schema: "blog",
    table: "posts",
    ...queryContext,
    status: "started",
  });

  let supabase;
  try {
    supabase = await createBlogClient();
  } catch (error) {
    const details: BlogDataErrorDetails = {
      message: error instanceof Error ? error.message : "Missing blog environment configuration",
      details: null,
      hint: null,
      code: null,
      stage: "missing_environment",
    };
    logBlogError("[Hirakada Blog Listing]", queryContext, details);
    throw new BlogDataError(details);
  }

  let query = supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  let result;
  try {
    result = await query;
  } catch (error) {
    const details: BlogDataErrorDetails = {
      message: error instanceof Error ? error.message : "Supabase blog query failed",
      details: null,
      hint: null,
      code: null,
      stage: "query",
    };
    logBlogError("[Hirakada Blog Listing]", queryContext, details);
    throw new BlogDataError(details);
  }

  const { data, error } = result;

  if (error) {
    const details: BlogDataErrorDetails = {
      message: error.message,
      details: error.details ?? null,
      hint: error.hint ?? null,
      code: error.code ?? null,
      stage: "query",
    };
    logBlogError("[Hirakada Blog Listing]", queryContext, details);
    throw new BlogDataError(details);
  }

  const posts = (data ?? []) as BlogPost[];
  console.info("[Hirakada Blog Listing]", {
    schema: "blog",
    table: "posts",
    ...queryContext,
    status: "success",
    count: posts.length,
  });

  if (data === null) {
    console.warn("[Hirakada Blog Listing]", {
      schema: "blog",
      table: "posts",
      ...queryContext,
      status: "success_without_data",
      count: 0,
    });
  }

  return posts;
}

export async function getPublishedPostBySlug(slug: string) {
  const queryContext = {
    stage: "query",
    slug,
    published: true,
  };
  console.info("[Hirakada Blog Detail]", {
    schema: "blog",
    table: "posts",
    ...queryContext,
    status: "started",
  });

  let supabase;
  try {
    supabase = await createBlogClient();
  } catch (error) {
    const details: BlogDataErrorDetails = {
      message: error instanceof Error ? error.message : "Missing blog environment configuration",
      details: null,
      hint: null,
      code: null,
      stage: "missing_environment",
    };
    logBlogError("[Hirakada Blog Detail]", queryContext, details);
    throw new BlogDataError(details);
  }

  let result;
  try {
    result = await supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .eq("slug", slug)
      .maybeSingle();
  } catch (error) {
    const details: BlogDataErrorDetails = {
      message: error instanceof Error ? error.message : "Supabase blog query failed",
      details: null,
      hint: null,
      code: null,
      stage: "query",
    };
    logBlogError("[Hirakada Blog Detail]", queryContext, details);
    throw new BlogDataError(details);
  }

  const { data, error } = result;

  if (error) {
    const details: BlogDataErrorDetails = {
      message: error.message,
      details: error.details ?? null,
      hint: error.hint ?? null,
      code: error.code ?? null,
      stage: "query",
    };
    logBlogError("[Hirakada Blog Detail]", queryContext, details);
    throw new BlogDataError(details);
  }

  const post = data as BlogPost | null;
  console.info("[Hirakada Blog Detail]", {
    schema: "blog",
    table: "posts",
    ...queryContext,
    status: "success",
    found: post !== null,
  });

  return post;
}
