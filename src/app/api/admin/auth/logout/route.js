import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { clearAuthCookie } from "@/lib/auth";

export const POST = asyncHandler(async () => {
  await clearAuthCookie();
  return ApiResponse.success(null, "Logged out");
});
