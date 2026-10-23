"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";
import { PAGE_SECTION_TYPES } from "@/lib/pageSections";

const EMPTY = { name: "", type: "content", order: 0 };

export default function PageSectionEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/pages/sections/${id}`)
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
        type: form.type,
        order: Number(form.order) || 0,
      };
      if (!payload.name) throw new Error("Name is required");

      if (isNew) {
        const res = await adminFetch("/api/admin/pages/sections", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Section created");
        router.replace(`/admin/pages/sections/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/pages/sections/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Section saved");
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
      title={isNew ? "Add Section" : "Edit Section"}
      subtitle="Name + what this block renders on a page"
      actions={
        <div className="flex gap-2">
          <Link href="/admin/pages/sections" className="admin-btn admin-btn-ghost">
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

      <div className="admin-card grid max-w-xl gap-4 p-5">
        <div>
          <label className="admin-label">Name</label>
          <input
            className="admin-input"
            value={form.name || ""}
            placeholder="e.g. Client reviews"
            onChange={(e) => update({ name: e.target.value })}
          />
        </div>
        <div>
          <label className="admin-label">Shows on page</label>
          <select
            className="admin-input"
            value={form.type || "content"}
            onChange={(e) => update({ type: e.target.value })}
          >
            {PAGE_SECTION_TYPES.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[11px] text-[var(--admin-muted)]">
            {PAGE_SECTION_TYPES.find((t) => t.key === form.type)?.hint || ""}
          </p>
        </div>
        <div>
          <label className="admin-label">Order</label>
          <input
            className="admin-input"
            type="number"
            value={form.order ?? 0}
            onChange={(e) => update({ order: e.target.value })}
          />
        </div>
      </div>
    </AdminShell>
  );
}
