"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";

import { DOMAIN } from "@hirakada/config";
import {
  PROJECT_STATUS_META,
  type ProjectCard as ProjectCardData,
} from "@hirakada/database";
import {
  BulletTag,
  Card,
  CardAttribute,
  CardContent,
  CardContributor,
  CardFooter,
  CardTitle,
} from "@hirakada/ui";

import ProjectCover from "./ProjectCover";

const PROJECTS_PER_PAGE = 9;

interface ProjectListProps {
  projects: ProjectCardData[];
}

export default function ProjectList({
  projects,
}: ProjectListProps) {
  const [search, setSearch] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const deferredSearch = useDeferredValue(search);

  const indexedProjects = useMemo(() => {
    return projects.map((project) => {
      const categories = getProjectCategoryNames(project.categories);
      const searchableContent = [
        project.title,
        project.description,
        ...categories,
        ...project.attributes.map((attribute) => attribute.name),
      ]
        .join(" ")
        .toLocaleLowerCase();

      return {
        project,
        categories,
        searchableContent,
      };
    });
  }, [projects]);

  const categories = useMemo(() => {
    const categoryLabels = new Map<string, string>();

    indexedProjects.forEach(({ categories }) => {
      categories.forEach((category) => {
        const normalizedCategory = category.toLocaleLowerCase();
        if (!categoryLabels.has(normalizedCategory)) {
          categoryLabels.set(normalizedCategory, category);
        }
      });
    });

    return Array.from(categoryLabels.values()).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [indexedProjects]);

  const filteredProjects = useMemo(() => {
    const query = deferredSearch.trim().toLocaleLowerCase();
    const selectedCategory = categoryName.toLocaleLowerCase();

    return indexedProjects
      .filter(({ categories, searchableContent }) => {
        const matchesCategory =
          !selectedCategory ||
          categories.some(
            (category) =>
              category.toLocaleLowerCase() === selectedCategory
          );

        if (!matchesCategory) {
          return false;
        }

        if (!query) {
          return true;
        }

        return searchableContent.includes(query);
      });
  }, [categoryName, deferredSearch, indexedProjects]);

  const totalPages = Math.ceil(
    filteredProjects.length / PROJECTS_PER_PAGE
  );
  const pageStart = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = filteredProjects
    .slice(pageStart, pageStart + PROJECTS_PER_PAGE)
    .map(({ project }) => project);

  function updateSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function updateCategory(value: string) {
    setCategoryName(value);
    setCurrentPage(1);
  }

  return (
    <div className="mx-auto mt-10 w-full max-w-(--container-width) sm:mt-12">
      <div
        className={`mb-8 grid grid-cols-1 gap-4 ${
          categories.length > 0
            ? "md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.5fr)]"
            : ""
        }`}
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor="project-search"
            className="text-sm font-medium"
          >
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={search}
            onChange={(event) =>
              updateSearch(event.target.value)
            }
            placeholder="Search by title, description, category, or technology"
            className="
              min-h-12
              rounded-xl
              border
              border-(--color-border)
              bg-(--color-surface)
              px-4
              text-(--text-high-emphasis)
              outline-none
              transition
              focus-visible:ring-2
              focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
            "
          />
        </div>

        {categories.length > 0 && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="project-category"
              className="text-sm font-medium"
            >
              Category
            </label>
            <select
              id="project-category"
              value={categoryName}
              onChange={(event) =>
                updateCategory(event.target.value)
              }
              className="
                min-h-12
                rounded-xl
                border
                border-(--color-border)
                bg-(--color-surface)
                px-4
                text-(--text-high-emphasis)
                outline-none
                focus-visible:ring-2
                focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
              "
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {visibleProjects.length > 0 ? (
        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            md:gap-6
            lg:grid-cols-3
            lg:gap-8
          "
        >
          {visibleProjects.map((project, index) => {
            const status =
              PROJECT_STATUS_META[project.status];
            const projectCategories =
              getProjectCategoryNames(project.categories);

            return (
              <Link
                key={project.id}
                href={`${DOMAIN.portfolio}/${project.id}`}
                className="
                  block
                  h-full
                  rounded-3xl
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-(--color-background)
                "
                aria-label={`View ${project.title}`}
                prefetch={false}
              >
                <Card className="h-full">
                  <ProjectCover
                    imageUrl={project.coverImage}
                    title={project.title}
                    eager={index === 0}
                    sizes="
                      (max-width: 767px) 100vw,
                      (max-width: 1023px) 50vw,
                      33vw
                    "
                  />

                  <CardContent className="justify-start">
                    <BulletTag
                      variant={status.variant}
                      animated={status.animated}
                    >
                      {project.status}
                    </BulletTag>

                    <CardTitle className="min-h-[2.5em] line-clamp-2">
                      {project.title}
                    </CardTitle>

                    <div
                      aria-label={
                        projectCategories.length > 0
                          ? "Project categories"
                          : undefined
                      }
                      aria-hidden={
                        projectCategories.length === 0
                      }
                      className="mt-3 flex min-h-14 content-start flex-wrap gap-2"
                    >
                      {projectCategories.map((category) => (
                        <span
                          key={category}
                          className="rounded-full border border-(--color-border) px-2.5 py-1 text-xs text-(--text-medium-emphasis)"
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
            );
          })}
        </div>
      ) : (
        <div
          className="
            rounded-2xl
            border
            border-(--color-border)
            bg-(--color-surface)
            px-6
            py-12
            text-center
          "
          role="status"
        >
          <p>No projects found.</p>
          {(search || categoryName) && (
            <button
              type="button"
              onClick={() => {
                updateSearch("");
                updateCategory("");
              }}
              className="
                mt-4
                rounded-lg
                px-3
                py-2
                text-sm
                font-medium
                text-(--text-medium-emphasis)
                underline
                underline-offset-4
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
              "
            >
              Clear search and filters
            </button>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Project pages"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            className="
              min-h-10
              rounded-lg
              border
              border-(--color-border)
              px-3
              text-sm
              font-medium
              text-(--text-medium-emphasis)
              transition
              hover:bg-(--color-surface)
              disabled:cursor-not-allowed
              disabled:opacity-40
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
            "
          >
            Previous
          </button>
          {Array.from(
            {
              length: Math.min(7, totalPages),
            },
            (_, index) =>
              Math.max(
                1,
                Math.min(currentPage - 3, totalPages - 6)
              ) + index
          ).map((page) => (
            <button
              key={page}
              type="button"
              aria-current={
                currentPage === page ? "page" : undefined
              }
              onClick={() => setCurrentPage(page)}
              className={`
                min-h-10
                min-w-10
                rounded-lg
                border
                px-3
                text-sm
                font-medium
                transition
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
                ${
                  currentPage === page
                    ? "border-(--color-border-strong) bg-(--color-surface) text-(--text-high-emphasis)"
                    : "border-(--color-border) text-(--text-medium-emphasis) hover:bg-(--color-surface)"
                }
              `}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            className="
              min-h-10
              rounded-lg
              border
              border-(--color-border)
              px-3
              text-sm
              font-medium
              text-(--text-medium-emphasis)
              transition
              hover:bg-(--color-surface)
              disabled:cursor-not-allowed
              disabled:opacity-40
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[rgba(var(--color-primary-rgb),0.3)]
            "
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}

function getProjectCategoryNames(
  categories: ProjectCardData["categories"]
): string[] {
  const names = new Map<string, string>();

  for (const category of categories) {
    const name = category.trim();
    if (!name) {
      continue;
    }

    const normalizedName = name.toLocaleLowerCase();
    if (!names.has(normalizedName)) {
      names.set(normalizedName, name);
    }
  }

  return Array.from(
    names.values()
  );
}
