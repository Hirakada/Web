"use client";

import type { BlogLocale } from "@/lib/blog-locale";
import type { LocalizedBlogValue } from "@/components/blog/useBlogLocale";
import { useBlogLocale } from "@/components/blog/useBlogLocale";

interface LocalizedBlogTextProps {
  initialLocale: BlogLocale;
  values: Record<BlogLocale, LocalizedBlogValue>;
  field: "title" | "excerpt";
  className?: string;
}

export default function LocalizedBlogText({
  initialLocale,
  values,
  field,
  className,
}: LocalizedBlogTextProps) {
  const locale = useBlogLocale(initialLocale);
  const value = values[locale]?.[field] ?? values.en[field];

  if (field === "excerpt" && !value) {
    return null;
  }

  return <span className={className}>{value}</span>;
}
