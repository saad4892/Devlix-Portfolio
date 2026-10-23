import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { TeamMember } from "@/models/TeamMember";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const items = await TeamMember.find()
    .select(
      "name slug role image published featuredOnHome order createdAt updatedAt"
    )
    .sort({ order: 1 })
    .lean();
  return ApiResponse.success(items);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.name || !body.slug) {
    throw new ValidationError("Name and slug are required");
  }

  await connectDB();
  const count = await TeamMember.countDocuments();
  const item = await TeamMember.create({
    ...body,
    slug: String(body.slug).trim().toLowerCase(),
    skills: Array.isArray(body.skills) ? body.skills.filter(Boolean) : [],
    experience: Array.isArray(body.experience) ? body.experience : [],
    education: Array.isArray(body.education) ? body.education : [],
    order: body.order ?? count + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(item, "Team member created");
});
