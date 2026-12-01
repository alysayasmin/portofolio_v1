import { ArrowUpRight } from "lucide-react";

import { OrchidImage } from "@/components/ui/orchid";
import { Reveal } from "@/components/ui/Reveal";
import type { Experience } from "@/data/about";

/*
 * Timeline with the icon snapped to the start (modelled on DaisyUI's
 * `timeline timeline-snap-icon max-md:timeline-compact timeline-vertical`), built with plain Tailwind:
 * - md and up: entries alternate left/right of a centre line, icon aligned to the top of each entry
 * - phones (compact): line on the left, every entry on the right
 * Each entry is marked with a blue orchid (public/orchids/6.png) instead of a dot.
 */
export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <ol className="relative">
      {experiences.map((job, index) => {
        const isStart = index % 2 === 0; // left side on md+
        const isLast = index === experiences.length - 1;
        const companyLine = [job.company, job.type].filter(Boolean).join(" · ");

        return (
          <li key={`${job.role}-${job.period}`} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:gap-x-6">
            {/* Middle: icon at the top, line running down to the next entry */}
            <div className="col-start-1 row-start-1 flex flex-col items-center md:col-start-2">
              <Reveal scale={0.4} y={0} className="mt-4 shrink-0">
                <OrchidImage name="blueBloom" sizes="40px" className="w-10 drop-shadow-md" />
              </Reveal>
              {!isLast ? <span className="mt-1 w-0.5 flex-1 rounded-full bg-zinc-300 dark:bg-zinc-700" aria-hidden /> : null}
            </div>

            {/* Entry */}
            <div className={`col-start-2 row-start-1 ${isLast ? "" : "pb-10"} ${isStart ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}>
              <Reveal x={isStart ? -32 : 32} y={12}>
              <article className="rounded-[1.5rem] border border-zinc-200 bg-white/5 p-5 backdrop-blur-md transition-shadow duration-300 hover:shadow-xl hover:shadow-black/20 sm:p-6 dark:border-zinc-800">
                <time className="text-sm italic text-zinc-500 dark:text-zinc-400">{job.period}</time>
                <h3 className="mt-1 text-xl font-semibold tracking-tight">{job.role}</h3>
                {companyLine ? <p className="mt-1 font-medium text-orchid-300 [.light_&]:text-orchid-100">{companyLine}</p> : null}
                {job.location ? <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p> : null}

                <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-7 text-zinc-600 dark:text-zinc-400">
                  {job.highlights.map((point) => (
                    <li key={point} className={`flex gap-3 ${isStart ? "md:flex-row-reverse" : ""}`}>
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orchid-400 [.light_&]:bg-orchid-200" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {job.certificateUrl ? (
                  <a href={job.certificateUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">
                    View certificate
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ) : null}
              </article>
              </Reveal>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
