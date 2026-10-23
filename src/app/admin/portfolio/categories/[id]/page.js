"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

const EMPTY = { name: "", order: 0 };

export default function PortfolioCategoryEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/portfolio/categories/${id}`)
      .then((res) => setForm({ ...EMPTY, ...res.data }))
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = {
        name: String(form.name || "").trim(),
        order: Number(form.order) || 0,
      };
      if (!payload.name) throw new Error("Name is required");

      if (isNew) {
        const res = await adminFetch("/api/admin/portfolio/categories", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Category created");
        router.replace(`/admin/portfolio/categories/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/portfolio/categories/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Category saved");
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
      title={isNew ? "Add Category" : "Edit Category"}
      subtitle="Portfolio filter tab name and display order"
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

      <div className="admin-card grid max-w-xl gap-4 p-5">
        <div>
          <label className="admin-label">Name</label>
          <input
            className="admin-input"
            value={form.name}
            onChange={(e) => update({ name: e.target.value })}
            placeholder="e.g. Web Design"
          />
        </div>
        <div>
          <label className="admin-label">Order</label>
          <input
            className="admin-input"
            type="number"
            value={form.order}
            onChange={(e) => update({ order: Number(e.target.value) })}
          />
        </div>
        <p className="text-xs text-[var(--admin-muted)]">
          Renaming a category also updates projects that use the old name.
        </p>
      </div>
    </AdminShell>
  );
}
