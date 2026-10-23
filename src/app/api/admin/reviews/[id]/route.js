import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Review } from "@/models/Review";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const review = await Review.findById(id);
  if (!review) throw new NotFoundError("Review not found");
  return ApiResponse.success(review);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();
  const review = await Review.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });
  if (!review) throw new NotFoundError("Review not found");
  revalidatePublicSite();
  return ApiResponse.success(review, "Review updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const review = await Review.findByIdAndDelete(id);
  if (!review) throw new NotFoundError("Review not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Review deleted");
});
