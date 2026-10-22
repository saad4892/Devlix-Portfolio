"use client";

import dynamic from "next/dynamic";

const HtmlEditorClient = dynamic(() => import("./HtmlEditorClient"), {
  ssr: false,
  loading: () => (
    <div className="admin-html-editor-loading admin-textarea flex min-h-[160px] items-center justify-center text-sm text-[var(--admin-muted)]">
      Loading editor…
    </div>
  ),
});

/**
 * CKEditor wrapper with clean-HTML / allow-attributes toggle.
 * value/onChange use HTML strings.
 */
export default function HtmlEditor({
  label,
  value = "",
  onChange,
  placeholder = "Write content…",
  minHeight = 180,
  uploadFolder = "editor",
}) {
  return (
    <div className="admin-html-editor-field">
      {label ? <label className="admin-label">{label}</label> : null}
      <HtmlEditorClient
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        minHeight={minHeight}
        uploadFolder={uploadFolder}
      />
    </div>
  );
}
