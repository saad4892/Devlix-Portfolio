import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Blog } from "@/models/Blog";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const blogs = await Blog.find()
    .select("title slug date published order image createdAt updatedAt")
    .sort({ order: 1, createdAt: -1 })
    .lean();
  return ApiResponse.success(blogs);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();

  if (!body.title || !body.slug) {
    throw new ValidationError("Title and slug are required");
  }

  await connectDB();
  const count = await Blog.countDocuments();
  const blog = await Blog.create({
    ...body,
    slug: String(body.slug).trim().toLowerCase(),
    order: body.order ?? count + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(blog, "Blog created");
});
