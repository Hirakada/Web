"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { ProjectMedia } from "@hirakada/database";
import { CardImage } from "@hirakada/ui";
import { Icon } from "@iconify/react";

export interface MediaCarouselProps {
  title: string;
  description: string | undefined;
  aspectRatio: string;
  externalUrl: string | undefined;
  slides: ProjectMedia[];
}

const ASPECT_CLASSES: Record<string, string> = {
  "4:5": "aspect-[4/5] max-w-md",
  "9:16": "aspect-[9/16] max-w-[320px]",
  "16:9": "aspect-video max-w-3xl",
  "1:1": "aspect-square max-w-md",
};

export default function MediaCarousel({
  title,
  description,
  aspectRatio,
  externalUrl,
  slides,
}: MediaCarouselProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const showPrevious = useCallback(() => {
    setIndex((current) => (current - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const showNext = useCallback(() => {
    setIndex((current) => (current + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showNext, showPrevious]);

  if (slides.length === 0) {
    return null;
  }

  const slide = slides[index]!;
  const aspectClass = ASPECT_CLASSES[aspectRatio] ?? ASPECT_CLASSES["4:5"];

  return (
    <article className="w-full space-y-4">
      <div className="mx-auto max-w-3xl space-y-2 text-center">
        <h3 className="text-xl font-semibold">{title}</h3>
        {description && (
          <p className="text-sm text-(--text-medium-emphasis)">
            {description}
          </p>
        )}
      </div>

      <div
        className={`relative mx-auto w-full overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface) ${aspectClass}`}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) {
            return;
          }

          const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
          const distance = touchStartX.current - endX;
          touchStartX.current = null;

          if (Math.abs(distance) < 40) {
            return;
          }

          if (distance > 0) {
            showNext();
          } else {
            showPrevious();
          }
        }}
      >
        {slide.mediaType !== "video" ? (
          <CardImage
            src={slide.mediaUrl}
            alt={slide.altText ?? title}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="h-full object-contain"
          />
        ) : (
          <video
            src={slide.mediaUrl}
            controls
            playsInline
            preload="metadata"
            aria-label={slide.altText ?? title}
            className="h-full w-full object-contain"
          />
        )}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            >
              <Icon icon="lucide:chevron-left" width={20} />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            >
              <Icon icon="lucide:chevron-right" width={20} />
            </button>
          </>
        )}

        <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white">
          {index + 1} / {slides.length}
        </span>
      </div>

      {slide.caption && (
        <p className="text-center text-sm text-(--text-medium-emphasis)">
          {slide.caption}
        </p>
      )}

      {slides.length > 1 && (
        <div className="flex justify-center gap-2" aria-label="Slide indicators">
          {slides.map((item, dotIndex) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setIndex(dotIndex)}
              aria-label={`Go to slide ${dotIndex + 1}`}
              aria-current={dotIndex === index}
              className={`size-2.5 rounded-full transition ${
                dotIndex === index
                  ? "bg-(--color-primary)"
                  : "bg-(--text-low-emphasis)"
              }`}
            />
          ))}
        </div>
      )}

      {externalUrl && (
        <div className="text-center">
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            View live post ↗
          </a>
        </div>
      )}
    </article>
  );
}
