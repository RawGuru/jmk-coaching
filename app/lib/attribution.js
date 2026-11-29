// Preserve first-visit context for the tab, plus the first explicitly tagged
// marketing visit. A direct/untagged visit must not mask later campaign tags.

const KEY = "jmk_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid", "msclkid"];

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const stored = sessionStorage.getItem(KEY);
    const existing = stored ? JSON.parse(stored) : null;
    if (existing && UTM_KEYS.some((key) => existing[key])) return;
    const params = new URLSearchParams(window.location.search);
    const tags = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) tags[k] = v;
    }
    if (existing && Object.keys(tags).length === 0) return;
    const data = existing || {
      landing_page: window.location.pathname,
      referrer: document.referrer || "",
      captured_at: new Date().toISOString(),
    };
    sessionStorage.setItem(KEY, JSON.stringify({ ...data, ...tags }));
  } catch {
    // sessionStorage unavailable (private mode, etc.) — skip silently.
  }
}

export function getAttribution() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
