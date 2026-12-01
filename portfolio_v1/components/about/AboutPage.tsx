import { ArrowUpRight, Award, Download, FileText, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { OrchidImage } from "@/components/ui/orchid";
import { achievements, certificates, profile, skillGroups, timeline } from "@/data/about";

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-orchid-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orchid-700/25 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orchid-700 motion-reduce:transition-none dark:bg-orchid-200 dark:text-orchid-900 dark:focus-visible:outline-orchid-200 magenta:bg-white magenta:text-[#8c033e] magenta:shadow-black/15";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-orchid-600 dark:text-orchid-300 magenta:text-zinc-200">
        <OrchidImage name="softPinkBloom" sizes="24px" className="w-6" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="flex w-full flex-col gap-24 pb-8 sm:pb-14">
      {/* Hero */}
      <section className="grid items-center gap-10 lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="space-y-6">
          <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
            <MapPin className="size-4" aria-hidden /> {profile.location}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-orchid-600 via-orchid-400 to-purple-500 bg-clip-text text-transparent dark:from-orchid-300 dark:via-orchid-200 dark:to-purple-300 magenta:from-white magenta:via-orchid-100 magenta:to-orchid-200">
              {profile.nickname}.
            </span>
            <span className="mt-2 block text-2xl text-zinc-500 sm:text-3xl lg:text-4xl dark:text-zinc-400">{profile.role}</span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-400">{profile.summary}</p>

          <div className="flex flex-wrap gap-3">
            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className={primaryButton}>
              <FileText className="size-4" aria-hidden />
              View CV
            </a>
            <a href={profile.cvUrl} download={profile.cvDownloadName} className={secondaryButton}>
              <Download className="size-4" aria-hidden />
              Download CV
            </a>
            <Link href="/projects" className="inline-flex items-center gap-1 px-2 py-3 text-sm font-semibold underline-offset-4 hover:underline">
              See my projects
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <dl className="grid max-w-xl grid-cols-3 gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            {profile.highlights.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-orchid-700 sm:text-3xl dark:text-orchid-200 magenta:text-white">{item.value}</dd>
                <dd className="mt-1 text-xs leading-5 text-zinc-600 sm:text-sm dark:text-zinc-400">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <OrchidImage name="softPinkBloom" priority sizes="(min-width: 640px) 160px, 112px" className="absolute -left-4 -top-10 z-10 w-28 -rotate-12 drop-shadow-xl sm:-left-14 sm:-top-14 sm:w-40" />
          <OrchidImage name="pinkBloom" sizes="(min-width: 640px) 112px, 80px" className="absolute -bottom-6 -right-4 z-10 w-20 rotate-[18deg] drop-shadow-xl sm:-bottom-10 sm:-right-10 sm:w-28" />
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-zinc-200 shadow-xl shadow-orchid-900/15 ring-1 ring-orchid-200/70 lg:aspect-auto lg:h-[min(30rem,calc(100dvh-11rem))] dark:bg-zinc-800 dark:ring-orchid-800/60">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 640px) 24rem, 20rem"
            className="object-cover object-[52%_40%]"
          />
        </div>
        </div>
      </section>

      {/* Skills */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Skills" title="Tools I build and test with" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-[1.5rem] border border-zinc-200 p-6 dark:border-zinc-800 magenta:border-secondary magenta:bg-secondary">
              <h3 className="font-semibold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & education */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Journey" title="Experience & education" />
        <ol className="relative space-y-10 border-l border-zinc-200 pl-8 dark:border-zinc-800">
          {timeline.map((item) => (
            <li key={`${item.title}-${item.period}`} className="relative">
              <span className="absolute -left-[2.3rem] top-1.5 size-3 rounded-full border-2 border-white bg-orchid-400 dark:border-zinc-950" aria-hidden />
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{item.place}</p>
              <p className="mt-2 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-400">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Certificates & achievements */}
      <section className="space-y-10">
        <SectionHeading eyebrow="Certificates" title="Certificates & achievements" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => {
            const href = cert.url ?? cert.image;
            const content = (
              <>
                {cert.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                    <Image src={cert.image} alt={`${cert.title} certificate`} fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 100vw" className="object-contain" />
                  </div>
                ) : null}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                      {cert.issuer} · {cert.year}
                    </p>
                    <h3 className="mt-2 font-semibold leading-6">{cert.title}</h3>
                  </div>
                  {href ? <ArrowUpRight className="size-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:group-hover:text-zinc-50" aria-hidden /> : null}
                </div>
              </>
            );
            const cardClass = "group flex flex-col gap-4 rounded-[1.5rem] border border-zinc-200 p-5 dark:border-zinc-800 magenta:border-secondary magenta:bg-secondary";

            return href ? (
              <a key={cert.title} href={href} target="_blank" rel="noreferrer" className={`${cardClass} transition-colors hover:border-zinc-400 dark:hover:border-zinc-600`}>
                {content}
              </a>
            ) : (
              <div key={cert.title} className={cardClass}>
                {content}
              </div>
            );
          })}
        </div>

        <ul className="grid gap-3 sm:grid-cols-3">
          {achievements.map((item) => (
            <li key={item.title} className="flex gap-3 rounded-[1.5rem] bg-zinc-100 p-5 dark:bg-zinc-900">
              <Award className="mt-0.5 size-5 shrink-0 text-orchid-500" aria-hidden />
              <div>
                <p className="font-medium leading-6">{item.title}</p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{item.year}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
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
    </div>
  );
}
