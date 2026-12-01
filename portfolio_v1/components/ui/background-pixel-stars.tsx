"use client";

import { memo, useCallback, useEffect, useRef } from "react";

// 16-bit color palette (reduced color options)
const STAR_COLORS = [
  "#FFFFFF", // White
  "#FFFFAA", // Light yellow
  "#AAAAFF", // Light blue
  "#FFAAAA", // Light red
  "#AAFFAA", // Light green
  "#FFAAFF", // Light purple
  "#AAFFFF", // Light cyan
] as const;

// Configuration constants
const starDensity = 0.00004; // Reduced density for larger stars
const twinkleProbability = 0.7;
const minTwinkleSpeed = 2;
const maxTwinkleSpeed = 4;
const pixelSize = 5;
const starRegenerationInterval = 5000; // Interval to regenerate stars (in ms)
const percentToRegenerate = 0.15; // Percentage of stars to regenerate at each interval

// Shooting star configuration
const shootingStarPixelSize = 2;
const targetFps = 16; // 16 FPS for that retro feel
const frameInterval = 1000 / targetFps;

// Type definitions
type BackgroundStar = {
  x: number;
  y: number;
  color: string;
  baseOpacity: number;
  currentOpacity: number;
  twinkle: boolean;
  twinkleSpeed: number;
  twinkleDirection: number; // -1 fading out, 1 fading in
  twinkleTimer: number;
};

type TrailPoint = {
  x: number;
  y: number;
  opacity: number;
};

type ShootingStar = {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
  trail: TrailPoint[];
};

type StartPoint = {
  x: number;
  y: number;
  angle: number;
};

type BackgroundPixelStarsProps = {
  className?: string;
};

function createBackgroundStar(width: number, height: number): BackgroundStar {
  const baseOpacity = Math.random() * 0.5 + 0.5;
  return {
    x: Math.floor(Math.random() * (width / pixelSize)) * pixelSize,
    y: Math.floor(Math.random() * (height / pixelSize)) * pixelSize,
    color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]!,
    baseOpacity,
    currentOpacity: baseOpacity,
    twinkle: Math.random() < twinkleProbability,
    twinkleSpeed: minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed),
    twinkleDirection: -1,
    twinkleTimer: 0,
  };
}

function BackgroundPixelStarsCanvas({ className = "" }: BackgroundPixelStarsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // State references
  const backgroundStarsRef = useRef<BackgroundStar[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const lastRenderTimeRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  // Get random starting point for shooting stars
  const getRandomStartPoint = useCallback((): StartPoint => {
    // Start anywhere along the top edge, heading 45–135° (90° is straight down)
    const x = Math.random() * window.innerWidth;
    const angle = 45 + Math.random() * 90;
    return { x, y: 0, angle };
  }, []);

  // Create a new shooting star
  const createNewShootingStar = useCallback((): ShootingStar => {
    const { x, y, angle } = getRandomStartPoint();
    return {
      id: Date.now(),
      x,
      y,
      angle,
      scale: 1,
      speed: Math.random() * 5 + 8,
      distance: 0,
      trail: [],
    };
  }, [getRandomStartPoint]);

  // Initialize background stars
  const initBackgroundStars = useCallback((): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const numStars = Math.floor(canvas.width * canvas.height * starDensity);
    backgroundStarsRef.current = Array.from({ length: numStars }, () =>
      createBackgroundStar(canvas.width, canvas.height),
    );
  }, []);

  // Regenerate a portion of background stars
  const regenerateBackgroundStars = useCallback((): void => {
    const canvas = canvasRef.current;
    if (!canvas || backgroundStarsRef.current.length === 0) return;

    const numToRegenerate = Math.max(
      1,
      Math.floor(backgroundStarsRef.current.length * percentToRegenerate),
    );

    for (let i = 0; i < numToRegenerate; i++) {
      const randomIndex = Math.floor(Math.random() * backgroundStarsRef.current.length);
      backgroundStarsRef.current[randomIndex] = createBackgroundStar(canvas.width, canvas.height);
    }
  }, []);

  // Main animation loop
  const animateCanvas = useCallback((timestamp: number): void => {
    // Skip frames to limit to target FPS
    if (timestamp - lastRenderTimeRef.current < frameInterval) {
      animationFrameRef.current = requestAnimationFrame(animateCanvas);
      return;
    }
    lastRenderTimeRef.current = timestamp;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      animationFrameRef.current = requestAnimationFrame(animateCanvas);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw and update background stars
    backgroundStarsRef.current.forEach((star) => {
      ctx.fillStyle = star.color;
      ctx.globalAlpha = star.currentOpacity;
      ctx.fillRect(star.x, star.y, pixelSize, pixelSize);

      if (star.twinkle && !reducedMotionRef.current) {
        star.twinkleTimer += 1 / targetFps;

        if (star.twinkleTimer >= star.twinkleSpeed) {
          star.twinkleTimer = 0;
          star.twinkleDirection *= -1; // Reverse direction
        }

        // Discrete opacity steps for the retro look
        const progress = star.twinkleTimer / star.twinkleSpeed;
        if (progress < 0.5) {
          star.currentOpacity = star.twinkleDirection < 0 ? star.baseOpacity : star.baseOpacity * 0.3;
        } else {
          star.currentOpacity = star.twinkleDirection < 0 ? star.baseOpacity * 0.3 : star.baseOpacity;
        }
      }
    });
    ctx.globalAlpha = 1;

    // 2. Update shooting stars
    if (shootingStarsRef.current.length) {
      shootingStarsRef.current = shootingStarsRef.current
        .map((star) => {
          const newX = star.x + star.speed * Math.cos((star.angle * Math.PI) / 180);
          const newY = star.y + star.speed * Math.sin((star.angle * Math.PI) / 180);
          const newDistance = star.distance + star.speed;
          const newTrail = [...star.trail];

          // Only add to trail every few frames for pixelated effect
          if (newDistance % 8 < star.speed) {
            newTrail.push({ x: star.x, y: star.y, opacity: 1.0 });
          }

          const updatedTrail = newTrail
            .map((point) => ({ ...point, opacity: point.opacity - 0.1 }))
            .filter((point) => point.opacity > 0);

          return { ...star, x: newX, y: newY, distance: newDistance, trail: updatedTrail };
        })
        .filter(
          (star) =>
            star.x >= -30 &&
            star.x <= window.innerWidth + 30 &&
            star.y >= -30 &&
            star.y <= window.innerHeight + 30,
        );

      // 3. Draw shooting stars
      shootingStarsRef.current.forEach((star) => {
        star.trail.forEach((point) => {
          ctx.save();
          ctx.translate(point.x, point.y);
          ctx.rotate((star.angle * Math.PI) / 180);
          ctx.translate(-point.x, -point.y);
          ctx.fillStyle = `rgba(180, 242, 255, ${point.opacity})`;
          ctx.fillRect(point.x, point.y, shootingStarPixelSize, shootingStarPixelSize);
          ctx.restore();
        });

        // Pixelated star head: 4 × 2 pixels with two corners skipped
        const starWidth = 4;
        const starHeight = 2;

        ctx.save();
        ctx.translate(star.x, star.y);
        ctx.rotate((star.angle * Math.PI) / 180);
        ctx.translate(-star.x, -star.y);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 1.0;

        for (let y = 0; y < starHeight; y++) {
          for (let x = 0; x < starWidth; x++) {
            if ((x === 0 && y === 1) || (x === 3 && y === 0)) continue;
            ctx.fillRect(
              star.x + x * shootingStarPixelSize,
              star.y + y * shootingStarPixelSize,
              shootingStarPixelSize,
              shootingStarPixelSize,
            );
          }
        }

        ctx.restore();
      });
    }

    animationFrameRef.current = requestAnimationFrame(animateCanvas);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initBackgroundStars();

    animationFrameRef.current = requestAnimationFrame(animateCanvas);

    // Create shooting stars periodically (skipped for reduced motion)
    let shootingStarTimeout: ReturnType<typeof setTimeout> | undefined;
    const createShootingStar = (): void => {
      shootingStarsRef.current = [...shootingStarsRef.current, createNewShootingStar()];
      shootingStarTimeout = setTimeout(createShootingStar, Math.random() * 4000 + 2000); // 2–6 s
    };
    if (!reducedMotionRef.current) createShootingStar();

    const regenerationInterval = setInterval(regenerateBackgroundStars, starRegenerationInterval);

    const handleResize = (): void => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      initBackgroundStars();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      clearTimeout(shootingStarTimeout);
      clearInterval(regenerationInterval);
      window.removeEventListener("resize", handleResize);
      shootingStarsRef.current = [];
    };
  }, [animateCanvas, createNewShootingStar, initBackgroundStars, regenerateBackgroundStars]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none fixed inset-0 ${className}`} />;
}

export const BackgroundPixelStars = memo(BackgroundPixelStarsCanvas);

export default BackgroundPixelStars;
