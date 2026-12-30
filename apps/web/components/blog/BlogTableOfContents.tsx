"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { BlogHeading } from "@/lib/blog-content";

export default function BlogTableOfContents({
  headings,
}: {
  headings: BlogHeading[];
}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sticky, setSticky] = useState(false);
  const [stickyLeft, setStickyLeft] = useState<number | null>(null);
  const tocRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const toc = tocRef.current;
    const card = cardRef.current;

    if (!toc || !card) {
      return;
    }

    const updateStickyState = () => {
      const tocBounds = toc.getBoundingClientRect();
      const boundary = toc.closest<HTMLElement>("[data-toc-boundary]");
      const boundaryBottom = boundary?.getBoundingClientRect().bottom ?? Infinity;
      const cardHeight = card.getBoundingClientRect().height;
      const headerOffset = 96;
      const cardIsFixed =
        tocBounds.top <= headerOffset &&
        boundaryBottom > headerOffset + cardHeight + 16;

      setSticky(cardIsFixed);
      setStickyLeft(cardIsFixed ? tocBounds.left : null);
    };

    updateStickyState();

    window.addEventListener("scroll", updateStickyState, { passive: true });
    window.addEventListener("resize", updateStickyState);

    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
    };
  }, []);

  useEffect(() => {
    const sections = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((section): section is HTMLElement => section !== null);
    const firstSection = sections[0];

    if (!firstSection) {
      return;
    }

    const updateActiveHeading = () => {
      const activationLine = window.innerHeight * 0.3;
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= activationLine)
        .at(-1);

      setActiveId(current?.id ?? firstSection.id);
    };

    const observer = new IntersectionObserver(updateActiveHeading, {
      rootMargin: "-15% 0px -70% 0px",
      threshold: [0, 1],
    });

    sections.forEach((section) => observer.observe(section));
    updateActiveHeading();

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside
      ref={tocRef}
      className="relative w-full md:pr-6"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="blog-table-of-contents"
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-11 w-full items-center justify-between py-3 text-left text-sm font-semibold text-(--text-high-emphasis) md:hidden"
      >
        <span>On this page</span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      <div
        ref={cardRef}
        style={stickyLeft === null ? undefined : { left: stickyLeft }}
        className={`md:p-5 transition-[border-color,background-color,box-shadow,opacity] duration-300 ease-out ${
          sticky
            ? "md:fixed md:right-auto md:top-24 md:z-40 md:w-[13rem] md:rounded-2xl md:border md:border-sky-300/35 md:bg-(--color-surface)/95 md:shadow-[0_16px_45px_rgba(2,132,199,0.16)] md:backdrop-blur-xl"
            : "md:relative md:rounded-2xl md:border md:border-transparent md:bg-transparent"
        }`}
      >
        <nav
          id="blog-table-of-contents"
          aria-label="Table of contents"
          className={`${open ? "block" : "hidden"} py-4 md:block md:py-0`}
        >
          <p className="mb-4 hidden text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-(--text-muted) md:block">
            On this page
          </p>
          <ol className="space-y-1">
            {headings.map((heading) => {
              const numberedHeading =
                heading.level === 2
                  ? heading.title.match(/^(\d+)[.)]\s+/)
                  : null;
              const title = numberedHeading
                ? heading.title.replace(/^\d+[.)]\s+/, "")
                : heading.title;
              const active = activeId === heading.id;

              return (
                <li key={heading.id}>
                  <Link
                    href={`#${heading.id}`}
                    aria-current={active ? "location" : undefined}
                    onClick={() => setOpen(false)}
                    className={`group grid min-h-10 grid-cols-[1rem_minmax(0,1fr)] items-start gap-x-3 py-2 text-sm transition-colors md:min-h-0 ${
                      active
                        ? "font-semibold text-(--text-high-emphasis)"
                        : "text-(--text-muted) hover:text-(--text-high-emphasis)"
                    }`}
                  >
                    {numberedHeading ? (
                      <span className="mt-0.5 font-mono text-[0.65rem] text-sky-300">
                        {numberedHeading[1]?.padStart(2, "0")}
                      </span>
                    ) : (
                      <span aria-hidden="true" />
                    )}
                    <span className="leading-5">{title}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </aside>
  );
}
