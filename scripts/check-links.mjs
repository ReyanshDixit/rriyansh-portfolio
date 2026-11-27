import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, relative } from "node:path";

const root = resolve("dist");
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
    if (!link.startsWith("/") || link.startsWith("//")) continue;
    const pathname = link.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    const target = pathname === "/" ? resolve(root, "index.html") : pathname.includes(".") ? resolve(root, pathname.slice(1)) : resolve(root, pathname.slice(1), "index.html");
    if (!existsSync(target)) failures.push(`${relative(root, file)} -> ${link}`);
  }
}
if (failures.length) {
  console.error(`Broken internal links:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`Verified internal links across ${htmlFiles.length} static routes.`);
