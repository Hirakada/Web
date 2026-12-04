"use client";

import type { MouseEventHandler } from "react";
import { useEffect, useState } from "react";

import Link from "next/link";

import { cn } from "../../lib/cn";
import Button from "../Button/Button";
import type { HeaderItem } from "./types";

interface HeaderLinkProps {
  item: HeaderItem;
  pathname: string;
  internalUrls?: readonly string[];
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export default function HeaderLink({
  item,
  pathname,
  internalUrls = [],
  onClick,
}: HeaderLinkProps) {
  const [currentOrigin, setCurrentOrigin] = useState<string | null>(null);

  const isHttpUrl =
    item.href.startsWith("http://") ||
    item.href.startsWith("https://");

  useEffect(() => {
    setCurrentOrigin(window.location.origin);
  }, []);

  const isInternalDomain =
    isHttpUrl &&
    internalUrls.some((url) =>
      item.href.startsWith(url)
    );


  const isExternal =
    (isHttpUrl && !isInternalDomain) ||
    item.href.startsWith("mailto:");

  const destination = isHttpUrl ? new URL(item.href) : null;
  const targetPath = destination?.pathname ?? item.href;
  const matchesPath =
    targetPath === "/"
      ? pathname === "/"
      : pathname === targetPath ||
        pathname.startsWith(`${targetPath}/`);
  const isActive =
    !isExternal &&
    (!isHttpUrl || destination?.origin === currentOrigin) &&
    matchesPath;


  const className = cn(
    "inline-flex items-center justify-center",
    "rounded-lg",
    "px-3 py-2",
    "text-sm font-medium",
    "transition-all duration-200",
    "select-none",

    item.variant === "button"
      ? "bg-[var(--color-primary)] px-4 text-[var(--color-background)] shadow-sm hover:-translate-y-0.5 hover:opacity-90"
      : item.disabled
      ? "pointer-events-none opacity-50"
      : "hover:bg-(--color-primary-subtle)",

    isActive
      ? [
          "bg-(--color-primary-subtle)",
          "text-[var(--text-high-emphasis)]",
          "ring-1 ring-(--color-border-strong)",
        ]
      : "text-[var(--text-disabled)]",
  );


  const content = (
    <>
      {item.icon && (
        <item.icon
          className="mr-2 size-4"
          aria-hidden="true"
        />
      )}

      {item.label}
    </>
  );

  if (isExternal) {
    if (item.variant === "button") {
      return (
        <Button asChild className={className}>
          <a
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            target={item.target ?? (item.href.startsWith("mailto:") ? "_self" : "_blank")}
            rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            {...(onClick ? { onClick } : {})}
          >
            {content}
          </a>
        </Button>
      );
    }

    return (
      <a
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        target={item.target ?? (item.href.startsWith("mailto:") ? "_self" : "_blank")}
        rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        className={className}
        {...(onClick ? { onClick } : {})}
      >
        {content}
      </a>
    );
  }

  if (isInternalDomain) {
    return (
      <a
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        className={className}
        {...(onClick ? { onClick } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={className}
      {...(onClick ? { onClick } : {})}
    >
      {content}
    </Link>
  );
}