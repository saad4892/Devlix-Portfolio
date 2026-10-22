import mongoose from "mongoose";

const PackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    monthly: { type: Number, required: true, default: 0 },
    weekly: { type: Number, required: true, default: 0 },
    features: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    ctaLabel: { type: String, default: "Get Started" },
    ctaHref: { type: String, default: "#contact" },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

PackageSchema.index({ order: 1 });

export const PackagePlan =
  mongoose.models.PackagePlan || mongoose.model("PackagePlan", PackageSchema);
