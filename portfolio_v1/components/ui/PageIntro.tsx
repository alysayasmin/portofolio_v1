import type { ReactNode } from "react";

type PageIntroProps = { eyebrow?: string; title: string; description: string; children?: ReactNode };

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="flex w-full flex-col justify-center gap-6 py-8 sm:py-14">
      {eyebrow ? <p className="text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400">{eyebrow}</p> : null}
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">{description}</p>
      </div>
      {children}
    </section>
  );
}
