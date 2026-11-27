const REDIRECTS = new Map([["/terms", "/terms-of-service"], ["/tos", "/terms-of-service"], ["/privacy", "/privacy-policy"]]);
const STATIC_ROUTES = new Set(["/", "/skills", "/projects", "/services", "/certificates", "/contact", "/insights", "/tools/rag-chunk-estimator", "/privacy-policy", "/terms-of-service", "/accessibility"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cleanPath = url.pathname.replace(/\/+$/, "") || "/";
    const redirect = REDIRECTS.get(cleanPath);
    if (redirect) return Response.redirect(new URL(redirect, url), 301);
    if (url.pathname === "/api/health") return Response.json({ status: "ok", buildSha: env.BUILD_SHA || "unknown", timestamp: new Date().toISOString() }, { headers: { "cache-control": "no-store" } });
    if (url.pathname === "/api/visit") return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
    const dynamicContent = cleanPath.startsWith("/services/") || cleanPath.startsWith("/projects/") || cleanPath.startsWith("/insights/");
    if (request.method === "GET" && !url.pathname.includes(".") && !STATIC_ROUTES.has(cleanPath) && !dynamicContent) {
      const notFound = await env.ASSETS.fetch(new Request(new URL("/404.html", url), request));
      return new Response(notFound.body, { status: 404, headers: notFound.headers });
    }
    return env.ASSETS.fetch(request);
  },
};
