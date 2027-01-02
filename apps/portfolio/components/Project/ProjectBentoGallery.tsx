import type {
  ProjectCarousel,
  ProjectMedia,
} from "@hirakada/database";

import BentoMediaCard, {
  type BentoShowcaseItem,
  type BentoSlide,
} from "./BentoMediaCard";

export interface ProjectBentoGalleryProps {
  media: ProjectMedia[];
  carousels: ProjectCarousel[];
}

function normalizeSlide(media: ProjectMedia): BentoSlide {
  return {
    id: media.id,
    media_type: media.mediaType,
    publicUrl: media.mediaUrl,
    alt_text: media.altText ?? null,
    caption: media.caption ?? null,
    order: media.order,
  };
}

export default function ProjectBentoGallery({
  media,
  carousels,
}: ProjectBentoGalleryProps) {
  const items: BentoShowcaseItem[] = [
    ...carousels.map((carousel) => ({
      id: carousel.id,
      kind: "carousel" as const,
      title: carousel.title,
      description: carousel.description ?? null,
      externalUrl: carousel.externalUrl ?? null,
      order: carousel.order,
      slides: carousel.media
        .slice()
        .sort((left, right) => left.order - right.order)
        .map(normalizeSlide),
    })),
    ...media.map((item) => ({
      id: item.id,
      kind: "single" as const,
      title: item.caption ?? null,
      description: null,
      externalUrl: null,
      order: item.order,
      slides: [normalizeSlide(item)],
    })),
  ].sort((left, right) => {
    const leftIsLarge =
      left.kind === "carousel" ||
      left.slides[0]?.media_type === "video";
    const rightIsLarge =
      right.kind === "carousel" ||
      right.slides[0]?.media_type === "video";

    if (leftIsLarge !== rightIsLarge) {
      return leftIsLarge ? -1 : 1;
    }

    return left.order - right.order;
  });

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Project media gallery"
      className="grid w-full grid-cols-1 gap-4 grid-flow-dense auto-rows-[260px] sm:grid-cols-2 md:auto-rows-[300px] lg:grid-cols-3"
    >
      {items.map((item, index) => {
        const isVideo =
          item.slides[0]?.media_type === "video";
        const isLarge =
          item.kind === "carousel" || isVideo;
        const spans =
          isLarge
            ? "col-span-1 row-span-2"
            : "col-span-1 row-span-1";

        return (
          <div
            key={item.id}
            className={`h-full min-h-0 ${spans}`}
          >
            <BentoMediaCard item={item} index={index} />
          </div>
        );
      })}
    </section>
  );
}
