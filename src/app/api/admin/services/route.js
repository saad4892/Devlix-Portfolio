import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Service } from "@/models/Service";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const services = await Service.find()
    .select(
      "title slug published homeFeatured homeHighlight order createdAt updatedAt"
    )
    .sort({ order: 1 })
    .lean();
  return ApiResponse.success(services);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.title || !body.slug) {
    throw new ValidationError("Title and slug are required");
  }

  await connectDB();
  const count = await Service.countDocuments();
  const service = await Service.create({
    ...body,
    slug: String(body.slug).trim().toLowerCase(),
    order: body.order ?? count + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(service, "Service created");
});
