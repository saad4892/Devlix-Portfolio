import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Service } from "@/models/Service";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const service = await Service.findById(id);
  if (!service) throw new NotFoundError("Service not found");
  return ApiResponse.success(service);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();

  if (body.slug) {
    body.slug = String(body.slug).trim().toLowerCase();
  }

  const service = await Service.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });

  if (!service) throw new NotFoundError("Service not found");
  revalidatePublicSite();
  return ApiResponse.success(service, "Service updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const service = await Service.findByIdAndDelete(id);
  if (!service) throw new NotFoundError("Service not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Service deleted");
});
