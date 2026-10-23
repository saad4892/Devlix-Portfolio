import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { TeamMember } from "@/models/TeamMember";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await TeamMember.findById(id);
  if (!item) throw new NotFoundError("Team member not found");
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
  if (Array.isArray(body.skills)) {
    body.skills = body.skills.filter(Boolean);
  }

  const item = await TeamMember.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });

  if (!item) throw new NotFoundError("Team member not found");
  revalidatePublicSite();
  return ApiResponse.success(item, "Team member updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await TeamMember.findByIdAndDelete(id);
  if (!item) throw new NotFoundError("Team member not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Team member deleted");
});
