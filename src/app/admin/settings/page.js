"use client";

import { useCallback, useEffect, useState } from "react";
import { FiChevronDown, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { useAdminSaveHotkey } from "@/components/admin/AdminSaveContext";
import { useAdminToast } from "@/components/admin/AdminToast";
import ImageField from "@/components/admin/ImageField";
import { adminFetch } from "@/components/admin/adminApi";
import {
  getSocialIcon,
  normalizeSocialLinks,
  SOCIAL_ICON_OPTIONS,
} from "@/lib/socialIcons";

const DEFAULT_NAV = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Team", href: "/team" },
  { label: "Packages", href: "/#packages" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

const DEFAULT_FOOTER_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Team", href: "/team" },
  { label: "Packages", href: "/#packages" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

const DEFAULT_HEADER_CTA = {
  label: "Get Consultation",
  href: "/#contact",
};

function Accordion({ title, hint, open, onToggle, children }) {
  return (
    <div className="admin-card overflow-hidden">
      <button
        type="button"
        className="admin-accordion-head"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>
          <span className="admin-accordion-title">{title}</span>
          {hint ? <span className="admin-accordion-hint">{hint}</span> : null}
        </span>
        <FiChevronDown
          size={16}
          className={`admin-chevron ${open ? "is-open" : ""}`}
        />
      </button>
      {open ? (
        <div className="space-y-4 border-t border-white/5 p-4">{children}</div>
      ) : null}
    </div>
  );
}

function LinkListEditor({
  links,
  onChange,
  onReset,
  emptyHint = "No links yet.",
}) {
  const setItem = (index, patch) => {
    const next = [...links];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button
          type="button"
          className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
          onClick={() => onChange([...links, { label: "", href: "/" }])}
        >
          <FiPlus size={12} /> Add link
        </button>
      </div>

      {!links.length ? (
        <p className="text-sm text-[var(--admin-muted)]">{emptyHint}</p>
      ) : null}

      <div className="space-y-2">
        {links.map((link, index) => (
          <div
            key={index}
            className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-3 md:grid-cols-[1fr_1.4fr_auto]"
          >
            <div>
              <label className="admin-label">Label</label>
              <input
                className="admin-input"
                value={link.label || ""}
                placeholder="Services"
                onChange={(e) => setItem(index, { label: e.target.value })}
              />
            </div>
            <div>
              <label className="admin-label">URL / path</label>
              <input
                className="admin-input"
                value={link.href || ""}
                placeholder="/services"
                onChange={(e) => setItem(index, { href: e.target.value })}
              />
            </div>
            <div className="flex items-end">
              <button
                type="button"
                className="admin-btn admin-btn-danger !px-3"
                onClick={() => onChange(links.filter((_, i) => i !== index))}
                aria-label="Remove link"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {onReset ? (
        <button
          type="button"
          className="admin-btn admin-btn-ghost text-xs"
          onClick={onReset}
        >
          Reset to defaults
        </button>
      ) : null}
    </div>
  );
}

function cleanLinks(list) {
  return (list || [])
    .map((l) => ({
      label: String(l.label || "").trim(),
      href: String(l.href || "").trim(),
    }))
    .filter((l) => l.label && l.href);
}

function SocialLinksEditor({ links, onChange }) {
  const setItem = (index, patch) => {
    const next = [...links];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-[var(--admin-text)]">
            Social icons
          </p>
          <p className="text-[11px] text-[var(--admin-muted)]">
            React Icons — add as many as you want for the footer.
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
          onClick={() =>
            onChange([
              ...links,
              { label: "", href: "https://", icon: "FaLinkedinIn" },
            ])
          }
        >
          <FiPlus size={12} /> Add icon
        </button>
      </div>

      {!links.length ? (
        <p className="text-sm text-[var(--admin-muted)]">No social links yet.</p>
      ) : null}

      <div className="space-y-2">
        {links.map((item, index) => {
          const Icon = getSocialIcon(item.icon);
          return (
            <div
              key={index}
              className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-3 md:grid-cols-[auto_1fr_1.2fr_1.4fr_auto]"
            >
              <div className="flex items-end pb-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[var(--admin-primary)]">
                  <Icon size={18} />
                </span>
              </div>
              <div>
                <label className="admin-label">Icon</label>
                <select
                  className="admin-input"
                  value={item.icon || "FiGlobe"}
                  onChange={(e) => setItem(index, { icon: e.target.value })}
                >
                  {SOCIAL_ICON_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="admin-label">Label</label>
                <input
                  className="admin-input"
                  value={item.label || ""}
                  placeholder="LinkedIn"
                  onChange={(e) => setItem(index, { label: e.target.value })}
                />
              </div>
              <div>
                <label className="admin-label">URL</label>
                <input
                  className="admin-input"
                  value={item.href || ""}
                  placeholder="https://…"
                  onChange={(e) => setItem(index, { href: e.target.value })}
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  className="admin-btn admin-btn-danger !px-3"
                  onClick={() => onChange(links.filter((_, i) => i !== index))}
                  aria-label="Remove"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminSettingsPage() {
  const toast = useAdminToast();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState({
    general: true,
    header: true,
    footer: true,
  });

  useEffect(() => {
    adminFetch("/api/admin/settings")
      .then((res) => {
        const data = res.data || {};
        const nav =
          Array.isArray(data.navLinks) && data.navLinks.length
            ? data.navLinks
            : DEFAULT_NAV;
        setForm({
          ...data,
          navLinks: nav,
          headerCta: {
            label: data.headerCta?.label || DEFAULT_HEADER_CTA.label,
            href: data.headerCta?.href || DEFAULT_HEADER_CTA.href,
          },
          footerLinks:
            Array.isArray(data.footerLinks) && data.footerLinks.length
              ? data.footerLinks
              : nav.filter((l) => l.href !== "/#home"),
          socialLinks: normalizeSocialLinks(data),
          socials: data.socials || {},
          footerLogoUrl:
            data.footerLogoUrl || "/images/devlix-logo-white.png",
        });
      })
      .catch((err) => setError(err.message));
  }, []);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));
  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const save = useCallback(async () => {
    if (!form || saving) return;
    setSaving(true);
    setError("");
    try {
      const payload = {
        logoUrl: form.logoUrl,
        email: form.email,
        phone: form.phone,
        address: form.address,
        hours: form.hours,
        footerText: form.footerText,
        copyrightText: form.copyrightText,
        footerLogoUrl: form.footerLogoUrl,
        socials: form.socials,
        navLinks: cleanLinks(form.navLinks),
        headerCta: {
          label:
            String(form.headerCta?.label || "").trim() ||
            DEFAULT_HEADER_CTA.label,
          href:
            String(form.headerCta?.href || "").trim() ||
            DEFAULT_HEADER_CTA.href,
        },
        footerLinks: cleanLinks(form.footerLinks),
        socialLinks: (form.socialLinks || [])
          .map((s) => ({
            label: String(s.label || "").trim(),
            href: String(s.href || "").trim(),
            icon: String(s.icon || "FiGlobe").trim() || "FiGlobe",
          }))
          .filter((s) => s.href),
      };
      const res = await adminFetch("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      const data = res.data || {};
      setForm((prev) => ({
        ...prev,
        ...data,
        navLinks:
          Array.isArray(data.navLinks) && data.navLinks.length
            ? data.navLinks
            : prev.navLinks,
        headerCta: {
          label: data.headerCta?.label || DEFAULT_HEADER_CTA.label,
          href: data.headerCta?.href || DEFAULT_HEADER_CTA.href,
        },
        footerLinks:
          Array.isArray(data.footerLinks) && data.footerLinks.length
            ? data.footerLinks
            : prev.footerLinks,
        socialLinks: normalizeSocialLinks(data),
      }));
      toast.success("Saved successfully");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }, [form, saving, toast]);

  useAdminSaveHotkey(save, Boolean(form));

  return (
    <AdminShell
      title="Settings"
      subtitle="Brand, header navigation & footer"
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={save}
          disabled={saving || !form}
        >
          {saving ? "Saving..." : "Save"}
        </button>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      {!form ? (
        <p className="text-sm text-[var(--admin-muted)]">Loading...</p>
      ) : (
        <div className="space-y-3">
          <Accordion
            title="General"
            hint="Logo, contact & hours"
            open={open.general}
            onToggle={() => toggle("general")}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <ImageField
                  label="Header logo"
                  value={form.logoUrl || ""}
                  folder="site"
                  onChange={(logoUrl) => update({ logoUrl })}
                />
              </div>
              <div>
                <label className="admin-label">Email</label>
                <input
                  className="admin-input"
                  value={form.email || ""}
                  onChange={(e) => update({ email: e.target.value })}
                />
              </div>
              <div>
                <label className="admin-label">Phone</label>
                <input
                  className="admin-input"
                  value={form.phone || ""}
                  onChange={(e) => update({ phone: e.target.value })}
                />
              </div>
              <div>
                <label className="admin-label">Address</label>
                <input
                  className="admin-input"
                  value={form.address || ""}
                  onChange={(e) => update({ address: e.target.value })}
                />
              </div>
              <div>
                <label className="admin-label">Hours</label>
                <input
                  className="admin-input"
                  value={form.hours || ""}
                  onChange={(e) => update({ hours: e.target.value })}
                />
              </div>
            </div>
          </Accordion>

          <Accordion
            title="Header navigation"
            hint="Top menu links & Consult button"
            open={open.header}
            onToggle={() => toggle("header")}
          >
            <p className="text-[11px] text-[var(--admin-muted)]">
              Paths like <code className="text-[var(--admin-text)]">/blogs</code>{" "}
              or <code className="text-[var(--admin-text)]">/#contact</code>.
              Section links (<code className="text-[var(--admin-text)]">#…</code>
              ) scroll on the same page — no full page loader.
            </p>
            <LinkListEditor
              links={form.navLinks || []}
              onChange={(navLinks) => update({ navLinks })}
              onReset={() =>
                update({ navLinks: DEFAULT_NAV.map((l) => ({ ...l })) })
              }
            />

            <div className="border-t border-white/5 pt-4">
              <p className="mb-1 text-sm font-medium text-[var(--admin-text)]">
                Header button (Consult)
              </p>
              <p className="mb-3 text-[11px] text-[var(--admin-muted)]">
                Label + link for the primary header CTA. Use{" "}
                <code className="text-[var(--admin-text)]">/#contact</code> to
                scroll, or any route like{" "}
                <code className="text-[var(--admin-text)]">/services</code>.
              </p>
              <div className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-3 md:grid-cols-2">
                <div>
                  <label className="admin-label">Button label</label>
                  <input
                    className="admin-input"
                    value={form.headerCta?.label || ""}
                    placeholder="Get Consultation"
                    onChange={(e) => {
                      const label = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        headerCta: {
                          ...(prev.headerCta || DEFAULT_HEADER_CTA),
                          label,
                        },
                      }));
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Button link</label>
                  <input
                    className="admin-input"
                    value={form.headerCta?.href || ""}
                    placeholder="/#contact"
                    onChange={(e) => {
                      const href = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        headerCta: {
                          ...(prev.headerCta || DEFAULT_HEADER_CTA),
                          href,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
            </div>
          </Accordion>

          <Accordion
            title="Footer"
            hint="Logo, copy, socials & quick links"
            open={open.footer}
            onToggle={() => toggle("footer")}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <ImageField
                  label="Footer logo"
                  value={form.footerLogoUrl || ""}
                  folder="site"
                  onChange={(footerLogoUrl) => update({ footerLogoUrl })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="admin-label">Footer about text</label>
                <textarea
                  className="admin-textarea"
                  value={form.footerText || ""}
                  onChange={(e) => update({ footerText: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="admin-label">Copyright line</label>
                <input
                  className="admin-input"
                  value={form.copyrightText || ""}
                  onChange={(e) => update({ copyrightText: e.target.value })}
                  placeholder="Built with care for modern brands."
                />
              </div>
              <div className="md:col-span-2 border-t border-white/5 pt-4">
                <SocialLinksEditor
                  links={form.socialLinks || []}
                  onChange={(socialLinks) => update({ socialLinks })}
                />
              </div>
            </div>

            <div className="border-t border-white/5 pt-4">
              <p className="mb-1 text-sm font-medium text-[var(--admin-text)]">
                Footer quick links
              </p>
              <p className="mb-3 text-[11px] text-[var(--admin-muted)]">
                Separate from header — only shown in the footer column.
              </p>
              <LinkListEditor
                links={form.footerLinks || []}
                onChange={(footerLinks) => update({ footerLinks })}
                onReset={() =>
                  update({
                    footerLinks: DEFAULT_FOOTER_LINKS.map((l) => ({ ...l })),
                  })
                }
              />
            </div>
          </Accordion>
        </div>
      )}
    </AdminShell>
  );
}
