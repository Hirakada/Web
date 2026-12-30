"use client";

import { useRouter } from "next/navigation";

interface BlogLanguageToggleProps {
  locale: "en" | "id";
  slug: string;
}

interface LanguageResponse {
  locale?: "en" | "id";
}

export default function BlogLanguageToggle({
  locale,
  slug,
}: BlogLanguageToggleProps) {
  const router = useRouter();

  async function changeLanguage(nextLocale: "en" | "id") {
    try {
      const response = await fetch("/api/blog/language", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ locale: nextLocale }),
      });

      if (!response.ok) {
        return;
      }

      const result = (await response.json()) as LanguageResponse;
      if (result.locale === nextLocale) {
        router.push(`/journal/${nextLocale}/${slug}`);
        router.refresh();
      }
    } catch {
      return;
    }
  }

  return (
    <div
      aria-label="Article language"
      className="inline-flex rounded-lg border border-(--color-border) p-1"
    >
      {(["en", "id"] as const).map((language) => {
        const active = locale === language;

        return (
          <button
            key={language}
            type="button"
            aria-pressed={active}
            onClick={() => changeLanguage(language)}
            className={`min-h-9 rounded-md px-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
              active
                ? "bg-(--color-primary-subtle) text-(--text-high-emphasis)"
                : "text-(--text-muted) hover:bg-(--color-primary-subtle) hover:text-(--text-high-emphasis)"
            }`}
          >
            {language}
          </button>
        );
      })}
    </div>
  );
}
