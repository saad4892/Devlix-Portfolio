/** List FTP root so we can set FTP_REMOTE_DIR correctly. */
import { Client } from "basic-ftp";
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  try {
    const raw = readFileSync(join(root, ".env.deploy"), "utf8");
    for (const line of raw.split("\n")) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const i = t.indexOf("=");
      if (i === -1) continue;
      const k = t.slice(0, i).trim();
      let v = t.slice(i + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  } catch (e) {
    console.error("Need .env.deploy", e.message);
    process.exit(1);
  }
}

loadEnv();

const client = new Client(30_000);
try {
  await client.access({
    host: process.env.FTP_HOST,
    port: Number(process.env.FTP_PORT || 21),
    user: process.env.FTP_USER,
    password: process.env.FTP_PASSWORD,
    secure: String(process.env.FTP_SECURE || "false").toLowerCase() === "true",
  });
  console.log("PWD:", await client.pwd());
  const list = await client.list();
  for (const e of list) {
    console.log(`${e.isDirectory ? "DIR " : "FILE"} ${e.name}`);
  }
} catch (err) {
  console.error("Probe failed:", err.message || err);
  process.exitCode = 1;
} finally {
  client.close();
}
