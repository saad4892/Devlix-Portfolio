import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/auth";
import { saveUploadedFile } from "@/lib/upload";

export const POST = asyncHandler(async (request) => {
  await requireAdmin();
  const form = await request.formData();
  const file = form.get("file");
  const folder = String(form.get("folder") || "general");
  const kind = String(form.get("kind") || "image");

  if (!file) {
    throw new ValidationError("File is required");
  }

  const url = await saveUploadedFile(file, folder, kind === "video" ? "video" : "image");
  return ApiResponse.created({ url }, "File uploaded");
});
