import assert from "node:assert/strict";
import worker from "../worker/index.js";
const assets = new Map([
  ["/projects/junit-triage", ["JUnit Triage", "text/html", 200]],
  ["/projects/motionweb", ["MotionWeb", "text/html", 200]],
  ["/sitemap.xml", ["Sitemap", "application/xml", 200]],
  ["/", ["HTML", "text/html", 200]],
  ["/terms-of-service", ["Terms", "text/html", 200]],
  ["/fr/projects/invoice-model-fine-tuning", ["French article", "text/html", 200]],
  ["/assets/portfolio-CFzjvtap.css", ["CSS", "text/css", 200]],
  ["/downloads/example.pdf", ["PDF", "application/pdf", 200]],
  ["/favicon.ico", ["Icon", "image/x-icon", 200]],
  ["/assets/reyansh-tab-r.png", ["Tab Icon", "image/png", 200]],
  ["/assets/portfolio-share-editorial.png", ["Share Card", "image/png", 200]],
  ["/cymatic", ["Visual demo", "text/html", 200]],
]);
let assetCalls = 0;
const env = { BUILD_SHA: "test-sha", ASSETS: { fetch: async request => {
  assetCalls += 1;
  const [body, type, status] = assets.get(new URL(request.url).pathname) || ["Not found", "text/html", 404];
  return new Response(request.method === "HEAD" ? null : body, { status, headers: { "content-type": type } });
} } };
const run = (path, init) => worker.fetch(new Request(new URL(path, "https://iamreyansh.online"), init), env);
const visit = await run("/api/visit", { method: "POST" });
assert.equal(visit.status, 204);
assert.equal(await visit.text(), "");
assert.equal(visit.headers.get("cache-control"), "no-store");
const health = await run("/api/health");
const body = await health.json();
assert.equal(health.status, 200);
assert.equal(body.status, "ok");
assert.equal(body.buildSha, "test-sha");
assert.ok(body.timestamp);
assert.equal((await run("/api/health", {method: "HEAD"})).body, null);
assert.equal((await run("/api/health", {method: "POST"})).status, 405);
assert.equal((await run("/api/not-registered")).status, 404);
assert.equal(assetCalls, 0);

for (const [input, target] of [
  ["http://www.iamreyansh.online/terms/?utm_source=qa", "https://iamreyansh.online/terms-of-service?utm_source=qa"],
  ["/fr/projects/invoice-model-fine-tuning/", "https://iamreyansh.online/fr/projects/invoice-model-fine-tuning"],
  ["/projects/api-to-mcp-generator/?ref=demo", "https://iamreyansh.online/projects/mcp-api-bridge?ref=demo"],
  ["/fr/projects/api-to-mcp-generator", "https://iamreyansh.online/fr/projects/mcp-api-bridge"],
  ["/hi-latn/projects/api-to-mcp-generator", "https://iamreyansh.online/hi-latn/projects/mcp-api-bridge"],
  ["/privacy/", "https://iamreyansh.online/privacy-policy"],
]) {
  const response = await run(input);
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), target);
}
for (const slug of ["junit-triage", "motionweb"]) {
  const response = await run("/projects/" + slug);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("Permissions-Policy"), /camera=\(\)/);
  assert.equal(response.headers.get("X-Frame-Options"), "DENY");
}
assert.equal((await run("/sitemap.xml")).headers.get("Cache-Control"), "public, max-age=86400");
assert.equal((await run("/cymatic")).headers.get("X-Frame-Options"), "SAMEORIGIN");
const localized = await run("/fr/projects/invoice-model-fine-tuning");
assert.equal(await localized.text(), "French article");
assert.equal(localized.headers.get("X-Frame-Options"), "DENY");
assert.match(localized.headers.get("Content-Security-Policy"), /frame-ancestors 'none'/);
assert.match(localized.headers.get("Strict-Transport-Security"), /max-age=31536000/);
assert.equal(localized.headers.get("X-Robots-Tag"), null);
assert.equal((await run("/projects/does-not-exist")).status, 404);
assert.equal((await run("/fr/projects/does-not-exist", {method: "HEAD"})).status, 404);
assert.equal((await run("/not-found.png")).status, 404);
assert.equal((await run("/downloads/example.pdf")).headers.get("X-Robots-Tag"), "noindex, follow");
assert.equal((await run("/cymatic")).headers.get("X-Robots-Tag"), "noindex, follow");
assert.equal((await run("/assets/portfolio-CFzjvtap.css")).headers.get("Cache-Control"), "public, max-age=31536000, immutable");
for (const path of ["/logo-embed", "/logo-embed.html", "/assets/logo-animation.mp4"]) {
  const retired = await run(path);
  assert.equal(retired.status, 404);
  assert.equal(retired.headers.get("X-Frame-Options"), "DENY");
  assert.equal(retired.headers.get("X-Robots-Tag"), "noindex, follow");
}
for (const path of ["/favicon.ico", "/assets/reyansh-tab-r.png", "/assets/portfolio-share-editorial.png"]) {
  const asset = await run(path);
  assert.equal(asset.status, 200);
  assert.match(asset.headers.get("Cache-Control"), /max-age=3600/);
}
console.log("Verified API contracts, canonical redirects, localized assets, real 404s, and response headers.");
