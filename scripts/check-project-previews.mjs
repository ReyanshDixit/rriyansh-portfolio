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
        loaded: [...document.fonts]
          .filter(font => font.status === "loaded")
          .map(font => font.family.replaceAll('"', "")),
      };
    });
    assert.deepEqual(typography.body, {
      family: "DM Sans", size: "14px", weight: "400", style: "normal", opticalSize: "auto",
    });
    assert.deepEqual(typography.headline, {
      family: "Figtree", size: "25px", weight: "400", style: "normal", opticalSize: "auto",
    });
    assert.ok(typography.loaded.includes("DM Sans"), "DM Sans should be loaded");
    assert.ok(typography.loaded.includes("Figtree"), "Figtree should be loaded");

    const contact = page.locator("#home .intro-rotating-contact");
    assert.equal(await contact.count(), 1);
    const destination = new URL(await contact.getAttribute("href"));
    assert.ok(["github.com", "www.linkedin.com", "wa.me", "mail.google.com"].includes(destination.hostname));
    const footer = page.locator("footer.paper-footer");
    assert.equal(await footer.innerText(), "© All Rights Reserved");
    assert.equal(await footer.getByRole("link").count(), 0);

    assert.equal(await page.locator("#projects, #text-projects-title, #model-work, #model-diagrams").count(), 0);
    assert.equal(await page.getByRole("button", { name: /^View Preview:/ }).count(), 0);
    assert.equal(await page.getByRole("link", { name: /Projects|Case Studies/ }).count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
