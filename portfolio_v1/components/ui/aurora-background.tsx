"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

export interface AuroraBackgroundProps {
  /** Extra wrapper classes */
  className?: string;
  /** Content to render on top of the background (ignored when `fixed`) */
  children?: ReactNode;
  /** Number of "star" points */
  starCount?: number;
  /** Two CSS-variable backed colors for the radial overlays */
  gradientColors?: [string, string];
  /** Pulse animation duration in seconds */
  pulseDuration?: number;
  /** Render as a fixed, full-page backdrop behind the whole site */
  fixed?: boolean;
}

// Deterministic pseudo-random numbers so server and client render the same stars
// (Math.random() in render would cause a hydration mismatch).
function seeded(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.round((value - Math.floor(value)) * 1000) / 1000;
}

// Percent string with a fixed format, identical on server and client.
const percent = (value: number) => `${(Math.round(value * 1000) / 10).toFixed(1)}%`;

function AuroraLayers({
  starCount,
  gradientColors,
  pulseDuration,
}: Required<Pick<AuroraBackgroundProps, "starCount" | "gradientColors" | "pulseDuration">>) {
  // Reduced motion is handled by MotionConfig (framer) and a CSS media query (pulse) rather than
  // by branching in render, which would make server and client HTML differ.
  const [colorA, colorB] = gradientColors;
  const loop = (duration: number) => ({ duration, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const });

  return (
    <MotionConfig reducedMotion="user">
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Pulsing radial gradients */}
      <div
        className="aurora-pulse absolute inset-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(circle, ${colorA} 0%, transparent 80%), radial-gradient(circle, ${colorB} 0%, transparent 80%)`,
          backgroundSize: "100% 100%",
          animationDuration: `${pulseDuration}s`,
        }}
      />

      {/* Blurred color blobs: multiply on light backgrounds, screen on dark ones */}
      <motion.div
        className="absolute inset-0 mix-blend-multiply dark:mix-blend-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-orchid-200 opacity-60 blur-3xl dark:bg-orchid-700 dark:opacity-40"
          animate={{ x: [-50, 50, -50], y: [-20, 20, -20], scale: [1, 1.2, 1] }}
          transition={loop(30)}
        />
        <motion.div
          className="absolute -bottom-1/4 -right-1/4 h-1/2 w-1/2 rounded-full bg-purple-200 opacity-50 blur-3xl dark:bg-purple-800 dark:opacity-40"
          animate={{ x: [50, -50, 50], y: [20, -20, 20], scale: [1, 1.3, 1] }}
          transition={loop(40)}
        />
        <motion.div
          className="absolute left-1/3 top-1/3 h-1/3 w-1/3 rounded-full bg-orchid-300 opacity-30 blur-3xl dark:bg-orchid-500 dark:opacity-25"
          animate={{ x: [20, -20, 20], y: [-30, 30, -30], rotate: [0, 360, 0] }}
          transition={loop(50)}
        />
      </motion.div>

      {/* Twinkling "pollen" dots (orchid on light, gold on dark) */}
      {Array.from({ length: starCount }, (_, i) => (
        <motion.div
          key={i}
          className="absolute size-0.5 rounded-full bg-orchid-400 dark:bg-pollen"
          style={{ left: percent(seeded(i, 1)), top: percent(seeded(i, 2)) }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.3 + seeded(i, 3) * 0.5, 0] }}
          transition={{ duration: seeded(i, 4) * 3 + 2, repeat: Infinity, delay: seeded(i, 5) * 5 }}
        />
      ))}
    </div>
    </MotionConfig>
  );
}

const AuroraBackground = ({
  className = "",
  children,
  starCount = 50,
  gradientColors = ["var(--aurora-color1, rgba(168,85,247,0.2))", "var(--aurora-color2, rgba(79,70,229,0.2))"],
  pulseDuration = 10,
  fixed = false,
}: AuroraBackgroundProps) => {
  const layers = <AuroraLayers starCount={starCount} gradientColors={gradientColors} pulseDuration={pulseDuration} />;

  if (fixed) {
    return (
      <div className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-surface ${className}`} aria-hidden="true">
        {layers}
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-white text-zinc-950 dark:bg-black dark:text-slate-50 ${className}`}
    >
      {layers}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export { AuroraBackground };
export default AuroraBackground;
