"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import type { BlogHeading } from "@/lib/blog-content";

export default function BlogTableOfContents({
  headings,
}: {
  headings: BlogHeading[];
}) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? null);
  const [open, setOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const sections = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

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

    const observer = new IntersectionObserver(
      updateActiveHeading,
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: [0, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    updateActiveHeading();

    return () => observer.disconnect();
  }, [headings]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) {
      return;
    }

    const updateFooterVisibility = () => {
      const bounds = footer.getBoundingClientRect();
      setFooterVisible(
        bounds.top < window.innerHeight && bounds.bottom > 0,
      );
    };

    updateFooterVisibility();

    window.addEventListener("scroll", updateFooterVisibility, {
      passive: true,
    });
    window.addEventListener("resize", updateFooterVisibility);

    return () => {
      window.removeEventListener("scroll", updateFooterVisibility);
      window.removeEventListener("resize", updateFooterVisibility);
    };
  }, []);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside
      className={`w-full md:fixed md:right-(--global-padding-x) md:top-1/2 md:z-50 md:w-56 md:-translate-y-1/2 md:rounded-2xl md:bg-background/90 md:p-1 md:shadow-base md:backdrop-blur-md ${
        footerVisible ? "md:hidden" : ""
      }`}
    >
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
        className={`${open ? "block" : "hidden"} py-4 md:block md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto md:py-0`}
      >
        <p className="mb-2 hidden px-3 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-(--text-muted) md:block">
          On this page
        </p>
        <ol className="space-y-1 border-l border-(--color-border) pl-4 md:border-0 md:pl-0">
          {headings.map((heading) => {
            const active = activeId === heading.id;

            return (
              <li
                key={heading.id}
                className={heading.level === 3 ? "ml-3 md:ml-2" : undefined}
              >
                <Link
                  href={`#${heading.id}`}
                  aria-current={active ? "location" : undefined}
                  onClick={() => {
                    setActiveId(heading.id);
                    setOpen(false);
                  }}
                  className={`relative block border-l-2 py-1.5 pl-3 text-sm transition-colors md:flex md:min-h-11 md:items-center md:overflow-hidden md:rounded-xl md:border-0 md:px-3 md:py-2.5 md:text-xs md:font-medium ${
                    active
                      ? "-ml-[18px] border-(--text-high-emphasis) text-(--text-high-emphasis) md:ml-0 md:text-background md:shadow-(--shadow-quick-tab-active)"
                      : "-ml-[18px] border-transparent text-(--text-muted) hover:text-(--text-high-emphasis) md:ml-0 md:hover:bg-muted/10 md:hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journal-active-tab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 hidden rounded-xl bg-foreground md:block"
                    />
                  )}
                  <span className="relative z-10">{heading.title}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
