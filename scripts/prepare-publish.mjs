/**
 * Completes ./publish after Next.js writes the production build there.
 * The build output must be preserved for FTP deployment.
 *
 * Usage: npm run build  (or: npm run pack)
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "publish");

mkdirSync(out, { recursive: true });

for (const dir of ["src", "public"]) {
  const abs = join(root, dir);
  if (existsSync(abs)) {
    cpSync(abs, join(out, dir), { recursive: true });
  }
}

for (const file of [
  "package-lock.json",
  "next.config.mjs", "postcss.config.mjs",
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
echo "âœ“ Live."
`,
  { encoding: "utf8" },
);

writeFileSync(
  join(out, "README-PUBLISH.txt"),
  `1. Upload this folder as /publish inside the Node app root; it contains the local production build.
2. Keep server.js, package.json, node_modules, and .env.local in the Node app root.
3. Restart the Node app after uploading.
`,
  { encoding: "utf8" },
);

console.log("âœ“ publish/ ready â€” FTP this folder, then bash server-update.sh on server");
