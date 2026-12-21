import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export interface PageHeroBannerProps {
  breadcrumbLabel: string;
  parentCrumb?: {
    label: string;
    href: string;
  };
  eyebrow: string;
  title: string;
  subtitle: ReactNode;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  textSide?: "left" | "right";
  size?: "standard" | "compact";
  children?: ReactNode;
}

export default function PageHeroBanner({
  breadcrumbLabel,
  parentCrumb,
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  objectPosition = "center center",
  textSide = "left",
  size = "standard",
  children,
}: PageHeroBannerProps) {
  const sizeCls =
    size === "compact"
      ? "pt-28 pb-12 md:pt-32 md:pb-16 min-h-[360px] md:min-h-[430px]"
      : "pt-28 pb-14 md:pt-36 md:pb-20 min-h-[430px] md:min-h-[540px]";

  // Feather-light directional gradient behind text only — leaves 60%+ of photography vivid in natural daylight
  const directionalScrimCls =
    textSide === "right"
      ? "bg-[linear-gradient(95deg,rgba(15,20,23,0.82)_0%,rgba(15,20,23,0.52)_48%,rgba(15,20,23,0.14)_100%)] md:bg-[linear-gradient(265deg,rgba(15,20,23,0.86)_0%,rgba(15,20,23,0.54)_44%,rgba(15,20,23,0.08)_78%,transparent_100%)]"
      : "bg-[linear-gradient(95deg,rgba(15,20,23,0.86)_0%,rgba(15,20,23,0.54)_44%,rgba(15,20,23,0.08)_78%,transparent_100%)]";

  const contentAlignCls =
    textSide === "right" ? "max-w-2xl md:ml-auto" : "max-w-3xl";

  return (
    <header
      className={`relative z-10 flex items-end px-6 border-b border-white/14 overflow-hidden bg-basalt-deep ${sizeCls}`}
    >
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>

      {/* Localized directional scrim keeps headline effortless to read while leaving terrain & sky bright */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${directionalScrimCls}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-basalt-deep/75 via-basalt-deep/25 to-transparent"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className={contentAlignCls}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-chalk/80 mb-5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span className="text-white/35">/</span>
            {parentCrumb && (
              <>
                <Link
                  href={parentCrumb.href}
                  className="hover:text-champagne transition-colors"
                >
                  {parentCrumb.label}
                </Link>
                <span className="text-white/35">/</span>
              </>
            )}
            <span className="text-champagne font-semibold">
              {breadcrumbLabel}
            </span>
          </nav>

          {/* 52px × 3px Campfire Signal Orange bar + JetBrains Mono kicker */}
          <div className="inline-flex items-center gap-3.5 mb-3.5">
            <span
              aria-hidden="true"
              className="w-[52px] h-[3px] bg-signal shrink-0"
            />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              {eyebrow}
            </p>
          </div>

          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] tracking-tight mb-4 drop-shadow-[0_3px_16px_rgba(0,0,0,0.85)]">
            {title}
          </h1>

          <div className="text-chalk/95 text-base md:text-lg leading-relaxed max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {subtitle}
          </div>

          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </header>
  );
}
