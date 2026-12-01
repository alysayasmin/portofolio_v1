"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before animating (use for staggering siblings) */
  delay?: number;
  /** Start offset in px */
  y?: number;
  x?: number;
  /** Start scale, e.g. 0.95 */
  scale?: number;
  /** Animate on mount instead of when scrolled into view (for content above the fold) */
  onMount?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and slides its children in, once, when they scroll into view. */
export function Reveal({ children, className, delay = 0, y = 24, x = 0, scale = 1, onMount = false }: RevealProps) {
  const hidden = { opacity: 0, y, x, scale };
  const shown = { opacity: 1, y: 0, x: 0, scale: 1 };

  return (
    <motion.div
      className={className}
      initial={hidden}
      {...(onMount ? { animate: shown } : { whileInView: shown, viewport: { once: true, amount: 0.15 } })}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
