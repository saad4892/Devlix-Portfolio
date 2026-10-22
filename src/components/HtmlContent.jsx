import { sanitizeHtml } from "@/lib/sanitizeHtml";

/**
 * Renders CMS HTML safely. Plain text (no tags) stays as a paragraph.
 */
export default function HtmlContent({ html = "", className = "" }) {
  const raw = String(html || "");
  if (!raw.trim()) return null;

  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(raw);
  if (!looksLikeHtml) {
    return <p className={className}>{raw}</p>;
  }

  const clean = sanitizeHtml(raw, { allowAttributes: true });

  return (
    <div
      className={`cms-html ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
