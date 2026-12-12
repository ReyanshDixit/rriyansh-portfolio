import { setTimeout as delay } from 'node:timers/promises';
import { startFlow } from 'lighthouse';
import puppeteer, { KnownDevices } from 'puppeteer-core';

const url = 'http://127.0.0.1:4173/';
const budget = 200;
const menu = 'details.intro-doc-menu';
const trigger = menu + ' > summary[aria-label="More profile actions"]';

// A navigation-only Lighthouse run cannot measure INP. Wait for the build's
// private preview, then record a real input to its hydrated profile menu.
const deadline = Date.now() + 15_000;
for (;;) {
  const response = await fetch(url, { signal: AbortSignal.timeout(1_000) }).catch(() => null);
  if (response?.ok) {
    await response.body?.cancel();
    break;
  }
  if (Date.now() > deadline) throw new Error('Portfolio preview did not start');
  await delay(250);
}

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true,
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  await page.emulate(KnownDevices['Pixel 5']);
  await page.evaluateOnNewDocument(() => localStorage.setItem('portfolio-consent', 'rejected'));
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const requestUrl = new URL(request.url());
    return requestUrl.origin === new URL(url).origin || ['data:', 'blob:'].includes(requestUrl.protocol)
      ? request.continue()
      : request.abort();
  });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForSelector(trigger, { visible: true });
  if (await page.$(menu + '[open]')) throw new Error('Profile menu should start closed');

  // Model CPU load in the browser, since simulated network throttling does not
  // model the measured interaction itself.
  const session = await page.createCDPSession();
  await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const flow = await startFlow(page, {
    config: { extends: 'lighthouse:default', settings: {
      onlyAudits: ['interaction-to-next-paint'],
      disableScreenEmulation: true,
      throttlingMethod: 'provided',
    } },
  });
  await flow.startTimespan({ name: 'Open profile actions' });
  await page.tap(trigger);
  await page.waitForSelector(menu + '[open]');
  // Keep recording through the frame presenting the updated menu.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await flow.endTimespan();

  const { steps } = await flow.createFlowResult();
  const inp = steps[0]?.lhr.audits['interaction-to-next-paint']?.numericValue;
  if (!Number.isFinite(inp) || inp <= 0) throw new Error('Lighthouse did not measure interaction latency');
  if (inp > budget) throw new Error(`Profile menu INP ${inp} ms exceeds the ${budget} ms budget`);
  console.log(`Profile menu INP: ${inp} ms (budget: ${budget} ms)`);
} finally {
  await browser.close();
}
