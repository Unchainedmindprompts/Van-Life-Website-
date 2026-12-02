/**
 * Strips inline Markdown links (`[label](url)`) and emphasis (`**bold**`, `` `code` ``)
 * into clean human-readable plain text for JSON-LD `Answer.text`, descriptions,
 * and metadata fields.
 */
export function stripInlineMarkdown(text?: string): string {
  if (!text) return "";
  return text
    .replace(/\[([^\]]+)\]\((?:[^()\s]+|\([^()\s]*\))+\)/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, "$1")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}
