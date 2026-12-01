import { ArrowUpRight, Download, FileText, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CertificatesGrid } from "@/components/about/CertificatesGrid";
import { ExperienceTimeline } from "@/components/about/ExperienceTimeline";
import { SkillsGrid } from "@/components/about/SkillsGrid";
import { OrchidImage } from "@/components/ui/orchid";
import { Reveal } from "@/components/ui/Reveal";
import { certificates, education, experiences, profile, skillGroups } from "@/data/about";

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-orchid-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orchid-700/25 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orchid-700 motion-reduce:transition-none dark:bg-orchid-200 dark:text-orchid-900 dark:focus-visible:outline-orchid-200 magenta:bg-white magenta:text-[#8c033e] magenta:shadow-black/15";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="max-w-2xl space-y-3">
      <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-orchid-600 dark:text-orchid-300 magenta:text-zinc-200">
        <OrchidImage name="softPinkBloom" sizes="24px" className="w-6" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </Reveal>
  );
}

export function AboutPage() {
  return (
    <div className="flex w-full flex-col gap-24 pb-8 sm:pb-14">
      {/* Hero */}
      <section className="grid items-center gap-10 lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="space-y-6">
          <Reveal onMount>
          <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
            <MapPin className="size-4" aria-hidden /> {profile.location}
          </p>
          </Reveal>
          <Reveal onMount delay={0.1}>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-orchid-600 via-orchid-400 to-purple-500 bg-clip-text text-transparent dark:from-orchid-300 dark:via-orchid-200 dark:to-purple-300 magenta:from-white magenta:via-orchid-100 magenta:to-orchid-200">
              {profile.nickname}.
            </span>
            <span className="mt-2 block text-2xl text-zinc-500 sm:text-3xl lg:text-4xl dark:text-zinc-400">{profile.role}</span>
          </h1>
          </Reveal>
          <Reveal onMount delay={0.2}>
          <div className="max-w-xl space-y-3">
            {profile.summary.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "text-lg font-medium leading-8 text-zinc-800 sm:text-xl dark:text-zinc-200"
                    : "text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-400"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
          </Reveal>

          <Reveal onMount delay={0.3} className="flex flex-wrap gap-3">
            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className={primaryButton}>
              <FileText className="size-4" aria-hidden />
              View CV
            </a>
            <a href={profile.cvUrl} download={profile.cvDownloadName} className={secondaryButton}>
              <Download className="size-4" aria-hidden />
              Download CV
            </a>
            <Link href="/projects" className="group inline-flex items-center gap-1 px-2 py-3 text-sm font-semibold underline-offset-4 hover:underline">
              See my projects
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>

          <Reveal onMount delay={0.4}>
          <dl className="grid max-w-xl grid-cols-3 gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            {profile.highlights.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-orchid-700 sm:text-3xl dark:text-orchid-200 magenta:text-white">{item.value}</dd>
                <dd className="mt-1 text-xs leading-5 text-zinc-600 sm:text-sm dark:text-zinc-400">{item.label}</dd>
              </div>
            ))}
          </dl>
          </Reveal>
        </div>

        <Reveal onMount delay={0.15} y={0} scale={0.92} className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <div className="animate-orchid-float absolute -left-4 -top-10 z-10 w-28 sm:-left-14 sm:-top-14 sm:w-40">
            <OrchidImage name="softPinkBloom" priority sizes="(min-width: 640px) 160px, 112px" className="w-full -rotate-12 drop-shadow-xl" />
          </div>
          <div className="animate-orchid-float absolute -bottom-6 -right-4 z-10 w-20 [animation-delay:-3s] sm:-bottom-10 sm:-right-10 sm:w-28">
            <OrchidImage name="pinkBloom" sizes="(min-width: 640px) 112px, 80px" className="w-full rotate-[18deg] drop-shadow-xl" />
          </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-zinc-200 shadow-xl shadow-orchid-900/15 ring-1 ring-orchid-200/70 lg:aspect-auto lg:h-[min(30rem,calc(100dvh-11rem))] dark:bg-zinc-800 dark:ring-orchid-800/60">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 640px) 24rem, 20rem"
            className="object-cover object-[52%_40%] transition-transform duration-700 hover:scale-105 motion-reduce:transition-none"
          />
        </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Skills" title="Tools I build and test with" />
        <SkillsGrid groups={skillGroups} />
      </section>

      {/* Work experience */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />
        <ExperienceTimeline experiences={experiences} />
      </section>

      {/* Education */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Education" title="Where I learned" />
        <ol className="relative space-y-10 border-l border-zinc-200 pl-8 dark:border-zinc-800">
          {education.map((item, index) => (
            <li key={`${item.title}-${item.period}`} className="relative">
              <Reveal delay={index * 0.1}>
              <OrchidImage name="lily" sizes="32px" className="absolute -left-[3.05rem] -top-1 w-8 drop-shadow-md" />
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{item.place}</p>
              <p className="mt-2 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-400">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Certificates & achievements */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Certificates" title="Certificates & achievements" />
        <CertificatesGrid certificates={certificates} />
      </section>

      {/* Closing CTA */}
      <Reveal scale={0.97}>
      <section className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-zinc-950 p-8 text-zinc-50 sm:flex-row sm:items-center sm:p-10 dark:bg-zinc-900">
        <div>
          <p className="text-2xl font-semibold tracking-tight">Open to Full Stack & QA roles.</p>
          <p className="mt-2 text-zinc-400">Take a look at my CV or reach out directly.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none">
            <FileText className="size-4" aria-hidden />
            View CV
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-white">
            Contact me
          </Link>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
