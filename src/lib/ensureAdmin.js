import bcrypt from "bcryptjs";
import { env } from "@/lib/env";
import { AdminUser } from "@/models/AdminUser";

export async function ensureDefaultAdmin() {
  const email = env.adminEmail.toLowerCase();
  const existing = await AdminUser.findOne({ email });
  if (existing) return existing;

  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  return AdminUser.create({
    email,
    passwordHash,
    name: "Devlix Admin",
  });
}
