
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import AddButtonField from "@/components/admin/AddButtonField";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import IconPicker from "@/components/admin/IconPicker";
import ImageField from "@/components/admin/ImageField";
import VideoField from "@/components/admin/VideoField";
import { adminFetch } from "@/components/admin/adminApi";
import { HOME_SECTIONS as SECTION_META } from "@/lib/adminNav";

function Field({ label, children }) {
  return (
    <div>
      <label className="admin-label">{label}</label>
      {children}
    </div>
  );
}

function StringListEditor({ label, values = [], onChange }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="admin-label mb-0">{label}</label>
        <button
          type="button"
          className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs"
          onClick={() => onChange([...values, ""])}
        >
          + Add
        </button>
      </div>
      <div className="space-y-2">
        {values.map((item, index) => (
          <div key={index} className="flex gap-2">
            <input
              className="admin-input"
              value={item}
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
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminHomePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useAdminToast();
  const active = searchParams.get("section") || "hero";
  const [sections, setSections] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const valid = SECTION_META.some((s) => s.key === active);
    if (!valid) {
      router.replace("/admin/home?section=hero");
    }
  }, [active, router]);

  useEffect(() => {
    adminFetch("/api/admin/home")
      .then((res) => setSections(res.data))
      .catch((err) => setError(err.message));
  }, []);

  const data = sections?.[active] || {};

  const setData = (next) => {
    setSections((prev) => ({ ...prev, [active]: next }));
  };

  const update = (patch) => setData({ ...data, ...patch });

  const save = async () => {
    if (saving || !sections) return;
    setSaving(true);
    setError("");
    try {
      await adminFetch("/api/admin/home", {
        method: "PUT",
        body: JSON.stringify({ key: active, data }),
      });
      toast.success("Saved successfully");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  useAdminSaveHotkey(save, Boolean(sections));

  const editor = useMemo(() => {
    if (!sections) return null;

    if (active === "hero") {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Eyebrow">
            <input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} />
          </Field>
          <Field label="Headline">
            <input className="admin-input" value={data.headline || ""} onChange={(e) => update({ headline: e.target.value })} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Description">
              <textarea className="admin-textarea" value={data.description || ""} onChange={(e) => update({ description: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2 space-y-3">
            <AddButtonField
              title="Add Primary Button"
              text={data.primaryCta?.label || ""}
              link={data.primaryCta?.href || ""}
              onTextChange={(label) => update({ primaryCta: { ...data.primaryCta, label } })}
              onLinkChange={(href) => update({ primaryCta: { ...data.primaryCta, href } })}
              onClear={() => update({ primaryCta: { label: "", href: "" } })}
              placeholderLink="/services"
            />
            <AddButtonField
              title="Add Secondary Button"
              text={data.secondaryCta?.label || ""}
              link={data.secondaryCta?.href || ""}
              onTextChange={(label) => update({ secondaryCta: { ...data.secondaryCta, label } })}
              onLinkChange={(href) => update({ secondaryCta: { ...data.secondaryCta, href } })}
              onClear={() => update({ secondaryCta: { label: "", href: "" } })}
              placeholderLink="#contact"
            />
          </div>
          <Field label="Rating">
            <input className="admin-input" value={data.rating || ""} onChange={(e) => update({ rating: e.target.value })} />
          </Field>
          <Field label="Trusted text">
            <input className="admin-input" value={data.trustedText || ""} onChange={(e) => update({ trustedText: e.target.value })} />
          </Field>
          <Field label="Card title">
            <input className="admin-input" value={data.cardTitle || ""} onChange={(e) => update({ cardTitle: e.target.value })} />
          </Field>
          <div className="md:col-span-2">
            <AddButtonField
              title="Add Card Button"
              text={data.cardCta || ""}
              link={data.cardCtaHref || ""}
              onTextChange={(cardCta) => update({ cardCta })}
              onLinkChange={(cardCtaHref) => update({ cardCtaHref })}
              onClear={() => update({ cardCta: "", cardCtaHref: "" })}
              placeholderLink="#contact"
            />
          </div>
          <div className="md:col-span-2">
            <ImageField label="Hero image" value={data.image || ""} folder="home" onChange={(image) => update({ image })} />
          </div>
          <div className="md:col-span-2">
            <StringListEditor label="Checklist" values={data.checklist || []} onChange={(checklist) => update({ checklist })} />
          </div>
        </div>
      );
    }

    if (active === "about") {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Eyebrow"><input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} /></Field>
          <Field label="Title"><input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} /></Field>
          <Field label="Title accent"><input className="admin-input" value={data.titleAccent || ""} onChange={(e) => update({ titleAccent: e.target.value })} /></Field>
          <div className="md:col-span-2">
            <AddButtonField
              title="Add Button"
              text={data.ctaLabel || ""}
              link={data.ctaHref || ""}
              onTextChange={(ctaLabel) => update({ ctaLabel })}
              onLinkChange={(ctaHref) => update({ ctaHref })}
              onClear={() => update({ ctaLabel: "", ctaHref: "" })}
            />
          </div>
          <div className="md:col-span-2"><Field label="Description"><textarea className="admin-textarea" value={data.description || ""} onChange={(e) => update({ description: e.target.value })} /></Field></div>
          <ImageField label="Overlay image" value={data.overlayImage || ""} folder="home" onChange={(overlayImage) => update({ overlayImage })} />
          <div className="md:col-span-2">
            <VideoField
              label="About video"
              value={data.video || ""}
              folder="videos"
              onChange={(video) => update({ video })}
            />
          </div>
          <div className="md:col-span-2 rounded-xl border border-white/8 bg-black/20 p-4 text-xs text-[var(--admin-muted)]">
            Overlay number/label ab <strong className="text-[var(--admin-primary)]">Stats</strong> section
            se aata hai (pehle “Project” wala stat, warna pehla item). Stats update karo — About pe auto show hoga.
          </div>
          <StringListEditor label="Features" values={data.features || []} onChange={(features) => update({ features })} />
        </div>
      );
    }

    if (active === "stats") {
      const items = data.items || [];
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--admin-muted)]">Stats items</p>
            <button
              type="button"
              className="admin-btn admin-btn-ghost !py-1.5 !px-3 text-xs"
              onClick={() =>
                update({
                  items: [...items, { value: 0, suffix: "+", label: "" }],
                })
              }
            >
              + Add Item
            </button>
          </div>
          {items.map((item, index) => (
            <div key={index} className="rounded-xl border border-white/5 p-3">
              <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.4fr_auto]">
                <Field label="Value">
                  <input
                    className="admin-input"
                    type="number"
                    value={item.value ?? 0}
                    onChange={(e) => {
                      const next = [...items];
                      next[index] = { ...item, value: Number(e.target.value) };
                      update({ items: next });
                    }}
                  />
                </Field>
                <Field label="Suffix">
                  <input
                    className="admin-input"
                    value={item.suffix || ""}
                    onChange={(e) => {
                      const next = [...items];
                      next[index] = { ...item, suffix: e.target.value };
                      update({ items: next });
                    }}
                  />
                </Field>
                <Field label="Label">
                  <input
                    className="admin-input"
                    value={item.label || ""}
                    onChange={(e) => {
                      const next = [...items];
                      next[index] = { ...item, label: e.target.value };
                      update({ items: next });
                    }}
                  />
                </Field>
                <button
                  type="button"
                  className="admin-btn admin-btn-danger self-end !px-3"
                  onClick={() =>
                    update({ items: items.filter((_, i) => i !== index) })
                  }
                  aria-label="Remove item"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          {!items.length ? (
            <p className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-[var(--admin-muted)]">
              No stats yet. Click “+ Add Item” to create one.
            </p>
          ) : null}
        </div>
      );
    }

    if (active === "benefits") {
      return (
        <div className="space-y-4">
          <Field label="Eyebrow">
            <input
              className="admin-input"
              value={data.eyebrow || ""}
              onChange={(e) => update({ eyebrow: e.target.value })}
            />
          </Field>
          <Field label="Title">
            <input
              className="admin-input"
              value={data.title || ""}
              onChange={(e) => update({ title: e.target.value })}
            />
          </Field>
          <div className="rounded-xl border border-white/8 bg-black/20 p-4">
            <p className="text-sm font-medium text-[var(--admin-text)]">Cards from Services</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--admin-muted)]">
              Ye items yahan se add nahi hote. Services mein jao, kisi service pe{" "}
              <strong className="text-[var(--admin-primary)]">Home Featured</strong> toggle
              on karo — wo yahan Benefits cards mein show hogi.
            </p>
            <a href="/admin/services" className="admin-btn admin-btn-primary mt-3 inline-flex text-xs">
              Open Services
            </a>
          </div>
        </div>
      );
    }

    if (active === "howItWorks") {
      return (
        <div className="space-y-4">
          <Field label="Eyebrow"><input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} /></Field>
          <Field label="Title"><input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} /></Field>
          {(data.steps || []).map((step, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-white/5 p-3 md:grid-cols-3">
              <Field label="Num"><input className="admin-input" value={step.num || ""} onChange={(e) => {
                const steps = [...data.steps];
                steps[index] = { ...step, num: e.target.value };
                update({ steps });
              }} /></Field>
              <Field label="Title"><input className="admin-input" value={step.title || ""} onChange={(e) => {
                const steps = [...data.steps];
                steps[index] = { ...step, title: e.target.value };
                update({ steps });
              }} /></Field>
              <Field label="Description"><input className="admin-input" value={step.description || ""} onChange={(e) => {
                const steps = [...data.steps];
                steps[index] = { ...step, description: e.target.value };
                update({ steps });
              }} /></Field>
            </div>
          ))}
        </div>
      );
    }

    if (active === "portfolio") {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Eyebrow">
            <input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} />
          </Field>
          <Field label="Title">
            <input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} />
          </Field>
          <div className="md:col-span-2 rounded-xl border border-white/8 bg-black/20 p-4 text-xs text-[var(--admin-muted)]">
            Tabs aur projects ab alag <strong className="text-[var(--admin-primary)]">Portfolio</strong> section
            se manage hote hain. Homepage pe featured projects auto show hote hain.
          </div>
        </div>
      );
    }

    if (active === "stacks") {
      return (
        <div className="space-y-4">
          <Field label="Eyebrow"><input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} /></Field>
          <Field label="Title"><input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} /></Field>
          <div className="flex justify-end">
            <button
              type="button"
              className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs"
              onClick={() =>
                update({
                  items: [...(data.items || []), { name: "", iconKey: "SiReact" }],
                })
              }
            >
              + Stack
            </button>
          </div>
          {(data.items || []).map((item, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-xl border border-white/5 p-3 md:grid-cols-[1fr_1.2fr_auto]"
            >
              <Field label="Name">
                <input
                  className="admin-input"
                  value={item.name || ""}
                  onChange={(e) => {
                    const items = [...data.items];
                    items[index] = { ...item, name: e.target.value };
                    update({ items });
                  }}
                />
              </Field>
              <IconPicker
                label="Icon"
                value={item.iconKey || "SiReact"}
                onChange={(iconKey) => {
                  const items = [...data.items];
                  items[index] = { ...item, iconKey };
                  update({ items });
                }}
              />
              <button
                type="button"
                className="admin-btn admin-btn-danger self-end"
                onClick={() =>
                  update({ items: data.items.filter((_, i) => i !== index) })
                }
              >
                ×
              </button>
            </div>
          ))}
          <p className="text-xs text-[var(--admin-muted)]">
            Icon pe click karo — popup se React Icons (Simple Icons) choose kar sakte ho.
          </p>
        </div>
      );
    }

    if (active === "team") {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Eyebrow">
            <input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} />
          </Field>
          <Field label="Title">
            <input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} />
          </Field>
          <div className="md:col-span-2 rounded-xl border border-white/8 bg-black/20 p-4 text-xs text-[var(--admin-muted)]">
            Team members ab alag <strong className="text-[var(--admin-primary)]">Team</strong> section
            se manage hote hain. Card pe click se LinkedIn-style profile page khulti hai.
          </div>
        </div>
      );
    }

    if (active === "faq") {
      return (
        <div className="space-y-4">
          <Field label="Title"><input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} /></Field>
          <button type="button" className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs" onClick={() => update({ items: [...(data.items || []), { q: "", a: "" }] })}>+ FAQ</button>
          {(data.items || []).map((item, index) => (
            <div key={index} className="space-y-2 rounded-xl border border-white/5 p-3">
              <Field label="Question"><input className="admin-input" value={item.q || ""} onChange={(e) => {
                const items = [...data.items];
                items[index] = { ...item, q: e.target.value };
                update({ items });
              }} /></Field>
              <Field label="Answer"><textarea className="admin-textarea" value={item.a || ""} onChange={(e) => {
                const items = [...data.items];
                items[index] = { ...item, a: e.target.value };
                update({ items });
              }} /></Field>
              <button type="button" className="admin-btn admin-btn-danger" onClick={() => update({ items: data.items.filter((_, i) => i !== index) })}>Remove</button>
            </div>
          ))}
        </div>
      );
    }

    // Generic simple sections
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {"eyebrow" in data ? (
          <Field label="Eyebrow"><input className="admin-input" value={data.eyebrow || ""} onChange={(e) => update({ eyebrow: e.target.value })} /></Field>
        ) : null}
        {"title" in data ? (
          <Field label="Title"><input className="admin-input" value={data.title || ""} onChange={(e) => update({ title: e.target.value })} /></Field>
        ) : null}
        {"subtitle" in data ? (
          <div className="md:col-span-2"><Field label="Subtitle"><textarea className="admin-textarea" value={data.subtitle || ""} onChange={(e) => update({ subtitle: e.target.value })} /></Field></div>
        ) : null}
        {"description" in data ? (
          <div className="md:col-span-2"><Field label="Description"><textarea className="admin-textarea" value={data.description || ""} onChange={(e) => update({ description: e.target.value })} /></Field></div>
        ) : null}
        {"buttonLabel" in data || "buttonHref" in data ? (
          <div className="md:col-span-2">
            <AddButtonField
              title="Add Button"
              text={data.buttonLabel || ""}
              link={data.buttonHref || ""}
              onTextChange={(buttonLabel) => update({ buttonLabel })}
              onLinkChange={(buttonHref) => update({ buttonHref })}
              onClear={() => update({ buttonLabel: "", buttonHref: "" })}
              placeholderLink="/services"
            />
          </div>
        ) : null}
        {"email" in data ? (
          <Field label="Email"><input className="admin-input" value={data.email || ""} onChange={(e) => update({ email: e.target.value })} /></Field>
        ) : null}
        {"phone" in data ? (
          <Field label="Phone"><input className="admin-input" value={data.phone || ""} onChange={(e) => update({ phone: e.target.value })} /></Field>
        ) : null}
        {"address" in data ? (
          <Field label="Address"><input className="admin-input" value={data.address || ""} onChange={(e) => update({ address: e.target.value })} /></Field>
        ) : null}
        {"placeholder" in data ? (
          <Field label="Placeholder"><input className="admin-input" value={data.placeholder || ""} onChange={(e) => update({ placeholder: e.target.value })} /></Field>
        ) : null}
        {Array.isArray(data.items) ? (
          <div className="md:col-span-2 space-y-3">
            <div className="flex justify-between">
              <p className="text-sm text-[var(--admin-muted)]">Items</p>
              <button
                type="button"
                className="admin-btn admin-btn-ghost !py-1 !px-3 text-xs"
                onClick={() =>
                  update({
                    items: [
                      ...data.items,
                      { title: "", description: "", text: "", icon: "" },
                    ],
                  })
                }
              >
                + Add Item
              </button>
            </div>
            {data.items.map((item, index) => (
              <div key={index} className="grid gap-2 rounded-xl border border-white/5 p-3 md:grid-cols-2">
                <Field label="Title">
                  <input
                    className="admin-input"
                    value={item.title || ""}
                    onChange={(e) => {
                      const items = [...data.items];
                      items[index] = { ...item, title: e.target.value };
                      update({ items });
                    }}
                  />
                </Field>
                <Field label="Icon">
                  <input
                    className="admin-input"
                    value={item.icon || ""}
                    onChange={(e) => {
                      const items = [...data.items];
                      items[index] = { ...item, icon: e.target.value };
                      update({ items });
                    }}
                  />
                </Field>
                <div className="md:col-span-2">
                  <Field label="Text">
                    <textarea
                      className="admin-textarea"
                      value={item.description || item.text || ""}
                      onChange={(e) => {
                        const items = [...data.items];
                        items[index] = {
                          ...item,
                          description: e.target.value,
                          text: e.target.value,
                        };
                        update({ items });
                      }}
                    />
                  </Field>
                </div>
                <button
                  type="button"
                  className="admin-btn admin-btn-danger w-fit"
                  onClick={() =>
                    update({
                      items: data.items.filter((_, i) => i !== index),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            {!data.items.length ? (
              <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-sm text-[var(--admin-muted)]">
                No items yet. Click “+ Add Item”.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }, [active, data, sections]);

  const sectionLabel = SECTION_META.find((s) => s.key === active)?.label || "Section";

  return (
    <AdminShell
      title={sectionLabel}
      subtitle="Home page section — edit and save"
      actions={
        <button type="button" className="admin-btn admin-btn-primary" onClick={save} disabled={saving || !sections}>
          {saving ? "Saving..." : "Save Section"}
        </button>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="admin-card p-5 sm:p-6">
        {!sections ? (
          <p className="text-sm text-[var(--admin-muted)]">Loading...</p>
        ) : (
          editor
        )}
      </div>
    </AdminShell>
  );
}

export default function AdminHomePage() {
  return (
    <Suspense
      fallback={
        <div className="admin-shell flex min-h-screen items-center justify-center text-sm text-[var(--admin-muted)]">
          Loading...
        </div>
      }
    >
      <AdminHomePageInner />
    </Suspense>
  );
}
