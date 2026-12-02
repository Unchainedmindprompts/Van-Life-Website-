import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const TOKEN_RE =
  /(\[[^\]]+\]\((?:[^()\s]+|\([^()\s]*\))+\)|\*\*[^*\n]+\*\*|(?<!\*)\*[^*\n]+\*(?!\*)|`[^`\n]+`)/g;
const LINK_RE = /^\[([^\]]+)\]\(((?:[^()\s]+|\([^()\s]*\))+)\)$/;
const BOLD_RE = /^\*\*([^*\n]+)\*\*$/;
const ITALIC_RE = /^\*([^*\n]+)\*$/;
const CODE_RE = /^`([^`\n]+)`$/;

function renderTokens(input: string): ReactNode {
  const parts = input.split(TOKEN_RE);

  return parts.map((part, i) => {
    if (!part) return null;

    const linkMatch = part.match(LINK_RE);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const children = renderTokens(label);
      return href.startsWith("/") ? (
        <Link
          key={i}
          href={href}
          className="text-earth-400 underline hover:text-earth-300 transition-colors"
        >
          {children}
        </Link>
      ) : (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-earth-400 underline hover:text-earth-300 transition-colors"
        >
          {children}
        </a>
      );
    }

    const boldMatch = part.match(BOLD_RE);
    if (boldMatch) {
      return (
        <strong key={i} className="font-semibold text-sand-100">
          {renderTokens(boldMatch[1])}
        </strong>
      );
    }

    const italicMatch = part.match(ITALIC_RE);
    if (italicMatch) {
      return (
        <em key={i} className="italic text-sand-200">
          {renderTokens(italicMatch[1])}
        </em>
      );
    }

    const codeMatch = part.match(CODE_RE);
    if (codeMatch) {
      return (
        <span key={i} className="font-medium text-sand-100">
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
 * into clean semantic HTML/Next.js `<Link>` elements so raw bracket, asterisk, or
 * backtick syntax never leaks into the visible DOM.
 */
export default function RichText({ text }: { text?: string }) {
  if (!text) return null;
  return <>{renderTokens(text)}</>;
}
