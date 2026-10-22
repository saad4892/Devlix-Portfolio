import { v2 as cloudinary } from "cloudinary";
import { ValidationError } from "@/lib/api/errors";

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-msvideo",
]);

const IMAGE_MAX = 5 * 1024 * 1024;
/** Soft-cap for serverless body limits (Netlify / similar). */
const VIDEO_MAX = 12 * 1024 * 1024;

function ensureCloudinaryConfig() {
  const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret = process.env.CLOUDINARY_API_SECRET;

  if (!cloud_name || !api_key || !api_secret) {
    throw new ValidationError(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
    );
  }

  cloudinary.config({
    cloud_name,
    api_key,
    api_secret,
    secure: true,
  });
}

function uploadBuffer(buffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(result);
    });
    stream.end(buffer);
  });
}

export async function saveUploadedFile(file, folder = "general", kind = "image") {
  if (!file || typeof file === "string") {
    throw new ValidationError("No file provided");
  }

  const isVideo = kind === "video";
  const allowed = isVideo ? VIDEO_TYPES : IMAGE_TYPES;
  const maxBytes = isVideo ? VIDEO_MAX : IMAGE_MAX;

  if (!allowed.has(file.type)) {
    throw new ValidationError(
      isVideo
        ? "Only video files are allowed (mp4, webm, mov)"
        : "Only image files are allowed (jpg, png, webp, gif, svg)"
    );
  }

  if (file.size > maxBytes) {
    throw new ValidationError(
      isVideo
        ? "Video size must be under 12MB for live uploads (use /public videos for larger demo assets)"
        : "File size must be under 5MB"
    );
  }

  ensureCloudinaryConfig();

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const safeFolder = String(folder).replace(/[^a-z0-9-_]/gi, "") || "general";

  try {
    const result = await uploadBuffer(buffer, {
      folder: `devlix/${safeFolder}`,
      resource_type: isVideo ? "video" : "image",
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    });

    if (!result?.secure_url) {
      throw new ValidationError("Upload failed");
    }

    return result.secure_url;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    const message =
      error?.message || error?.error?.message || "Cloudinary upload failed";
    throw new ValidationError(message);
  }
}
