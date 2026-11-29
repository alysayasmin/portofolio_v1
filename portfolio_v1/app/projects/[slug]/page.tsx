import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageIntro } from "@/components/ui/PageIntro";

type ProjectDetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [{ slug: "project-one" }, { slug: "project-two" }];
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Project: ${slug}` };
}

async function ProjectContent({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  return (
    <PageIntro eyebrow="Project detail" title={slug.replaceAll("-", " ")} description="This dynamic route is ready for the project description, technologies, contributions, and links you choose to add later.">
      <Link className="text-sm font-medium underline underline-offset-4" href="/projects">Back to projects</Link>
    </PageIntro>
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <Suspense fallback={<p className="py-8 text-zinc-600 dark:text-zinc-400">Loading project…</p>}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
