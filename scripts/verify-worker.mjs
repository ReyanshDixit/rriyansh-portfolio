import worker from "../worker/index.js";

const originalFetch = globalThis.fetch;
let outbound = 0;
globalThis.fetch = async () => { outbound += 1; return new Response("ok", { status: 200 }); };
const env = { TELEGRAM_BOT_TOKEN: "test", TELEGRAM_CHAT_ID: "test", ASSETS: { fetch: async () => new Response("asset") } };

await worker.fetch(new Request("https://iamreyansh.online/api/visit", { method: "POST", headers: { "content-type": "application/json", cookie: "portfolio-consent=rejected" }, body: JSON.stringify({ consent: "rejected" }) }), env);
if (outbound !== 0) throw new Error("Rejected consent triggered an outbound notification.");
await worker.fetch(new Request("https://iamreyansh.online/api/visit", { method: "POST", headers: { "content-type": "application/json", cookie: "portfolio-consent=accepted" }, body: JSON.stringify({ consent: "accepted", visitorId: "test" }) }), env);
if (outbound !== 1) throw new Error("Accepted consent did not trigger exactly one outbound notification.");
globalThis.fetch = originalFetch;
console.log("Verified server-side consent enforcement for visit reporting.");
