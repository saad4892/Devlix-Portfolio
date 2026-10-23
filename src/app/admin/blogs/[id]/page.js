"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import HtmlEditor from "@/components/admin/HtmlEditor";
import ImageField from "@/components/admin/ImageField";
import { adminFetch, slugify } from "@/components/admin/adminApi";

const EMPTY = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: "",
  date: "",
  published: true,
  order: 0,
};

export default function BlogEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(() => ({
    ...EMPTY,
    date: new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/blogs/${id}`)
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
        const res = await adminFetch("/api/admin/blogs", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Saved successfully");
        router.replace(`/admin/blogs/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/blogs/${id}`, {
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
      title={isNew ? "New Blog" : "Edit Blog"}
      subtitle="Post content and card details"
      actions={
        <div className="flex gap-2">
          <Link href="/admin/blogs" className="admin-btn admin-btn-ghost">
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
            <label className="admin-label">Slug</label>
            <input
              className="admin-input"
              value={form.slug}
              onChange={(e) => update({ slug: slugify(e.target.value) })}
            />
          </div>
          <div>
            <label className="admin-label">Date label</label>
            <input
              className="admin-input"
              value={form.date}
              onChange={(e) => update({ date: e.target.value })}
            />
          </div>
          <div>
            <label className="admin-label">Order</label>
            <input
              className="admin-input"
              type="number"
              value={form.order ?? 0}
              onChange={(e) => update({ order: Number(e.target.value) })}
            />
          </div>
        </div>
        <ImageField
          label="Featured / hero image"
          value={form.image}
          folder="blogs"
          onChange={(image) => update({ image })}
        />
        <div>
          <label className="admin-label">Excerpt</label>
          <textarea
            className="admin-textarea"
            value={form.excerpt}
            onChange={(e) => update({ excerpt: e.target.value })}
          />
        </div>
        <div>
          <p className="mb-2 text-[11px] text-[var(--admin-muted)]">
            Content supports headings, bold/italic, links, bullet &amp; numbered
            lists, block quotes, tables, and inline images (toolbar → Image /
            Table / Quote).
          </p>
          <HtmlEditor
            label="Content"
            value={form.content}
            onChange={(content) => update({ content })}
            minHeight={360}
            uploadFolder="blogs"
          />
        </div>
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
