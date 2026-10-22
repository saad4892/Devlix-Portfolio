export async function adminFetch(url, options = {}) {
  const res = await fetch(url, {
    credentials: "include",
    ...options,
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  const json = await res.json().catch(() => ({
    success: false,
    message: "Invalid server response",
  }));

  if (!res.ok || json.success === false) {
    const error = new Error(json.message || "Request failed");
    error.status = res.status;
    error.errors = json.errors;
    throw error;
  }

  return json;
}

export async function uploadFile(file, folder = "general", kind = "image") {
  const form = new FormData();
  form.append("file", file);
  form.append("folder", folder);
  form.append("kind", kind);
  const json = await adminFetch("/api/admin/upload", {
    method: "POST",
    body: form,
  });
  return json.data.url;
}

export async function uploadImage(file, folder = "general") {
  return uploadFile(file, folder, "image");
}

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
