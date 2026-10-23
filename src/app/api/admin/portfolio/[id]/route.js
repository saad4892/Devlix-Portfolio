import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Portfolio } from "@/models/Portfolio";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await Portfolio.findById(id);
  if (!item) throw new NotFoundError("Portfolio not found");
  return ApiResponse.success(item);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();

  if (body.slug) {
    body.slug = String(body.slug).trim().toLowerCase();
  }
  if (Array.isArray(body.technologies)) {
    body.technologies = body.technologies.filter(Boolean);
  }
  if (Array.isArray(body.gallery)) {
    body.gallery = body.gallery.filter(Boolean);
  }
  if (Array.isArray(body.contentBlocks)) {
    body.contentBlocks = body.contentBlocks.map((block) => ({
      ...block,
      list: Array.isArray(block.list) ? block.list.filter(Boolean) : [],
      imageSide: block.imageSide === "left" ? "left" : "right",
    }));
  }
  if (body.gallerySection?.items) {
    body.gallerySection = {
      ...body.gallerySection,
      items: body.gallerySection.items.map((item) => ({
        ...item,
        imageSide: item.imageSide === "left" ? "left" : "right",
      })),
    };
  }
  if (body.factsSection) {
    body.factsSection = {
      ...body.factsSection,
      items: Array.isArray(body.factsSection.items)
        ? body.factsSection.items.filter(Boolean)
        : [],
      imageSide: body.factsSection.imageSide === "right" ? "right" : "left",
    };
  }

  const item = await Portfolio.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });

  if (!item) throw new NotFoundError("Portfolio not found");
  revalidatePublicSite();
  return ApiResponse.success(item, "Portfolio updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await Portfolio.findByIdAndDelete(id);
  if (!item) throw new NotFoundError("Portfolio not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Portfolio deleted");
});
