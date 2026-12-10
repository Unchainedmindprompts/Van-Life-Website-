import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const TOKEN_RE =
  /(\[[^\]]+\]\((?:[^()\s]+|\([^()\s]*\))+\)|\*\*[^*\n]+\*\*|(?<!\*)\*[^*\n]+\*(?!\*)|`[^`\n]+`)/g;
const LINK_RE = /^\[([^\]]+)\]\(((?:[^()\s]+|\([^()\s]*\))+)\)$/;
const BOLD_RE = /^\*\*([^*\n]+)\*\*$/;
const ITALIC_RE = /^\*([^*\n]+)\*$/;
const CODE_RE = /^`([^`\n]+)`$/;

export type RichTextSurface = "dark" | "light";

function renderTokens(input: string, surface: RichTextSurface): ReactNode {
  const parts = input.split(TOKEN_RE);
  const isLight = surface === "light";

  const linkClassName = isLight
    ? "text-signal-ink font-medium underline decoration-signal decoration-2 underline-offset-3 hover:text-signal transition-colors"
    : "text-champagne underline decoration-signal/80 underline-offset-3 hover:text-signal transition-colors";

  const boldClassName = isLight
    ? "font-semibold text-ink"
    : "font-semibold text-chalk";

  const italicClassName = isLight
    ? "italic text-ink"
    : "italic text-chalk/90";

  const codeClassName = isLight
    ? "font-mono text-[0.92em] font-semibold text-ink bg-sand-warm/65 px-1.5 py-0.5 rounded"
    : "font-mono text-[0.92em] font-medium text-champagne";

  return parts.map((part, i) => {
    if (!part) return null;

    const linkMatch = part.match(LINK_RE);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const children = renderTokens(label, surface);
      return href.startsWith("/") ? (
        <Link key={i} href={href} className={linkClassName}>
          {children}
        </Link>
      ) : (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {children}
        </a>
      );
    }

    const boldMatch = part.match(BOLD_RE);
    if (boldMatch) {
      return (
        <strong key={i} className={boldClassName}>
          {renderTokens(boldMatch[1], surface)}
        </strong>
      );
    }

    const italicMatch = part.match(ITALIC_RE);
    if (italicMatch) {
      return (
        <em key={i} className={italicClassName}>
          {renderTokens(italicMatch[1], surface)}
        </em>
      );
    }

    const codeMatch = part.match(CODE_RE);
    if (codeMatch) {
      return (
        <span key={i} className={codeClassName}>
          {codeMatch[1]}
        </span>
      );
    }

    return <Fragment key={i}>{part}</Fragment>;
  });
}

/**
 * Renders inline Markdown links (`[label](/internal)` or `[label](https://...)`),
 * bold (`**bold**`), italics (`*italic*`), and inline spec callouts (`` `spec` ``)
 * into clean semantic HTML/Next.js `<Link>` elements on either Night-Sky Basalt
 * (`surface="dark"`, default) or Daylight Chalk/Stone (`surface="light"`).
 */
export default function RichText({
  text,
  surface = "dark",
}: {
  text?: string;
  surface?: RichTextSurface;
}) {
  if (!text) return null;
  return <>{renderTokens(text, surface)}</>;
}
