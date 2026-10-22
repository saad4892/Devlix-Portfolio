/**
 * Upload all public/images/* assets to Cloudinary and write a path → URL map.
 * Usage: node scripts/upload-images-cloudinary.mjs
 */
import { v2 as cloudinary } from "cloudinary";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import { join, extname, basename } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const imagesDir = join(root, "public", "images");
const mapPath = join(root, "scripts", "cloudinary-map.json");

function loadEnv() {
  for (const name of [".env.local", ".env"]) {
    try {
      const raw = readFileSync(join(root, name), "utf8");
      for (const line of raw.split(/\r?\n/)) {
        const t = line.trim();
        if (!t || t.startsWith("#")) continue;
        const i = t.indexOf("=");
        if (i < 0) continue;
        const key = t.slice(0, i).trim();
        const value = t.slice(i + 1).trim();
        if (!process.env[key]) process.env[key] = value;
      }
    } catch {
      /* optional */
    }
  }
}

loadEnv();

const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
const api_key = process.env.CLOUDINARY_API_KEY;
const api_secret = process.env.CLOUDINARY_API_SECRET;

if (!cloud_name || !api_key || !api_secret) {
  console.error("Missing CLOUDINARY_* env vars");
  process.exit(1);
}

cloudinary.config({ cloud_name, api_key, api_secret, secure: true });

const ALLOWED = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
]);

const existing = existsSync(mapPath)
  ? JSON.parse(readFileSync(mapPath, "utf8"))
  : {};

const files = readdirSync(imagesDir).filter((f) =>
  ALLOWED.has(extname(f).toLowerCase())
);

console.log(`Uploading ${files.length} images to Cloudinary…`);

for (const file of files) {
  const localPath = `/images/${file}`;
  if (existing[localPath] && !process.env.FORCE_REUPLOAD) {
    console.log(`skip ${localPath}`);
    continue;
  }

  const abs = join(imagesDir, file);
  const publicId = `devlix/site/${basename(file, extname(file))}`;
  const resourceType = extname(file).toLowerCase() === ".svg" ? "image" : "image";

  try {
    const result = await cloudinary.uploader.upload(abs, {
      folder: "devlix/site",
      public_id: basename(file, extname(file)),
      overwrite: true,
      resource_type: resourceType,
      use_filename: true,
      unique_filename: false,
    });
    existing[localPath] = result.secure_url;
    console.log(`ok  ${localPath}`);
  } catch (err) {
    console.error(`fail ${localPath}:`, err.message || err);
  }
}

writeFileSync(mapPath, JSON.stringify(existing, null, 2));
console.log(`Wrote ${Object.keys(existing).length} mappings → scripts/cloudinary-map.json`);
