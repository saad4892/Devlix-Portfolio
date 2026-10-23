import mongoose from "mongoose";
import { PAGE_SECTION_TYPE_KEYS } from "@/lib/pageSections";

const CmsPageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, default: "" },
    image: { type: String, default: "" },
    content: { type: String, default: "" },
    published: { type: Boolean, default: true },
    /** Ordered blocks shown on the public page */
    sections: {
      type: [
        {
          type: {
            type: String,
            enum: PAGE_SECTION_TYPE_KEYS,
            required: true,
          },
          name: { type: String, default: "" },
          sectionId: { type: String, default: "" },
        },
      ],
      default: [{ type: "content", name: "Content" }],
    },
  },
  { timestamps: true }
);

export const CmsPage =
  mongoose.models.CmsPage || mongoose.model("CmsPage", CmsPageSchema);
