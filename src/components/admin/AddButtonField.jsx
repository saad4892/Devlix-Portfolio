"use client";

import { useState } from "react";
import { FiChevronDown, FiPlus, FiTrash2 } from "react-icons/fi";

export default function AddButtonField({
  title = "Add Button",
  textLabel = "Button text",
  linkLabel = "Button link",
  text = "",
  link = "",
  onTextChange,
  onLinkChange,
  onClear,
  placeholderLink = "#contact",
  defaultOpen = false,
}) {
  const hasValue = Boolean(text || link);
  const [open, setOpen] = useState(defaultOpen || hasValue);

  return (
    <div className="admin-add-btn-block">
      <button
        type="button"
        className={`admin-add-btn-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="admin-add-btn-trigger-left">
          <FiPlus size={15} />
          {title}
          {hasValue && !open ? (
            <span className="admin-add-btn-chip">{text || "Configured"}</span>
          ) : null}
        </span>
        <FiChevronDown
          size={16}
          className={`admin-add-btn-chevron ${open ? "is-open" : ""}`}
        />
      </button>

      {open ? (
        <div className="admin-add-btn-body">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="admin-label">{textLabel}</label>
              <input
                className="admin-input"
                value={text || ""}
                onChange={(e) => onTextChange(e.target.value)}
                placeholder="e.g. Explore Services"
              />
            </div>
            <div>
              <label className="admin-label">{linkLabel}</label>
              <input
                className="admin-input"
                value={link || ""}
                onChange={(e) => onLinkChange(e.target.value)}
                placeholder={placeholderLink}
              />
            </div>
          </div>
          {hasValue && onClear ? (
            <button
              type="button"
              className="admin-btn admin-btn-danger mt-3 !py-2"
              onClick={() => {
                onClear();
                setOpen(false);
              }}
            >
              <FiTrash2 size={14} />
              Remove button
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
