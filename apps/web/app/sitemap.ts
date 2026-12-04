import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";
import { BlogDataError, getPublishedPosts } from "@/lib/blog";

const BASE_URL = "https://hirakada.com";

export const revalidate = 3600;

const IGNORED_DIRECTORIES = new Set([
  "api",
]);

function isPageFile(name: string): boolean {
  return name === "page.tsx" || name === "page.ts";
}

function isRouteGroup(name: string): boolean {
  return name.startsWith("(") && name.endsWith(")");
}

function shouldIgnoreDirectory(name: string): boolean {
  return (
    name.startsWith("_") ||
    name.startsWith(".") ||
    name.startsWith("@") ||
    name.startsWith("[") ||
    IGNORED_DIRECTORIES.has(name)
  );
}

function findRoutes(
  directory: string,
  currentRoute = "",
): string[] {
  if (!fs.existsSync(directory)) {
    return [];
  }

  const routes: string[] = [];

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  // Check whether this directory contains page.tsx/page.ts
  const hasPage = entries.some(
    (entry) =>
      entry.isFile() && isPageFile(entry.name),
  );

  if (hasPage) {
    routes.push(currentRoute || "/");
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const name = entry.name;

    // Ignore API routes and private folders
    if (shouldIgnoreDirectory(name)) {
      continue;
    }

    const childDirectory = path.join(
      directory,
      name,
    );

    /*
     * Route groups such as:
     *
     * (main)
     * (marketing)
     * (dashboard)
     *
     * do NOT appear in the URL.
     *
     * Therefore:
     *
     * app/(main)/journey/page.tsx
     *
     * becomes:
     *
     * /journey
     */
    const childRoute = isRouteGroup(name)
      ? currentRoute
      : `${currentRoute}/${name}`;

    routes.push(
      ...findRoutes(
        childDirectory,
        childRoute,
      ),
    );
  }

  return routes;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const appDirectory = path.join(
    process.cwd(),
    "app",
  );

  const routes = findRoutes(appDirectory);

  const uniqueRoutes = [...new Set(routes)];

  const staticEntries: MetadataRoute.Sitemap = uniqueRoutes.map((route) => ({
    url:
      route === "/"
        ? BASE_URL
        : `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "/"
        ? "weekly"
        : "monthly",
    priority:
      route === "/"
        ? 1
        : 0.8,
  }));

  let articleEntries: MetadataRoute.Sitemap = [];

  console.info("[Hirakada Blog Sitemap]", {
    schema: "blog",
    table: "posts",
    stage: "fetch_posts",
    status: "started",
  });

  try {
    const posts = await getPublishedPosts();
    articleEntries = posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at),
      changeFrequency: "weekly",
      priority: 0.7,
    }));
    console.info("[Hirakada Blog Sitemap]", {
      schema: "blog",
      table: "posts",
      stage: "fetch_posts",
      status: "success",
      count: articleEntries.length,
    });
  } catch (error) {
    console.error("[Hirakada Blog Sitemap]", {
      schema: "blog",
      table: "posts",
      stage: "fetch_posts",
      status: "failed",
      error:
        error instanceof BlogDataError
          ? error.details
          : {
              message:
                error instanceof Error
                  ? error.message
                  : "Unknown blog sitemap error",
            },
    });
  }

  return [
    ...staticEntries,
    ...articleEntries.filter(
      (article, index, entries) =>
        entries.findIndex((entry) => entry.url === article.url) === index,
    ),
  ];
}