import { ArrowUpRight } from "lucide-react";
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

  const muted = "text-zinc-600 dark:text-zinc-400";
  const sectionTitle = "text-2xl font-semibold tracking-tight";
  const chip = "rounded-full bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300";

  return (
    <article className="mx-auto w-full max-w-4xl pb-8 sm:pb-14">
      <Link href="/projects" className="text-sm font-medium text-zinc-600 underline underline-offset-4 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50">Back to projects</Link>
      <p className={`mt-10 text-sm font-medium tracking-[0.14em] ${muted}`}>{project.category}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
      {project.subtitle && <p className="mt-3 text-xl font-medium tracking-tight text-zinc-800 dark:text-zinc-200">{project.subtitle}</p>}
      <p className={`mt-5 max-w-2xl text-lg leading-8 ${muted}`}>{project.description}</p>
      <div className="relative mt-8 aspect-video overflow-hidden rounded-[2rem] bg-zinc-200 dark:bg-zinc-800"><Image src={project.image} alt={`${project.title} home page`} fill priority sizes="(min-width: 1024px) 56rem, 100vw" className="object-cover" /></div>
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {project.technologies.map((technology) => <span key={technology} className={chip}>{technology}</span>)}
        {(project.liveDemo || project.repository) && (
          <div className="flex w-full flex-wrap gap-2 sm:ml-auto sm:w-auto">
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200">
                Live demo <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
            {project.repository && (
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800">
                View repository <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>

      {project.overview ? (
        <section className="mt-14">
          <h2 className={sectionTitle}>Project Overview</h2>
          <div className={`mt-4 space-y-5 leading-8 ${muted}`}>{project.overview.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}</div>
        </section>
      ) : (
        <p className={`mt-10 max-w-2xl leading-8 ${muted}`}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      )}

      {project.features && (
        <section className="mt-14">
          <h2 className={sectionTitle}>Key Features</h2>
          <ul className={`mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 ${muted}`}>
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 leading-7"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" aria-hidden />{feature}</li>
            ))}
          </ul>
        </section>
      )}

      {project.contributions && (
        <section className="mt-14">
          <h2 className={sectionTitle}>My Contributions</h2>
          <p className={`mt-4 leading-8 ${muted}`}>{project.contributions}</p>
        </section>
      )}

      {project.techStack && (
        <section className="mt-14">
          <h2 className={sectionTitle}>Technology Stack</h2>
          <dl className="mt-4 divide-y divide-white/20">
            {project.techStack.map(({ label, items }) => (
              <div key={label} className="grid gap-3 py-4 sm:grid-cols-[12rem_1fr] sm:items-center">
                <dt className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{label}</dt>
                <dd className="flex flex-wrap gap-2">{items.map((item) => <span key={item} className={chip}>{item}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="mt-14">
          <h2 className={sectionTitle}>Gallery</h2>
          <div className="mt-6 columns-1 gap-4 sm:columns-2">
            {project.gallery.map((image) => (
              <figure key={image.src} className="mb-4 break-inside-avoid overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-900">
                <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                <figcaption className={`px-4 py-3 text-sm ${muted}`}>{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return <Suspense fallback={<p className="py-8 text-zinc-600 dark:text-zinc-400">Loading project…</p>}><ProjectDetailContent params={params} /></Suspense>;
}
