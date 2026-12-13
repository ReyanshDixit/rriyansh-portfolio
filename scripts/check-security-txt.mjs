// This repository publishes the Expires field as a UTC RFC 3339 timestamp.
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;

export function securityTxtExpiryError(text, now = Date.now()) {
  const expiries = [...text.matchAll(/^Expires:[ \t]*([^\r\n]*)/gim)];
  if (expiries.length !== 1) return "expected exactly one Expires field";

  const expiry = expiries[0][1].trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(expiry)) {
    return "Expires must be a UTC timestamp such as 2027-06-13T00:00:00Z";
  }

  const ms = Date.parse(expiry);
  if (!Number.isFinite(ms) || new Date(ms).toISOString() !== expiry.replace(/Z$/, ".000Z")) {
    return "Expires is not a valid calendar date and time";
  }
  if (ms <= now) return "Expires must be in the future";
  if (ms - now >= YEAR_MS) return "Expires must be less than one year in the future";
  return null;
}
