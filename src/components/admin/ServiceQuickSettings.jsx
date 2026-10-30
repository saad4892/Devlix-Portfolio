"use client";

import { useEffect, useRef, useState } from "react";
import { FiSliders, FiX } from "react-icons/fi";
import { adminFetch } from "@/components/admin/adminApi";
import { useAdminToast } from "@/components/admin/AdminToast";

export default function ServiceQuickSettings({ item, onUpdated }) {
  const toast = useAdminToast();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState({
    published: !!item.published,
    homeFeatured: !!item.homeFeatured,
    homeHighlight: !!item.homeHighlight,
    order: Number(item.order) || 0,
  });
  const rootRef = useRef(null);

  useEffect(() => {
    setDraft({
      published: !!item.published,
      homeFeatured: !!item.homeFeatured,
      homeHighlight: !!item.homeHighlight,
      order: Number(item.order) || 0,
    });
  }, [item]);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (patch) => setDraft((prev) => ({ ...prev, ...patch }));

  const save = async () => {
    setSaving(true);
    try {
      const payload = {
        published: !!draft.published,
        homeFeatured: !!draft.homeFeatured,
        homeHighlight: draft.homeFeatured ? !!draft.homeHighlight : false,
        order: Number(draft.order) || 0,
      };
      const res = await adminFetch(`/api/admin/services/${item._id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      toast.success("Updated");
      setOpen(false);
      onUpdated?.(res.data);
    } catch (err) {
      toast.error(err.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-quick-set" ref={rootRef}>
      <button
        type="button"
        className="admin-btn admin-btn-ghost !px-3"
        title="Quick settings"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
      >
        <FiSliders size={14} />
      </button>

      {open ? (
        <div className="admin-quick-set-panel" role="dialog" aria-label="Quick settings">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[var(--admin-text)]">Quick settings</p>
              <p className="mt-0.5 text-[11px] text-[var(--admin-muted)] line-clamp-1">
                {item.title}
              </p>
            </div>
            <button
              type="button"
              className="admin-btn admin-btn-ghost !px-2 !py-1"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <FiX size={14} />
            </button>
          </div>

          <label className="admin-quick-set-row">
            <span>
              <span className="font-medium">Published</span>
              <span className="block text-[11px] text-[var(--admin-muted)]">
                Visible on the public site
              </span>
            </span>
            <input
              type="checkbox"
              className="admin-toggle"
              checked={!!draft.published}
              onChange={(e) => update({ published: e.target.checked })}
            />
          </label>

          <label className="admin-quick-set-row">
            <span>
              <span className="font-medium">Home Featured</span>
              <span className="block text-[11px] text-[var(--admin-muted)]">
                Show in Home → Benefits
              </span>
            </span>
            <input
              type="checkbox"
              className="admin-toggle"
              checked={!!draft.homeFeatured}
              onChange={(e) =>
                update({
                  homeFeatured: e.target.checked,
                  homeHighlight: e.target.checked ? draft.homeHighlight : false,
                })
              }
            />
          </label>

          {draft.homeFeatured ? (
            <label className="admin-quick-set-row">
              <span>
                <span className="font-medium">Highlight card</span>
                <span className="block text-[11px] text-[var(--admin-muted)]">
                  Styled middle / featured card
                </span>
              </span>
              <input
                type="checkbox"
                className="admin-toggle"
                checked={!!draft.homeHighlight}
                onChange={(e) => update({ homeHighlight: e.target.checked })}
              />
            </label>
          ) : null}

          <div className="admin-quick-set-row !items-end">
            <div className="min-w-0 flex-1">
              <label className="admin-label !mb-1">Order</label>
              <input
                className="admin-input"
                type="number"
                value={draft.order}
                onChange={(e) => update({ order: Number(e.target.value) })}
              />
            </div>
          </div>

          <button
            type="button"
            className="admin-btn admin-btn-primary mt-3 w-full justify-center"
            onClick={save}
            disabled={saving}
          >
            {saving ? "Saving..." : "Apply"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
