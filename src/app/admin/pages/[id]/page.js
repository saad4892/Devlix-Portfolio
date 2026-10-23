"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import AdminViewLink from "@/components/admin/AdminViewLink";
import HtmlEditor from "@/components/admin/HtmlEditor";
import ImageField from "@/components/admin/ImageField";
import { adminFetch, slugify } from "@/components/admin/adminApi";
import {
  getPageSectionTypeLabel,
  normalizePageSections,
} from "@/lib/pageSections";

const EMPTY = {
  title: "",
  slug: "",
  excerpt: "",
  image: "",
  content: "",
  published: true,
  sections: [{ type: "content", name: "Content" }],
};

export default function PageEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [catalog, setCatalog] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch("/api/admin/pages/sections")
      .then((res) => setCatalog(res.data || []))
      .catch(() => setCatalog([]));
  }, []);

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/pages/${id}`)
      .then((res) =>
        setForm({
          ...EMPTY,
          ...res.data,
          sections: normalizePageSections(res.data?.sections),
        })
      )
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const selectedTypes = useMemo(
    () => new Set((form.sections || []).map((s) => s.type)),
    [form.sections]
  );

  const toggleSection = (item) => {
    const type = item.type;
    const current = normalizePageSections(form.sections);
    if (selectedTypes.has(type)) {
      update({ sections: current.filter((s) => s.type !== type) });
      return;
    }
    update({
      sections: [
        ...current,
        {
          type,
          name: item.name || getPageSectionTypeLabel(type),
          sectionId: item._id ? String(item._id) : "",
        },
      ],
    });
  };

  const moveSection = (index, dir) => {
    const next = [...normalizePageSections(form.sections)];
    const j = index + dir;
    if (j < 0 || j >= next.length) return;
    [next[index], next[j]] = [next[j], next[index]];
    update({ sections: next });
  };

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        slug: form.slug || slugify(form.title),
        sections: normalizePageSections(form.sections),
      };
      if (isNew) {
        const res = await adminFetch("/api/admin/pages", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Saved successfully");
        router.replace(`/admin/pages/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/pages/${id}`, {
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

  const publicPath = form.slug ? `/${form.slug}` : null;
  const showContentEditor = selectedTypes.has("content");

  return (
    <AdminShell
      title={isNew ? "New Page" : "Edit Page"}
      subtitle="Hero + ordered sections (content, portfolio, reviews, form…)"
      actions={
        <div className="flex gap-2">
          {publicPath ? <AdminViewLink href={publicPath} /> : null}
          <Link href="/admin/pages" className="admin-btn admin-btn-ghost">
            Back
          </Link>
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            onClick={save}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      }
    >
      {error ? (
        <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p>
      ) : null}

      <div className="admin-card max-w-5xl space-y-4 p-5">
        <div className="grid gap-4 md:grid-cols-2">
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
            <label className="admin-label">Slug (URL)</label>
            <input
              className="admin-input"
              value={form.slug}
              onChange={(e) => update({ slug: slugify(e.target.value) })}
            />
            {publicPath ? (
              <p className="mt-1 text-[11px] text-[var(--admin-muted)]">
                Public URL: {publicPath}
              </p>
            ) : null}
          </div>
        </div>

        <ImageField
          label="Hero image"
          value={form.image || ""}
          folder="pages"
          onChange={(image) => update({ image })}
        />

        <div>
          <label className="admin-label">Excerpt (hero subtitle)</label>
          <textarea
            className="admin-textarea !min-h-[72px]"
            value={form.excerpt || ""}
            onChange={(e) => update({ excerpt: e.target.value })}
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-[var(--admin-text)]">
                Page sections
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--admin-muted)]">
                Select what this page shows. Manage the list under Pages →
                Sections.
              </p>
            </div>
            <Link
              href="/admin/pages/sections"
              className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
            >
              Manage sections
            </Link>
          </div>

          {!catalog.length ? (
            <p className="text-sm text-[var(--admin-muted)]">
              Loading sections…
            </p>
          ) : (
            <div className="space-y-2">
              {catalog.map((item) => {
                const checked = selectedTypes.has(item.type);
                return (
                  <label
                    key={item._id || item.type}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition ${
                      checked
                        ? "border-[var(--admin-primary)]/40 bg-[var(--admin-primary-soft)]"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="admin-toggle"
                      checked={checked}
                      onChange={() => toggleSection(item)}
                    />
                    <span className="flex-1">
                      <span className="block text-sm font-medium text-[var(--admin-text)]">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[var(--admin-muted)]">
                        {getPageSectionTypeLabel(item.type)}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}

          {form.sections?.length ? (
            <div className="mt-4 border-t border-white/5 pt-3">
              <p className="mb-2 text-[11px] font-medium tracking-wide text-[var(--admin-muted)] uppercase">
                Display order
              </p>
              <div className="space-y-1.5">
                {normalizePageSections(form.sections).map((s, index) => (
                  <div
                    key={s.type}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2"
                  >
                    <span className="flex-1 text-sm text-[var(--admin-text)]">
                      {s.name || getPageSectionTypeLabel(s.type)}
                    </span>
                    <button
                      type="button"
                      className="admin-btn admin-btn-ghost !px-2 !py-1"
                      onClick={() => moveSection(index, -1)}
                      disabled={index === 0}
                      aria-label="Move up"
                    >
                      <FiChevronUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn-ghost !px-2 !py-1"
                      onClick={() => moveSection(index, 1)}
                      disabled={
                        index === normalizePageSections(form.sections).length - 1
                      }
                      aria-label="Move down"
                    >
                      <FiChevronDown size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {showContentEditor ? (
          <HtmlEditor
            label="Content"
            value={form.content}
            onChange={(content) => update({ content })}
            minHeight={280}
            uploadFolder="pages"
          />
        ) : (
          <p className="rounded-lg border border-dashed border-white/10 px-4 py-3 text-sm text-[var(--admin-muted)]">
            Enable the <strong>Content</strong> section above to edit page body
            HTML.
          </p>
        )}

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="admin-toggle"
            checked={!!form.published}
            onChange={(e) => update({ published: e.target.checked })}
          />
          Published
        </label>
      </div>
    </AdminShell>
  );
}
