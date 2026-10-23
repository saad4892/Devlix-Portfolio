import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { normalizePageSections } from "@/lib/pageSections";
import { CmsPage } from "@/models/CmsPage";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const pages = await CmsPage.find()
    .select("title slug published excerpt image sections createdAt updatedAt")
    .sort({ createdAt: -1 })
    .lean();
  return ApiResponse.success(pages);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.title || !body.slug) {
    throw new ValidationError("Title and slug are required");
  }

  await connectDB();
  const page = await CmsPage.create({
    ...body,
    slug: String(body.slug).trim().toLowerCase(),
    sections: normalizePageSections(body.sections),
  });

  revalidatePublicSite();
  return ApiResponse.created(page, "Page created");
});
