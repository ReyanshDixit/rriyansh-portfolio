import { useState } from "react";
import { analyticsAllowed, analyticsAvailable, saveAnalyticsConsent } from "../../lib/optionalAnalytics";

export function AnalyticsPreferences() {
  const [enabled, setEnabled] = useState(analyticsAllowed);
  if (!analyticsAvailable) return null;
  return <section className="consent-manager" aria-labelledby="analytics-choice-title">
    <h2 id="analytics-choice-title">Optional Google Analytics</h2>
    <p>Off unless you choose to allow it. It measures page views and interactions with the model case study. This is separate from optional visit reporting.</p>
    <button type="button" onClick={() => { saveAnalyticsConsent(!enabled); setEnabled(analyticsAllowed()); }}>
      {enabled ? "Turn off Google Analytics" : "Allow Google Analytics"}
    </button>
  </section>;
}
