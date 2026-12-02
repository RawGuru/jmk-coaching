import { hasAdsConsent } from "./ads-consent.js";
import { canMeasureGoogleAds, GOOGLE_ADS_CONVERSION } from "./google-ads-config.js";

// Call only after Formspree accepts an application. The service name is the
// only application field sent to Google; contact details and answers stay out.
// Consent, deployment environment, and hostname must all allow measurement.
export function reportConversion(program) {
  return new Promise((resolve) => {
    if (
      !canMeasureGoogleAds() ||
      !hasAdsConsent() ||
      typeof window.gtag !== "function"
    ) {
      resolve();
      return;
    }

    let done = false;
    let timer;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve();
    };

    // Ads blockers, network failures, and third-party errors must never turn a
    // successfully delivered application into an error or delay it indefinitely.
    timer = setTimeout(finish, 1000);
    try {
      window.gtag("event", "conversion", {
        send_to: GOOGLE_ADS_CONVERSION,
        program,
        transport_type: "beacon",
        event_callback: finish,
        event_timeout: 1000,
      });
    } catch {
      finish();
    }
  });
}

// Kept for existing imports. Opening or refreshing /call is never a new lead,
// even if a legacy NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION variable still exists.
export function reportCallConversion() {
  return Promise.resolve();
}
