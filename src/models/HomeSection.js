import mongoose from "mongoose";

const HomeSectionSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: [
        "hero",
        "benefits",
        "stats",
        "about",
        "howItWorks",
        "servicesIntro",
        "portfolio",
        "stacks",
        "team",
        "faq",
        "newsletter",
        "trust",
        "contact",
      ],
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: {},
    },
  },
  { timestamps: true }
);

export const HomeSection =
  mongoose.models.HomeSection ||
  mongoose.model("HomeSection", HomeSectionSchema);
