import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const browser = await chromium.launch();

try {
  for (const [width, height, reducedMotion] of [[1440, 900, "no-preference"], [390, 844, "reduce"], [320, 640, "no-preference"]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(origin);
    assert.equal(response?.status(), 200);
    await page.getByRole("heading", { name: "Introduction", exact: true }).waitFor();
    await page.getByRole("heading", { name: "How I Work", exact: true }).waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));

    const typography = await page.evaluate(() => {
      const style = (query) => {
        const value = getComputedStyle(document.querySelector(query));
        return {
          family: value.fontFamily.split(",")[0].replaceAll('"', ""),
          size: value.fontSize,
          weight: value.fontWeight,
          style: value.fontStyle,
          opticalSize: value.fontOpticalSizing,
        };
      };
      return {
        body: style("#home .intro-editorial-lead"),
        headline: style("#home h1"),
        button: style("#projects .portfolio-case-btn"),
        contact: style("#home .intro-rotating-contact"),
        paragraphs: [...document.querySelectorAll("#home p, #projects p, #how-i-work p")].map(node => {
          const css = getComputedStyle(node);
          return [css.fontFamily, css.fontSize, css.fontWeight, css.lineHeight, css.letterSpacing];
        }),
        loaded: [...document.fonts]
          .filter(font => font.status === "loaded")
          .map(font => font.family.replaceAll('"', "")),
      };
    });
    assert.deepEqual(typography.body, {
      family: "Anthropic Serif", size: "16px", weight: "400", style: "normal", opticalSize: "auto",
    });
    assert.deepEqual(typography.headline, {
      family: "Figtree", size: "25px", weight: "400", style: "normal", opticalSize: "auto",
    });
    for (const [family, ...metrics] of typography.paragraphs) {
      assert.match(family, /^"Anthropic Serif".*"Source Serif 4"/);
      assert.deepEqual(metrics, ["16px", "400", "27.2px", "normal"]);
    }
    assert.equal(typography.button.family, "Inter");
    assert.equal(typography.contact.family, "Inter");
    assert.ok(typography.loaded.includes("Source Serif 4"), "The bundled serif should load in CI");
    assert.ok(typography.loaded.includes("Inter"), "The bundled UI font should load");
    assert.ok(typography.loaded.includes("Figtree"), "Figtree should be loaded");

    const contact = page.locator("#home .intro-rotating-contact");
    assert.equal(await contact.count(), 1);
    const destination = new URL(await contact.getAttribute("href"));
    assert.ok(["github.com", "www.linkedin.com", "wa.me", "mail.google.com"].includes(destination.hostname));
    const footer = page.locator("footer.paper-footer");
    assert.equal(await footer.innerText(), "© All Rights Reserved");
    assert.equal(await footer.getByRole("link").count(), 0);

    assert.equal(await page.locator("#text-projects-title, #model-work, #model-diagrams").count(), 0);
    await page.getByRole("heading", { name: "Projects", exact: true }).waitFor();
    assert.equal(await page.getByRole("button", { name: /^View Preview:/ }).count(), 0);
    const links = await page.locator("#projects .portfolio-case-btn").evaluateAll(nodes =>
      nodes.map(node => node.getAttribute("href")));
    assert.equal(new Set(links).size, links.length);
    assert.ok(links.includes("/case-studies/mcp-lens"));
    assert.ok(links.includes("/case-studies/shopgrade"));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    for (const [slug, repo] of [["assistant-finetune", "Finetune-KEYE"], ["stationpulse", "StationPulse"]]) {
      const path = "/case-studies/" + slug;
      assert.ok(links.includes(path));
      const study = await page.goto(origin + path);
      assert.equal(study?.status(), 200);
      await page.locator(".case-study-section p").first().waitFor();
      const github = "https://github.com/ReyanshDixit/" + repo;
      assert.equal(await page.getByRole("link", { name: "View on GitHub" }).getAttribute("href"), github);
      const evidence = await page.locator(".case-study-evidence a").evaluateAll(nodes => nodes.map(node => node.href));
      assert.ok(evidence.length >= 2 && evidence.every(href =>
        href.startsWith(github + "/blob/") && /\/blob\/[a-f0-9]{40}\//.test(href)));
      const result = await page.evaluate(async () => {
        await document.fonts.ready;
        const family = selector => getComputedStyle(document.querySelector(selector)).fontFamily.split(",")[0].replaceAll('"', "");
        const second = document.querySelector(".case-study-section p + p");
        return {
          prose: [".case-study-lead", ".case-study-section p"].map(family),
          ui: ["h1", ".case-study-section h2", "figcaption", ".portfolio-case-btn", "th"].map(family),
          gap: Math.round(second.getBoundingClientRect().top - second.previousElementSibling.getBoundingClientRect().bottom),
          image: document.querySelector(".case-study-figure img").naturalWidth > 0,
          fits: document.documentElement.scrollWidth <= window.innerWidth + 1,
        };
      });
      assert.deepEqual(result, {
        prose: ["Anthropic Serif", "Anthropic Serif"],
        ui: ["Figtree", "Figtree", "Inter", "Inter", "Inter"],
        gap: 12, image: true, fits: true,
      });
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
