"use client";

import { ArrowUpRight, Award, BadgeCheck, Code, Languages, Layers, PenTool, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";

import { certificateCategories, type Certificate, type CertificateCategory } from "@/data/about";

const categoryIcons: Record<CertificateCategory, LucideIcon> = {
  Programming: Code,
  "Design & CMS": PenTool,
  Awards: Award,
  Others: Layers,
  Language: Languages,
};

export function CertificatesGrid({ certificates }: { certificates: Certificate[] }) {
  // One category at a time (no "All"); starts with the first category that has certificates.
  const filters = certificateCategories
    .map((category) => ({ value: category, Icon: categoryIcons[category], count: certificates.filter((cert) => cert.category === category).length }))
    .filter((item) => item.count > 0);
  const [filter, setFilter] = useState<CertificateCategory | undefined>(filters[0]?.value);
  const gridId = useId();
  const visible = certificates.filter((cert) => cert.category === filter);

  return (
    <div className="space-y-6">
      <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="group" aria-label="Filter certificates by category">
          {filters.map(({ value, Icon, count }) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={active}
                aria-controls={gridId}
                className={`relative isolate inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-50 motion-reduce:transition-none ${
                  active ? "border-zinc-50 text-zinc-950" : "border-zinc-200 bg-white/5 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-400"
                }`}
              >
                {active ? (
                  <motion.span layoutId="certificates-active-pill" className="absolute inset-0 -z-10 rounded-full bg-zinc-50" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                ) : null}
                <Icon className="size-4" aria-hidden />
                {value}
                <span className={`text-xs ${active ? "opacity-70" : "opacity-60"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
      <motion.ul
        key={filter}
        id={gridId}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-live="polite"
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        {visible.map((cert, index) => (
          <motion.li
            key={`${cert.title}-${cert.issuer}`}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.05 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white/5 backdrop-blur-md transition-shadow duration-300 hover:shadow-xl hover:shadow-black/20 dark:border-zinc-800"
          >
            {cert.image ? (
              <a
                href={cert.url ?? cert.image}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-[4/3] overflow-hidden bg-white/90"
                aria-label={`Open ${cert.title} certificate`}
              >
                <Image
                  src={cert.image}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 100vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </a>
            ) : null}

            <div className="flex flex-1 flex-col gap-3 p-5">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  {cert.issuer} · {cert.year}
                </p>
                <h3 className="mt-2 font-semibold leading-6">{cert.title}</h3>
              </div>

              {cert.url || cert.verifyUrl ? (
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                      View
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  ) : null}
                  {cert.verifyUrl ? (
                    <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-orchid-300 underline-offset-4 hover:underline [.light_&]:text-orchid-100">
                      <BadgeCheck className="size-4" aria-hidden />
                      Verify
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </motion.li>
        ))}
      </motion.ul>
      </AnimatePresence>
    </div>
  );
}
