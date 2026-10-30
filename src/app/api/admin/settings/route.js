import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { revalidatePublicSite } from "@/lib/revalidatePublic";
import { serialize } from "@/lib/serialize";
import { SiteSettings } from "@/models/SiteSettings";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  let settings = await SiteSettings.findOne({ key: "main" }).lean();
  if (!settings) {
    const created = await SiteSettings.create({ key: "main" });
    settings = created.toObject();
  }
  return ApiResponse.success(serialize(settings));
});

export const PUT = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();
  await connectDB();

  const cleanLinks = (list) =>
    Array.isArray(list)
      ? list
          .map((l) => ({
            label: String(l?.label || "").trim(),
            href: String(l?.href || "").trim(),
          }))
          .filter((l) => l.label && l.href)
      : [];

  const socialLinks = Array.isArray(body.socialLinks)
    ? body.socialLinks
        .map((s) => ({
          label: String(s?.label || "").trim(),
          href: String(s?.href || "").trim(),
          icon: String(s?.icon || "FiGlobe").trim() || "FiGlobe",
        }))
        .filter((s) => s.href)
    : [];

  const headerCta = {
    label:
      String(body.headerCta?.label || "").trim() || "Get Consultation",
    href: String(body.headerCta?.href || "").trim() || "/#contact",
  };

  let settings = await SiteSettings.findOne({ key: "main" });
  if (!settings) {
    settings = new SiteSettings({ key: "main" });
  }

  settings.logoUrl =
    String(body.logoUrl || "").trim() || "/images/devlix-logo.png";
  settings.email = String(body.email || "").trim();
  settings.phone = String(body.phone || "").trim();
  settings.address = String(body.address || "").trim();
  settings.hours = String(body.hours || "").trim();
  settings.footerText = String(body.footerText || "");
  settings.copyrightText = String(body.copyrightText || "");
  settings.footerLogoUrl =
    String(body.footerLogoUrl || "").trim() ||
    "/images/devlix-logo-white.png";
  settings.navLinks = cleanLinks(body.navLinks);
  settings.footerLinks = cleanLinks(body.footerLinks);
  settings.socialLinks = socialLinks;
  settings.headerCta = headerCta;

  if (body.socials && typeof body.socials === "object") {
    settings.socials = {
      linkedin: String(body.socials.linkedin || "#"),
      twitter: String(body.socials.twitter || "#"),
      github: String(body.socials.github || "#"),
    };
  }

  settings.markModified("navLinks");
  settings.markModified("footerLinks");
  settings.markModified("socialLinks");
  settings.markModified("headerCta");

  await settings.save();

  try {
    revalidatePublicSite();
  } catch {
    /* never fail the save because of cache bust */
  }

  return ApiResponse.success(
    serialize(settings.toObject()),
    "Settings saved"
  );
});
