import bcrypt from "bcryptjs";
import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { UnauthorizedError, ValidationError } from "@/lib/api/errors";
import { setAuthCookie, signAdminToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ensureDefaultAdmin } from "@/lib/ensureAdmin";
import { AdminUser } from "@/models/AdminUser";

export const POST = asyncHandler(async (request) => {
  const body = await request.json();
  const email = String(body.email || "")
    .trim()
    .toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    throw new ValidationError("Email and password are required");
  }

  await connectDB();
  await ensureDefaultAdmin();
  const admin = await AdminUser.findOne({ email });
  if (!admin) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const ok = await bcrypt.compare(password, admin.passwordHash);
  if (!ok) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const token = await signAdminToken({
    sub: String(admin._id),
    email: admin.email,
    name: admin.name,
  });

  await setAuthCookie(token);

  return ApiResponse.success(
    {
      id: admin._id,
      email: admin.email,
      name: admin.name,
    },
    "Logged in successfully"
  );
});
