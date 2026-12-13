// The tag is absent by default. Old "visit reporting" consent is not reused.
const consentKey = "portfolio-google-analytics-v1";
type AnalyticsWindow = Window & { dataLayer?: unknown[] };
const web = window as AnalyticsWindow;
const readMeta = (name: string) => document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content;
const id = readMeta("portfolio-google-tag");
const endpoint = readMeta("portfolio-tag-server");
const isGa = Boolean(id?.startsWith("G-"));
const destinations = ["case_study_open", "source_open"] as const;
type EventName = typeof destinations[number] | "model_language_changed";
const consentNames = { ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied" } as const;
let initialized = false;

export const analyticsAvailable = Boolean(id && /^(G|GTM)-[A-Z0-9]{4,20}$/.test(id));
export function analyticsAllowed() {
  try { return window.localStorage.getItem(consentKey) === "yes"; } catch { return false; }
}
function layer() { return web.dataLayer ??= []; }
function command(..._args: unknown[]) { layer().push(arguments); }
function settings(enabled: boolean) { return { ...consentNames, analytics_storage: enabled ? "granted" : "denied" }; }
function currentPage() { return location.origin + location.pathname; }

function start() {
  if (!id || !analyticsAvailable || !analyticsAllowed()) return;
  Reflect.set(web, `ga-disable-${id}`, false);
  if (initialized) {
    command("consent", "update", settings(true));
    return;
  }
  initialized = true;
  // Basic Consent Mode: nothing is downloaded until the visitor explicitly opts in.
  command("consent", "default", settings(false));
  command("consent", "update", settings(true));
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  if (isGa) {
    command("js", new Date());
    command("config", id, {
      send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:currentPage(), page_referrer:"",
      ...(endpoint ? { server_container_url:endpoint } : {}),
    });
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    command("event", "page_view", { page_location:currentPage(), page_referrer:"" });
  } else {
    layer().push({ event:"gtm.js", "gtm.start":Date.now() });
    layer().push({ event:"portfolio_ready" }, { event:"portfolio_page_view", page_location:currentPage(), page_referrer:"" });
    script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  }
  document.head.appendChild(script);
}

export function saveAnalyticsConsent(enabled: boolean) {
  try { window.localStorage.setItem(consentKey, enabled ? "yes" : "no"); } catch { return; }
  if (enabled) start();
  else if (initialized) {
    Reflect.set(web, `ga-disable-${id}`, true);
    command("consent", "update", settings(false));
    // Reload without the vendor script after revocation.
    window.location.reload();
  }
}

export function measure(name: EventName, language?: string) {
  if (!analyticsAvailable || !analyticsAllowed() || !initialized) return;
  const data = {
    page_location:currentPage(), page_referrer:"",
    ...(language && /^[A-Za-z-]{2,12}$/.test(language) ? { study_language:language } : {}),
  };
  if (isGa) command("event", name, data);
  else layer().push({ event:name, ...data });
}

export function initializeAnalytics() {
  if (!analyticsAvailable) return;
  start();
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const item = event.target.closest<HTMLAnchorElement>("a[data-measure]")?.dataset.measure;
    const name = destinations.find(value => value === item);
    if (name) measure(name);
  });
}
