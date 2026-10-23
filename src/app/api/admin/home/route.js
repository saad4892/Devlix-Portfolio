import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { revalidatePublicSite } from "@/lib/revalidatePublic";
import { HOME_SECTIONS } from "@/lib/seed-data";
import { HomeSection } from "@/models/HomeSection";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const sections = await HomeSection.find().lean();
  const map = { ...HOME_SECTIONS };
  for (const section of sections) {
    map[section.key] = section.data;
  }
  return ApiResponse.success(map);
});

export const PUT = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();
  const key = String(body.key || "").trim();
  const data = body.data;

  if (!key || !HOME_SECTIONS[key]) {
    throw new ValidationError("Invalid home section key");
  }

  if (!data || typeof data !== "object") {
    throw new ValidationError("Section data is required");
  }

  await connectDB();
  const section = await HomeSection.findOneAndUpdate(
    { key },
    { key, data },
    { upsert: true, new: true }
  );

  revalidatePublicSite();
  return ApiResponse.success(section, "Home section saved");
});
