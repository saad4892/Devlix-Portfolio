import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { getDashboardStats } from "@/lib/content";

export const GET = asyncHandler(async () => {
  await requireAdmin();
  const stats = await getDashboardStats();
  return ApiResponse.success(stats);
});
