const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "ul",
  "ol",
  "li",
  "a",
  "h1",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "code",
  "pre",
  "span",
  "div",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "img",
  "hr",
  "figure",
  "figcaption",
]);

const CLEAN_ALLOWED_ATTRS = {
  a: new Set(["href", "title", "target", "rel"]),
  img: new Set(["src", "alt", "title", "width", "height"]),
  td: new Set(["colspan", "rowspan"]),
  th: new Set(["colspan", "rowspan"]),
  table: new Set(["border"]),
  figure: new Set([]),
  figcaption: new Set([]),
};

function sanitizeAttrs(tag, attrsText, allowAttributes) {
  if (!attrsText) return "";
  const kept = [];
  const re = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/gi;
  let match;
  while ((match = re.exec(attrsText))) {
    const name = match[1].toLowerCase();
    const value = match[2] ?? match[3] ?? match[4] ?? "";
    if (name.startsWith("on") || name === "style") continue;
    if (!allowAttributes) {
      const allowed = CLEAN_ALLOWED_ATTRS[tag];
      if (!allowed || !allowed.has(name)) continue;
    }
    if (tag === "a" && name === "href" && /^\s*javascript:/i.test(value)) continue;
    const safe = String(value).replace(/"/g, "&quot;");
    kept.push(`${name}="${safe}"`);
  }
  if (tag === "a" && kept.some((a) => a.startsWith('target="_blank"'))) {
    if (!kept.some((a) => a.startsWith("rel="))) {
      kept.push('rel="noopener noreferrer"');
    }
  }
  return kept.length ? ` ${kept.join(" ")}` : "";
}

/**
 * Isomorphic HTML sanitize for CMS content.
 * - allowAttributes=false: tags + safe href/src only (no class/style/extra attrs)
 * - allowAttributes=true: keep attrs except style & event handlers
 */
export function sanitizeHtml(html, { allowAttributes = false } = {}) {
  if (!html || typeof html !== "string") return "";

  let out = html
    .replace(/<\s*(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed)[^>]*\/?\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  out = out.replace(/<\/?([a-z0-9]+)(\s[^>]*)?>/gi, (full, rawTag, attrs = "") => {
    const tag = rawTag.toLowerCase();
    const isClose = full.startsWith("</");
    if (!ALLOWED_TAGS.has(tag)) return "";
    if (isClose) return `</${tag}>`;
    if (tag === "br" || tag === "hr" || tag === "img") {
      return `<${tag}${sanitizeAttrs(tag, attrs, allowAttributes)} />`;
    }
    return `<${tag}${sanitizeAttrs(tag, attrs, allowAttributes)}>`;
  });

  return out;
}
