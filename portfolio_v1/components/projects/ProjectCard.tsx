import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types/project";

type ProjectCardProps = { project: Project };

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-[2rem] bg-zinc-200 shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-950/10 focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:bg-zinc-800 dark:hover:shadow-black/30 dark:focus-visible:outline-zinc-50"
    >
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
        className="object-cover transition duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105"
      />
      <div className="absolute inset-0 bg-zinc-950/75 opacity-0 transition duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
        <span className="text-xs font-medium tracking-[0.14em] text-zinc-300">
          {project.category}
        </span>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {project.title}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur-sm"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
      <span
        className="absolute right-5 top-5 inline-flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-zinc-950 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
        aria-hidden
      >
        <ArrowUpRight className="size-4" />
      </span>
      <span className="sr-only">View {project.title}</span>
    </Link>
  );
}
