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

export async function getPublishedPosts(limit?: number) {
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
    console.error("[Hirakada Blog Error]", details);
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

  const { data, error } = await query;

  if (error) {
    const details: BlogDataErrorDetails = {
      message: error.message,
      details: error.details ?? null,
      hint: error.hint ?? null,
      code: error.code ?? null,
      stage: "query",
    };
    console.error("[Hirakada Blog Error]", details);
    throw new BlogDataError(details);
  }

  return (data ?? []) as BlogPost[];
}

export async function getPublishedPostBySlug(slug: string) {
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
    console.error("[Hirakada Blog Error]", details);
    throw new BlogDataError(details);
  }

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    const details: BlogDataErrorDetails = {
      message: error.message,
      details: error.details ?? null,
      hint: error.hint ?? null,
      code: error.code ?? null,
      stage: "query",
    };
    console.error("[Hirakada Blog Error]", details);
    throw new BlogDataError(details);
  }

  return data as BlogPost | null;
}
