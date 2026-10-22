import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    quote: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, default: "" },
    image: { type: String, default: "" },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

ReviewSchema.index({ order: 1 });

export const Review =
  mongoose.models.Review || mongoose.model("Review", ReviewSchema);
