import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const checker = fileURLToPath(new URL("./check-links.mjs", import.meta.url));

function checkLinks(hrefs) {
  const root = mkdtempSync(join(tmpdir(), "portfolio-links-"));
  try {
    mkdirSync(join(root, "dist/projects"), { recursive: true });
    writeFileSync(join(root, "dist/projects/index.html"), "<h1>Projects</h1>");
    writeFileSync(join(root, "dist/index.html"), hrefs.map(href => `<a href="${href}">Link</a>`).join("\n"));
    return spawnSync(process.execPath, [checker], { cwd: root, encoding: "utf8" });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("valid same-origin links pass and external links are ignored", () => {
  const result = checkLinks([
    "/projects/#section",
    "https://iamreyansh.online/projects?source=profile",
    "https://example.com/missing",
    "//example.com/also-missing",
    "#local-section",
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /across 2 static routes/);
});

test("reports a missing target on an absolute same-origin link", () => {
  const missing = "https://iamreyansh.online/projects/missing";
  const result = checkLinks([missing]);
  assert.equal(result.status, 1, result.stderr);
  assert.ok(result.stderr.includes(`index.html -> ${missing}`), result.stderr);
});
