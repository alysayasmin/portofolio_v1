import type { Project } from "@/types/project";

const projectImage = "/Project/projectDumy.png";

export const projects: Project[] = [
  { id: "project-01", slug: "project-01", title: "Lorem Ipsum Atlas", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Full Stack", technologies: ["Next.js", "TypeScript", "PostgreSQL"], image: projectImage },
  { id: "project-02", slug: "project-02", title: "Lorem Ipsum Studio", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Frontend", technologies: ["React", "Tailwind CSS", "Figma"], image: projectImage },
  { id: "project-03", slug: "project-03", title: "Lorem Ipsum Core", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Backend", technologies: ["Node.js", "Express", "REST API"], image: projectImage },
  { id: "project-04", slug: "project-04", title: "Lorem Ipsum Flow", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Full Stack", technologies: ["Next.js", "Prisma", "SQL"], image: projectImage },
  { id: "project-05", slug: "project-05", title: "Lorem Ipsum Canvas", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Frontend", technologies: ["TypeScript", "CSS", "Accessibility"], image: projectImage },
  { id: "project-06", slug: "project-06", title: "Lorem Ipsum Engine", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Backend", technologies: ["Node.js", "Database", "Testing"], image: projectImage },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
