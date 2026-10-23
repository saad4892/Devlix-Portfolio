"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import ImageField from "@/components/admin/ImageField";
import { adminFetch } from "@/components/admin/adminApi";

const EMPTY = {
  quote: "",
  name: "",
  role: "",
  image: "",
  order: 0,
  published: true,
};

export default function ReviewEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/reviews/${id}`)
      .then((res) => setForm({ ...EMPTY, ...res.data }))
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      if (isNew) {
        const res = await adminFetch("/api/admin/reviews", {
          method: "POST",
          body: JSON.stringify(form),
        });
        toast.success("Saved successfully");
        router.replace(`/admin/reviews/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/reviews/${id}`, {
          method: "PUT",
          body: JSON.stringify(form),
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
      title={isNew ? "New Review" : "Edit Review"}
      subtitle="Testimonial details"
      actions={
        <div className="flex gap-2">
          <Link href="/admin/reviews" className="admin-btn admin-btn-ghost">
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

      <div className="admin-card max-w-2xl space-y-4 p-5">
        <div>
          <label className="admin-label">Quote</label>
          <textarea
            className="admin-textarea"
            value={form.quote}
            onChange={(e) => update({ quote: e.target.value })}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label">Name</label>
            <input
              className="admin-input"
              value={form.name}
              onChange={(e) => update({ name: e.target.value })}
            />
          </div>
          <div>
            <label className="admin-label">Role</label>
            <input
              className="admin-input"
              value={form.role}
              onChange={(e) => update({ role: e.target.value })}
            />
          </div>
        </div>
        <ImageField
          label="Photo"
          value={form.image}
          folder="reviews"
          onChange={(image) => update({ image })}
        />
        <div>
          <label className="admin-label">Order</label>
          <input
            className="admin-input max-w-[140px]"
            type="number"
            value={form.order ?? 0}
            onChange={(e) => update({ order: Number(e.target.value) })}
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
