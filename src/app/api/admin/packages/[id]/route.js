import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PackagePlan } from "@/models/Package";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const plan = await PackagePlan.findById(id);
  if (!plan) throw new NotFoundError("Package not found");
  return ApiResponse.success(plan);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();
  const plan = await PackagePlan.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });
  if (!plan) throw new NotFoundError("Package not found");
  revalidatePublicSite();
  return ApiResponse.success(plan, "Package updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const plan = await PackagePlan.findByIdAndDelete(id);
  if (!plan) throw new NotFoundError("Package not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Package deleted");
});
