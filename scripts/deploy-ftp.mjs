/**
 * Publish code to InterServer over FTP (app already lives in FTP login root).
 *
 *   npm run deploy
 *   then on server (cPanel Node terminal): bash server-update.sh
 *
 * Does NOT upload .env, node_modules, or local .next
 */
import { Client } from "basic-ftp";
import { existsSync, readFileSync, statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvFile(name) {
  try {
    const raw = readFileSync(join(root, name), "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const idx = trimmed.indexOf("=");
      if (idx === -1) continue;
      const key = trimmed.slice(0, idx).trim();
      let value = trimmed.slice(idx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    /* optional */
  }
}

loadEnvFile(".env.deploy");

const host = process.env.FTP_HOST;
const user = process.env.FTP_USER;
const password = process.env.FTP_PASSWORD;
const port = Number(process.env.FTP_PORT || 21);
const secure =
  String(process.env.FTP_SECURE || "false").toLowerCase() === "true";
const remoteDir = (process.env.FTP_REMOTE_DIR || ".").replace(/\\/g, "/");

const FILES = [
  "package.json",
  "package-lock.json",
  "next.config.mjs",
  "server.js",
  "server-update.sh",
  "jsconfig.json",
];

const DIRS = ["src", "public", "scripts"];

if (!host || !user || !password) {
  console.error("Missing FTP_* in .env.deploy");
  process.exit(1);
}

async function main() {
  console.log("\n=== Devlix → InterServer FTP ===");
  console.log(`Host: ${host}:${port}  User: ${user}\n`);

  const client = new Client(300_000);

  try {
    await client.access({ host, port, user, password, secure });
    console.log("Remote home:", await client.pwd());

    if (remoteDir && remoteDir !== ".") {
      await client.ensureDir(remoteDir);
      await client.cd(remoteDir);
      console.log("Remote app:", await client.pwd());
    }

    for (const file of FILES) {
      const abs = join(root, file);
      if (!existsSync(abs) || !statSync(abs).isFile()) {
        console.warn(`  skip: ${file}`);
        continue;
      }
      await client.uploadFrom(abs, file);
      console.log(`  ✓ ${file}`);
    }

    for (const dir of DIRS) {
      const abs = join(root, dir);
      if (!existsSync(abs)) {
        console.warn(`  skip: ${dir}/`);
        continue;
      }
      console.log(`  → uploading ${dir}/ …`);
      await client.uploadFromDir(abs, dir);
      console.log(`  ✓ ${dir}/`);
    }

    console.log("\n✓ Upload complete (.env / node_modules / .next not touched).\n");
    console.log("On InterServer now run:");
    console.log("  bash server-update.sh");
    console.log("  (cPanel → Setup Node.js App → Open terminal / SSH)\n");
  } catch (err) {
    console.error("\nFTP failed:", err.message || err);
    console.error("Tip: set FTP_SECURE=true in .env.deploy if needed.\n");
    process.exitCode = 1;
  } finally {
    client.close();
  }
}

main();
