import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError, ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PortfolioCategory } from "@/models/PortfolioCategory";
import { Portfolio } from "@/models/Portfolio";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await PortfolioCategory.findById(id).lean();
  if (!item) throw new NotFoundError("Category not found");
  return ApiResponse.success(item);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  const name = String(body.name || "").trim();
  if (!name) throw new ValidationError("Name is required");

  await connectDB();
  const existing = await PortfolioCategory.findById(id);
  if (!existing) throw new NotFoundError("Category not found");

  const oldName = existing.name;
  const nextOrder =
    body.order === undefined || body.order === null || body.order === ""
      ? existing.order
      : Number(body.order);

  const clash = await PortfolioCategory.findOne({
    name,
    _id: { $ne: id },
  }).lean();
  if (clash) throw new ValidationError("A category with this name already exists");

  existing.name = name;
  existing.order = Number.isFinite(nextOrder) ? nextOrder : existing.order;
  await existing.save();

  // Keep project.category strings in sync when renaming
  if (oldName !== name) {
    await Portfolio.updateMany({ category: oldName }, { $set: { category: name } });
  }

  revalidatePublicSite();

  return ApiResponse.success(existing.toObject(), "Category updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await PortfolioCategory.findByIdAndDelete(id);
  if (!item) throw new NotFoundError("Category not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Category deleted");
});
