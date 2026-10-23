"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import AdminViewLink from "@/components/admin/AdminViewLink";
import HtmlEditor from "@/components/admin/HtmlEditor";
import ImageField from "@/components/admin/ImageField";
import { adminFetch, slugify } from "@/components/admin/adminApi";

const EMPTY = {
  title: "",
  slug: "",
  excerpt: "",
  image: "",
  content: "",
  published: true,
};

export default function PageEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/pages/${id}`)
      .then((res) => setForm({ ...EMPTY, ...res.data }))
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, slug: form.slug || slugify(form.title) };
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

  return (
    <AdminShell
      title={isNew ? "New Page" : "Edit Page"}
      subtitle="CMS page — same layout as blogs (no related posts)"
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
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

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
        <HtmlEditor
          label="Content"
          value={form.content}
          onChange={(content) => update({ content })}
          minHeight={280}
          uploadFolder="pages"
        />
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
