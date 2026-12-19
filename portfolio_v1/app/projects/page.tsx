import type { Metadata } from "next";

import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="flex w-full flex-col py-3 sm:py-5">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Project Portfolio</h1>
        <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">Selected fullstack, mobile, and Wordpress work from Hacktiv8 and my Freelance job.</p>
      </header>
      <div className="mt-12"><ProjectGrid projects={projects} /></div>
    </div>
  );
}
