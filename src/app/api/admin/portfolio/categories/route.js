import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PortfolioCategory } from "@/models/PortfolioCategory";
import { revalidatePublicSite } from "@/lib/revalidatePublic";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const categories = await PortfolioCategory.find().sort({ order: 1 }).lean();
  return ApiResponse.success(categories);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();
  const name = String(body.name || "").trim();
  if (!name) throw new ValidationError("Name is required");

  await connectDB();
  const clash = await PortfolioCategory.findOne({ name }).lean();
  if (clash) throw new ValidationError("A category with this name already exists");

  const max = await PortfolioCategory.findOne().sort({ order: -1 }).lean();
  const order =
    body.order === undefined || body.order === null || body.order === ""
      ? (max?.order || 0) + 1
      : Number(body.order);

  const item = await PortfolioCategory.create({
    name,
    order: Number.isFinite(order) ? order : (max?.order || 0) + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(item.toObject(), "Category created");
});

export const PUT = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();
  const names = Array.isArray(body.names) ? body.names : null;

  if (!names) {
    throw new ValidationError("names array is required");
  }

  const cleaned = names
    .map((n) => String(n || "").trim())
    .filter(Boolean);

  await connectDB();
  await PortfolioCategory.deleteMany({});
  if (cleaned.length) {
    await PortfolioCategory.insertMany(
      cleaned.map((name, index) => ({ name, order: index + 1 }))
    );
  }

  const categories = await PortfolioCategory.find().sort({ order: 1 }).lean();
  revalidatePublicSite();
  return ApiResponse.success(categories, "Categories saved");
});
