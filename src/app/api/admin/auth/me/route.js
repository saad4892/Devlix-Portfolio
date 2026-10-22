import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";

export const GET = asyncHandler(async () => {
  const session = await requireAdmin();
  await connectDB();
  const admin = await AdminUser.findById(session.sub).select("-passwordHash");
  return ApiResponse.success(admin, "OK");
});
