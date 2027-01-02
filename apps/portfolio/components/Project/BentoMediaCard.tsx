"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export interface BentoSlide {
  id: string;
  media_type: "image" | "video" | "gif";
  publicUrl: string;
  alt_text: string | null;
  caption: string | null;
  order: number;
}

export interface BentoShowcaseItem {
  id: string;
  kind: "carousel" | "single";
  title: string | null;
  description: string | null;
  externalUrl: string | null;
  order: number;
  slides: BentoSlide[];
}

export interface BentoMediaCardProps {
  item: BentoShowcaseItem;
  index: number;
}

export default function BentoMediaCard({
  item,
  index,
}: BentoMediaCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      (current - 1 + item.slides.length) % item.slides.length
    );
  }, [item.slides.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % item.slides.length);
  }, [item.slides.length]);

  useEffect(() => {
    if (!previewOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewOpen(false);
      }

      if (item.kind === "carousel" && event.key === "ArrowLeft") {
        showPrevious();
      }

      if (item.kind === "carousel" && event.key === "ArrowRight") {
        showNext();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [item.kind, previewOpen, showNext, showPrevious]);

  const activeSlide = item.slides[0]!;
  const metadata = activeSlide.caption ?? item.title;

  return (
    <>
      <article
        className="relative h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 group dark:border-neutral-800 dark:bg-neutral-900"
      >
        {activeSlide.media_type !== "video" ? (
          <Image
            src={activeSlide.publicUrl}
            alt={activeSlide.alt_text ?? item.title ?? "Project media"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={index < 2}
            unoptimized
            className="object-cover"
          />
        ) : (
          <video
            src={activeSlide.publicUrl}
            controls
            playsInline
            preload="metadata"
            aria-label={activeSlide.alt_text ?? item.title ?? "Project video"}
            className="h-full w-full object-cover"
          />
        )}

        <button
          type="button"
          aria-label={`Open ${item.title ?? "media"} detail`}
          onClick={() => {
            setActiveIndex(0);
            setPreviewOpen(true);
          }}
          className="absolute inset-0 z-10"
        />

        {item.externalUrl && (
          <a
            href={item.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-3 top-3 z-30 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
          >
            View live ↗
          </a>
        )}

        {metadata && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-black/80 via-black/35 to-transparent px-4 pb-4 pt-12">
            <p className="line-clamp-2 text-sm font-medium text-white">
              {metadata}
            </p>
          </div>
        )}
      </article>

      {previewOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Media preview"
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black p-4"
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setPreviewOpen(false)}
            className="absolute right-5 top-5 text-3xl text-white"
          >
            ×
          </button>
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[85vh] max-w-[90vw] overflow-hidden bg-neutral-950"
          >
            {item.slides[activeIndex]?.media_type !== "video" ? (
              <Image
                src={item.slides[activeIndex]!.publicUrl}
                alt={
                  item.slides[activeIndex]!.alt_text ??
                  item.title ??
                  "Project media"
                }
                width={1600}
                height={1600}
                sizes="90vw"
                unoptimized
                className="block h-auto max-h-[85vh] w-auto max-w-[90vw] object-contain"
              />
            ) : (
              <video
                src={item.slides[activeIndex]!.publicUrl}
                controls
                playsInline
                preload="metadata"
                aria-label={
                  item.slides[activeIndex]!.alt_text ??
                  item.title ??
                  "Project video"
                }
                className="block h-auto max-h-[85vh] w-auto max-w-[90vw] object-contain"
              />
            )}

            {item.kind === "carousel" && item.slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-2xl text-white"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-2xl text-white"
                >
                  ›
                </button>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-sm text-white">
                  {activeIndex + 1} / {item.slides.length}
                </span>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
