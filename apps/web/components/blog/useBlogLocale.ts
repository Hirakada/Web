"use client";

import { useEffect, useState } from "react";

import type { BlogLocale } from "@/lib/blog-locale";

export interface LocalizedBlogValue {
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
}

export function useBlogLocale(initialLocale: BlogLocale) {
  const [locale, setLocale] = useState(initialLocale);

  useEffect(() => {
    const handleLocaleChange = (event: Event) => {
      const nextLocale = (event as CustomEvent<BlogLocale>).detail;
      setLocale(nextLocale);
    };

    window.addEventListener("hirakada-blog-language", handleLocaleChange);
    return () =>
      window.removeEventListener("hirakada-blog-language", handleLocaleChange);
  }, []);

  return locale;
}
