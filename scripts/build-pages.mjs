import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "fs";
import { spawnSync } from "child_process";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const web = join(root, "apps", "web");
const out = join(web, "out");
const uploads = join(root, "apps", "api", "public", "uploads");
const SITE = "https://nileblr.com";
const API = process.env.LOCAL_API_URL || "http://localhost:4000";

const rcopy = (src, dest) => {
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
};

const env = {
  ...process.env,
  STATIC_EXPORT: "1",
  API_URL: API,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "https://nile-api-ni-lee.vercel.app",
  NEXT_PUBLIC_SITE_URL: SITE
};

console.log("Building static export (reads CMS from " + API + ")…");
const build = spawnSync("npx", ["next", "build"], { cwd: web, env, stdio: "inherit", shell: true });
if (build.status !== 0) process.exit(build.status || 1);

if (!existsSync(out)) throw new Error("out/ missing after build");

rcopy(uploads, join(out, "uploads"));
console.log("media copied:", readdirSync(join(out, "uploads")).length, "entries");

const STATIC_REDIRECTS = [
  { from: "/online-classes", to: "/instructor-led-online-language-training" },
  { from: "/languages", to: "/courses-offered" },
  { from: "/sanskrit", to: "/courses-offered" },
  { from: "/enquiry-form", to: "/enquiry" },
  { from: "/portfolio", to: "/our-gallery" },
  { from: "/portfolio/nile-gallery", to: "/our-gallery" }
];

const normalize = (p) => {
  let s = (p || "").trim().toLowerCase();
  if (!s.startsWith("/")) s = "/" + s;
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return s;
};

async function dbRedirects() {
  try {
    const res = await fetch(API + "/api/redirects", { headers: { accept: "application/json" } });
    const json = await res.json();
    return (json.data || []).filter((r) => r && r.active !== false && r.from && r.to);
  } catch {
    return [];
  }
}

const seen = new Set();
let written = 0;
for (const r of [...STATIC_REDIRECTS, ...(await dbRedirects())]) {
  const from = normalize(r.from);
  const to = normalize(r.to);
  if (!from || from.includes("*") || seen.has(from)) continue;
  seen.add(from);
  const dir = join(out, ...from.split("/").filter(Boolean));
  mkdirSync(dir, { recursive: true });
  const dest = SITE + to + "/";
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>` +
      `<link rel="canonical" href="${dest}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=${to}/">` +
      `<script>location.replace(${JSON.stringify(to + "/")})</script></head>` +
      `<body>Redirecting to <a href="${to}/">${to}/</a>…</body></html>\n`
  );
  written++;
}
console.log("redirect pages:", written);

writeFileSync(join(out, "CNAME"), "nileblr.com\n");
writeFileSync(join(out, ".nojekyll"), "");
console.log("Done. Publish apps/web/out to the gh-pages branch.");
