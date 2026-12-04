import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";


export async function createClient() {
  const cookieStore = await cookies();

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.HIRAKADA_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.HIRAKADA_SUPABASE_ANON_KEY;


  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }


  return createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },

        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(
              ({ name, value, options }) => {
                cookieStore.set(
                  name,
                  value,
                  options
                );
              }
            );
          } catch {
            // Server Components cannot modify cookies
          }
        },
      },
    }
  );
}

export async function createBlogClient() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.HIRAKADA_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.HIRAKADA_SUPABASE_ANON_KEY;

  const safeSupabaseUrl = supabaseUrl
    ? (() => {
        try {
          return new URL(supabaseUrl).origin;
        } catch {
          return "invalid URL";
        }
      })()
    : null;

  console.info("[Hirakada Blog Debug]", {
    schema: "blog",
    table: "posts",
    stage: "client_configuration",
    status: supabaseUrl && supabaseAnonKey ? "configured" : "missing_environment",
    supabaseUrl: safeSupabaseUrl,
  });

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY",
    );
  }

  const client = createSupabaseClient(
    supabaseUrl,
    supabaseAnonKey,
  ).schema("blog");

  console.info("[Hirakada Blog Debug]", {
    schema: "blog",
    table: "posts",
    stage: "client",
    status: "ready",
    supabaseUrl: safeSupabaseUrl,
  });

  return client;
}