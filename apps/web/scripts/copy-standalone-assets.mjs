import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const standaloneApp = path.join(root, ".next", "standalone", "apps", "web");

fs.cpSync(path.join(root, ".next", "static"), path.join(standaloneApp, ".next", "static"), { recursive: true });

const publicDir = path.join(root, "public");
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, path.join(standaloneApp, "public"), { recursive: true });
}

console.log("Copied static assets into .next/standalone/apps/web");
