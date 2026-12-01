import Link from "next/link";
import { Fragment } from "react";

const TOKEN_RE = /(\[[^\]]+\]\((?:[^()\s]+|\([^()\s]*\))+\)|\*\*[^*\n]+\*\*)/g;
const LINK_RE = /^\[([^\]]+)\]\(((?:[^()\s]+|\([^()\s]*\))+)\)$/;
const BOLD_RE = /^\*\*([^*\n]+)\*\*$/;

/**
 * Renders inline Markdown links (`[label](/internal)` or `[label](https://...)`)
 * and bold text (`**bold**`) into clean semantic HTML/Next.js `<Link>` elements
 * so raw bracket or asterisk syntax never leaks into the visible DOM.
 */
export default function RichText({ text }: { text?: string }) {
  if (!text) return null;
  const parts = text.split(TOKEN_RE);

  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;

        const linkMatch = part.match(LINK_RE);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          const cleanLabel = label.replace(/\*\*([^*\n]+)\*\*/g, "$1");
          return href.startsWith("/") ? (
            <Link
              key={i}
              href={href}
              className="text-earth-400 underline hover:text-earth-300 transition-colors"
            >
              {cleanLabel}
            </Link>
          ) : (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-earth-400 underline hover:text-earth-300 transition-colors"
            >
              {cleanLabel}
            </a>
          );
        }

        const boldMatch = part.match(BOLD_RE);
        if (boldMatch) {
          return (
            <strong key={i} className="font-semibold text-sand-100">
              {boldMatch[1]}
            </strong>
          );
        }

        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
