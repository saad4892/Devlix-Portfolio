import mongoose from "mongoose";

const PortfolioCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

PortfolioCategorySchema.index({ order: 1 });

export const PortfolioCategory =
  mongoose.models.PortfolioCategory ||
  mongoose.model("PortfolioCategory", PortfolioCategorySchema);
