"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { DOMAIN } from "@hirakada/config";
import {
  PROJECT_STATUS_META,
  type ProjectCard,
} from "@hirakada/database";
import {
  BulletTag,
  Card,
  CardAttribute,
  CardContent,
  CardContributor,
  CardFooter,
  CardImage,
  CardTitle,
} from "@hirakada/ui";

interface FeaturedProjectCarouselProps {
  projects: ProjectCard[];
}

export default function FeaturedProjectCarousel({
  projects,
}: FeaturedProjectCarouselProps) {
  const slides = projects
    .filter((project) => project.isFeatured === true)
    .slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  function getSlideOffset(index: number) {
    const offset = (index - activeIndex + slides.length) % slides.length;

    return offset > slides.length / 2
      ? offset - slides.length
      : offset;
  }

  function showPreviousSlide() {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
  }

  function showNextSlide() {
    setActiveIndex((index) => (index + 1) % slides.length);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="mt-8 w-full"
    >
      <div className="grid w-full [perspective:1400px]">
        {slides.map((project, index) => {
          const status =
            PROJECT_STATUS_META[project.status];
          const offset = getSlideOffset(index);
          const distance = Math.abs(offset);
          const isActive = offset === 0;

          return (
            <motion.div
              key={project.id}
              initial={false}
              animate={{
                x: `${offset * 76}%`,
                y: distance * 6,
                rotateY: offset * -18,
                scale: isActive ? 1 : distance === 1 ? 0.9 : 0.78,
                opacity: isActive ? 1 : distance === 1 ? 0.72 : 0.32,
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 150,
                      damping: 22,
                    }
              }
              style={{
                transformStyle: "preserve-3d",
                zIndex: slides.length - distance,
                pointerEvents: distance > 1 ? "none" : "auto",
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${project.title}`}
              aria-hidden={!isActive}
              onClick={(event) => {
                if (!isActive) {
                  event.preventDefault();
                  setActiveIndex(index);
                }
              }}
              className="
                col-start-1
                row-start-1
                mx-auto
                w-[min(84vw,30rem)]
                md:w-[min(42vw,32rem)]
              "
            >
              <Link
                href={`${DOMAIN.portfolio}/${project.id}`}
                tabIndex={isActive ? 0 : -1}
                className="
                  block
                  h-full
                  rounded-2xl
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
                "
                aria-label={`View ${project.title}`}
                prefetch={false}
              >
                <Card className="h-full">
                  {project.coverImage ? (
                    <CardImage
                      src={project.coverImage}
                      alt={project.title}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="h-40 object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-44"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${project.title} preview unavailable`}
                      className="flex h-40 w-full shrink-0 items-center justify-center border-b border-(--color-border) bg-(--color-surface) text-sm text-(--text-medium-emphasis) sm:h-44"
                    >
                      Preview unavailable
                    </div>
                  )}

                  <CardContent className="justify-start gap-3 p-4 sm:p-5">
                    <BulletTag
                      variant={status.variant}
                      animated={status.animated}
                    >
                      {project.status}
                    </BulletTag>

                    <CardTitle className="line-clamp-2 min-h-[2.4em] text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                      {project.title}
                    </CardTitle>

                    <div
                      aria-label={
                        project.categories.length > 0
                          ? "Project categories"
                          : undefined
                      }
                      aria-hidden={project.categories.length === 0}
                      className="flex min-h-8 content-start flex-wrap gap-1.5"
                    >
                      {project.categories.map((category) => (
                        <span
                          key={category}
                          className="rounded-full border border-(--color-border) px-2.5 py-1 text-[0.68rem] text-(--text-medium-emphasis)"
                        >
                          {category}
                        </span>
                      ))}
                    </div>

                    <CardFooter className="mt-auto">
                      <CardAttribute
                        attributes={project.attributes}
                      />

                      <CardContributor
                        contributors={project.contributors}
                      />
                    </CardFooter>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {slides.length > 1 && (
        <div className="mx-auto mt-4 flex w-full items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous featured project"
            onClick={showPreviousSlide}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-(--color-border) bg-(--color-surface) text-(--text-high-emphasis) transition-colors hover:border-(--color-border-strong) hover:bg-(--color-primary-subtle) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]"
          >
            <ChevronLeft aria-hidden="true" size={18} />
          </button>

          <span
            aria-hidden="true"
            className="min-w-14 text-center font-mono text-xs tabular-nums text-(--text-muted)"
          >
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="mx-1.5 text-(--color-border-strong)">/</span>
            {String(slides.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            aria-label="Next featured project"
            onClick={showNextSlide}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-(--color-border) bg-(--color-surface) text-(--text-high-emphasis) transition-colors hover:border-(--color-border-strong) hover:bg-(--color-primary-subtle) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]"
          >
            <ChevronRight aria-hidden="true" size={18} />
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Featured project {activeIndex + 1} of {slides.length}
      </p>
    </div>
  );
}
