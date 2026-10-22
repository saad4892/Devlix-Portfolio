/**
 * Smoke-test public pages + leads + admin against a running base URL.
 *
 * Usage:
 *   node scripts/smoke-demo.mjs
 *   node scripts/smoke-demo.mjs https://your-site.netlify.app
 *
 * Reads ADMIN_EMAIL / ADMIN_PASSWORD from .env.local (or env).
 * Optional: set SMOKE_UPLOAD=1 and provide a small PNG path via SMOKE_IMAGE
 * to exercise Cloudinary upload after login.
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

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

const results = [];

async function check(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`✓ ${name}`);
  } catch (err) {
    results.push({ name, ok: false, error: err.message });
    console.error(`✗ ${name}: ${err.message}`);
  }
}

async function jsonFetch(path, options = {}) {
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: {
      ...(options.body && !(options.body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...options.headers,
    },
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text?.slice(0, 200) };
  }
  return { res, data };
}

function cookieHeader(res) {
  if (typeof res.headers.getSetCookie === "function") {
    const list = res.headers.getSetCookie();
    if (list?.length) return list.map((c) => c.split(";")[0]).join("; ");
  }
  const raw = res.headers.get("set-cookie");
  if (!raw) return "";
  return raw
    .split(/,(?=\s*[^;]+=)/)
    .map((c) => c.split(";")[0].trim())
    .join("; ");
}

await check("GET / (home)", async () => {
  const res = await fetch(base);
  if (!res.ok) throw new Error(`status ${res.status}`);
});

await check("GET /services", async () => {
  const res = await fetch(`${base}/services`);
  if (!res.ok) throw new Error(`status ${res.status}`);
});

await check("GET /portfolio", async () => {
  const res = await fetch(`${base}/portfolio`);
  if (!res.ok) throw new Error(`status ${res.status}`);
});

await check("GET /team", async () => {
  const res = await fetch(`${base}/team`);
  if (!res.ok) throw new Error(`status ${res.status}`);
});

await check("POST /api/leads/contact", async () => {
  const { res, data } = await jsonFetch("/api/leads/contact", {
    method: "POST",
    body: JSON.stringify({
      name: "Smoke Test",
      email: "smoke@example.com",
      phone: "+10000000000",
      subject: "Smoke",
      message: "Netlify demo smoke test lead",
    }),
  });
  if (!res.ok && res.status !== 201) {
    throw new Error(`${res.status}: ${JSON.stringify(data)}`);
  }
});

await check("POST /api/leads/newsletter", async () => {
  const { res, data } = await jsonFetch("/api/leads/newsletter", {
    method: "POST",
    body: JSON.stringify({
      email: `smoke-${Date.now()}@example.com`,
    }),
  });
  if (!res.ok && res.status !== 201) {
    throw new Error(`${res.status}: ${JSON.stringify(data)}`);
  }
});

await check("POST /api/leads/estimate", async () => {
  const { res, data } = await jsonFetch("/api/leads/estimate", {
    method: "POST",
    body: JSON.stringify({
      name: "Smoke Estimate",
      email: "smoke-estimate@example.com",
      phone: "+10000000001",
      budget: "5k-10k",
      message: "Smoke estimate",
    }),
  });
  if (!res.ok && res.status !== 201) {
    throw new Error(`${res.status}: ${JSON.stringify(data)}`);
  }
});

if (email && password) {
  let cookie = "";

  await check("POST /api/admin/auth/login", async () => {
    const { res, data } = await jsonFetch("/api/admin/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      throw new Error(`${res.status}: ${JSON.stringify(data)}`);
    }
    cookie = cookieHeader(res);
  });

  await check("GET /api/admin/leads (auth)", async () => {
    const { res, data } = await jsonFetch("/api/admin/leads", {
      headers: cookie ? { Cookie: cookie } : {},
    });
    if (!res.ok) {
      throw new Error(`${res.status}: ${JSON.stringify(data)}`);
    }
  });

  await check("GET /api/admin/subscribers (auth)", async () => {
    const { res, data } = await jsonFetch("/api/admin/subscribers", {
      headers: cookie ? { Cookie: cookie } : {},
    });
    if (!res.ok) {
      throw new Error(`${res.status}: ${JSON.stringify(data)}`);
    }
  });

  if (process.env.SMOKE_UPLOAD === "1") {
    await check("POST /api/admin/upload (Cloudinary)", async () => {
      const imagePath =
        process.env.SMOKE_IMAGE ||
        join(root, "public", "images", "devlix-logo.png");
      const bytes = readFileSync(imagePath);
      const form = new FormData();
      form.append(
        "file",
        new Blob([bytes], { type: "image/png" }),
        "smoke-logo.png"
      );
      form.append("folder", "smoke");
      form.append("kind", "image");

      const res = await fetch(`${base}/api/admin/upload`, {
        method: "POST",
        headers: cookie ? { Cookie: cookie } : {},
        body: form,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok && res.status !== 201) {
        throw new Error(`${res.status}: ${JSON.stringify(data)}`);
      }
      const url = data?.data?.url || data?.url;
      if (!url || !String(url).includes("cloudinary.com")) {
        throw new Error(`expected Cloudinary URL, got ${url}`);
      }
    });
  }
} else {
  console.warn("Skipping admin checks (ADMIN_EMAIL / ADMIN_PASSWORD missing)");
}

const failed = results.filter((r) => !r.ok);
console.log("\n---");
console.log(`${results.length - failed.length}/${results.length} passed against ${base}`);
if (failed.length) process.exit(1);
