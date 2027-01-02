import {
  PROJECT_STATUS_META,
  PROJECT_TYPE_META,
  type JourneyEntry,
  type Project,
} from "@hirakada/database";

import {
  AttributeTag,
  BulletTag,
} from "@hirakada/ui";

import ProjectActions from "./ProjectActions";
import ProjectContributors from "./ProjectContributors";
import ProjectExperienceReference from "./ProjectExperienceReference";
import ProjectMediaShowcase from "./ProjectMediaShowcase";

export interface ProjectContentProps {
  project: Project;
  experience?: JourneyEntry | null;
}

export default function ProjectContent({
  project,
  experience,
}: ProjectContentProps) {
  const status =
    PROJECT_STATUS_META[project.status];

  const type =
    PROJECT_TYPE_META[project.type];

  return (
    <section
      className="
        flex
        flex-col
        items-center
        gap-12
        p-[clamp(1.5rem,3vw,3rem)]
        text-center
      "
    >
      <ProjectActions
        project={project}
      />

      <div
        className="
          flex
          w-full
          flex-col
          items-center
          space-y-6
          text-center
        "
      >
        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-3
          "
        >
          <BulletTag
            variant={status.variant}
            animated={
              status.animated
            }
          >
            {project.status}
          </BulletTag>

          <BulletTag
            variant={type.variant}
          >
            {project.type}
          </BulletTag>
        </div>

        {project.categories.length > 0 && (
          <ul
            aria-label="Project categories"
            className="flex flex-wrap justify-center gap-2"
          >
            {Array.from(
              new Set(
                project.categories
                  .map((category) => category.trim())
                  .filter(Boolean)
              )
            ).map((category) => (
              <li
                key={category}
                className="rounded-full border border-(--color-border) px-3 py-1 text-sm text-(--text-medium-emphasis)"
              >
                {category}
              </li>
            ))}
          </ul>
        )}

        <h1 className="text-wrap">
          {project.title}
        </h1>

        <p
          className="
            max-w-4xl
            text-center
          "
        >
          {project.longDescription}
        </p>
      </div>

      {experience && (
        <ProjectExperienceReference
          experience={experience}
        />
      )}

      {project.attributes.length > 0 && (
        <div
          className="
            flex
            w-full
            flex-col
            items-center
            space-y-5
            text-center
          "
        >
          <h2>
            Technology Stack
          </h2>

          <div
            className="
              flex
              flex-wrap
              justify-center
              gap-3
            "
          >
            {project.attributes.map(
              (attribute) => (
                <AttributeTag
                  key={attribute.id}
                  iconUrl={
                    attribute.iconUrl
                  }
                >
                  {attribute.name}
                </AttributeTag>
              )
            )}
          </div>
        </div>
      )}

      <ProjectMediaShowcase
        project={project}
        media={project.media}
        carousels={project.carousels}
      />

      {project.contributors.length > 0 && (
        <ProjectContributors
          contributors={
            project.contributors
          }
        />
      )}
    </section>
  );
}