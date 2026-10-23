import mongoose from "mongoose";
import { PAGE_SECTION_TYPE_KEYS } from "@/lib/pageSections";

const PageSectionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      required: true,
      enum: PAGE_SECTION_TYPE_KEYS,
      trim: true,
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

PageSectionSchema.index({ order: 1 });
PageSectionSchema.index({ type: 1 }, { unique: true });

export const PageSection =
  mongoose.models.PageSection ||
  mongoose.model("PageSection", PageSectionSchema);
