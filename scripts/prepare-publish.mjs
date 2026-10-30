/**
 * Assembles ./publish — only files to FTP to InterServer.
 * Server runs install + build (Linux .next). Do not upload local .next.
 *
 * Usage: npm run build  (or: npm run pack)
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "publish");

if (existsSync(out)) rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const dir of ["src", "public"]) {
  const abs = join(root, dir);
  if (existsSync(abs)) {
    cpSync(abs, join(out, dir), { recursive: true });
  }
}

for (const file of [
  "package-lock.json",
  "next.config.mjs",
  "server.js",
  "jsconfig.json",
]) {
  const abs = join(root, file);
  if (existsSync(abs)) cpSync(abs, join(out, file));
}

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
pkg.scripts = {
  build: "next build",
  start: "node server.js",
};
delete pkg.devDependencies;
writeFileSync(join(out, "package.json"), JSON.stringify(pkg, null, 2) + "\n");

writeFileSync(
  join(out, "server-update.sh"),
  `#!/usr/bin/env bash
# After FTP: run on InterServer (Node terminal / SSH)
set -euo pipefail
cd "$(dirname "$0")"
echo "==> npm install"
npm install --omit=dev
echo "==> next build"
npm run build
echo "==> Passenger restart"
mkdir -p tmp
touch tmp/restart.txt
echo "✓ Live."
`,
  { encoding: "utf8" },
);

writeFileSync(
  join(out, "README-PUBLISH.txt"),
  `1. FTP everything in this folder to the Node app root
2. Add .env on the server (MONGODB_URI, JWT_SECRET, …)
3. bash server-update.sh
`,
  { encoding: "utf8" },
);

console.log("✓ publish/ ready — FTP this folder, then bash server-update.sh on server");
