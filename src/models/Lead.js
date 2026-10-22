import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["contact", "estimate"],
      required: true,
      index: true,
    },
    name: { type: String, default: "", trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "", trim: true },
    subject: { type: String, default: "", trim: true },
    message: { type: String, default: "", trim: true },
    services: { type: [String], default: [] },
    budget: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "read"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true }
);

LeadSchema.index({ createdAt: -1 });

export const Lead =
  mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
