/** Built-in blocks a CMS page can include (order = default catalog order). */
export const PAGE_SECTION_TYPES = [
  {
    key: "content",
    label: "Content editor",
    hint: "Rich text body under the hero",
  },
  {
    key: "portfolio",
    label: "Portfolio",
    hint: "Project grid with category tabs",
  },
  {
    key: "reviews",
    label: "Reviews",
    hint: "Testimonials carousel",
  },
  {
    key: "newsletter",
    label: "Newsletter",
    hint: "Email signup block",
  },
  {
    key: "contact",
    label: "Contact form",
    hint: "Lead / contact form",
  },
];

export const PAGE_SECTION_TYPE_KEYS = PAGE_SECTION_TYPES.map((t) => t.key);

export function getPageSectionTypeLabel(key) {
  return PAGE_SECTION_TYPES.find((t) => t.key === key)?.label || key;
}

export function isValidPageSectionType(key) {
  return PAGE_SECTION_TYPE_KEYS.includes(String(key || ""));
}

/** Normalize page.sections → ordered { type, name, sectionId? }[] */
export function normalizePageSections(sections) {
  if (!Array.isArray(sections) || !sections.length) {
    return [{ type: "content", name: "Content" }];
  }

  const out = [];
  const seen = new Set();
  for (const raw of sections) {
    const type = String(raw?.type || "").trim();
    if (!isValidPageSectionType(type) || seen.has(type)) continue;
    seen.add(type);
    out.push({
      type,
      name: String(raw?.name || getPageSectionTypeLabel(type)).trim() ||
        getPageSectionTypeLabel(type),
      ...(raw?.sectionId ? { sectionId: String(raw.sectionId) } : {}),
    });
  }

  return out.length ? out : [{ type: "content", name: "Content" }];
}

export const DEFAULT_PAGE_SECTION_SEED = [
  { name: "Content", type: "content", order: 1 },
  { name: "Portfolio", type: "portfolio", order: 2 },
  { name: "Reviews", type: "reviews", order: 3 },
  { name: "Newsletter", type: "newsletter", order: 4 },
  { name: "Contact form", type: "contact", order: 5 },
];
