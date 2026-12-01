import Link from "next/link";

import { navigationItems } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr] lg:px-8">
        <div className="max-w-sm space-y-3">
          <Link href="/" className="text-sm font-semibold tracking-[0.16em]">
            ALYSA.
          </Link>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            A focused portfolio for sharing selected work and thoughtful digital
            solutions.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            SITEMAP
          </h2>
          <nav
            className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm"
            aria-label="Footer navigation"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit transition-colors hover:text-zinc-500 dark:hover:text-zinc-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl border-t border-zinc-200 px-4 py-5 text-xs text-zinc-500 sm:px-6 lg:px-8 dark:border-zinc-800 dark:text-zinc-400">
        © 2026 Fitria Alysa Yasmin. All rights reserved.
      </div>
    </footer>
  );
}
