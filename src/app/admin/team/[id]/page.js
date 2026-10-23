"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import ImageField from "@/components/admin/ImageField";
import { adminFetch, slugify } from "@/components/admin/adminApi";

const EMPTY_EXP = {
  title: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  description: "",
};

const EMPTY_EDU = {
  school: "",
  degree: "",
  field: "",
  startDate: "",
  endDate: "",
};

const EMPTY = {
  name: "",
  slug: "",
  role: "",
  headline: "",
  location: "",
  about: "",
  image: "",
  coverImage: "",
  skills: [],
  experience: [],
  education: [],
  socials: { linkedin: "", twitter: "", github: "", website: "" },
  order: 0,
  published: true,
  featuredOnHome: true,
};

export default function TeamEditorPage() {
  const { id } = useParams();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useAdminToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    adminFetch(`/api/admin/team/${id}`)
      .then((res) =>
        setForm({
          ...EMPTY,
          ...res.data,
          socials: { ...EMPTY.socials, ...(res.data.socials || {}) },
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
        slug: form.slug || slugify(form.name),
        skills: (form.skills || []).filter(Boolean),
      };
      if (isNew) {
        const res = await adminFetch("/api/admin/team", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Saved successfully");
        router.replace(`/admin/team/${res.data._id}`);
      } else {
        await adminFetch(`/api/admin/team/${id}`, {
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
      title={isNew ? "New Team Member" : "Edit Team Member"}
      subtitle="Profile, about, experience, skills & social links"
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

      <div className="space-y-5">
        <div className="admin-card grid gap-4 p-5 md:grid-cols-2">
          <div>
            <label className="admin-label">Name</label>
            <input
              className="admin-input"
              value={form.name}
              onChange={(e) =>
                update({
                  name: e.target.value,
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
            <label className="admin-label">Role</label>
            <input
              className="admin-input"
              value={form.role}
              onChange={(e) => update({ role: e.target.value })}
              placeholder="Frontend Engineer"
            />
          </div>
          <div>
            <label className="admin-label">Location</label>
            <input
              className="admin-input"
              value={form.location}
              onChange={(e) => update({ location: e.target.value })}
              placeholder="Lahore, Pakistan"
            />
          </div>
          <div className="md:col-span-2">
            <label className="admin-label">Headline</label>
            <input
              className="admin-input"
              value={form.headline}
              onChange={(e) => update({ headline: e.target.value })}
              placeholder="Frontend Engineer at Devlix · React & Next.js"
            />
          </div>
          <div className="md:col-span-2">
            <label className="admin-label">About</label>
            <textarea
              className="admin-textarea min-h-[120px]"
              value={form.about}
              onChange={(e) => update({ about: e.target.value })}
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

        <div className="admin-card grid gap-4 p-5 md:grid-cols-2">
          <ImageField
            label="Profile photo"
            value={form.image || ""}
            folder="team"
            onChange={(image) => update({ image })}
          />
          <ImageField
            label="Cover image"
            value={form.coverImage || ""}
            folder="team"
            onChange={(coverImage) => update({ coverImage })}
          />
        </div>

        <div className="admin-card grid gap-4 p-5 md:grid-cols-2">
          <p className="md:col-span-2 text-xs font-medium tracking-[0.14em] text-[var(--admin-muted)] uppercase">
            Social links
          </p>
          {["linkedin", "twitter", "github", "website"].map((key) => (
            <div key={key}>
              <label className="admin-label">{key}</label>
              <input
                className="admin-input"
                value={form.socials?.[key] || ""}
                onChange={(e) =>
                  update({
                    socials: { ...form.socials, [key]: e.target.value },
                  })
                }
                placeholder="https://"
              />
            </div>
          ))}
        </div>

        <div className="admin-card space-y-3 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--admin-muted)] uppercase">
              Skills
            </p>
          </div>
          <input
            className="admin-input"
            value={(form.skills || []).join(", ")}
            onChange={(e) =>
              update({
                skills: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            placeholder="React, Next.js, TypeScript"
          />
        </div>

        <div className="admin-card space-y-3 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--admin-muted)] uppercase">
              Experience
            </p>
            <button
              type="button"
              className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs"
              onClick={() =>
                update({ experience: [...(form.experience || []), { ...EMPTY_EXP }] })
              }
            >
              + Experience
            </button>
          </div>
          {(form.experience || []).map((exp, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-xl border border-white/5 p-3 md:grid-cols-2"
            >
              {["title", "company", "location", "startDate", "endDate"].map((field) => (
                <div key={field}>
                  <label className="admin-label">{field}</label>
                  <input
                    className="admin-input"
                    value={exp[field] || ""}
                    onChange={(e) => {
                      const experience = [...form.experience];
                      experience[index] = { ...exp, [field]: e.target.value };
                      update({ experience });
                    }}
                  />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="admin-label">description</label>
                <textarea
                  className="admin-textarea"
                  value={exp.description || ""}
                  onChange={(e) => {
                    const experience = [...form.experience];
                    experience[index] = { ...exp, description: e.target.value };
                    update({ experience });
                  }}
                />
              </div>
              <button
                type="button"
                className="admin-btn admin-btn-danger w-fit"
                onClick={() =>
                  update({
                    experience: form.experience.filter((_, i) => i !== index),
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="admin-card space-y-3 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--admin-muted)] uppercase">
              Education
            </p>
            <button
              type="button"
              className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs"
              onClick={() =>
                update({ education: [...(form.education || []), { ...EMPTY_EDU }] })
              }
            >
              + Education
            </button>
          </div>
          {(form.education || []).map((edu, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-xl border border-white/5 p-3 md:grid-cols-2"
            >
              {["school", "degree", "field", "startDate", "endDate"].map((field) => (
                <div key={field}>
                  <label className="admin-label">{field}</label>
                  <input
                    className="admin-input"
                    value={edu[field] || ""}
                    onChange={(e) => {
                      const education = [...form.education];
                      education[index] = { ...edu, [field]: e.target.value };
                      update({ education });
                    }}
                  />
                </div>
              ))}
              <button
                type="button"
                className="admin-btn admin-btn-danger w-fit"
                onClick={() =>
                  update({
                    education: form.education.filter((_, i) => i !== index),
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="admin-card flex flex-wrap gap-6 p-5">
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
      </div>
    </AdminShell>
  );
}
