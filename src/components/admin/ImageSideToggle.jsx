"use client";

/** Compact left/right image placement control */
export default function ImageSideToggle({ value = "right", onChange }) {
  return (
    <div className="admin-side-toggle" role="group" aria-label="Image side">
      <button
        type="button"
        className={`admin-side-toggle__btn ${value === "left" ? "is-active" : ""}`}
        onClick={() => onChange("left")}
      >
        Image left
      </button>
      <button
        type="button"
        className={`admin-side-toggle__btn ${value === "right" ? "is-active" : ""}`}
        onClick={() => onChange("right")}
      >
        Image right
      </button>
    </div>
  );
}
