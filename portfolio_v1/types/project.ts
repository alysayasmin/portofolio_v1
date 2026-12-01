export const projectCategories = ["All", "Full Stack", "Frontend", "Backend"] as const;

export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  image: string;
};
