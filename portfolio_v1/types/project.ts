export const projectCategories = ["All", "Full Stack", "Frontend", "Backend"] as const;

export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectTechGroup = {
  label: string;
  items: string[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  image: string;
  /** Optional fields used on the detail page. */
  subtitle?: string;
  overview?: string[];
  features?: string[];
  contributions?: string;
  techStack?: ProjectTechGroup[];
  repository?: string;
  liveDemo?: string;
  gallery?: ProjectImage[];
};
