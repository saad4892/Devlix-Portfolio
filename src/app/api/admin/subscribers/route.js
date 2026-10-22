import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Subscriber } from "@/models/Subscriber";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  await connectDB();
  const items = await Subscriber.find().sort({ createdAt: -1 }).lean();
  return ApiResponse.success(items);
});
