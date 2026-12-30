"use client";

import Link from "next/link";
import { useState } from "react";

import type { BlogHeading } from "@/lib/blog-content";

export default function BlogTableOfContents({
  headings,
}: {
  headings: BlogHeading[];
}) {
  const [open, setOpen] = useState(false);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="w-full md:self-stretch md:border-r md:border-(--color-border) md:pr-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="blog-table-of-contents"
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-11 w-full items-center justify-between border-y border-(--color-border) py-3 text-left text-sm font-semibold text-(--text-high-emphasis) md:hidden"
      >
        <span>On this page</span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      <nav
        id="blog-table-of-contents"
        aria-label="Table of contents"
        className={`${open ? "block" : "hidden"} py-4 md:block md:py-0`}
      >
        <p className="mb-4 hidden border-b border-(--color-border) pb-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-(--text-muted) md:block">
          On this page
        </p>
        <ol className="space-y-1 border-l border-(--color-border) pl-4 md:border-0 md:pl-0">
          {headings.map((heading, index) => (
            <li
              key={heading.id}
              className={heading.level === 3 ? "ml-3 md:ml-2" : undefined}
            >
              <Link
                href={`#${heading.id}`}
                onClick={() => setOpen(false)}
                className="group flex min-h-10 items-start gap-3 border-l-2 border-transparent py-2 pl-3 text-sm text-(--text-muted) transition-colors hover:border-(--color-border-strong) hover:text-(--text-high-emphasis) md:min-h-0 md:py-2"
              >
                <span className="mt-0.5 w-4 shrink-0 font-mono text-[0.65rem] text-(--text-muted) group-hover:text-(--text-high-emphasis)">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="leading-5">{heading.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
