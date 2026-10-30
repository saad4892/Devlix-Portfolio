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
    /** @deprecated Prefer socialLinks — kept for older documents */
    socials: {
      linkedin: { type: String, default: "#" },
      twitter: { type: String, default: "#" },
      github: { type: String, default: "#" },
    },
    socialLinks: {
      type: [
        {
          label: { type: String, default: "" },
          href: { type: String, default: "" },
          icon: { type: String, default: "FiGlobe" },
        },
      ],
      default: [
        { label: "LinkedIn", href: "#", icon: "FaLinkedinIn" },
        { label: "X", href: "#", icon: "FaXTwitter" },
        { label: "GitHub", href: "#", icon: "FaGithub" },
      ],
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
    /** Mixed so hot-reload / older model caches never strip CTA updates */
    headerCta: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({ label: "Get Consultation", href: "/#contact" }),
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

// Next.js HMR keeps the first compiled model — recreate so new paths apply
if (mongoose.models.SiteSettings) {
  delete mongoose.models.SiteSettings;
}
if (mongoose.connection?.models?.SiteSettings) {
  delete mongoose.connection.models.SiteSettings;
}

export const SiteSettings = mongoose.model("SiteSettings", SiteSettingsSchema);
