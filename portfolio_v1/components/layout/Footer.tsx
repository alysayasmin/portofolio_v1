import { ArrowUp, ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { OrchidImage } from "@/components/ui/orchid";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/about";
import { navigationItems } from "@/lib/navigation";

const email = "alysayasmin.1505@gmail.com";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/alysayasmin", icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fitriaalysa", icon: LinkedInIcon },
  { label: "Email", href: `mailto:${email}`, icon: Mail },
];

const footerLinks = [...navigationItems, { href: "/commission-form", label: "Commission" }];

const headingClass = "text-xs font-semibold tracking-[0.16em] text-zinc-500 dark:text-zinc-400";
const linkClass = "group inline-flex w-fit items-center gap-1 text-sm transition-colors hover:text-orchid-300 [.light_&]:hover:text-orchid-100";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-white/5 backdrop-blur-md dark:border-zinc-800">
      {/* Orchid accent peeking in from the corner */}
      <OrchidImage
        name="pinkSpray"
        sizes="220px"
        className="pointer-events-none absolute -right-10 -top-6 hidden w-[220px] -scale-x-100 opacity-30 md:block [.dark_&]:opacity-20"
      />

      <Reveal className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        {/* Brand */}
        <div className="max-w-sm space-y-5">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.16em]">
            <OrchidImage name="softPinkBloom" sizes="28px" className="w-7" />
            ALYSA.
          </Link>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {profile.role} building tested, user-focused web apps with React, Next.js, Node.js, and PostgreSQL.
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <MapPin className="size-4" aria-hidden />
            {profile.location}
          </p>
          <ul className="flex gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-zinc-200 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-zinc-50 motion-reduce:transition-none dark:border-zinc-700"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Sitemap */}
        <div>
          <p className={headingClass}>SITEMAP</p>
          <nav className="mt-4 flex flex-col gap-3" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Get in touch */}
        <div className="space-y-4">
          <p className={headingClass}>GET IN TOUCH</p>
          <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
            {email}
          </a>
          <div className="flex flex-col gap-3">
            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className={linkClass}>
              <FileText className="size-4" aria-hidden />
              View CV
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <Link href="/contact" className={linkClass}>
              Let&apos;s talk
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </Reveal>

      <div className="relative border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-zinc-400">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <a href="#top" className="group inline-flex w-fit items-center gap-1.5 font-medium transition-colors hover:text-zinc-950 dark:hover:text-zinc-50">
            Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
