import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { NotFoundError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Lead } from "@/models/Lead";

export const PUT = asyncHandler(async (request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json();
  await connectDB();

  const lead = await Lead.findByIdAndUpdate(
    id,
    { status: body.status === "read" ? "read" : "new" },
    { new: true }
  );
  if (!lead) throw new NotFoundError("Lead not found");
  return ApiResponse.success(lead, "Lead updated");
});

export const DELETE = asyncHandler(async (_request, { params }) => {
  await requireAdmin();
  const { id } = await params;
  await connectDB();
  const lead = await Lead.findByIdAndDelete(id);
  if (!lead) throw new NotFoundError("Lead not found");
  return ApiResponse.success(null, "Lead deleted");
});
