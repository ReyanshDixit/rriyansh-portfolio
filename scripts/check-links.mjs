import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, relative } from "node:path";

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

const failures = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const links = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const link of links) {
    // Canonicals and some authored links use full URLs rather than a root path.
    // Check only this origin; external links and page-local anchors aren't assets.
    if (!link.startsWith("/") && !/^https?:\/\//i.test(link)) continue;
    const targetUrl = URL.parse(link, site);
    if (!targetUrl || targetUrl.origin !== site.origin) continue;
    const pathname = targetUrl.pathname.replace(/\/+$/, "") || "/";
    const target = pathname === "/" ? resolve(root, "index.html") : pathname.includes(".") ? resolve(root, pathname.slice(1)) : resolve(root, pathname.slice(1), "index.html");
    if (!existsSync(target)) failures.push(`${relative(root, file)} -> ${link}`);
  }
}
if (failures.length) {
  console.error(`Broken internal links:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`Verified internal links across ${htmlFiles.length} static routes.`);
