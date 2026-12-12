const HOST = "iamreyansh.online";
const ALIASES = new Map([
  ["/projects/api-to-mcp-generator", "/projects/mcp-api-bridge"],
  ["/fr/projects/api-to-mcp-generator", "/fr/projects/mcp-api-bridge"],
  ["/hi-latn/projects/api-to-mcp-generator", "/hi-latn/projects/mcp-api-bridge"],
  ["/terms", "/terms-of-service"], ["/tos", "/terms-of-service"], ["/privacy", "/privacy-policy"],
]);
const LOGO_PLAYER = "/logo-embed.html";
const LOGO_FILES = new Set(["/assets/stacked-r.svg", "/assets/logo-preview.png", "/assets/logo-animation.mp4", "/assets/logo-player.js", "/assets/logo-poster.png", "/favicon.ico", "/favicon.svg", "/apple-touch-icon.png"]);
const PLAYER_CSP = "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self'; media-src 'self'; frame-ancestors 'self' https://x.com https://*.x.com https://twitter.com https://*.twitter.com; base-uri 'none'; form-action 'none'";
const APIS = new Set(["/api/health", "/api/visit"]);
const DOWNLOAD = /\.(?:pdf|zip|csv|xlsx?|docx?|pptx?)$/i;
const IMMUTABLE = /^\/assets\/[^/]+-[A-Za-z0-9_-]{8,}\.(?:css|js|woff2|svg|webp|avif)$/;

// A strict proposal stays report-only until third-party and sandboxed previews are audited.
const CSP_REPORT_ONLY = [
  "default-src 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'none'",
  "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: https:",
  "font-src 'self' data:", "connect-src 'self'", "media-src 'self' blob:", "frame-src 'self' blob:",
].join("; ");

function headersFor(response, url, path) {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  if (url.protocol === "https:" && url.hostname === HOST) {
    headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  if (path === LOGO_PLAYER && response.ok && headers.get("content-type")?.includes("text/html")) {
    headers.delete("X-Frame-Options");
    headers.set("Content-Security-Policy", PLAYER_CSP);
    headers.delete("Content-Security-Policy-Report-Only");
    headers.set("Permissions-Policy", 'autoplay=(self "https://x.com" "https://twitter.com")');
  } else if (headers.get("content-type")?.includes("text/html")) {
    headers.set("X-Frame-Options", "DENY");
    headers.set("Content-Security-Policy", "frame-ancestors 'none'; object-src 'none'; base-uri 'self'");
    headers.set("Content-Security-Policy-Report-Only", CSP_REPORT_ONLY);
  }
  if (response.status >= 400 || path.startsWith("/api/") || DOWNLOAD.test(path) ||
      [LOGO_PLAYER, "/cymatic", "/cymatic.html", "/404", "/404.html"].includes(path)) {
    headers.set("X-Robots-Tag", "noindex, follow");
  }
  if ([200, 206, 304].includes(response.status) && IMMUTABLE.test(path)) {
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
  }
  if ([200, 206, 304].includes(response.status) && LOGO_FILES.has(path)) {
    headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const clean = path === "/logo-embed" ? LOGO_PLAYER : ALIASES.get(path) || path;
    const canonicalHost = url.hostname === HOST || url.hostname === "www." + HOST;
    const redirectHost = canonicalHost && (url.hostname !== HOST || url.protocol !== "https:");
    const isRead = request.method === "GET" || request.method === "HEAD";
    if (redirectHost || (isRead && clean !== url.pathname)) {
      const target = new URL(url);
      if (canonicalHost) {
        target.hostname = HOST;
        target.protocol = "https:";
        target.port = "";
      }
      if (isRead) target.pathname = clean;
      return Response.redirect(target, isRead ? 301 : 308);
    }
    let response;
    if (path === "/api/health" && isRead) {
      const opts = { headers: { "cache-control": "no-store", "content-type": "application/json" } };
      response = request.method === "HEAD" ? new Response(null, opts) : Response.json({
        status: "ok", buildSha: env.BUILD_SHA || "unknown", timestamp: new Date().toISOString(),
      }, opts);
    } else if (path === "/api/visit" && request.method === "POST") {
      response = new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
    } else if (APIS.has(path)) {
      response = new Response(null, {
        status: 405, headers: { "cache-control": "no-store", allow: path === "/api/health" ? "GET, HEAD" : "POST" },
      });
    } else if (path === "/api" || path.startsWith("/api/")) {
      response = new Response(null, { status: 404, headers: { "cache-control": "no-store" } });
    } else if (path === LOGO_PLAYER && isRead) {
      // The asset binding normalizes .html paths. Expose the exact social-player URL.
      const assetUrl = new URL("/logo-embed", url);
      response = await env.ASSETS.fetch(new Request(assetUrl, request));
    } else {
      // All generated routes, including translations, are served by the asset binding.
      // Wrangler's 404-page fallback preserves genuine 404 status at any URL depth.
      response = await env.ASSETS.fetch(request);
    }
    // Only aggregate operational fields; do not log IPs, URLs, query strings or referrers.
    if (env.PORTFOLIO_EDGE_LOGS === "1" && response.status >= 400 && (response.status >= 500 || Math.random() < .1)) {
      console.log(JSON.stringify({ event:"portfolio_http_error", status:response.status, kind:path.startsWith("/api/") ? "api" : "asset" }));
    }
    return headersFor(response, url, path);
  },
};
