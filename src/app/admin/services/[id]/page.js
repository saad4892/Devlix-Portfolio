"use client";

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
  description: "",
  icon: "frontend",
  heroImage: "",
  introImage: "",
  whyImage: "",
  intro: "",
  whyTitle: "",
  whyPoints: [],
  capabilities: [],
  process: [],
  faqs: [],
  order: 0,
  published: true,
  homeFeatured: false,
  homeHighlight: false,
};

export default function ServiceEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/services/${id}`)
      .then((res) => setForm({ ...EMPTY, ...res.data }))
      .catch((err) => setError(err.message));
  }, [id, isNew]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        slug: form.slug || slugify(form.title),
      };
      if (isNew) {
        const res = await adminFetch("/api/admin/services", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        router.replace(`/admin/services/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/services/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      }
      toast.success("Saved successfully");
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
      title={isNew ? "New Service" : "Edit Service"}
      subtitle="Images, timeline steps, capabilities & FAQs"
      actions={
        <button type="button" className="admin-btn admin-btn-primary" onClick={save} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="space-y-5">
        <div className="admin-card grid gap-4 p-5 md:grid-cols-2">
          <div>
            <label className="admin-label">Title</label>
            <input className="admin-input" value={form.title} onChange={(e) => update({ title: e.target.value, slug: isNew ? slugify(e.target.value) : form.slug })} />
          </div>
          <div>
            <label className="admin-label">Slug</label>
            <input className="admin-input" value={form.slug} onChange={(e) => update({ slug: slugify(e.target.value) })} />
          </div>
          <div className="md:col-span-2">
            <label className="admin-label">Short description</label>
            <textarea className="admin-textarea" value={form.description} onChange={(e) => update({ description: e.target.value })} />
          </div>
          <div>
            <label className="admin-label">Icon key</label>
            <input className="admin-input" value={form.icon} onChange={(e) => update({ icon: e.target.value })} />
          </div>
          <div>
            <label className="admin-label">Order</label>
            <input className="admin-input" type="number" value={form.order} onChange={(e) => update({ order: Number(e.target.value) })} />
          </div>
          <label className="flex items-center gap-2 text-sm text-[var(--admin-text)]">
            <input type="checkbox" checked={!!form.published} onChange={(e) => update({ published: e.target.checked })} />
            Published
          </label>
          <div className="md:col-span-2 rounded-xl border border-white/8 bg-black/20 p-4">
            <p className="admin-label mb-3">Home page</p>
            <label className="flex items-center justify-between gap-3 text-sm text-[var(--admin-text)]">
              <span>
                <span className="font-medium">Home Featured</span>
                <span className="mt-0.5 block text-xs text-[var(--admin-muted)]">
                  Show this service in Home → Benefits cards
                </span>
              </span>
              <input
                type="checkbox"
                className="admin-toggle"
                checked={!!form.homeFeatured}
                onChange={(e) =>
                  update({
                    homeFeatured: e.target.checked,
                    homeHighlight: e.target.checked ? form.homeHighlight : false,
                  })
                }
              />
            </label>
            {form.homeFeatured ? (
              <label className="mt-3 flex items-center justify-between gap-3 border-t border-white/5 pt-3 text-sm text-[var(--admin-text)]">
                <span>
                  <span className="font-medium">Highlight card</span>
                  <span className="mt-0.5 block text-xs text-[var(--admin-muted)]">
                    Make this the featured/styled middle card
                  </span>
                </span>
                <input
                  type="checkbox"
                  className="admin-toggle"
                  checked={!!form.homeHighlight}
                  onChange={(e) => update({ homeHighlight: e.target.checked })}
                />
              </label>
            ) : null}
          </div>
        </div>

        <div className="admin-card grid gap-4 p-5 md:grid-cols-3">
          <ImageField label="Hero / left image" value={form.heroImage} folder="services" onChange={(heroImage) => update({ heroImage })} />
          <ImageField label="Intro image" value={form.introImage} folder="services" onChange={(introImage) => update({ introImage })} />
          <ImageField label="Why / right image" value={form.whyImage} folder="services" onChange={(whyImage) => update({ whyImage })} />
        </div>

        <div className="admin-card grid gap-4 p-5">
          <HtmlEditor
            label="Intro text"
            value={form.intro}
            onChange={(intro) => update({ intro })}
            minHeight={140}
          />
          <div>
            <label className="admin-label">Why title</label>
            <input className="admin-input" value={form.whyTitle} onChange={(e) => update({ whyTitle: e.target.value })} />
          </div>
          <ListEditor
            label="Why points"
            values={form.whyPoints}
            onChange={(whyPoints) => update({ whyPoints })}
            render={(value, setValue) => (
              <input className="admin-input" value={value} onChange={(e) => setValue(e.target.value)} />
            )}
            create={() => ""}
          />
        </div>

        <div className="admin-card p-5">
          <ListEditor
            label="Capabilities"
            values={form.capabilities}
            onChange={(capabilities) => update({ capabilities })}
            create={() => ({ title: "", icon: "frontend" })}
            render={(value, setValue) => (
              <div className="grid gap-2 md:grid-cols-2">
                <input className="admin-input" placeholder="Title" value={value.title || ""} onChange={(e) => setValue({ ...value, title: e.target.value })} />
                <input className="admin-input" placeholder="Icon" value={value.icon || ""} onChange={(e) => setValue({ ...value, icon: e.target.value })} />
              </div>
            )}
          />
        </div>

        <div className="admin-card p-5">
          <ListEditor
            label="Timeline / process steps"
            values={form.process}
            onChange={(process) => update({ process })}
            create={() => ({ title: "", text: "", image: "" })}
            render={(value, setValue) => (
              <div className="space-y-2">
                <input className="admin-input" placeholder="Step title" value={value.title || ""} onChange={(e) => setValue({ ...value, title: e.target.value })} />
                <textarea className="admin-textarea" placeholder="Step text" value={value.text || ""} onChange={(e) => setValue({ ...value, text: e.target.value })} />
                <ImageField label="Step image" value={value.image || ""} folder="services" onChange={(image) => setValue({ ...value, image })} />
              </div>
            )}
          />
        </div>

        <div className="admin-card p-5">
          <ListEditor
            label="FAQs"
            values={form.faqs}
            onChange={(faqs) => update({ faqs })}
            create={() => ({ q: "", a: "" })}
            render={(value, setValue) => (
              <div className="space-y-2">
                <input className="admin-input" placeholder="Question" value={value.q || ""} onChange={(e) => setValue({ ...value, q: e.target.value })} />
                <textarea className="admin-textarea" placeholder="Answer" value={value.a || ""} onChange={(e) => setValue({ ...value, a: e.target.value })} />
              </div>
            )}
          />
        </div>
      </div>
    </AdminShell>
  );
}

function ListEditor({ label, values = [], onChange, create, render }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="admin-label mb-0">{label}</label>
        <button type="button" className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs" onClick={() => onChange([...(values || []), create()])}>
          + Add
        </button>
      </div>
      <div className="space-y-3">
        {(values || []).map((value, index) => (
          <div key={index} className="rounded-xl border border-white/5 p-3">
            {render(value, (next) => {
              const copy = [...values];
              copy[index] = next;
              onChange(copy);
            })}
            <button type="button" className="admin-btn admin-btn-danger mt-2" onClick={() => onChange(values.filter((_, i) => i !== index))}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
