import type { Attribute } from "./attribute";
import type { Contributor } from "./contributor";
import type {
  ProjectStatus,
  ProjectType,
} from "./enums";

export interface ProjectCard {
  id: string;

  title: string;

  description: string;

  status: ProjectStatus;

  isFeatured: boolean;

  coverImage?: string;

  completionDate?: string;

  categories: string[];

  experienceId?: string;

  attributes: Pick<
    Attribute,
    "id" | "name" | "iconUrl"
  >[];

  contributors: Pick<
    Contributor,
    "id" | "name" | "profileImageUrl"
  >[];
}

export interface Project {
  id: string;

  title: string;

  description: string;

  longDescription?: string;

  status: ProjectStatus;

  type: ProjectType;

  isFeatured: boolean;

  completionDate?: string;

  projectUrl?: string;

  githubUrl?: string;

  coverImage?: string;

  categories: string[];

  experienceId?: string;

  attributes: Attribute[];

  contributors: Contributor[];

  images: ProjectImage[];

  media: ProjectMedia[];

  carousels: ProjectCarousel[];
}

export interface ProjectMedia {
  id: string;
  mediaType: "image" | "video" | "gif";

  mediaUrl: string;

  altText?: string;

  caption?: string;

  order: number;
}

export interface ProjectCarousel {
  id: string;

  title: string;

  description?: string;

  aspectRatio: string;

  externalUrl?: string;

  order: number;

  media: ProjectMedia[];
}

export interface ProjectImage {
  id: string;

  imageUrl: string;

  altText?: string;

  caption?: string;

  order: number;

  isBanner: boolean | null;
}