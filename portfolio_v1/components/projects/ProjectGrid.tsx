import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/types/project";

type ProjectGridProps = { projects: Project[] };

export function ProjectGrid({ projects }: ProjectGridProps) {
  if (!projects.length) {
    return (
      <p className="rounded-[2rem] border border-dashed border-zinc-300 px-6 py-16 text-center text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
        No projects match your current filters.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
