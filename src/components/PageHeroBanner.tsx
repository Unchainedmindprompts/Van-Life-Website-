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
  unoptimized?: boolean;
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
  unoptimized = false,
  children,
}: PageHeroBannerProps) {
  const sizeCls =
    size === "compact"
      ? "py-14 md:py-20 min-h-[260px] md:min-h-[320px]"
      : "py-20 md:py-26 min-h-[320px] md:min-h-[390px]";

  const directionalScrimCls =
    textSide === "right"
      ? "bg-gradient-to-r from-charcoal-950/88 via-charcoal-950/58 to-charcoal-950/25 md:bg-gradient-to-l md:from-charcoal-950/90 md:via-charcoal-950/56 md:to-charcoal-950/10"
      : "bg-gradient-to-r from-charcoal-950/90 via-charcoal-950/55 to-charcoal-950/10";

  const contentAlignCls =
    textSide === "right" ? "max-w-2xl md:ml-auto" : "max-w-2xl";

  return (
    <header
      className={`relative flex items-center px-6 border-b border-charcoal-700 overflow-hidden bg-charcoal-950 ${sizeCls}`}
    >
      <Image
        src={unoptimized ? `${imageSrc}?v=2` : imageSrc}
        alt={imageAlt}
        fill
        priority
        quality={90}
        unoptimized={unoptimized}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition }}
      />

      {/* Directional scrim keeps text effortless to read while leaving the opposite side of the photograph vivid */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${directionalScrimCls}`}
      />
      {/* Subtle top & bottom edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal-950/40 via-transparent to-charcoal-950/65"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className={contentAlignCls}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-sand-300/90 mb-5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
          >
            <Link href="/" className="hover:text-earth-300 transition-colors">
              Home
            </Link>
            <span>/</span>
            {parentCrumb && (
              <>
                <Link
                  href={parentCrumb.href}
                  className="hover:text-earth-300 transition-colors"
                >
                  {parentCrumb.label}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-sand-100 font-medium">{breadcrumbLabel}</span>
          </nav>

          <p className="font-display text-earth-300 text-xs font-bold tracking-[0.28em] uppercase mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            {eyebrow}
          </p>

          <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-4 drop-shadow-[0_2px_14px_rgba(0,0,0,0.88)]">
            {title}
          </h1>

          <div className="text-sand-100/95 text-base md:text-lg leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.88)]">
            {subtitle}
          </div>

          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </header>
  );
}
