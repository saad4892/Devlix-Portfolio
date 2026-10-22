import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { connectDB } from "@/lib/db";
import { Lead } from "@/models/Lead";

export const POST = asyncHandler(async (request) => {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (!email || !email.includes("@")) {
    throw new ValidationError("A valid email is required");
  }
  if (!name) {
    throw new ValidationError("Name is required");
  }

  await connectDB();
  const lead = await Lead.create({
    type: "contact",
    name,
    email,
    phone,
    subject,
    message,
  });

  return ApiResponse.created(
    { id: lead._id },
    "Message sent successfully"
  );
});
