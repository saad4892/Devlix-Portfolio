"use client";

import { useEffect, useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import {
  getStackIcon,
  getStackIconLabel,
  listStackIcons,
  resolveStackIconKey,
} from "@/lib/stackIcons";

const PAGE_SIZE = 120;

export default function IconPicker({
  label = "Icon",
  value = "",
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const resolved = resolveStackIconKey(value);
  const SelectedIcon = getStackIcon(value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = listStackIcons();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.key.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const shown = filtered.slice(0, visible);

  return (
    <div>
      {label ? <label className="admin-label">{label}</label> : null}
      <button
        type="button"
        className="admin-icon-pick-trigger"
        onClick={() => {
          setQuery("");
          setVisible(PAGE_SIZE);
          setOpen(true);
        }}
      >
        <span className="admin-icon-pick-preview">
          <SelectedIcon size={22} />
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block truncate text-sm text-[var(--admin-text)]">
            {getStackIconLabel(value)}
          </span>
          <span className="block truncate text-xs text-[var(--admin-muted)]">
            {resolved} — click to change
          </span>
        </span>
      </button>

      {open ? (
        <div className="admin-icon-modal" role="dialog" aria-modal="true" aria-label="Choose icon">
          <button
            type="button"
            className="admin-icon-modal-backdrop"
            aria-label="Close"
            onClick={() => setOpen(false)}
          />
          <div className="admin-icon-modal-panel">
            <div className="flex items-start justify-between gap-3 border-b border-white/8 px-4 py-3 sm:px-5">
              <div>
                <h3 className="text-base font-medium text-[var(--admin-text)]">
                  Choose icon
                </h3>
                <p className="mt-0.5 text-xs text-[var(--admin-muted)]">
                  React Icons · Simple Icons ({filtered.length.toLocaleString()} shown)
                </p>
              </div>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="border-b border-white/8 px-4 py-3 sm:px-5">
              <div className="relative">
                <FiSearch
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--admin-muted)]"
                />
                <input
                  className="admin-input !pl-9"
                  autoFocus
                  placeholder="Search icons… e.g. react, aws, figma"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="admin-icon-modal-grid">
              {shown.map(({ key, label: name, Icon }) => {
                const active = resolved === key;
                return (
                  <button
                    key={key}
                    type="button"
                    title={key}
                    className={`admin-icon-option ${active ? "is-active" : ""}`}
                    onClick={() => {
                      onChange(key);
                      setOpen(false);
                    }}
                  >
                    <Icon size={22} />
                    <span>{name}</span>
                  </button>
                );
              })}
              {!shown.length ? (
                <p className="col-span-full py-10 text-center text-sm text-[var(--admin-muted)]">
                  No icons match “{query}”
                </p>
              ) : null}
            </div>

            {visible < filtered.length ? (
              <div className="border-t border-white/8 px-4 py-3 text-center sm:px-5">
                <button
                  type="button"
                  className="admin-btn admin-btn-ghost"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                >
                  Load more ({filtered.length - visible} left)
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
