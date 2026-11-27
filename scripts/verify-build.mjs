import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, relative } from "node:path";

const root = resolve("dist");
if (!existsSync(root)) throw new Error("dist is missing. Run npm run build first.");

const htmlFiles = [];
function walk(directory) {
  for (const name of readdirSync(directory)) {
    const path = resolve(directory, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name === "index.html") htmlFiles.push(path);
  }
}
walk(root);

const failures = [];
const canonicalUrls = new Set();
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const label = relative(root, file);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  const h1Count = (html.match(/<h1(?:\s|>)/g) ?? []).length;
  if (!title) failures.push(`${label}: missing title`);
  if (!canonical) failures.push(`${label}: missing canonical`);
  if (!description) failures.push(`${label}: missing description`);
  if (!html.includes('<html lang="en-IN">')) failures.push(`${label}: missing en-IN language`);
  if (h1Count !== 1) failures.push(`${label}: expected one H1, found ${h1Count}`);
  if (!json) failures.push(`${label}: missing JSON-LD`);
  else { try { JSON.parse(json); } catch { failures.push(`${label}: invalid JSON-LD`); } }
  if (canonical && canonicalUrls.has(canonical)) failures.push(`${label}: duplicate canonical ${canonical}`);
  if (canonical) canonicalUrls.add(canonical);
}

const sitemap = readFileSync(resolve(root, "sitemap.xml"), "utf8");
for (const canonical of canonicalUrls) if (!sitemap.includes(`<loc>${canonical}</loc>`)) failures.push(`sitemap: missing ${canonical}`);
if (!existsSync(resolve(root, "image-sitemap.xml"))) failures.push("image sitemap is missing");
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Verified ${htmlFiles.length} static HTML routes, metadata, JSON-LD, and sitemaps.`);
