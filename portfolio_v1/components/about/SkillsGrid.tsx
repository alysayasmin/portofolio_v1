"use client";

import {
  Code,
  Database,
  FlaskConical,
  Monitor,
  PenTool,
  Plug,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";

import type { SkillGroup, SkillIcon } from "@/data/about";

// Icons are mapped here (not stored in data) because components can't be passed from server to client.
const icons: Record<SkillIcon, LucideIcon> = {
  code: Code,
  monitor: Monitor,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  sparkles: Sparkles,
  flask: FlaskConical,
  plug: Plug,
  rocket: Rocket,
  pen: PenTool,
};

export function SkillsGrid({ groups }: { groups: SkillGroup[] }) {
  // One category at a time (no "All"); starts with the first category.
  const [filter, setFilter] = useState<string | undefined>(groups[0]?.title);
  const gridId = useId();
  const visibleGroups = groups.filter((group) => group.title === filter);
  const single = visibleGroups.length === 1;

  const filters = groups.map((group) => ({ value: group.title, label: group.short, Icon: icons[group.icon] }));

  return (
    <div className="space-y-6">
      {/* Category filter: wraps on desktop, scrolls sideways on phones */}
      <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="group" aria-label="Filter skills by category">
          {filters.map(({ value, label, Icon }) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={active}
                aria-controls={gridId}
                className={`relative isolate inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-50 motion-reduce:transition-none ${
                  active
                    ? "border-zinc-50 text-zinc-950"
                    : "border-zinc-200 bg-white/5 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-400"
                }`}
              >
                {active ? (
                  <motion.span layoutId="skills-active-pill" className="absolute inset-0 -z-10 rounded-full bg-zinc-50" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                ) : null}
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div id={gridId} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
        {visibleGroups.map((group) => {
          const Icon = icons[group.icon];
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`rounded-[1.5rem] border border-zinc-200 bg-white/5 p-6 backdrop-blur-md dark:border-zinc-800 ${single ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white/5 dark:border-zinc-700">
                  <Icon className="size-5 text-orchid-300 [.light_&]:text-orchid-100" aria-hidden />
                </span>
                <h3 className="font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, delay: 0.1 + index * 0.035 }}
                    whileHover={{ y: -2 }}
                    className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          );
        })}
        </AnimatePresence>
      </div>
    </div>
  );
}
