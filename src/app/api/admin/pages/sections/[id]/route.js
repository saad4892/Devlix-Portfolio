import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError, ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { isValidPageSectionType } from "@/lib/pageSections";
import { revalidatePublicSite } from "@/lib/revalidatePublic";
import { PageSection } from "@/models/PageSection";

export const GET = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await PageSection.findById(id).lean();
  if (!item) throw new NotFoundError("Section not found");
  return ApiResponse.success(item);
});

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  const name = String(body.name || "").trim();
  const type = String(body.type || "").trim();

  if (!name) throw new ValidationError("Name is required");
  if (!isValidPageSectionType(type)) {
    throw new ValidationError("Invalid section type");
  }

  await connectDB();
  const existing = await PageSection.findById(id);
  if (!existing) throw new NotFoundError("Section not found");

  const clash = await PageSection.findOne({
    type,
    _id: { $ne: id },
  }).lean();
  if (clash) {
    throw new ValidationError(
      `A section for “${type}” already exists — pick another type`
    );
  }

  const nextOrder =
    body.order === undefined || body.order === null || body.order === ""
      ? existing.order
      : Number(body.order);

  existing.name = name;
  existing.type = type;
  existing.order = Number.isFinite(nextOrder) ? nextOrder : existing.order;
  await existing.save();

  revalidatePublicSite();
  return ApiResponse.success(existing.toObject(), "Section updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await PageSection.findByIdAndDelete(id);
  if (!item) throw new NotFoundError("Section not found");
  revalidatePublicSite();
  return ApiResponse.success(null, "Section deleted");
});
