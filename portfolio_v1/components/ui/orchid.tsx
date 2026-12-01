import Image from "next/image";

/*
 * Watercolor flower ornaments from public/orchids (1024×1024 transparent PNGs).
 * 3.png is actually a lily; it is used as the Education marker.
 */
export const orchids = {
  purpleSpray: "/orchids/1.png",
  pinkBloom: "/orchids/2.png",
  lily: "/orchids/3.png",
  softPinkBloom: "/orchids/4.png",
  orangeBloom: "/orchids/5.png",
  blueBloom: "/orchids/6.png",
  pinkSpray: "/orchids/7.png",
  blueSpray: "/orchids/8.png",
} as const;

export type OrchidName = keyof typeof orchids;

type OrchidImageProps = {
  name: OrchidName;
  className?: string;
  /** Rendered width hint for next/image, e.g. "144px" or "(min-width: 640px) 320px, 220px" */
  sizes?: string;
  priority?: boolean;
};

/** A decorative orchid picture (hidden from screen readers). */
export function OrchidImage({ name, className = "", sizes = "160px", priority = false }: OrchidImageProps) {
  return (
    <Image
      src={orchids[name]}
      alt=""
      aria-hidden="true"
      width={1024}
      height={1024}
      sizes={sizes}
      priority={priority}
      className={`pointer-events-none h-auto select-none ${className}`}
    />
  );
}

/** Fixed orchid sprays in the page corners, behind all content (softer in the dark theme). */
export function OrchidDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <OrchidImage
        name="purpleSpray"
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 300px, 200px"
        className="animate-orchid-sway absolute -right-10 top-16 w-[200px] origin-top-right opacity-80 drop-shadow-xl sm:w-[300px] lg:w-[380px] [.dark_&]:opacity-45"
      />
      <OrchidImage
        name="pinkSpray"
        sizes="(min-width: 640px) 300px, 190px"
        className="animate-orchid-sway absolute -bottom-6 -left-10 w-[190px] origin-bottom-left opacity-80 drop-shadow-xl [animation-delay:-4s] sm:w-[300px] [.dark_&]:opacity-40"
      />
    </div>
  );
}
