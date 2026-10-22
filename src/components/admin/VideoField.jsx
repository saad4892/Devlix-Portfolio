"use client";

import { useId, useRef, useState } from "react";
import { FiCloud, FiTrash2, FiUploadCloud, FiVideo } from "react-icons/fi";
import { uploadFile } from "@/components/admin/adminApi";

export default function VideoField({
  label = "Upload video",
  value,
  onChange,
  folder = "videos",
}) {
  const inputId = useId();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const upload = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setError("Please choose a video file");
      return;
    }

    setUploading(true);
    setError("");
    setFileName(file.name);
    try {
      const url = await uploadFile(file, folder, "video");
      onChange(url);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="admin-upload">
      {label ? <label className="admin-label">{label}</label> : null}

      <div className="admin-upload-browse">
        <div className="admin-upload-browse-text">
          {uploading
            ? "Uploading video..."
            : fileName || (value ? "Video selected — browse to replace" : "Choose a video to upload")}
        </div>
        <label htmlFor={inputId} className="admin-upload-browse-btn">
          Browse files
        </label>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime"
          className="hidden"
          onChange={(e) => upload(e.target.files?.[0])}
          disabled={uploading}
        />
      </div>

      {value ? (
        <div className="admin-upload-preview">
          <div className="admin-upload-preview-frame !aspect-video !max-h-[320px] bg-black">
            <video
              src={value}
              className="absolute inset-0 h-full w-full object-contain"
              controls
              playsInline
              preload="metadata"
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
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            upload(e.dataTransfer.files?.[0]);
          }}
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
            <FiVideo size={16} className="admin-upload-cloud-arrow" />
          </span>
          <p className="admin-upload-drop-title">
            {uploading ? "Uploading video..." : "Drag and drop video here"}
          </p>
          <p className="admin-upload-drop-hint">MP4, WEBM, MOV — max 12MB</p>
        </div>
      )}

      {error ? <p className="mt-2 text-xs text-[var(--admin-danger)]">{error}</p> : null}
    </div>
  );
}
