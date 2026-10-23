import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PackagePlan } from "@/models/Package";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const packages = await PackagePlan.find().sort({ order: 1 }).lean();
  return ApiResponse.success(packages);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.name) {
    throw new ValidationError("Package name is required");
  }

  await connectDB();
  const count = await PackagePlan.countDocuments();
  const plan = await PackagePlan.create({
    ...body,
    order: body.order ?? count + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(plan, "Package created");
});
