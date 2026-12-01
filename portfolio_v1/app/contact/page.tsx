import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = { title: "Contact" };

const contactLinks = [
  { label: "Email", value: "alysayasmin.1505@gmail.com", href: "mailto:alysayasmin.1505@gmail.com", icon: Mail },
  { label: "GitHub", value: "github.com/alysayasmin", href: "https://github.com/alysayasmin", icon: GitHubIcon },
  { label: "LinkedIn", value: "linkedin.com/in/fitriaalysa", href: "https://www.linkedin.com/in/fitriaalysa", icon: LinkedInIcon },
];

export default function ContactPage() {
  return (
    <div className="flex w-full flex-col gap-20 py-8 sm:py-14">
      <section className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(26rem,0.8fr)] lg:gap-20">
        <div className="max-w-2xl space-y-6">
          <p className="text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400">Contact</p>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">Let&apos;s build something meaningful.</h1>
          <p className="max-w-lg text-lg leading-8 text-zinc-600 dark:text-zinc-400">For collaborations, questions, or project ideas, choose the channel that works best for you.</p>
        </div>

        <section className="rounded-[2rem] bg-zinc-950 p-4 text-zinc-50 shadow-xl shadow-zinc-950/10 dark:bg-zinc-900" aria-labelledby="contact-details-title">
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4">
            <span className="size-2.5 rounded-full bg-rose-300" aria-hidden />
            <h2 id="contact-details-title" className="text-xl font-semibold">Contact details</h2>
          </div>
          <div className="space-y-1 px-2 py-5">
            <div className="flex gap-4 rounded-2xl bg-white/10 p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-rose-200"><MapPin className="size-5" aria-hidden /></span>
              <div>
                <p className="text-sm text-zinc-400">Location</p>
                <p className="mt-1 font-medium">Jakarta, Indonesia</p>
              </div>
            </div>

            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 text-zinc-100"><Icon className="size-5" aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block text-sm text-zinc-400">{label}</span>
                  <span className="mt-1 block break-words font-medium text-zinc-100 transition-colors group-hover:text-rose-200">{value}</span>
                </span>
                <ArrowUpRight className="ml-auto size-4 shrink-0 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
              </a>
            ))}
          </div>
        </section>
      </section>

      <section className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-2xl font-semibold tracking-tight sm:text-3xl">Want to build your personal website?</p>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">Share a few details through the commission form and we can start the conversation.</p>
        <Link href="/commission-form" className="mt-7 inline-flex items-center gap-2 rounded-full border border-zinc-950 px-6 py-3 text-sm font-semibold transition-colors hover:bg-zinc-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-950 dark:focus-visible:outline-zinc-50">
          Commission Form
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
