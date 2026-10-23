import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Portfolio } from "@/models/Portfolio";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  // List view only — skip heavy contentBlocks / gallery payloads
  const items = await Portfolio.find()
    .select(
      "title slug category year published featuredOnHome order image createdAt updatedAt"
    )
    .sort({ order: 1 })
    .lean();
  return ApiResponse.success(items);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.title || !body.slug) {
    throw new ValidationError("Title and slug are required");
  }

  await connectDB();
  const count = await Portfolio.countDocuments();
  const item = await Portfolio.create({
    ...body,
    slug: String(body.slug).trim().toLowerCase(),
    technologies: Array.isArray(body.technologies)
      ? body.technologies.filter(Boolean)
      : [],
    gallery: Array.isArray(body.gallery) ? body.gallery.filter(Boolean) : [],
    contentBlocks: Array.isArray(body.contentBlocks) ? body.contentBlocks : [],
    gallerySection: body.gallerySection || {},
    factsSection: body.factsSection || {},
    order: body.order ?? count + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(item, "Portfolio created");
});
