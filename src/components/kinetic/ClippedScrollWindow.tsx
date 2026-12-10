import type { ReactNode } from "react";
import Image from "next/image";

export interface ClippedScrollWindowProps {
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  minHeightClassName?: string;
  children: ReactNode;
}

/**
 * OGroup-style Clipped Panoramic Scroll Window.
 * Uses `clip-path: inset(0)` with an inner `position: fixed; inset: 0` photograph
 * so the surrounding Desert Chalk / Basalt sheets literally scroll over a
 * viewport-locked backcountry panorama at 60fps on iOS Safari and desktop browsers.
 */
export default function ClippedScrollWindow({
  imageSrc,
  imageAlt,
  objectPosition = "center center",
  minHeightClassName = "min-h-[480px] md:min-h-[560px]",
  children,
}: ClippedScrollWindowProps) {
  return (
    <section
      className={`relative z-10 w-full overflow-hidden bg-basalt-deep flex items-center py-20 md:py-28 px-6 border-y border-white/15 ${minHeightClassName}`}
      style={{
        clipPath: "inset(0)",
        WebkitClipPath: "inset(0)",
      }}
    >
      {/* Viewport-locked photograph clipped strictly to this window */}
      <div
        aria-hidden="false"
        className="pointer-events-none fixed inset-0 z-0 w-full h-full"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 165vw, 100vw"
          quality={98}
          className="object-cover"
          style={{ objectPosition }}
        />
        {/* Localized directional scrims keep 60%+ of the backcountry horizon bright & natural */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(96deg,rgba(15,20,23,0.82)_0%,rgba(15,20,23,0.48)_45%,rgba(15,20,23,0.12)_82%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-basalt-deep/40 via-transparent to-basalt-deep/55"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">{children}</div>
    </section>
  );
}
