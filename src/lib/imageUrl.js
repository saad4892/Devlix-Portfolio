/**
 * Rewrite Cloudinary delivery URLs for smaller/faster LCP assets.
 * Local paths are returned unchanged (Next/Image optimizes them).
 */
export function optimizeImageUrl(src, { width, quality = 70 } = {}) {
  if (!src || typeof src !== "string") return src;
  if (!src.includes("res.cloudinary.com") || !src.includes("/upload/")) {
    return src;
  }

  // Already transformed
  if (/\/upload\/[^/]*f_auto/.test(src) || /\/upload\/f_auto/.test(src)) {
    return src;
  }

  const transforms = ["f_auto", `q_${quality}`, "c_limit"];
  if (width) transforms.push(`w_${Math.round(width)}`);

  return src.replace("/upload/", `/upload/${transforms.join(",")}/`);
}
