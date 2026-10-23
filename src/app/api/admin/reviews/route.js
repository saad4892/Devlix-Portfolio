import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Review } from "@/models/Review";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const reviews = await Review.find().sort({ order: 1 }).lean();
  return ApiResponse.success(reviews);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.quote || !body.name) {
    throw new ValidationError("Quote and name are required");
  }

  await connectDB();
  const count = await Review.countDocuments();
  const review = await Review.create({
    ...body,
    order: body.order ?? count + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(review, "Review created");
});
