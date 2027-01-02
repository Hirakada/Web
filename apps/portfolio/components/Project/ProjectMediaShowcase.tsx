import type {
  Project,
  ProjectCarousel,
  ProjectMedia,
} from "@hirakada/database";
import { CardImage } from "@hirakada/ui";

import MediaCarousel from "./MediaCarousel";

export interface ProjectMediaShowcaseProps {
  project: Project;
  media: ProjectMedia[];
  carousels: ProjectCarousel[];
}

const CATEGORY_HEADINGS = {
  social: {
    carousels: "Carousel Posts",
    videos: "Reels & Short Videos",
    images: "Single Feed & Visuals",
  },
  design: {
    carousels: "Design Flows & Screens",
    videos: "Prototype Walkthroughs",
    images: "UI Mockups & Components",
  },
  default: {
    carousels: "Showcase Galleries",
    videos: "Video Demos & Motion",
    images: "Visual Deliverables",
  },
};

function getCategoryKind(categories: string[]) {
  const normalized = categories.map((category) => category.toLowerCase());

  if (
    normalized.some((category) =>
      /social media|content|kol/.test(category)
    )
  ) {
    return "social" as const;
  }

  if (normalized.some((category) => /ui\/ux|ui ux|ux|ui/.test(category))) {
    return "design" as const;
  }

  return "default" as const;
}

export default function ProjectMediaShowcase({
  project,
  media,
  carousels,
}: ProjectMediaShowcaseProps) {
  const headings = CATEGORY_HEADINGS[getCategoryKind(project.categories)];
  const standaloneVideos = media.filter((item) => item.mediaType === "video");
  const standaloneImages = media.filter(
    (item) => item.mediaType === "image" || item.mediaType === "gif"
  );

  if (
    carousels.length === 0 &&
    standaloneVideos.length === 0 &&
    standaloneImages.length === 0
  ) {
    return null;
  }

  return (
    <section className="flex w-full flex-col gap-14">
      {carousels.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-center">{headings.carousels}</h2>
          <div className="flex flex-col gap-14">
            {carousels.map((carousel) => (
              <MediaCarousel
                key={carousel.id}
                title={carousel.title}
                description={carousel.description}
                aspectRatio={carousel.aspectRatio}
                externalUrl={carousel.externalUrl}
                slides={carousel.media}
              />
            ))}
          </div>
        </div>
      )}

      {standaloneVideos.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-center">{headings.videos}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {standaloneVideos.map((video) => (
              <figure
                key={video.id}
                className="mx-auto w-full max-w-[320px]"
              >
                <div className="aspect-[9/16] overflow-hidden rounded-2xl border border-(--color-border) bg-black">
                  <video
                    src={video.mediaUrl}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={video.altText ?? project.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                {(video.caption || video.altText) && (
                  <figcaption className="mt-3 text-center text-sm text-(--text-medium-emphasis)">
                    {video.caption ?? video.altText}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}

      {standaloneImages.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-center">{headings.images}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {standaloneImages.map((image) => (
              <figure
                key={image.id}
                className="overflow-hidden rounded-2xl border border-(--color-border)"
              >
                <div className="relative aspect-[4/5]">
                  <CardImage
                    src={image.mediaUrl}
                    alt={image.altText ?? project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full object-cover"
                  />
                </div>
                {image.caption && (
                  <figcaption className="p-3 text-center text-sm text-(--text-medium-emphasis)">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
