import Link from "next/link";
import type { ReactNode } from "react";

interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalDocumentProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
  sections: readonly LegalSection[];
}

export default function LegalDocument({
  title,
  description,
  breadcrumbLabel,
  sections,
}: LegalDocumentProps) {
  return (
    <article className="pb-(--section-padding-y)">
      <div className="mx-auto w-full max-w-(--container-width) px-(--global-padding-x)">
        <nav
          aria-label="Breadcrumb"
          className="py-5 text-xs text-(--text-muted) md:py-7"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-(--text-high-emphasis)"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="text-(--text-medium-emphasis)"
            >
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <header className="border-b border-(--color-border) pb-9 pt-8 md:pb-14 md:pt-12">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
            Legal
          </p>
          <h1 className="mt-5 max-w-4xl font-[var(--font-heading)] text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-(--text-heading) sm:text-5xl md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-(--text-medium-emphasis) md:text-lg md:leading-8">
            {description}
          </p>
          <p className="mt-7 text-xs uppercase tracking-[0.08em] text-(--text-muted)">
            Effective and last updated{" "}
            <time dateTime="2027-01-02">January 2, 2027</time>
          </p>
        </header>

        <div className="mx-auto max-w-[880px]">
          <nav
            aria-labelledby="table-of-contents"
            className="mt-10 border border-(--color-border) bg-(--color-surface) p-5 md:mt-14 md:p-7"
          >
            <h2
              id="table-of-contents"
              className="font-[var(--font-heading)] text-xl font-medium text-(--text-heading)"
            >
              Table of Contents
            </h2>
            <ol className="mt-5 grid gap-2 text-sm sm:grid-cols-2 sm:gap-x-8">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-(--text-medium-emphasis) underline decoration-(--color-border-strong) underline-offset-4 transition-colors hover:text-(--text-high-emphasis)"
                  >
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 md:mt-16">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-24 border-t border-(--color-border) py-10 first:border-t-0 first:pt-0 md:py-14"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="font-[var(--font-heading)] text-2xl font-medium tracking-[-0.02em] text-(--text-heading) md:text-3xl"
                >
                  {index + 1}. {section.title}
                </h2>
                <div className="legal-content mt-6 space-y-5 text-base leading-8 text-(--text-medium-emphasis) [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:text-(--text-high-emphasis)">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
