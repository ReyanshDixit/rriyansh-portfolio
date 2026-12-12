import axe from "axe-core";
import { chromium } from "playwright";
import { setTimeout } from "node:timers/promises";

const url = "http://127.0.0.1:4173/";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
let ready = false;
for (let attempts = 0; attempts < 40 && !ready; attempts += 1) {
  try {
    ready = (await fetch(url, { signal: AbortSignal.timeout(500) })).ok;
  } catch (error) {
    if (!(error instanceof TypeError || error.name === "TimeoutError")) throw error;
  }
  if (!ready) await setTimeout(250);
}
if (!ready) throw new Error(`Portfolio preview did not start: ${url}`);

const browser = await chromium.launch(executablePath ? { executablePath } : {});
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "load" });
  await page.locator("#site-boot-logo").waitFor({ state: "detached" });
  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(() => window.axe.run());
  console.log(`axe-core ${results.testEngine.version}: ${results.passes.length} passing rules, ${results.violations.length} violations`);
  for (const violation of results.violations) {
    console.error(`[${violation.impact}] ${violation.id}: ${violation.help}`);
    for (const node of violation.nodes) console.error(`  ${node.target.join(" > ")}`);
  }
  if (results.violations.length > 0) process.exitCode = 1;
} finally {
  await browser.close();
}
