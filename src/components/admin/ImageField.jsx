"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { FiCloud, FiTrash2, FiUploadCloud } from "react-icons/fi";
import { uploadImage } from "@/components/admin/adminApi";

export default function ImageField({
  label = "Upload files",
  value,
  onChange,
  folder = "general",
}) {
  const inputId = useId();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const upload = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file");
      return;
    }

    setUploading(true);
    setError("");
    setFileName(file.name);
    try {
      const url = await uploadImage(file, folder);
      onChange(url);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onBrowse = (event) => {
    const file = event.target.files?.[0];
    upload(file);
  };

  const onDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    upload(file);
  };

  return (
    <div className="admin-upload">
      {label ? <label className="admin-label">{label}</label> : null}

      <div className="admin-upload-browse">
        <div className="admin-upload-browse-text">
          {uploading
            ? "Uploading..."
            : fileName || (value ? "Image selected — browse to replace" : "Choose the files to upload")}
        </div>
        <label htmlFor={inputId} className="admin-upload-browse-btn">
          Browse files
        </label>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onBrowse}
          disabled={uploading}
        />
      </div>

      {value ? (
        <div className="admin-upload-preview">
          <div className="admin-upload-preview-frame">
            <Image
              src={value}
              alt="Uploaded preview"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 480px"
            />
          </div>
          <div className="admin-upload-preview-actions">
            <label htmlFor={inputId} className="admin-btn admin-btn-ghost cursor-pointer !py-2">
              <FiUploadCloud size={15} />
              Replace
            </label>
            <button
              type="button"
              className="admin-btn admin-btn-danger !py-2"
              onClick={() => {
                onChange("");
                setFileName("");
              }}
            >
              <FiTrash2 size={14} />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`admin-upload-drop ${dragging ? "is-dragging" : ""} ${
            uploading ? "is-uploading" : ""
          }`}
          onDragEnter={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setDragging(false);
          }}
          onDrop={onDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
        >
          <span className="admin-upload-cloud">
            <FiCloud size={34} />
            <FiUploadCloud size={16} className="admin-upload-cloud-arrow" />
          </span>
          <p className="admin-upload-drop-title">
            {uploading ? "Uploading image..." : "Drag and drop files here"}
          </p>
          <p className="admin-upload-drop-hint">JPG, PNG, WEBP, GIF — max 5MB</p>
        </div>
      )}

      {error ? <p className="mt-2 text-xs text-[var(--admin-danger)]">{error}</p> : null}
    </div>
  );
}
