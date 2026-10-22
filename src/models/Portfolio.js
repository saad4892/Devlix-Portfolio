import mongoose from "mongoose";

const ContentBlockSchema = new mongoose.Schema(
  {
    eyebrow: { type: String, default: "" },
    title: { type: String, default: "" },
    body: { type: String, default: "" },
    meta: { type: String, default: "" },
    image: { type: String, default: "" },
    /** Where the image sits: "left" | "right" */
    imageSide: { type: String, enum: ["left", "right"], default: "right" },
    /** Optional numbered checklist (e.g. tech stack) */
    list: { type: [String], default: [] },
  },
  { _id: false }
);

const GalleryItemSchema = new mongoose.Schema(
  {
    number: { type: String, default: "" },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    imageSide: { type: String, enum: ["left", "right"], default: "right" },
  },
  { _id: false }
);

const FactsSectionSchema = new mongoose.Schema(
  {
    eyebrow: { type: String, default: "Project Facts" },
    title: { type: String, default: "What made this project work" },
    image: { type: String, default: "" },
    imageSide: { type: String, enum: ["left", "right"], default: "left" },
    items: { type: [String], default: [] },
  },
  { _id: false }
);

const GallerySectionSchema = new mongoose.Schema(
  {
    eyebrow: { type: String, default: "Gallery" },
    title: { type: String, default: "" },
    items: { type: [GalleryItemSchema], default: [] },
  },
  { _id: false }
);

const PortfolioSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "", trim: true },
    meta: { type: String, default: "" },
    year: { type: String, default: "" },
    image: { type: String, default: "" },
    heroImage: { type: String, default: "" },
    description: { type: String, default: "" },
    // Legacy fields kept for older docs / list cards
    overview: { type: String, default: "" },
    clientName: { type: String, default: "" },
    clientReview: { type: String, default: "" },
    deadline: { type: String, default: "" },
    completedAt: { type: String, default: "" },
    liveLink: { type: String, default: "" },
    technologies: { type: [String], default: [] },
    gallery: { type: [String], default: [] },
    // Structured detail page
    contentBlocks: { type: [ContentBlockSchema], default: [] },
    gallerySection: { type: GallerySectionSchema, default: () => ({}) },
    factsSection: { type: FactsSectionSchema, default: () => ({}) },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
    featuredOnHome: { type: Boolean, default: true },
  },
  { timestamps: true }
);

PortfolioSchema.index({ order: 1 });
PortfolioSchema.index({ category: 1, order: 1 });
PortfolioSchema.index({ featuredOnHome: 1, order: 1 });

export const Portfolio =
  mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);
