/**
 * Passenger / cPanel Node.js Selector entry for InterServer (and similar hosts).
 * Startup file in cPanel → Setup Node.js App: server.js
 *
 * Also applies CI deploy bundles: if deploy-bundle.tar.gz is present in the
 * app root, extract it before boot (avoids FTP CWD failures on Next.js
 * `.segments` directories).
 */
const { createServer } = require("http");
const { parse } = require("url");
const { existsSync, unlinkSync } = require("fs");
const { join } = require("path");
const { execSync } = require("child_process");
const next = require("next");

const root = __dirname;
const bundlePath = join(root, "deploy-bundle.tar.gz");

function applyDeployBundle() {
  if (!existsSync(bundlePath)) return;
  console.log("[deploy] Extracting deploy-bundle.tar.gz …");
  try {
    execSync("tar -xzf deploy-bundle.tar.gz", {
      cwd: root,
      stdio: "inherit",
    });
    unlinkSync(bundlePath);
    console.log("[deploy] Bundle applied and removed.");
  } catch (err) {
    console.error("[deploy] Failed to extract bundle:", err);
    throw err;
  }
}

applyDeployBundle();

const port = Number(process.env.PORT) || 3000;
const hostname = process.env.HOSTNAME || "0.0.0.0";
const app = next({ dev: false, hostname, port, dir: root });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => {
      const parsedUrl = parse(req.url, true);
      handle(req, res, parsedUrl);
    }).listen(port, hostname, (err) => {
      if (err) throw err;
      console.log(`> Ready on http://${hostname}:${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start Next.js", err);
    process.exit(1);
  });
