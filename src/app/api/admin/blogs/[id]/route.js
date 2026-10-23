import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Blog } from "@/models/Blog";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const blog = await Blog.findById(id);
  if (!blog) throw new NotFoundError("Blog not found");
  return ApiResponse.success(blog);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();

  if (body.slug) {
    body.slug = String(body.slug).trim().toLowerCase();
  }

  const blog = await Blog.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });

  if (!blog) throw new NotFoundError("Blog not found");
  revalidatePublicSite();
  return ApiResponse.success(blog, "Blog updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const blog = await Blog.findByIdAndDelete(id);
  if (!blog) throw new NotFoundError("Blog not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Blog deleted");
});
