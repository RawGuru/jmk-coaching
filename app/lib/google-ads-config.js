// Public identifiers read from the connected JMKerestes Coaching account on
// 2026-12-02. They identify the website "Submit lead form" action; they are not
// credentials. Environment overrides remain available for a future migration.
export const GOOGLE_TAG_ID =
  process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "AW-18601921291";
export const GOOGLE_ADS_CONVERSION =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION ||
  "AW-18601921291/xmlQCPOMxcEdEIuWi6ZF";

export const GOOGLE_ADS_CONFIGURED =
  /^AW-\d+$/.test(GOOGLE_TAG_ID) &&
  /^AW-\d+\/[A-Za-z0-9_-]+$/.test(GOOGLE_ADS_CONVERSION) &&
  GOOGLE_ADS_CONVERSION.startsWith(`${GOOGLE_TAG_ID}/`);

// This value is injected from VERCEL_ENV by next.config.mjs. NODE_ENV is not
// sufficient: local production builds and Preview must never send real leads.
const IS_PRODUCTION = process.env.NEXT_PUBLIC_VERCEL_ENV === "production";
const LIVE_HOSTS = new Set(["jmkerestes.com", "www.jmkerestes.com"]);

export function canMeasureGoogleAds() {
  return Boolean(
    IS_PRODUCTION &&
      GOOGLE_ADS_CONFIGURED &&
      typeof window !== "undefined" &&
      LIVE_HOSTS.has(window.location.hostname)
  );
}
