import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Lead } from "@/models/Lead";

export const GET = asyncHandler(async (request) => {
  await requireAdmin();
  await connectDB();

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const filter = type === "contact" || type === "estimate" ? { type } : {};

  const leads = await Lead.find(filter).sort({ createdAt: -1 }).lean();
  return ApiResponse.success(leads);
});
