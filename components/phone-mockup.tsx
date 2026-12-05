import type { ReactNode } from "react";
import Image from "next/image";

// Dynamic Island and bezel sized off the 6.9" iPhone the captures come from, at 224px wide.
// "responsive" scales all of it to 152px below `sm`, so two phones fit side by side on a phone.
const SIZES = {
  md: {
    frame: "w-56 rounded-[2.25rem] border-[6px]",
    island: "top-[5px] h-[18px] w-[61px]",
    sizes: "224px",
  },
  responsive: {
    frame: "w-[9.5rem] rounded-[1.55rem] border-[4px] sm:w-56 sm:rounded-[2.25rem] sm:border-[6px]",
    island: "top-[3px] h-[12px] w-[41px] sm:top-[5px] sm:h-[18px] sm:w-[61px]",
    sizes: "(min-width: 640px) 224px, 152px",
  },
} as const;
export type PhoneSize = keyof typeof SIZES;

/** The iPhone around a capture. Children are positioned against it, so `fill` images cover the screen. */
export function PhoneFrame({
  children,
  size = "md",
  className = "",
}: {
  children: ReactNode;
  size?: PhoneSize;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[1320/2868] shrink-0 overflow-hidden border-ink bg-cream shadow-xl ${SIZES[size].frame} ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className={`absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-ink ${SIZES[size].island}`}
      />
    </div>
  );
}

type PhoneMockupProps = {
  /** A real capture of the app, from public/app-screens/<locale>/. They're made by the app
   * repo's marketing/ pipeline (marketing/README.md), not by hand. */
  src: string;
  alt: string;
  /** For the one above the fold, so it isn't lazy-loaded after the page paints. */
  eager?: boolean;
  size?: PhoneSize;
  className?: string;
};

export default function PhoneMockup({ src, alt, eager = false, size = "md", className = "" }: PhoneMockupProps) {
  return (
    <PhoneFrame size={size} className={className}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={SIZES[size].sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="object-cover object-top"
      />
    </PhoneFrame>
  );
}
