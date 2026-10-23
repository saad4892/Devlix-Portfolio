"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiChevronDown, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import HtmlEditor from "@/components/admin/HtmlEditor";
import ImageField from "@/components/admin/ImageField";
import ImageSideToggle from "@/components/admin/ImageSideToggle";
import { adminFetch, slugify } from "@/components/admin/adminApi";
import {
  EMPTY_CONTENT_BLOCK,
  EMPTY_FACTS_SECTION,
  EMPTY_GALLERY_ITEM,
  EMPTY_GALLERY_SECTION,
  buildAutoFacts,
  extractExtraFacts,
  hydratePortfolioForm,
} from "@/lib/portfolioDetail";

const EMPTY = {
  title: "",
  slug: "",
  category: "",
  meta: "",
  year: "",
  image: "",
  heroImage: "",
  description: "",
  overview: "",
  clientName: "",
  clientReview: "",
  deadline: "",
  completedAt: "",
  liveLink: "",
  technologies: [],
  gallery: [],
  contentBlocks: [],
  gallerySection: { ...EMPTY_GALLERY_SECTION },
  factsSection: { ...EMPTY_FACTS_SECTION },
  order: 0,
  published: true,
  featuredOnHome: true,
};

function Section({ title, hint, open, onToggle, actions, children }) {
  return (
    <div className="admin-card overflow-hidden">
      <button
        type="button"
        className="admin-accordion-head"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>
          <span className="admin-accordion-title">{title}</span>
          {hint ? <span className="admin-accordion-hint">{hint}</span> : null}
        </span>
        <span className="flex items-center gap-2">
          {actions ? (
            <span onClick={(e) => e.stopPropagation()}>{actions}</span>
          ) : null}
          <FiChevronDown
            size={16}
            className={`admin-chevron ${open ? "is-open" : ""}`}
          />
        </span>
      </button>
      {open ? <div className="space-y-3 border-t border-white/5 p-4">{children}</div> : null}
    </div>
  );
}

function StringListEditor({ label, values = [], onChange, placeholder = "Item", enabled, onEnabledChange }) {
  const active = enabled ?? true;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-xs text-[var(--admin-muted)]">
          <input
            type="checkbox"
            className="admin-toggle"
            checked={active}
            onChange={(e) => {
              const on = e.target.checked;
              onEnabledChange?.(on);
              if (!on) onChange([]);
            }}
          />
          {label}
        </label>
        {active ? (
          <button
            type="button"
            className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
            onClick={() => onChange([...(values || []), ""])}
          >
            <FiPlus size={12} /> Add
          </button>
        ) : null}
      </div>
      {active
        ? (values || []).map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                className="admin-input"
                value={item}
                placeholder={placeholder}
                onChange={(e) => {
                  const next = [...values];
                  next[index] = e.target.value;
                  onChange(next);
                }}
              />
              <button
                type="button"
                className="admin-btn admin-btn-danger !px-3"
                onClick={() => onChange(values.filter((_, i) => i !== index))}
                aria-label="Remove"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          ))
        : (
          <p className="text-xs text-[var(--admin-muted)]">
            Off — enable to add stack / numbered items.
          </p>
        )}
      {active && !(values || []).length ? (
        <p className="text-xs text-[var(--admin-muted)]">No items yet — click Add.</p>
      ) : null}
    </div>
  );
}

export default function PortfolioEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState({
    basics: true,
    blocks: true,
    gallery: true,
    facts: true,
    review: false,
  });
  /** Per-block numbered-list toggle (defaults on when list has items) */
  const [listOn, setListOn] = useState({});
  /** Per content-block accordion (index → open); default first open */
  const [blockItemOpen, setBlockItemOpen] = useState({ 0: true });
  /** Per gallery-item accordion (index → open); default first open */
  const [galleryItemOpen, setGalleryItemOpen] = useState({ 0: true });

  useEffect(() => {
    adminFetch("/api/admin/portfolio/categories")
      .then((res) => setCategories((res.data || []).map((c) => c.name)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/portfolio/${id}`)
      .then((res) => {
        const hydrated = hydratePortfolioForm(res.data || {});
        setForm({
          ...EMPTY,
          ...hydrated,
          contentBlocks: hydrated.contentBlocks || [],
          gallerySection: {
            ...EMPTY_GALLERY_SECTION,
            ...(hydrated.gallerySection || {}),
            items: hydrated.gallerySection?.items || [],
          },
          factsSection: {
            ...EMPTY_FACTS_SECTION,
            ...(hydrated.factsSection || {}),
            items: hydrated.factsSection?.items || [],
          },
        });
      })
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));
  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const blocks = form.contentBlocks || [];
  const galleryItems = form.gallerySection?.items || [];
  const facts = form.factsSection || EMPTY_FACTS_SECTION;

  const setBlock = (index, patch) => {
    const next = [...blocks];
    next[index] = { ...EMPTY_CONTENT_BLOCK, ...next[index], ...patch };
    update({ contentBlocks: next });
  };

  const setGalleryItem = (index, patch) => {
    const next = [...galleryItems];
    next[index] = { ...EMPTY_GALLERY_ITEM, ...next[index], ...patch };
    update({
      gallerySection: { ...form.gallerySection, items: next },
    });
  };

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const featured = form.image || form.heroImage || "";
      const payload = {
        ...form,
        slug: form.slug || slugify(form.title),
        image: featured,
        heroImage: featured,
        contentBlocks: (form.contentBlocks || []).map((b) => ({
          ...EMPTY_CONTENT_BLOCK,
          ...b,
          list: (b.list || []).map((x) => String(x || "").trim()).filter(Boolean),
        })),
        gallerySection: {
          ...EMPTY_GALLERY_SECTION,
          ...form.gallerySection,
          items: (form.gallerySection?.items || []).map((item, i) => ({
            ...EMPTY_GALLERY_ITEM,
            ...item,
            number:
              item.number ||
              String(i + 1).padStart(2, "0"),
          })),
        },
        factsSection: {
          ...EMPTY_FACTS_SECTION,
          ...form.factsSection,
          items: [
            ...buildAutoFacts(form),
            ...extractExtraFacts(form.factsSection?.items || []),
          ],
        },
        // keep legacy mirrors for list cards / old readers
        overview: form.contentBlocks?.[0]?.body || form.overview || "",
        technologies: (form.contentBlocks || []).flatMap((b) => b.list || []).filter(Boolean),
        gallery: (form.gallerySection?.items || []).map((i) => i.image).filter(Boolean),
      };

      if (isNew) {
        const res = await adminFetch("/api/admin/portfolio", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Saved successfully");
        router.replace(`/admin/portfolio/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/portfolio/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Saved successfully");
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  useAdminSaveHotkey(save);

  return (
    <AdminShell
      title={isNew ? "New Portfolio" : "Edit Portfolio"}
      subtitle="Hero, content blocks, gallery & project facts"
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={save}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save"}
        </button>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="space-y-3">
        <Section
          title="Basics"
          hint="Card + hero"
          open={open.basics}
          onToggle={() => toggle("basics")}
        >
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="admin-label">Title</label>
              <input
                className="admin-input"
                value={form.title}
                onChange={(e) =>
                  update({
                    title: e.target.value,
                    slug: isNew ? slugify(e.target.value) : form.slug,
                  })
                }
              />
            </div>
            <div>
              <label className="admin-label">Slug</label>
              <input
                className="admin-input"
                value={form.slug}
                onChange={(e) => update({ slug: e.target.value })}
              />
            </div>
            <div>
              <label className="admin-label">Category</label>
              <select
                className="admin-input"
                value={form.category || ""}
                onChange={(e) => update({ category: e.target.value })}
              >
                <option value="">Select</option>
                {categories.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="admin-label">Meta / tags</label>
              <input
                className="admin-input"
                value={form.meta}
                onChange={(e) => update({ meta: e.target.value })}
                placeholder="Brand identity · Web"
              />
            </div>
            <div>
              <label className="admin-label">Year</label>
              <input
                className="admin-input"
                value={form.year}
                onChange={(e) => update({ year: e.target.value })}
              />
            </div>
            <div>
              <label className="admin-label">Client name</label>
              <input
                className="admin-input"
                value={form.clientName}
                onChange={(e) => update({ clientName: e.target.value })}
                placeholder="Atrium Capital"
              />
            </div>
            <div>
              <label className="admin-label">Completed</label>
              <input
                className="admin-input"
                value={form.completedAt}
                onChange={(e) => update({ completedAt: e.target.value })}
                placeholder="March 2025"
              />
            </div>
            <div>
              <label className="admin-label">Timeline</label>
              <input
                className="admin-input"
                value={form.deadline}
                onChange={(e) => update({ deadline: e.target.value })}
                placeholder="6 weeks"
              />
            </div>
            <div>
              <label className="admin-label">Live link</label>
              <input
                className="admin-input"
                value={form.liveLink}
                onChange={(e) => update({ liveLink: e.target.value })}
                placeholder="https://"
              />
            </div>
            <div className="md:col-span-2">
              <label className="admin-label">Short description (hero)</label>
              <textarea
                className="admin-textarea !min-h-[72px]"
                value={form.description}
                onChange={(e) => update({ description: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <ImageField
                label="Featured image"
                value={form.image || form.heroImage || ""}
                folder="portfolio"
                onChange={(image) => update({ image, heroImage: image })}
              />
              <p className="mt-1.5 text-xs text-[var(--admin-muted)]">
                Used for the portfolio card and the project hero.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 pt-1">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="admin-toggle"
                checked={!!form.published}
                onChange={(e) => update({ published: e.target.checked })}
              />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="admin-toggle"
                checked={!!form.featuredOnHome}
                onChange={(e) => update({ featuredOnHome: e.target.checked })}
              />
              Show on homepage
            </label>
          </div>
        </Section>

        <Section
          title="Content blocks"
          hint="Text + image items (Overview / Stack…)"
          open={open.blocks}
          onToggle={() => toggle("blocks")}
          actions={
            <button
              type="button"
              className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
              onClick={() => {
                const nextIndex = blocks.length;
                update({
                  contentBlocks: [
                    ...blocks,
                    {
                      ...EMPTY_CONTENT_BLOCK,
                      eyebrow: blocks.length ? "Stack" : "Overview",
                      imageSide: "right",
                    },
                  ],
                });
                setBlockItemOpen((prev) => ({ ...prev, [nextIndex]: true }));
              }}
            >
              <FiPlus size={12} /> Block
            </button>
          }
        >
          {!blocks.length ? (
            <p className="text-sm text-[var(--admin-muted)]">
              Add a block — left/right text + image as one item.
            </p>
          ) : null}
          {blocks.map((block, index) => {
            const itemOpen = blockItemOpen[index] ?? false;
            return (
              <div key={index} className="admin-nested-card overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    onClick={() =>
                      setBlockItemOpen((prev) => ({
                        ...prev,
                        [index]: !itemOpen,
                      }))
                    }
                    aria-expanded={itemOpen}
                  >
                    <FiChevronDown
                      size={14}
                      className={`admin-chevron shrink-0 ${itemOpen ? "is-open" : ""}`}
                    />
                    <span className="truncate text-xs font-medium tracking-[0.12em] text-[var(--admin-muted)] uppercase">
                      Block {index + 1}
                      {block.title || block.eyebrow ? (
                        <span className="ml-2 normal-case tracking-normal text-[var(--admin-text)]">
                          — {block.title || block.eyebrow}
                        </span>
                      ) : null}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-danger !px-2 !py-1 text-xs"
                    onClick={() => {
                      update({
                        contentBlocks: blocks.filter((_, i) => i !== index),
                      });
                      setBlockItemOpen((prev) => {
                        const next = {};
                        Object.keys(prev).forEach((k) => {
                          const ki = Number(k);
                          if (ki < index) next[ki] = prev[ki];
                          else if (ki > index) next[ki - 1] = prev[ki];
                        });
                        return next;
                      });
                      setListOn((prev) => {
                        const next = {};
                        Object.keys(prev).forEach((k) => {
                          const ki = Number(k);
                          if (ki < index) next[ki] = prev[ki];
                          else if (ki > index) next[ki - 1] = prev[ki];
                        });
                        return next;
                      });
                    }}
                  >
                    <FiTrash2 size={12} /> Remove
                  </button>
                </div>

                {itemOpen ? (
                  <div className="mt-3 space-y-3 border-t border-white/5 pt-3">
                    <ImageSideToggle
                      value={block.imageSide || "right"}
                      onChange={(imageSide) => setBlock(index, { imageSide })}
                    />
                    <div className="grid gap-3 md:grid-cols-2">
                      <div>
                        <label className="admin-label">Eyebrow</label>
                        <input
                          className="admin-input"
                          value={block.eyebrow || ""}
                          onChange={(e) =>
                            setBlock(index, { eyebrow: e.target.value })
                          }
                          placeholder="Overview / Stack"
                        />
                      </div>
                      <div>
                        <label className="admin-label">Title</label>
                        <input
                          className="admin-input"
                          value={block.title || ""}
                          onChange={(e) =>
                            setBlock(index, { title: e.target.value })
                          }
                        />
                      </div>
                      <div className="md:col-span-2">
                        <HtmlEditor
                          label="Body"
                          value={block.body || ""}
                          onChange={(body) => setBlock(index, { body })}
                          minHeight={120}
                          uploadFolder="portfolio"
                        />
                      </div>
                      <div className="flex min-h-0 flex-col gap-3">
                        <div>
                          <label className="admin-label">Footer meta</label>
                          <input
                            className="admin-input"
                            value={block.meta || ""}
                            onChange={(e) =>
                              setBlock(index, { meta: e.target.value })
                            }
                            placeholder="Brand identity · Web"
                          />
                        </div>
                        <StringListEditor
                          label="Numbered list"
                          values={block.list || []}
                          enabled={
                            listOn[index] ?? (block.list || []).length > 0
                          }
                          onEnabledChange={(on) =>
                            setListOn((prev) => ({ ...prev, [index]: on }))
                          }
                          onChange={(list) => {
                            setBlock(index, { list });
                            if (list.length) {
                              setListOn((prev) => ({
                                ...prev,
                                [index]: true,
                              }));
                            }
                          }}
                          placeholder="Next.js"
                        />
                      </div>
                      <ImageField
                        label="Block image"
                        value={block.image || ""}
                        folder="portfolio"
                        onChange={(image) => setBlock(index, { image })}
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </Section>

        <Section
          title="Gallery"
          hint="Separate numbered rows"
          open={open.gallery}
          onToggle={() => toggle("gallery")}
          actions={
            <button
              type="button"
              className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
              onClick={() => {
                const nextIndex = galleryItems.length;
                update({
                  gallerySection: {
                    ...form.gallerySection,
                    items: [
                      ...galleryItems,
                      {
                        ...EMPTY_GALLERY_ITEM,
                        number: String(nextIndex + 1).padStart(2, "0"),
                        imageSide: nextIndex % 2 === 1 ? "left" : "right",
                      },
                    ],
                  },
                });
                setGalleryItemOpen((prev) => ({ ...prev, [nextIndex]: true }));
              }}
            >
              <FiPlus size={12} /> Item
            </button>
          }
        >
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="admin-label">Section eyebrow</label>
              <input
                className="admin-input"
                value={form.gallerySection?.eyebrow || ""}
                onChange={(e) =>
                  update({
                    gallerySection: {
                      ...form.gallerySection,
                      eyebrow: e.target.value,
                    },
                  })
                }
                placeholder="Gallery"
              />
            </div>
            <div>
              <label className="admin-label">Section title</label>
              <input
                className="admin-input"
                value={form.gallerySection?.title || ""}
                onChange={(e) =>
                  update({
                    gallerySection: {
                      ...form.gallerySection,
                      title: e.target.value,
                    },
                  })
                }
                placeholder="More from …"
              />
            </div>
          </div>

          {!galleryItems.length ? (
            <p className="text-sm text-[var(--admin-muted)]">
              Add gallery items with number + text + image side.
            </p>
          ) : null}

          {galleryItems.map((item, index) => {
            const itemOpen = galleryItemOpen[index] ?? false;
            return (
              <div key={index} className="admin-nested-card overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    onClick={() =>
                      setGalleryItemOpen((prev) => ({
                        ...prev,
                        [index]: !itemOpen,
                      }))
                    }
                    aria-expanded={itemOpen}
                  >
                    <FiChevronDown
                      size={14}
                      className={`admin-chevron shrink-0 ${itemOpen ? "is-open" : ""}`}
                    />
                    <span className="truncate text-xs font-medium tracking-[0.12em] text-[var(--admin-muted)] uppercase">
                      Gallery item {index + 1}
                      {item.title ? (
                        <span className="ml-2 normal-case tracking-normal text-[var(--admin-text)]">
                          — {item.title}
                        </span>
                      ) : null}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-danger !px-2 !py-1 text-xs"
                    onClick={() => {
                      update({
                        gallerySection: {
                          ...form.gallerySection,
                          items: galleryItems.filter((_, i) => i !== index),
                        },
                      });
                      setGalleryItemOpen((prev) => {
                        const next = {};
                        Object.keys(prev).forEach((k) => {
                          const ki = Number(k);
                          if (ki < index) next[ki] = prev[ki];
                          else if (ki > index) next[ki - 1] = prev[ki];
                        });
                        return next;
                      });
                    }}
                  >
                    <FiTrash2 size={12} /> Remove
                  </button>
                </div>

                {itemOpen ? (
                  <div className="mt-3 space-y-3 border-t border-white/5 pt-3">
                    <ImageSideToggle
                      value={item.imageSide || "right"}
                      onChange={(imageSide) => setGalleryItem(index, { imageSide })}
                    />
                    <div className="grid items-start gap-3 md:grid-cols-2">
                      <div className="space-y-3">
                        <div>
                          <label className="admin-label">Number</label>
                          <input
                            className="admin-input"
                            value={item.number || ""}
                            onChange={(e) =>
                              setGalleryItem(index, { number: e.target.value })
                            }
                            placeholder="01"
                          />
                        </div>
                        <div>
                          <label className="admin-label">Title</label>
                          <input
                            className="admin-input"
                            value={item.title || ""}
                            onChange={(e) =>
                              setGalleryItem(index, { title: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">Description</label>
                          <textarea
                            className="admin-textarea !min-h-[120px]"
                            value={item.description || ""}
                            onChange={(e) =>
                              setGalleryItem(index, {
                                description: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <ImageField
                        label="Image"
                        value={item.image || ""}
                        folder="portfolio"
                        onChange={(image) => setGalleryItem(index, { image })}
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </Section>

        <Section
          title="Project facts"
          hint="Auto from Basics + optional extras"
          open={open.facts}
          onToggle={() => toggle("facts")}
        >
          <ImageSideToggle
            value={facts.imageSide || "left"}
            onChange={(imageSide) =>
              update({ factsSection: { ...facts, imageSide } })
            }
          />
          <div className="grid items-start gap-3 md:grid-cols-2">
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="admin-label">Eyebrow</label>
                  <input
                    className="admin-input"
                    value={facts.eyebrow || ""}
                    onChange={(e) =>
                      update({
                        factsSection: { ...facts, eyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Title</label>
                  <input
                    className="admin-input"
                    value={facts.title || ""}
                    onChange={(e) =>
                      update({
                        factsSection: { ...facts, title: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="admin-label !mb-0">From Basics</p>
                <p className="text-[11px] text-[var(--admin-muted)]">
                  Category dropdown, year, client, timeline, live link — edit
                  those in Basics; they show here automatically.
                </p>
                {buildAutoFacts(form).length ? (
                  <ul className="space-y-2">
                    {buildAutoFacts(form).map((line) => (
                      <li
                        key={line}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-[var(--admin-text)]"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[var(--admin-muted)]">
                    Fill Basics fields to populate fact lines.
                  </p>
                )}
              </div>

              <StringListEditor
                label="Extra fact lines"
                values={facts.items || []}
                onChange={(items) =>
                  update({
                    factsSection: {
                      ...facts,
                      items: extractExtraFacts(items),
                    },
                  })
                }
                placeholder="Award: Awwwards honorable mention"
              />
            </div>

            <ImageField
              label="Facts image"
              value={facts.image || ""}
              folder="portfolio"
              onChange={(image) =>
                update({ factsSection: { ...facts, image } })
              }
            />
          </div>
        </Section>

        <Section
          title="Client review"
          hint="Testimonials block"
          open={open.review}
          onToggle={() => toggle("review")}
        >
          <textarea
            className="admin-textarea"
            value={form.clientReview}
            onChange={(e) => update({ clientReview: e.target.value })}
            placeholder="Client quote…"
          />
        </Section>
      </div>
    </AdminShell>
  );
}
