import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getProjectBySlug, projects } from "@/data/projects";

type ProjectDetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return { title: project?.title ?? "Project not found" };
}

async function ProjectDetailContent({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl pb-8 sm:pb-14">
      <Link href="/projects" className="text-sm font-medium text-zinc-600 underline underline-offset-4 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50">Back to projects</Link>
      <p className="mt-10 text-sm font-medium tracking-[0.14em] text-zinc-600 dark:text-zinc-400">{project.category}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">{project.description}</p>
      <div className="relative mt-8 aspect-video overflow-hidden rounded-[2rem] bg-zinc-200 dark:bg-zinc-800"><Image src={project.image} alt="" fill sizes="(min-width: 1024px) 56rem, 100vw" className="object-cover" /></div>
      <div className="mt-8 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">{technology}</span>)}</div>
      <p className="mt-10 max-w-2xl leading-8 text-zinc-600 dark:text-zinc-400">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    </article>
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return <Suspense fallback={<p className="py-8 text-zinc-600 dark:text-zinc-400">Loading project…</p>}><ProjectDetailContent params={params} /></Suspense>;
}
