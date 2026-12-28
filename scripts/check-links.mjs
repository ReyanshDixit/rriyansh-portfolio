import { readFileSync, readdirSync, statSync } from "node:fs";
import { posix, resolve, relative, sep } from "node:path";

const root = resolve("dist");
const site = new URL("https://iamreyansh.online");
const htmlFiles = [];
function walk(directory) {
  for (const name of readdirSync(directory)) {
    const path = resolve(directory, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name === "index.html") htmlFiles.push(path);
  }
}
walk(root);
if (!htmlFiles.length) throw new Error("No static routes found. Run npm run build first.");

function isFile(path) {
  try { return statSync(path).isFile(); }
  catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return false;
    throw error;
  }
}

const failures = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const route = posix.dirname(relative(root, file).split(sep).join("/"));
  // The worker serves canonical page URLs without a trailing slash.
  const base = new URL(route === "." ? "/" : "/" + route, site);
  const links = [...html.matchAll(/\shref\s*=\s*(?:"([^"]+)"|'([^']+)')/gi)].map((match) => match[1] ?? match[2]);
  for (const link of links) {
    if (link.startsWith("#")) continue;
    const targetUrl = URL.parse(link, base);
    if (!targetUrl || targetUrl.origin !== site.origin) continue;
    const pathname = targetUrl.pathname.replace(/\/+$/, "") || "/";
    const target = resolve(root, "." + pathname);
    if (!isFile(target) && !isFile(resolve(target, "index.html")) && !isFile(target + ".html")) {
      failures.push(`${relative(root, file)} -> ${link}`);
    }
  }
}
if (failures.length) {
  console.error(`Broken internal links:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`Verified internal links across ${htmlFiles.length} static routes.`);
