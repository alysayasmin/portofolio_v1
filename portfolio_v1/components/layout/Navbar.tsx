"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { isNavigationItemActive, navigationItems } from "@/lib/navigation";

const scrollThreshold = 24;

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrollSnapshot() {
  return window.scrollY > scrollThreshold;
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    () => false,
  );
  const isActive = (href: string) => isNavigationItemActive(pathname, href);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const linkClass = (href: string) =>
    `relative rounded-full px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none ${isActive(href) ? "text-zinc-950 dark:text-zinc-50" : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"}`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-500 ease-out motion-reduce:transition-none ${isScrolled ? "max-w-3xl px-4 pt-3 sm:px-6" : "max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"}`}
      >
        <nav
          className={`grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-500 ease-out motion-reduce:transition-none ${isScrolled ? "rounded-full border border-zinc-200/80 bg-white/75 px-4 py-2.5 shadow-lg shadow-zinc-950/5 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/75 dark:shadow-black/20" : "px-0 py-2"}`}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="w-fit text-sm font-semibold tracking-[0.16em] text-zinc-950 dark:text-zinc-50"
            onClick={closeMenu}
          >
            ALYSA.
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={linkClass(item.href)}
              >
                {item.label}
                {isActive(item.href) ? (
                  <span
                    className="absolute inset-x-3 bottom-1 h-px bg-current"
                    aria-hidden
                  />
                ) : null}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-end gap-2">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 dark:bg-zinc-50 dark:text-zinc-950 md:inline-flex"
            >
              Let&apos;s Talk
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-zinc-300/80 bg-white/70 text-zinc-950 transition-colors hover:bg-zinc-100 md:hidden dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-zinc-50 dark:hover:bg-zinc-900"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
            >
              {isOpen ? (
                <X className="size-4" aria-hidden />
              ) : (
                <Menu className="size-4" aria-hidden />
              )}
            </button>
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-[-1] flex min-h-dvh bg-white/98 px-6 pt-28 backdrop-blur-xl dark:bg-zinc-950/98"
          >
            <motion.div
              initial={{ y: prefersReducedMotion ? 0 : 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: prefersReducedMotion ? 0 : 8, opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.25,
                delay: prefersReducedMotion ? 0 : 0.05,
              }}
              className="flex w-full flex-col"
            >
              <nav
                className="flex flex-col gap-2"
                aria-label="Mobile navigation links"
              >
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`rounded-2xl px-4 py-4 text-3xl font-semibold tracking-tight transition-colors ${isActive(item.href) ? "bg-zinc-100 dark:bg-zinc-900" : "hover:bg-zinc-100 dark:hover:bg-zinc-900"}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-8 inline-flex w-fit rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white dark:bg-zinc-50 dark:text-zinc-950"
              >
                Let&apos;s Talk
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
