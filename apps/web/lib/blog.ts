import { createBlogClient } from "@/lib/Supabase/server";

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
  const supabase = await createBlogClient();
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
    throw new Error(`Unable to load blog posts: ${error.message}`);
  }

  return (data ?? []) as BlogPost[];
}

export async function getPublishedPostBySlug(slug: string) {
  const supabase = await createBlogClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to load blog article: ${error.message}`);
  }

  return data as BlogPost | null;
}

