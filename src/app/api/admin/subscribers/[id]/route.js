import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Subscriber } from "@/models/Subscriber";

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const item = await Subscriber.findByIdAndDelete(id);
  if (!item) throw new NotFoundError("Subscriber not found");
  return ApiResponse.success(null, "Subscriber deleted");
});
