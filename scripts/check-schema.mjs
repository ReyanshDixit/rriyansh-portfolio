import { readFileSync, readdirSync, statSync } from "node:fs";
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
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) failures.push(`${relative(root, file)}: expected one JSON-LD graph, found ${blocks.length}`);
  for (const block of blocks) {
    try {
      const data = JSON.parse(block[1]);
      if (data["@context"] !== "https://schema.org" || !Array.isArray(data["@graph"])) failures.push(`${relative(root, file)}: graph shape is invalid`);
      const ids = new Set(data["@graph"].map((node) => node["@id"]).filter(Boolean));
      for (const node of data["@graph"]) {
        for (const value of Object.values(node)) {
          if (value && typeof value === "object" && !Array.isArray(value) && "@id" in value && !ids.has(value["@id"])) failures.push(`${relative(root, file)}: unresolved @id ${value["@id"]}`);
        }
      }
    } catch { failures.push(`${relative(root, file)}: JSON-LD is not valid JSON`); }
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Verified connected JSON-LD graphs across ${htmlFiles.length} static routes.`);
