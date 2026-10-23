"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

const EMPTY = {
  name: "",
  description: "",
  monthly: 0,
  weekly: 0,
  features: [""],
  featured: false,
  ctaLabel: "Get Started",
  ctaHref: "#contact",
  order: 0,
  published: true,
};

export default function PackageEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/packages/${id}`)
      .then((res) =>
        setForm({
          ...EMPTY,
          ...res.data,
          features: res.data?.features?.length ? res.data.features : [""],
        })
      )
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        features: (form.features || []).filter(Boolean),
        monthly: Number(form.monthly),
        weekly: Number(form.weekly),
      };
      if (isNew) {
        const res = await adminFetch("/api/admin/packages", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Saved successfully");
        router.replace(`/admin/packages/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/packages/${id}`, {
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
      title={isNew ? "New Package" : "Edit Package"}
      subtitle="Pricing plan details"
      actions={
        <div className="flex gap-2">
          <Link href="/admin/packages" className="admin-btn admin-btn-ghost">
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
          <label className="admin-label">Name</label>
          <input
            className="admin-input"
            value={form.name}
            onChange={(e) => update({ name: e.target.value })}
          />
        </div>
        <div>
          <label className="admin-label">Description</label>
          <input
            className="admin-input"
            value={form.description}
            onChange={(e) => update({ description: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="admin-label">Monthly $</label>
            <input
              className="admin-input"
              type="number"
              value={form.monthly}
              onChange={(e) => update({ monthly: e.target.value })}
            />
          </div>
          <div>
            <label className="admin-label">Weekly $</label>
            <input
              className="admin-input"
              type="number"
              value={form.weekly}
              onChange={(e) => update({ weekly: e.target.value })}
            />
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="admin-label mb-0">Features</label>
            <button
              type="button"
              className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs"
              onClick={() => update({ features: [...(form.features || []), ""] })}
            >
              + Add
            </button>
          </div>
          {(form.features || []).map((feature, index) => (
            <div key={index} className="mb-2 flex gap-2">
              <input
                className="admin-input"
                value={feature}
                onChange={(e) => {
                  const features = [...form.features];
                  features[index] = e.target.value;
                  update({ features });
                }}
              />
              <button
                type="button"
                className="admin-btn admin-btn-danger !px-3"
                onClick={() =>
                  update({
                    features: form.features.filter((_, i) => i !== index),
                  })
                }
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div>
          <label className="admin-label">Button text</label>
          <input
            className="admin-input"
            value={form.ctaLabel || ""}
            onChange={(e) => update({ ctaLabel: e.target.value })}
          />
        </div>
        <div>
          <label className="admin-label">Button link</label>
          <input
            className="admin-input"
            value={form.ctaHref || ""}
            onChange={(e) => update({ ctaHref: e.target.value })}
            placeholder="#contact"
          />
        </div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="admin-toggle"
              checked={!!form.featured}
              onChange={(e) => update({ featured: e.target.checked })}
            />
            Featured / Best selling
          </label>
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
      </div>
    </AdminShell>
  );
}
