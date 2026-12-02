import { canMeasureGoogleAds, GOOGLE_TAG_ID } from "./google-ads-config.js";

export const ADS_CONSENT_KEY = "jmk_ad_measurement_v1";
export const ADS_CONSENT_EVENT = "jmk-ad-measurement-change";
const SCRIPT_ID = "jmk-google-ads-tag";
let memoryChoice = null;
let useMemoryChoice = false;

const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
};
const MEASUREMENT_ONLY = {
  ...DENIED,
  ad_storage: "granted",
  ad_user_data: "granted",
};

export function getAdsConsent() {
  if (typeof window === "undefined") return null;
  if (useMemoryChoice) return memoryChoice;
  try {
    const stored = window.localStorage.getItem(ADS_CONSENT_KEY);
    memoryChoice = stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    // A visitor can still choose for this page when browser storage is blocked.
  }
  return memoryChoice;
}

export function hasAdsConsent() {
  return getAdsConsent() === "granted";
}

export function setAdsConsent(choice) {
  if (typeof window === "undefined" || !["granted", "denied"].includes(choice)) {
    return;
  }
  memoryChoice = choice;
  try {
    window.localStorage.setItem(ADS_CONSENT_KEY, choice);
    useMemoryChoice = false;
  } catch {
    // The in-memory choice still applies until this page is reloaded.
    useMemoryChoice = true;
  }
  window.dispatchEvent(new Event(ADS_CONSENT_EVENT));
}

// Google basic consent mode: defaults precede config, and the external tag is
// loaded only after an affirmative choice. Advertising personalization and
// Google Analytics storage remain denied. No form answers or contact details
// are passed to Google.
// https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic
export function syncGoogleAdsConsent() {
  if (!canMeasureGoogleAds() || typeof document === "undefined") return false;

  const granted = hasAdsConsent();
  if (!granted) {
    if (window.__jmkGoogleAdsInitialized && typeof window.gtag === "function") {
      window.gtag("consent", "update", { ...DENIED });
    }
    return false;
  }

  if (!window.__jmkGoogleAdsInitialized) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", { ...DENIED });
    window.gtag("set", "ads_data_redaction", true);
    window.gtag("consent", "update", { ...MEASUREMENT_ONLY });
    window.gtag("js", new Date());
    window.gtag("config", GOOGLE_TAG_ID, {
      send_page_view: false,
      allow_ad_personalization_signals: false,
    });
    window.__jmkGoogleAdsInitialized = true;
  } else {
    window.gtag("consent", "update", { ...MEASUREMENT_ONLY });
  }

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
    document.head.appendChild(script);
  }
  return true;
}
