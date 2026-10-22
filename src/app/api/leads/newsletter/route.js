import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { ValidationError } from "@/lib/api/errors";
import { connectDB } from "@/lib/db";
import { Subscriber } from "@/models/Subscriber";

export const POST = asyncHandler(async (request) => {
  const body = await request.json();
  const raw = String(body.email || body.value || "").trim();
  const email = raw.toLowerCase();

  if (!email || !email.includes("@")) {
    throw new ValidationError("A valid email is required");
  }

  await connectDB();
  const existing = await Subscriber.findOne({ email });
  if (existing) {
    return ApiResponse.success(
      { id: existing._id },
      "You are already subscribed"
    );
  }

  const subscriber = await Subscriber.create({
    email,
    note: String(body.note || "").trim(),
  });

  return ApiResponse.created(
    { id: subscriber._id },
    "Subscribed successfully"
  );
});
