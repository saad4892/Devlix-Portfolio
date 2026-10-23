import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { normalizePageSections } from "@/lib/pageSections";
import { CmsPage } from "@/models/CmsPage";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const page = await CmsPage.findById(id);
  if (!page) throw new NotFoundError("Page not found");
  return ApiResponse.success(page);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();

  if (body.slug) {
    body.slug = String(body.slug).trim().toLowerCase();
  }
  if (body.sections !== undefined) {
    body.sections = normalizePageSections(body.sections);
  }

  const page = await CmsPage.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });

  if (!page) throw new NotFoundError("Page not found");
  revalidatePublicSite();
  return ApiResponse.success(page, "Page updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const page = await CmsPage.findByIdAndDelete(id);
  if (!page) throw new NotFoundError("Page not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Page deleted");
});
