import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const browser = await chromium.launch();
const projects = [["JUnit Triage", "junit-triage"], ["MotionWeb", "motionweb"]];

try {
  for (const [width, height, reducedMotion] of [[1440, 900, "no-preference"], [390, 844, "reduce"], [320, 640, "no-preference"]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(origin);
    await page.getByRole("heading", { name: "Working on this project", exact: true }).waitFor();
    await page.getByRole("button", { name: "View Preview: JUnit Triage" }).waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const title = page.locator("#text-projects-title");
    assert.equal(await title.innerText(), "Working on this project");
    assert.equal(await page.locator("#model-diagrams svg").count(), 5);
    if (reducedMotion === "no-preference") {
      await page.getByRole("button", { name: "Pause diagrams" }).click();
      assert.equal(await page.locator(".model-step-flow").first().evaluate(el => getComputedStyle(el).animationPlayState), "paused");
      await page.getByRole("button", { name: "Play diagrams" }).click();
    }
    for (const [name, slug] of projects) {
      const trigger = page.getByRole("button", { name: "View Preview: " + name, exact: true });
      await trigger.click();
      const dialog = page.getByRole("dialog", { name });
      const timeline = dialog.getByRole("slider");
      await timeline.waitFor();
      if (reducedMotion === "reduce") {
        assert.equal(await timeline.inputValue(), "719");
        await dialog.getByRole("button", { name: "Play" }).click();
      }
      await page.waitForFunction(() => {
        const slider = document.querySelector("dialog input");
        return slider && Number(slider.value) > 1 && Number(slider.value) < 719;
      });
      await dialog.getByRole("button", { name: "Pause" }).click();
      await timeline.press("End");
      assert.equal(await timeline.inputValue(), "719");
      await dialog.getByText(slug === "motionweb" ? "MP4 ready" : "One new regression").waitFor();
      assert.equal(await dialog.getByRole("link", { name: "View Case Study" }).getAttribute("href"), "/projects/" + slug);
      const metrics = await dialog.evaluate(el => ({
        width: el.clientWidth, overflow: el.scrollWidth - el.clientWidth,
        documentOverflow: document.documentElement.scrollWidth - window.innerWidth,
      }));
      console.log(name, width, reducedMotion, metrics);
      assert.ok(metrics.overflow <= 1 && metrics.documentOverflow <= 1);
      if (width >= 1200) assert.ok(metrics.width > 800);
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.ok(await trigger.evaluate(el => el === document.activeElement));
    }
    for (const [name, slug] of projects) {
      const response = await page.goto(origin + "/projects/" + slug);
      assert.equal(response.status(), 200);
      await page.getByRole("heading", { level: 1, name, exact: true }).waitFor();
      await page.getByRole("combobox").selectOption("hi-Latn");
      await page.waitForURL(origin + "/hi-latn/projects/" + slug);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
