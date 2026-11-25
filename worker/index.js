const BOT_UA = /bot|crawl|spider|slurp|preview|facebookexternalhit|facebot|whatsapp|telegrambot|slackbot|discordbot|linkedinbot|embedly|quora|pinterest|vkshare|bingpreview|applebot/i;

function cookieValue(header, name) {
  const match = (header || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  if (!match) return "";

  try {
    return decodeURIComponent(match[1]);
  } catch {
    // Ignore malformed cookie encoding rather than failing the request.
    return "";
  }
}

function networkLabel(body = {}) {
  const type = String(body?.connectionType || "").toLowerCase();
  if (type === "cellular") return "Mobile data";
  if (type === "wifi") return "Wi-Fi";
  if (type === "ethernet") return "Office / wired network";
  if (type === "bluetooth") return "Bluetooth tether";
  if (body?.mobile) return "Mobile data (browser did not confirm Wi-Fi)";
  if (type) return type;
  return "Not shared by the browser";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/visit") {
      return handleVisit(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleVisit(request, env) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const token = env.TELEGRAM_BOT_TOKEN;
  const chat = env.TELEGRAM_CHAT_ID;
  if (!token || !chat) {
    return new Response(null, { status: 204 });
  }

  const userAgent = request.headers.get("user-agent") || "";
  if (BOT_UA.test(userAgent)) {
    return new Response(null, { status: 204 });
  }

  let body = {};
  try {
    const parsedBody = await request.json();
    if (parsedBody && typeof parsedBody === "object" && !Array.isArray(parsedBody)) {
      body = parsedBody;
    }
  } catch {
    // Invalid or empty JSON: continue with safe defaults.
  }

  const cf = request.cf || {};
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const place = [cf.city, cf.region, cf.country].filter(Boolean).join(", ") || "unknown";
  const visitor = String(body.visitorId || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40) || "new";
  const lines = [
    "Portfolio visit",
    `IP: ${ip}`,
    `Place: ${place}`,
    cf.latitude && cf.longitude ? `Near: ${cf.latitude}, ${cf.longitude}` : "",
    `Network: ${networkLabel(body)}`,
    body.effectiveType ? `Speed hint: ${String(body.effectiveType).slice(0, 40)}` : "",
    cf.asOrganization ? `Provider: ${cf.asOrganization}` : "",
    `Page: ${String(body.path || "/").slice(0, 180)}`,
    body.referrer ? `From: ${String(body.referrer).slice(0, 180)}` : "From: direct",
    `Device: ${String(body.screen || "").slice(0, 20)} ${body.mobile ? "mobile" : "desktop"}`.trim(),
    `Language: ${String(body.language || "").slice(0, 40)}`,
    `Timezone: ${String(body.timezone || cf.timezone || "").slice(0, 60)}`,
    `Visitor: ${visitor}`,
  ].filter(Boolean);

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chat,
        text: lines.join("\n"),
        disable_web_page_preview: true,
      }),
    });
  } catch {
    // A failed notify should not break the visit.
  }

  const headers = new Headers({ "cache-control": "no-store" });
  if (!cookieValue(request.headers.get("cookie"), "rd_vid")) {
    headers.append(
      "set-cookie",
      `rd_vid=${visitor}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`,
    );
  }
  return new Response(null, { status: 204, headers });
}
