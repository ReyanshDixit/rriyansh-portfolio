import { setTimeout as delay } from 'node:timers/promises';
import { startFlow } from 'lighthouse';
import puppeteer, { KnownDevices } from 'puppeteer-core';

const url = 'http://127.0.0.1:4173/';
const budget = 200;
const trigger = '.consent-banner .consent-actions button[aria-expanded]';
const preferences = '.consent-banner .consent-preferences';

// A navigation-only Lighthouse run cannot measure INP. Wait for the build's
// private preview, then record a real input on its hydrated privacy preferences.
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
  await page.evaluateOnNewDocument((selector) => {
    localStorage.removeItem('portfolio-consent');
    const probe = window.__portfolioInpProbe = { longTasks: [], events: [], click: null };
    const isTrigger = (element) => element instanceof Element && Boolean(element.closest(selector));
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        probe.longTasks.push({ start: entry.startTime, duration: entry.duration });
      }
    }).observe({ type: 'longtask', buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.interactionId) continue;
        probe.events.push({
          type: entry.name,
          preferencesTrigger: isTrigger(entry.target),
          duration: entry.duration,
          inputDelay: entry.processingStart - entry.startTime,
          processing: entry.processingEnd - entry.processingStart,
          presentation: Math.max(0, entry.startTime + entry.duration - entry.processingEnd),
        });
      }
    }).observe({ type: 'event', durationThreshold: 16 });
    document.addEventListener('click', (event) => {
      if (event.isTrusted && isTrigger(event.target)) probe.click = event.timeStamp;
    }, { capture: true });
  }, trigger);
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const requestUrl = new URL(request.url());
    return requestUrl.origin === new URL(url).origin || ['data:', 'blob:'].includes(requestUrl.protocol)
      ? request.continue()
      : request.abort();
  });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForSelector(trigger, { visible: true });
  if (await page.$(preferences)) throw new Error('Privacy preferences should start closed');

  // Model CPU load in the browser, since simulated network throttling does not
  // model the measured interaction itself.
  const session = await page.createCDPSession();
  await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  // Exercise the preferences button in its loaded state. Fail rather than wait indefinitely
  // for a page that never settles, and don't disable its ordinary animations.
  await page.waitForFunction(() => document.fonts.status === 'loaded', { timeout: 5_000 });
  const waitForQuietMainThread = async () => {
    const started = await page.evaluate(() => performance.now());
    await page.waitForFunction((when) => {
      const lastTask = window.__portfolioInpProbe.longTasks.at(-1);
      const lastEnd = lastTask ? lastTask.start + lastTask.duration : 0;
      return performance.now() - Math.max(when, lastEnd) >= 300;
    }, { timeout: 5_000, polling: 50 }, started);
  };
  await waitForQuietMainThread();

  const flow = await startFlow(page, {
    config: { extends: 'lighthouse:default', settings: {
      onlyAudits: ['interaction-to-next-paint'],
      disableScreenEmulation: true,
      throttlingMethod: 'provided',
    } },
  });
  await flow.startTimespan({ name: 'Open privacy preferences' });
  await waitForQuietMainThread();
  await page.tap(trigger);
  await page.waitForSelector(preferences, { visible: true });
  if (await page.$eval(trigger, button => button.getAttribute('aria-expanded')) !== 'true') {
    throw new Error('Privacy preferences trigger did not expand');
  }
  // Keep recording through the frame presenting the expanded preferences.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await flow.endTimespan();

  const { click, events, longTasks } = await page.evaluate(() => window.__portfolioInpProbe);
  if (click === null) throw new Error('No trusted click reached the privacy preferences trigger');
  const nearbyLongTasks = longTasks
    .filter(({ start, duration }) => start + duration >= click - 100 && start <= click + 1_000)
    .map(({ start, duration }) => ({ offsetMs: Math.round(start - click), durationMs: Math.round(duration) }));
  console.log('Privacy preferences timing:', JSON.stringify({ events, nearbyLongTasks }));

  const { steps } = await flow.createFlowResult();
  const inp = steps[0]?.lhr.audits['interaction-to-next-paint']?.numericValue;
  if (!Number.isFinite(inp) || inp <= 0) throw new Error('Lighthouse did not measure interaction latency');
  if (inp > budget) throw new Error(`Privacy preferences INP ${inp} ms exceeds the ${budget} ms budget`);
  console.log(`Privacy preferences INP: ${inp} ms (budget: ${budget} ms)`);
} finally {
  await browser.close();
}
