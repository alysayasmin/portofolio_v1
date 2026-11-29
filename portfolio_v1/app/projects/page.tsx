import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Projects" };
const placeholderProjects = ["project-one", "project-two"];

export default function ProjectsPage() {
  return (
    <PageIntro eyebrow="Projects" title="Selected work will appear here." description="Each project can later include its context, responsibilities, process, and outcomes.">
      <div className="grid gap-4 sm:grid-cols-2">
        {placeholderProjects.map((slug, index) => (
          <Link key={slug} href={`/projects/${slug}`} className="rounded-lg border border-zinc-200 p-5 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:bg-zinc-900">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Placeholder project {index + 1}</p>
            <h2 className="mt-2 text-lg font-semibold">Project detail</h2>
          </Link>
        ))}
      </div>
    </PageIntro>
  );
}
