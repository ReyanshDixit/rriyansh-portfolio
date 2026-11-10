function cookie(name: string) {
  return document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1) ?? "";
}

function visitorId() {
  const current = cookie("rd_vid");
  if (current) return current;
  const id = crypto.randomUUID();
  document.cookie = `rd_vid=${id}; Max-Age=31536000; Path=/; SameSite=Lax`;
  return id;
}

export function reportVisit() {
  const connection = (navigator as Navigator & {
    connection?: {
      type?: string;
      effectiveType?: string;
      downlink?: number;
      rtt?: number;
    };
  }).connection;

  document.cookie = "rd_seen=1; Max-Age=31536000; Path=/; SameSite=Lax";

  const payload = {
    visitorId: visitorId(),
    path: `${location.pathname}${location.search}${location.hash}`,
    referrer: document.referrer,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${window.screen.width}x${window.screen.height}`,
    connectionType: connection?.type ?? "",
    effectiveType: connection?.effectiveType ?? "",
    downlink: connection?.downlink ?? null,
    rtt: connection?.rtt ?? null,
    mobile: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent),
  };

  fetch("/api/visit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => undefined);
}
