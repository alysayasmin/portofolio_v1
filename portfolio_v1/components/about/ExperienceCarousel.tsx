"use client";

import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { useRef, useState } from "react";

import type { Experience } from "@/data/about";

/*
 * Vertical carousel in the spirit of DaisyUI's `carousel carousel-vertical`:
 * a framed box with CSS scroll-snap, one job per slide. On phones the jobs simply stack,
 * because long bullet lists would not fit a fixed-height slide.
 */
export function ExperienceCarousel({ experiences }: { experiences: Experience[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.min(Math.max(index, 0), experiences.length - 1);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ top: target * track.clientHeight, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientHeight === 0) return;
    setActive(Math.round(track.scrollTop / track.clientHeight));
  };

  const controlButton =
    "inline-flex size-10 items-center justify-center rounded-full border border-zinc-200 transition-colors hover:border-zinc-950 disabled:pointer-events-none disabled:opacity-30 dark:border-zinc-700 dark:hover:border-zinc-50";

  return (
    <div className="flex gap-4 rounded-[2rem] border border-zinc-200 bg-white/5 p-2 backdrop-blur-sm sm:p-3 dark:border-zinc-800">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label="Work experience, scroll to see each role"
        className="flex min-w-0 flex-1 flex-col rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-50 sm:h-[36rem] sm:snap-y lg:h-[30rem] sm:snap-mandatory sm:overflow-y-auto sm:overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {experiences.map((job, index) => {
          const companyLine = [job.company, job.type].filter(Boolean).join(" · ");
          return (
            <article
              key={`${job.role}-${job.period}`}
              aria-label={`${index + 1} of ${experiences.length}: ${job.role}`}
              className="border-b border-zinc-200 p-5 last:border-b-0 sm:h-full sm:shrink-0 sm:snap-start sm:overflow-y-auto sm:border-b-0 sm:p-8 lg:p-10 dark:border-zinc-800"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
                <p className="shrink-0 text-sm text-zinc-500 sm:pt-1 sm:text-base dark:text-zinc-400">{job.period}</p>
              </div>
              {companyLine ? <p className="mt-1 font-medium text-orchid-300 [.light_&]:text-orchid-100">{companyLine}</p> : null}
              {job.location ? <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p> : null}

              <ul className="mt-5 space-y-3 leading-7 text-zinc-600 dark:text-zinc-400">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orchid-400 [.light_&]:bg-orchid-200" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {job.certificateUrl ? (
                <a href={job.certificateUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">
                  View certificate
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ) : null}
            </article>
          );
        })}
      </div>

      {/* Controls (tablet and up) */}
      <div className="hidden flex-col items-center justify-center gap-3 pr-1 sm:flex">
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} className={controlButton} aria-label="Previous role">
          <ChevronUp className="size-4" aria-hidden />
        </button>
        <div className="flex flex-col items-center gap-2 py-2">
          {experiences.map((job, index) => (
            <button
              key={`${job.role}-dot`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${job.role}`}
              aria-current={active === index ? "true" : undefined}
              className={`w-2 rounded-full transition-all motion-reduce:transition-none ${active === index ? "h-6 bg-orchid-400 [.light_&]:bg-white" : "h-2 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-500"}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(active + 1)} disabled={active === experiences.length - 1} className={controlButton} aria-label="Next role">
          <ChevronDown className="size-4" aria-hidden />
        </button>
        <p className="mt-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400" aria-live="polite">
          {active + 1}/{experiences.length}
        </p>
      </div>
    </div>
  );
}
