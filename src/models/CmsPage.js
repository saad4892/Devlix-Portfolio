import mongoose from "mongoose";

const CmsPageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, default: "" },
    image: { type: String, default: "" },
    content: { type: String, default: "" },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CmsPage =
  mongoose.models.CmsPage || mongoose.model("CmsPage", CmsPageSchema);
