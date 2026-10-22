import mongoose from "mongoose";

const SiteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    logoUrl: { type: String, default: "/images/devlix-logo.png" },
    email: { type: String, default: "hello@devlix.com" },
    phone: { type: String, default: "+92 300 0000000" },
    address: { type: String, default: "Lahore, Pakistan" },
    hours: { type: String, default: "Mon – Fri: 9:00 AM – 6:00 PM" },
    footerText: {
      type: String,
      default:
        "Software, websites, and growth solutions that help modern businesses ship faster and scale with confidence.",
    },
    copyrightText: {
      type: String,
      default: "Built with care for modern brands.",
    },
    footerLogoUrl: {
      type: String,
      default: "/images/devlix-logo-white.png",
    },
    socials: {
      linkedin: { type: String, default: "#" },
      twitter: { type: String, default: "#" },
      github: { type: String, default: "#" },
    },
    navLinks: {
      type: [
        {
          label: String,
          href: String,
        },
      ],
      default: [
        { label: "Home", href: "/#home" },
        { label: "About", href: "/#about" },
        { label: "Services", href: "/services" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Team", href: "/team" },
        { label: "Packages", href: "/#packages" },
        { label: "Blogs", href: "/blogs" },
        { label: "Contact", href: "/#contact" },
      ],
    },
    footerLinks: {
      type: [
        {
          label: String,
          href: String,
        },
      ],
      default: [
        { label: "About", href: "/#about" },
        { label: "Services", href: "/services" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Team", href: "/team" },
        { label: "Packages", href: "/#packages" },
        { label: "Blogs", href: "/blogs" },
        { label: "Contact", href: "/#contact" },
      ],
    },
  },
  { timestamps: true }
);

export const SiteSettings =
  mongoose.models.SiteSettings ||
  mongoose.model("SiteSettings", SiteSettingsSchema);
