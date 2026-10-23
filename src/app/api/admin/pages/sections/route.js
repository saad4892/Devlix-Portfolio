import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  DEFAULT_PAGE_SECTION_SEED,
  isValidPageSectionType,
} from "@/lib/pageSections";
import { revalidatePublicSite } from "@/lib/revalidatePublic";
import { PageSection } from "@/models/PageSection";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  let items = await PageSection.find().sort({ order: 1 }).lean();

  if (!items.length) {
    await PageSection.insertMany(DEFAULT_PAGE_SECTION_SEED);
    items = await PageSection.find().sort({ order: 1 }).lean();
  }

  return ApiResponse.success(items);
});

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const body = await request.json();
  const name = String(body.name || "").trim();
  const type = String(body.type || "").trim();

  if (!name) throw new ValidationError("Name is required");
  if (!isValidPageSectionType(type)) {
    throw new ValidationError("Invalid section type");
  }

  await connectDB();
  const clash = await PageSection.findOne({ type }).lean();
  if (clash) {
    throw new ValidationError(
      `A section for “${type}” already exists — edit that one instead`
    );
  }

  const max = await PageSection.findOne().sort({ order: -1 }).lean();
  const order =
    body.order === undefined || body.order === null || body.order === ""
      ? (max?.order || 0) + 1
      : Number(body.order);

  const item = await PageSection.create({
    name,
    type,
    order: Number.isFinite(order) ? order : (max?.order || 0) + 1,
  });

  revalidatePublicSite();
  return ApiResponse.created(item.toObject(), "Section created");
});
