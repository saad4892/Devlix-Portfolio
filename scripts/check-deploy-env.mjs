/**
 * Validates that deploy env vars are present (does not print secret values).
 * Exit 0 if all required keys exist; exit 1 with a checklist otherwise.
 *
 * Usage: node scripts/check-deploy-env.mjs
 */
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function loadEnv() {
  for (const name of [".env.local", ".env"]) {
    try {
      const raw = readFileSync(join(root, name), "utf8");
      for (const line of raw.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const idx = trimmed.indexOf("=");
        if (idx === -1) continue;
        const key = trimmed.slice(0, idx).trim();
        const value = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) process.env[key] = value;
      }
    } catch {
      /* optional */
    }
  }
}

loadEnv();

const required = [
  "MONGODB_URI",
  "JWT_SECRET",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

const optional = ["NEXT_PUBLIC_SITE_NAME"];

console.log("Deploy env checklist\n");
console.log("Atlas Network Access (manual):");
console.log("  → Allow 0.0.0.0/0 for Netlify demo (or Netlify egress IPs)\n");
console.log("Netlify Site settings → Environment variables:");
console.log("  Set every key below for Production (and Preview if needed)\n");

let missing = 0;
for (const key of required) {
  const ok = Boolean(process.env[key]?.trim());
  console.log(`  ${ok ? "✓" : "✗"} ${key}`);
  if (!ok) missing += 1;
}
for (const key of optional) {
  const ok = Boolean(process.env[key]?.trim());
  console.log(`  ${ok ? "✓" : "·"} ${key} (optional)`);
}

console.log("");
if (missing) {
  console.error(
    `${missing} required variable(s) missing locally.\n` +
      "Add them to .env.local and mirror the same keys in the Netlify UI.\n" +
      "See README → Live demo (Netlify)."
  );
  process.exit(1);
}

console.log("All required keys present in local env.");
console.log("Mirror these exact keys in Netlify before deploying.");
