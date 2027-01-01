"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

import { Card } from "@hirakada/ui";

import BlogTableOfContents from "@/components/blog/BlogTableOfContents";
import { useBlogLocale } from "@/components/blog/useBlogLocale";
import type { BlogLocale } from "@/lib/blog-locale";
import type { LocalizedBlogValue } from "@/components/blog/useBlogLocale";
import {
  extractBlogHeadings,
  type BlogHeading,
} from "@/lib/blog-content";

function getTextContent(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }

      if (isValidElement<{ children?: ReactNode }>(child)) {
        return getTextContent(child.props.children);
      }

      return "";
    })
    .join("");
}

function getCitationHostname(href: string | undefined) {
  if (!href) {
    return "External source";
  }

  try {
    const url = new URL(href);
    return url.hostname.replace(/^www\./, "");
  } catch {
    return "External source";
  }
}

function isInlineCitationLabel(label: string) {
  return /(?:et al\.|[A-Z][\p{L}.'-]*(?:\s+[A-Z][\p{L}.'-]*)*\s+\(\d{4}\)|\(\d{4}\))/u.test(
    label,
  );
}

function markTerminalCitation(children: ReactNode) {
  const items = Children.toArray(children);
  let citationIndex = -1;

  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];

    if (typeof item === "string" && item.trim() === "") {
      continue;
    }

    if (
      isValidElement<{
        "data-citation-at-end"?: boolean;
        children?: ReactNode;
      }>(item)
    ) {
      citationIndex = index;
      break;
    }

    return items;
  }

  if (citationIndex < 0) {
    return items;
  }

  const previousItem = items[citationIndex - 1];
  if (typeof previousItem === "string" && previousItem.endsWith(" (")) {
    items[citationIndex - 1] = previousItem.slice(0, -2);
  }

  const nextItem = items[citationIndex + 1];
  if (typeof nextItem === "string" && nextItem.startsWith(")")) {
    items[citationIndex + 1] = nextItem.slice(1);
  }

  const citation = items[citationIndex];
  items[citationIndex] = cloneElement(
    citation as ReactElement<{ "data-citation-at-end": boolean }>,
    { "data-citation-at-end": true },
  );

  return items;
}

function createMarkdownComponents(
  headings: BlogHeading[],
  title: string,
): Components {
  const headingsByLine = new Map(
    headings.map((heading) => [heading.line, heading]),
  );
  let removedPageTitle = false;

  return {
    h1: ({ children }) => {
      if (!removedPageTitle && getTextContent(children).trim() === title.trim()) {
        removedPageTitle = true;
        return null;
      }

      return (
        <h2 className="mt-12 font-[var(--font-heading)] text-3xl font-medium leading-tight tracking-tight text-(--text-heading) md:text-4xl">
          {children}
        </h2>
      );
    },
    h2: ({ node, children, ...props }) => {
      const id = node?.position?.start.line
        ? headingsByLine.get(node.position.start.line)?.id
        : undefined;

      return (
        <h2
          {...props}
          id={id}
          className="mt-14 scroll-mt-32 border-t border-(--color-border) pt-6 font-[var(--font-heading)] text-3xl font-medium leading-tight tracking-tight text-(--text-heading) md:text-4xl"
        >
          {children}
        </h2>
      );
    },
    h3: ({ node, children, ...props }) => {
      const id = node?.position?.start.line
        ? headingsByLine.get(node.position.start.line)?.id
        : undefined;

      return (
        <h3
          {...props}
          id={id}
          className="mt-9 scroll-mt-32 font-[var(--font-heading)] text-2xl font-medium leading-tight text-(--text-heading)"
        >
          {children}
        </h3>
      );
    },
    p: ({ children, ...props }) => (
      <p
        {...props}
        className="my-5 text-base leading-8 text-(--text-medium-emphasis) md:text-[1.125rem] md:leading-[1.9]"
      >
        {markTerminalCitation(children)}
      </p>
    ),
    a: ({ children, href, ...props }) => {
      const citationAtEnd = Reflect.get(props, "data-citation-at-end") === true;
      const hostname = getCitationHostname(href);
      const label = getTextContent(children).trim();
      const citationLabel =
        citationAtEnd && isInlineCitationLabel(label)
          ? label.replace(/\s+\((\d{4})\)\s*$/, " $1")
          : label;

      if (isInlineCitationLabel(label) && !citationAtEnd) {
        return (
          <a
            {...props}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Open ${hostname}`}
            className="font-medium text-sky-300 underline decoration-sky-300/50 underline-offset-4 transition-colors hover:text-sky-200 hover:decoration-sky-200"
          >
            {children}
          </a>
        );
      }

      return (
        <a
          {...props}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          title={`Open ${hostname}`}
          className="group/citation relative inline-flex max-w-full items-baseline gap-1.5 rounded-md border border-(--color-border-strong) px-2 py-0.5 align-baseline font-medium text-(--text-medium-emphasis) no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-(--color-border-strong) hover:bg-(--color-primary-subtle) hover:text-(--text-high-emphasis) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-border-strong)"
        >
          <span className="min-w-0">
            {citationAtEnd && citationLabel !== label
              ? citationLabel
              : children}
          </span>
          <span aria-hidden="true" className="text-[0.65em] transition-transform duration-200 group-hover/citation:translate-x-0.5 group-hover/citation:-translate-y-0.5">
            ↗
          </span>
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-0 z-50 mb-2 hidden w-72 max-w-[calc(100vw-2rem)] translate-y-1 opacity-0 transition-all duration-200 group-hover/citation:block group-hover/citation:translate-y-0 group-hover/citation:opacity-100 group-focus-visible/citation:block group-focus-visible/citation:translate-y-0 group-focus-visible/citation:opacity-100"
          >
            <Card className="gap-0 p-4 shadow-xl hover:translate-y-0">
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-(--text-muted)">
                {hostname}
              </span>
              <span className="mt-1 block text-sm font-medium leading-5 text-(--text-high-emphasis)">
                {getTextContent(children)}
              </span>
              <span className="mt-2 block text-xs text-(--text-muted)">
                Open source in a new tab
              </span>
            </Card>
          </span>
        </a>
      );
    },
    strong: ({ children, ...props }) => (
      <strong {...props} className="font-semibold text-sky-300">
        {children}
      </strong>
    ),
    em: ({ children, ...props }) => (
      <em {...props} className="text-amber-200">
        {children}
      </em>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        {...props}
        className="my-10 border-l-2 border-(--color-border-strong) bg-(--color-surface) px-6 py-5 font-[var(--font-heading)] text-xl italic leading-relaxed text-(--text-high-emphasis) md:px-8 md:text-2xl"
      >
        {children}
      </blockquote>
    ),
    ul: ({ children, ...props }) => (
      <ul
        {...props}
        className="my-7 list-disc space-y-3 pl-6 text-base leading-8 text-(--text-medium-emphasis) marker:text-(--text-high-emphasis) md:text-lg"
      >
        {children}
      </ul>
    ),
    ol: ({ children, start, ...props }) => {
      let stepNumber = start ?? 1;
      const steps = Children.map(children, (child) => {
        if (!isValidElement<{ children?: ReactNode; className?: string }>(child)) {
          return child;
        }

        const currentStepNumber = stepNumber;
        stepNumber += 1;

        return (
          <li
            key={child.key ?? `ordered-step-${currentStepNumber}`}
            className="list-none"
          >
            <Card className="h-full flex-row items-start gap-3 p-3 hover:translate-y-0 hover:shadow-sm [&_p]:my-0">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-(--color-primary-subtle) font-mono text-xs font-semibold text-sky-300">
                {String(currentStepNumber).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1 text-sm leading-7 text-(--text-medium-emphasis) md:text-base">
                {child.props.children}
              </div>
            </Card>
          </li>
        );
      });

      return (
        <ol
          {...props}
          start={start}
          className="my-5 grid list-none gap-2 p-0 lg:grid-cols-2"
        >
          {steps}
        </ol>
      );
    },
    img: ({ alt, ...props }) => (
      <img
        {...props}
        alt={alt ?? ""}
        className="my-10 h-auto max-w-full"
        loading="lazy"
      />
    ),
    pre: ({ children, ...props }) => (
      <pre
        {...props}
        className="my-8 max-w-full overflow-x-auto border border-(--color-border) bg-(--color-surface) p-5 font-mono text-sm leading-7"
      >
        {children}
      </pre>
    ),
    table: ({ children, ...props }) => (
      <div className="my-8 max-w-full overflow-x-auto">
        <table
          {...props}
          className="w-full border-collapse text-left text-sm leading-6 text-(--text-medium-emphasis)"
        >
          {children}
        </table>
      </div>
    ),
    th: ({ children, ...props }) => (
      <th
        {...props}
        className="border-b border-(--color-border-strong) px-4 py-3 font-semibold text-(--text-high-emphasis)"
      >
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td
        {...props}
        className="border-b border-(--color-border) px-4 py-3"
      >
        {children}
      </td>
    ),
    hr: () => <hr className="my-10 border-(--color-border)" />,
  };
}

export default function BlogArticleBody({
  content,
  title,
  initialLocale,
  localizedValues,
  adSlot,
}: {
  content: string;
  title: string;
  initialLocale?: BlogLocale;
  localizedValues?: Record<BlogLocale, LocalizedBlogValue>;
  adSlot?: ReactNode;
}) {
  const locale = useBlogLocale(initialLocale ?? "en");
  const selectedContent =
    localizedValues?.[locale]?.content ?? content;
  const selectedTitle =
    localizedValues?.[locale]?.title ?? title;
  const headings = extractBlogHeadings(selectedContent);
  const components = createMarkdownComponents(headings, selectedTitle);

  return (
    <div
      data-toc-boundary
      className={`grid min-w-0 gap-8 ${
        adSlot
          ? "lg:grid-cols-3"
          : "md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      }`}
    >
      <div className={`order-first ${adSlot ? "lg:order-1" : "md:order-1"}`}>
        <BlogTableOfContents headings={headings} />
      </div>
      <div className={`order-last min-w-0 ${adSlot ? "lg:order-2" : "md:order-2"}`}>
        <div className="min-w-0 w-full select-text">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSanitize]}
            components={components}
          >
            {selectedContent}
          </ReactMarkdown>
        </div>
      </div>
      {adSlot && (
        <aside className="order-last min-w-0 lg:order-3 lg:sticky lg:top-24 lg:h-fit">
          {adSlot}
        </aside>
      )}
    </div>
  );
}
