import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { revalidatePublicSite } from "@/lib/revalidatePublic";
import { SiteSettings } from "@/models/SiteSettings";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  let settings = await SiteSettings.findOne({ key: "main" });
  if (!settings) {
    settings = await SiteSettings.create({ key: "main" });
  }
  return ApiResponse.success(settings);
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
      : undefined;

  const navLinks = cleanLinks(body.navLinks);
  const footerLinks = cleanLinks(body.footerLinks);

  const socialLinks = Array.isArray(body.socialLinks)
    ? body.socialLinks
        .map((s) => ({
          label: String(s?.label || "").trim(),
          href: String(s?.href || "").trim(),
          icon: String(s?.icon || "FiGlobe").trim() || "FiGlobe",
        }))
        .filter((s) => s.href)
    : undefined;

  const settings = await SiteSettings.findOneAndUpdate(
    { key: "main" },
    {
      ...body,
      key: "main",
      ...(navLinks ? { navLinks } : {}),
      ...(footerLinks ? { footerLinks } : {}),
      ...(socialLinks ? { socialLinks } : {}),
    },
    { upsert: true, new: true }
  );

  revalidatePublicSite();

  return ApiResponse.success(settings, "Settings saved");
});
