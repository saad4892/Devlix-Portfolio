import mongoose from "mongoose";

const ProcessStepSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    text: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { _id: false }
);

const CapabilitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    icon: { type: String, default: "frontend" },
  },
  { _id: false }
);

const FaqSchema = new mongoose.Schema(
  {
    q: { type: String, required: true },
    a: { type: String, required: true },
  },
  { _id: false }
);

const ServiceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    icon: { type: String, default: "frontend" },
    heroImage: { type: String, default: "" },
    introImage: { type: String, default: "" },
    whyImage: { type: String, default: "" },
    intro: { type: String, default: "" },
    whyTitle: { type: String, default: "" },
    whyPoints: { type: [String], default: [] },
    capabilities: { type: [CapabilitySchema], default: [] },
    process: { type: [ProcessStepSchema], default: [] },
    faqs: { type: [FaqSchema], default: [] },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
    homeFeatured: { type: Boolean, default: false },
    homeHighlight: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ServiceSchema.index({ order: 1 });
ServiceSchema.index({ homeFeatured: 1, order: 1 });

export const Service =
  mongoose.models.Service || mongoose.model("Service", ServiceSchema);
