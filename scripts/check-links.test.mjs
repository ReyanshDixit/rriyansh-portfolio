import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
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

function fixture(t, files) {
  const cwd = mkdtempSync(join(tmpdir(), "portfolio-link-check-"));
  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  for (const [name, markup] of Object.entries(files)) {
    const path = join(cwd, "dist", name);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, markup);
  }
  return spawnSync(process.execPath, [checker], { cwd, encoding: "utf8" });
}

test("allows dotted routes, relative links, and off-site URLs", (t) => {
  const result = fixture(t, {
    "index.html": '<a href="/project.v2">Project</a>',
    "project.v2/index.html": '<a href="nested">Nested</a>',
    "nested/index.html": '<a data-href="/not-a-link" href="https://example.com/off-site">External</a>',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /3 static routes/);
});

test("rejects missing relative links and paths beneath files", (t) => {
  const result = fixture(t, {
    "index.html": "",
    "asset.txt": "ordinary asset file",
    "project.v2/index.html": "<a href='missing'>Missing</a><a href='/asset.txt/child'>Invalid path</a>",
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /project\.v2[\\/]index\.html -> missing/);
  assert.match(result.stderr, /project\.v2[\\/]index\.html -> \/asset\.txt\/child/);
});
