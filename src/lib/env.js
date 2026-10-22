function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  get mongodbUri() {
    return required("MONGODB_URI");
  },
  get jwtSecret() {
    return required("JWT_SECRET");
  },
  get adminEmail() {
    return process.env.ADMIN_EMAIL || "admin@devlix.com";
  },
  get adminPassword() {
    return process.env.ADMIN_PASSWORD || "Admin@12345";
  },
  get siteName() {
    return process.env.NEXT_PUBLIC_SITE_NAME || "Devlix";
  },
};
