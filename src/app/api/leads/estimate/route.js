import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { connectDB } from "@/lib/db";
import { Lead } from "@/models/Lead";

export const POST = asyncHandler(async (request) => {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const message = String(body.details || body.message || "").trim();
  const budget = String(body.budget || "").trim();
  const services = Array.isArray(body.services)
    ? body.services.map((s) => String(s).trim()).filter(Boolean)
    : [];

  if (!email || !email.includes("@")) {
    throw new ValidationError("A valid email is required");
  }
  if (!name) {
    throw new ValidationError("Name is required");
  }

  await connectDB();
  const lead = await Lead.create({
    type: "estimate",
    name,
    email,
    message,
    budget,
    services,
    subject: "Project estimate request",
  });

  return ApiResponse.created(
    { id: lead._id },
    "Estimate request submitted"
  );
});
