/**
 * CI deploy for InterServer: build a tar.gz (avoids FTP CWD into
 * `_not-found.segments` etc.), upload a few flat files, touch Passenger restart.
 *
 * On next boot, server.js extracts deploy-bundle.tar.gz then starts Next.
 *
 * Env: FTP_HOST|FTP_SERVER, FTP_USER|FTP_USERNAME, FTP_PASSWORD,
 *      FTP_SERVER_DIR|FTP_REMOTE_DIR, FTP_PORT, FTP_SECURE
 */
import { Client } from "basic-ftp";
import { existsSync, mkdirSync, writeFileSync, unlinkSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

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

const bundleName = "deploy-bundle.tar.gz";
const bundleAbs = join(root, bundleName);

function buildBundle() {
  if (!existsSync(join(root, ".next"))) {
    console.error("No .next — run npm run build first");
    process.exit(1);
  }

  if (existsSync(bundleAbs)) unlinkSync(bundleAbs);

  const members = [
    ".next",
    "public",
    "src",
    "package.json",
    "package-lock.json",
    "next.config.mjs",
    "jsconfig.json",
    "server.js",
  ].filter((p) => existsSync(join(root, p)));

  const cmd = [
    "tar",
    "-czf",
    bundleName,
    "--exclude=.next/cache",
    "--exclude=node_modules",
    ...members,
  ].join(" ");

  console.log("Creating", bundleName, "…");
  console.log(cmd);
  execSync(cmd, { cwd: root, stdio: "inherit", shell: true });
  console.log("Bundle ready.\n");
}

async function main() {
  if (!host || !user || !password) {
    console.error("Missing FTP_HOST/FTP_USER/FTP_PASSWORD");
    process.exit(1);
  }

  buildBundle();

  mkdirSync(join(root, "tmp"), { recursive: true });
  writeFileSync(
    join(root, "tmp", "restart.txt"),
    new Date().toISOString() + "\n",
  );

  const client = new Client(600_000);
  client.ftp.verbose = process.env.FTP_VERBOSE === "1";

  try {
    await client.access({ host, port, user, password, secure });
    console.log("PWD:", await client.pwd());

    const target = remoteDir.replace(/\/$/, "") || ".";
    if (target && target !== "." && target !== "./") {
      await client.ensureDir(target);
      await client.cd(target);
      console.log("App dir:", await client.pwd());
    }

    // 1) New server.js first (extract-on-boot)
    console.log("Uploading server.js …");
    await client.uploadFrom(join(root, "server.js"), "server.js");

    // 2) Bundle (single file — no dotted-dir CWD)
    console.log(`Uploading ${bundleName} …`);
    await client.uploadFrom(bundleAbs, bundleName);

    // 3) Passenger restart
    await client.sendIgnoringError("MKD tmp");
    console.log("Uploading tmp/restart.txt …");
    await client.uploadFrom(join(root, "tmp", "restart.txt"), "tmp/restart.txt");

    console.log(
      "\n✓ Uploaded. Passenger will extract the bundle on restart.\n",
    );
  } catch (err) {
    console.error("\nFTP deploy failed:", err.message || err);
    process.exitCode = 1;
  } finally {
    client.close();
    try {
      unlinkSync(bundleAbs);
    } catch {
      /* ignore */
    }
  }
}

main();
