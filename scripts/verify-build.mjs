import { existsSync, readFileSync, readdirSync } from "node:fs";
import { posix, relative, resolve, sep } from "node:path";
import { securityTxtExpiryError } from "./check-security-txt.mjs";

const root = resolve("dist");
const site = "https://iamreyansh.online";
if (!existsSync(root)) throw new Error("dist is missing. Run npm run build first.");

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? walk(path) : entry.name === "index.html" ? [path] : [];
  });
}

function decode(value) {
  const entities = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (text, key) => {
    if (!key.startsWith("#")) return entities[key.toLowerCase()] || text;
    const hex = key[1].toLowerCase() === "x";
    const code = Number.parseInt(key.slice(hex ? 2 : 1), hex ? 16 : 10);
    return code <= 0x10ffff ? String.fromCodePoint(code) : text;
  });
}

function attrs(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
    .map(([, key, d, s]) => [key.toLowerCase(), decode(d ?? s)]));
}
function supportedLanguage(tag) {
  try { return Intl.getCanonicalLocales(tag)[0]?.toLowerCase(); }
  catch { return undefined; }
}

const failures = [];
const sizing = [];
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
for (const file of walk(root)) {
  const html = readFileSync(file, "utf8");
  const label = relative(root, file).split(sep).join("/");
  const path = label === "index.html" ? "/" : "/" + posix.dirname(label);
  const url = site + path;
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || "";
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => attrs(tag));
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => attrs(tag));
  const title = decode(head.match(/<title\b[^>]*>([^<]*)<\/title>/i)?.[1] || "").trim();
  const description = metas.find(meta => meta.name === "description")?.content?.trim();
  const canonical = links.filter(link => link.rel === "canonical");
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || "";
  if (!links.some(link => link.rel === "icon" && link.href === "/assets/reyansh-tab-r.png")) {
    failures.push(`${label}: static browser-tab icon is missing`);
  }
  if (/(?:site-boot-logo|stacked-r\.svg|reyansh-tab-r\.png|logo-embed|logo-animation\.mp4)/i.test(body)) {
    failures.push(`${label}: retired branding or a tab-only logo is present in page content`);
  }
  const lang = supportedLanguage(attrs(html.match(/<html\b[^>]*>/i)?.[0] || "").lang || "");
  const json = head.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i)?.[1];
  const h1Count = (html.match(/<h1(?:\s|>)/gi) ?? []).length;

  if (!title || titles.has(title.toLowerCase())) failures.push(`${label}: empty or duplicate title: ${title}`);
  else titles.add(title.toLowerCase());
  if (!description || descriptions.has(description.toLowerCase())) failures.push(`${label}: empty or duplicate description`);
  else descriptions.add(description.toLowerCase());
  if (title.length > 60 || (description && (description.length < 150 || description.length > 160))) {
    sizing.push(`${path}: title ${title.length}, description ${description?.length || 0}`);
  }
  if (canonical.length !== 1 || canonical[0]?.href !== url) failures.push(`${label}: expected one self-canonical: ${url}`);
  for (const [key, value] of Object.entries({
    "og:url": url, "og:image": site + "/assets/portfolio-share-editorial.png", "og:image:type": "image/png",
    "og:image:secure_url": site + "/assets/portfolio-share-editorial.png", "og:image:width": "1200", "og:image:height": "630",
    "twitter:card": "summary_large_image", "twitter:image": site + "/assets/portfolio-share-editorial.png",
  })) {
    const values = metas.filter(meta => (meta.property || meta.name) === key);
    if (values.length !== 1 || values[0].content !== value) failures.push(`${label}: invalid ${key}`);
  }
  if (metas.some(meta => /^og:video(?::|$)/.test(meta.property || "") || /^twitter:player(?::|$)/.test(meta.name || ""))) {
    failures.push(`${label}: legacy video tags compete with the static share preview`);
  }
  if (!lang) failures.push(`${label}: missing or invalid HTML language`);
  if (!metas.some(meta => meta.name === "viewport" && /width\s*=\s*device-width/.test(meta.content || ""))) {
    failures.push(`${label}: missing responsive viewport`);
  }
  if (metas.some(meta => meta.name === "robots" && /\bnoindex\b/i.test(meta.content || ""))) {
    failures.push(`${label}: noindex page is in the generated searchable route set`);
  }
  if (h1Count !== 1) failures.push(`${label}: expected one H1, found ${h1Count}`);
  if (!json) failures.push(`${label}: missing JSON-LD`);
  else {
    try {
      const graph = JSON.parse(json)["@graph"] ?? [];
      if (path === "/") {
        const profile = graph.find(node => node["@type"] === "ProfilePage" && node.url === site + "/");
        const owner = graph.find(node => node["@type"] === "Person" && node["@id"] === profile?.mainEntity?.["@id"]);
        if (owner?.name !== "Reyansh Dixit") failures.push(`${label}: profile schema must identify Reyansh Dixit as the main entity`);
        if (!/AI Engineer in Faridabad/i.test(title) ||
            !/Faridabad, Haryana/i.test(description ?? "") ||
            owner?.jobTitle !== "AI Engineer and Full-Stack Developer" ||
            owner?.homeLocation?.name !== "Faridabad, Haryana, India") {
          failures.push(`${label}: homepage search metadata and profile must identify the AI role and Faridabad location`);
        }
      }
    } catch {
      failures.push(`${label}: invalid JSON-LD`);
    }
  }
  const alternates = new Map();
  for (const link of links.filter(link => link.rel === "alternate" && link.hreflang)) {
    const language = link.hreflang === "x-default" ? "x-default" : supportedLanguage(link.hreflang);
    if (!language || !link.href?.startsWith(site + "/") || alternates.has(language)) {
      failures.push(`${label}: invalid or duplicate hreflang ${link.hreflang}`);
    } else {
      alternates.set(language, link.href);
    }
  }
  if (!alternates.has("x-default") || alternates.get(lang) !== url) {
    failures.push(`${label}: expected x-default and a self-referencing ${lang} alternate`);
  }
  pages.set(url, { label, lang, alternates });
}

for (const [url, page] of pages) {
  for (const [language, href] of page.alternates) {
    const target = pages.get(href);
    if (!target) {
      failures.push(`${page.label}: hreflang points to a noncanonical or missing route: ${href}`);
    } else if ((language !== "x-default" && target.lang !== language) || target.alternates.get(page.lang) !== url) {
      failures.push(`${page.label}: mismatched or nonreciprocal hreflang: ${language} -> ${href}`);
    }
  }
}

const homeHtml = readFileSync(resolve(root, "index.html"), "utf8");
const retiredPath = /^(?:\/(?:[a-z]{2}(?:-[a-z]+)?))?\/(?:projects|work)(?:\/|$)/i;
for (const [url, page] of pages) {
  if (retiredPath.test(new URL(url).pathname)) failures.push(`${page.label}: retired project route should not be published`);
  const pageHtml = readFileSync(resolve(root, page.label), "utf8");
  if (/href="(?:https:\/\/iamreyansh\.online)?(?:\/[a-z]{2}(?:-[a-z]+)?)?\/(?:projects|work)(?:[\/"?#]|$)/i.test(pageHtml)) {
    failures.push(`${page.label}: contains a link to a retired project route`);
  }
}
if (/id="(?:text-projects-title|model-work)"/.test(homeHtml)) {
  failures.push("homepage: still contains a retired project showcase");
}
for (const route of ["/skills", "/contact", "/terms-of-service", "/privacy-policy", "/case-studies/assistant-finetune", "/case-studies/mcp-lens"]) {
  if (!pages.has(site + route)) failures.push(`missing standalone route ${route}`);
}
const contactDock = homeHtml.match(/<nav[^>]+aria-label="Social links"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
for (const origin of ["https://github.com/", "https://www.linkedin.com/", "https://wa.me/", "https://mail.google.com/"]) {
  if (!contactDock.includes(`href="${origin}`)) failures.push(`homepage contact dock is missing ${origin}`);
}
const homeFooter = homeHtml.match(/<footer[^>]+class="paper-footer"[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? "";
if (!homeFooter.includes("All Rights Reserved") || /<a\b/.test(homeFooter)) {
  failures.push("homepage footer should contain only the copyright notice");
}
const landing = homeHtml.match(/<section id="home"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";
if (!landing.includes('<h1 id="intro-title">Introduction</h1>')) {
  failures.push("homepage: missing the Introduction headline");
}
if (landing.includes('src="/media/reyansh-portrait.webp"')) {
  failures.push("homepage: portrait must not appear in the landing intro");
}
if (!homeHtml.includes('"image":"https://iamreyansh.online/media/reyansh-portrait.webp"')) {
  failures.push("homepage structured data: missing profile portrait");
}
const imageMap = readFileSync(resolve(root, "image-sitemap.xml"), "utf8");
if (!imageMap.includes("https://iamreyansh.online/media/reyansh-portrait.webp")) failures.push("image sitemap: missing profile portrait");

const sitemap = readFileSync(resolve(root, "sitemap.xml"), "utf8");
const locations = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(([, value]) => decode(value));
const listed = new Set(locations);
if (locations.length !== listed.size) failures.push("sitemap: contains duplicate canonical URLs");
for (const url of pages.keys()) if (!listed.has(url)) failures.push(`sitemap: missing ${url}`);
for (const url of listed) if (!pages.has(url)) failures.push(`sitemap: noncanonical or missing page ${url}`);
if (!existsSync(resolve(root, "image-sitemap.xml"))) failures.push("image sitemap is missing");
if (!existsSync(resolve(root, "llms.txt"))) failures.push("llms.txt is missing");
const securityTxt = resolve(root, ".well-known/security.txt");
if (!existsSync(securityTxt)) failures.push(".well-known/security.txt is missing");
else {
  const expiryError = securityTxtExpiryError(readFileSync(securityTxt, "utf8"));
  if (expiryError) failures.push(`.well-known/security.txt: ${expiryError}`);
}
for (const file of ["favicon.ico", "assets/reyansh-tab-r.png", "assets/portfolio-share-editorial.png"]) {
  if (!existsSync(resolve(root, file))) failures.push(`missing brand asset: ${file}`);
}
for (const file of ["logo-embed.html", "favicon.svg", "apple-touch-icon.png", "assets/stacked-r.svg", "assets/logo-preview.png", "assets/logo-poster.png", "assets/logo-animation.mp4", "assets/logo-player.js", "assets/portfolio-share-silver-r.png"]) {
  if (existsSync(resolve(root, file))) failures.push(`retired brand asset is still published: ${file}`);
}
if (sizing.length) console.warn(`Editorial metadata length review (target: title ≤60, description 150–160):\n${sizing.join("\n")}`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Verified ${pages.size} HTML routes, unique metadata, reciprocal language links, schema, and sitemap parity.`);
