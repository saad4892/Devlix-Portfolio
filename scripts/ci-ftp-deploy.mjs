/**
 * CI FTP deploy for InterServer / Pure-FTPd.
 *
 * Hosts often return 550 on CWD into Next.js dirs like `_not-found.segments`
 * (dots in the name). This uploader stays in the app root and uses
 * MKD/STOR with full relative paths — never CD into those folders.
 *
 * Env: FTP_HOST|FTP_SERVER, FTP_USER|FTP_USERNAME, FTP_PASSWORD,
 *      FTP_SERVER_DIR|FTP_REMOTE_DIR (optional), FTP_PORT, FTP_SECURE
 */
import { Client } from "basic-ftp";
import {
  existsSync,
  readdirSync,
  statSync,
  writeFileSync,
  mkdirSync,
} from "fs";
import { join, relative, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const host = process.env.FTP_HOST || process.env.FTP_SERVER;
const user = process.env.FTP_USER || process.env.FTP_USERNAME;
const password = process.env.FTP_PASSWORD;
const port = Number(process.env.FTP_PORT || 21);
const secure =
  String(process.env.FTP_SECURE || "false").toLowerCase() === "true";
const remoteDir = (
  process.env.FTP_SERVER_DIR ||
  process.env.FTP_REMOTE_DIR ||
  "."
).replace(/\\/g, "/");

/** Top-level paths that ship to the server (Linux CI build). */
const INCLUDE_TOP = [
  ".next",
  "public",
  "src",
  "scripts",
  "package.json",
  "package-lock.json",
  "next.config.mjs",
  "next.config.js",
  "server.js",
  "jsconfig.json",
  "jsconfig.js",
  "tmp",
];

const SKIP_DIR_NAMES = new Set([
  "cache", // .next/cache — not needed at runtime
  "node_modules",
]);

function shouldSkip(relPosix) {
  const parts = relPosix.split("/");
  // Skip .next/cache and any nested node_modules
  if (parts[0] === ".next" && parts[1] === "cache") return true;
  if (parts.some((p) => SKIP_DIR_NAMES.has(p) && p !== "cache")) {
    if (parts.includes("node_modules")) return true;
  }
  return false;
}

function walkFiles(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    const rel = relative(root, abs).replace(/\\/g, "/");
    if (shouldSkip(rel)) continue;
    const st = statSync(abs);
    if (st.isDirectory()) walkFiles(abs, out);
    else if (st.isFile()) out.push({ abs, rel });
  }
  return out;
}

function collectDeployFiles() {
  const out = [];
  for (const top of INCLUDE_TOP) {
    const abs = join(root, top);
    if (!existsSync(abs)) continue;
    const st = statSync(abs);
    if (st.isFile()) {
      out.push({ abs, rel: top });
      continue;
    }
    if (st.isDirectory()) walkFiles(abs, out);
  }
  return out;
}

async function ftpMkdir(client, relDir) {
  if (!relDir || relDir === "." || relDir === "./") return;
  const parts = relDir.replace(/^\.\//, "").split("/").filter(Boolean);
  let built = "";
  for (const part of parts) {
    built = built ? `${built}/${part}` : part;
    try {
      await client.sendIgnoringError(`MKD ${built}`);
    } catch {
      /* exists or unsupported — continue */
    }
  }
}

async function renameAwayOldNext(client) {
  try {
    const list = await client.list(".");
    const hasNext = list.some((e) => e.name === ".next" && e.isDirectory);
    if (!hasNext) return;
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const bak = `.next-old-${stamp}`;
    console.log(`  Renaming remote .next → ${bak}`);
    await client.rename(".next", bak);
  } catch (err) {
    console.warn(
      "  Could not rename old .next (continuing):",
      err.message || err,
    );
  }
}

async function main() {
  if (!host || !user || !password) {
    console.error("Missing FTP_HOST/FTP_USER/FTP_PASSWORD");
    process.exit(1);
  }

  // Passenger restart marker (uploaded with the rest)
  mkdirSync(join(root, "tmp"), { recursive: true });
  writeFileSync(join(root, "tmp", "restart.txt"), new Date().toISOString() + "\n");

  if (!existsSync(join(root, ".next"))) {
    console.error("No .next folder — run npm run build first");
    process.exit(1);
  }
  const files = collectDeployFiles();

  console.log(`\n=== CI FTP deploy → ${host} ===`);
  console.log(`Files to upload: ${files.length}\n`);

  const client = new Client(600_000);
  client.ftp.verbose = process.env.FTP_VERBOSE === "1";

  try {
    await client.access({ host, port, user, password, secure });
    console.log("PWD:", await client.pwd());

    const target = remoteDir.replace(/\/$/, "") || ".";
    if (target && target !== "." && target !== "./") {
      // Only CD into the configured app root (no dotted Next segment names).
      await client.ensureDir(target);
      await client.cd(target);
      console.log("App dir:", await client.pwd());
    }

    await renameAwayOldNext(client);

    let n = 0;
    for (const { abs, rel } of files) {
      const remotePath = rel;
      const remoteParent = dirname(remotePath).replace(/\\/g, "/");
      await ftpMkdir(client, remoteParent);
      await client.uploadFrom(abs, remotePath);
      n += 1;
      if (n % 50 === 0 || n === files.length) {
        console.log(`  … ${n}/${files.length}`);
      }
    }

    console.log(`\n✓ Uploaded ${n} files + tmp/restart.txt\n`);
  } catch (err) {
    console.error("\nFTP deploy failed:", err.message || err);
    process.exitCode = 1;
  } finally {
    client.close();
  }
}

main();
