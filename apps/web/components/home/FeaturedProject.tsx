import type { ProjectCard } from "@hirakada/database";

import { AttributeTag } from "@hirakada/ui";

import FeaturedProjectCarousel from "./FeaturedProjectCarousel";

interface FeaturedProjectProps {
  projects: ProjectCard[];
}

export default function FeaturedProject({
  projects,
}: FeaturedProjectProps) {
  const eligibleProjects = projects.filter(
    (project) => project.isFeatured === true
  );

  const featuredProjects = shuffleProjects(eligibleProjects).slice(
    0,
    5
  );

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      className="
        w-full
        px-(--global-padding-x)
        py-(--section-padding-y)
      "
    >
      {/* Section Header */}

      <div
        className="
          mx-auto
          flex
          w-full
          flex-col
          items-center
          text-center
        "
      >
        <h2>
          Featured Projects
        </h2>

        <p
          className="
            mt-4
            max-w-2xl
            text-(--text-medium-emphasis)
          "
        >
          A selection of projects across digital marketing,
          creative content, UI/UX, and frontend development.
        </p>
      </div>

      {/* Categories */}

      <div
        className="
          mt-8
          flex
          w-full
          flex-wrap
          justify-center
          gap-[clamp(1rem,2vw,1.75rem)]
        "
      >
        <AttributeTag>
          Digital Marketing
        </AttributeTag>

        <AttributeTag>
          Creative Content
        </AttributeTag>

        <AttributeTag>
          UI/UX Design
        </AttributeTag>

        <AttributeTag>
          Frontend Development
        </AttributeTag>
      </div>

      <FeaturedProjectCarousel
        projects={featuredProjects}
      />
    </section>
  );
}

function shuffleProjects(
  projects: readonly ProjectCard[]
): ProjectCard[] {
  const shuffled = [...projects];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(
      Math.random() * (index + 1)
    );
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex]!,
      shuffled[index]!,
    ];
  }

  return shuffled;
}