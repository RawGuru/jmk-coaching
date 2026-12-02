import test from "node:test";
import assert from "node:assert/strict";
import { copyFile, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Import unchanged application modules in a temporary ESM package. Each test
// gets an independent build environment and consent state; no browser, Google,
// or Formspree network request is made by these fixtures.
async function loadMeasurement(t, environment = "production", overrides = {}) {
  const directory = await mkdtemp(join(tmpdir(), "jmk-measurement-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await writeFile(join(directory, "package.json"), '{"type":"module"}');
  await Promise.all(["ads-consent.js", "google-ads-config.js", "conversion.js"].map((name) =>
    copyFile(new URL(`../app/lib/${name}`, import.meta.url), join(directory, name))
  ));
  const values = {
    NEXT_PUBLIC_VERCEL_ENV: environment,
    NEXT_PUBLIC_GOOGLE_TAG_ID: "",
    NEXT_PUBLIC_GOOGLE_ADS_CONVERSION: "",
    NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION: "AW-18601921291/xmlQCPOMxcEdEIuWi6ZF",
    ...overrides,
  };
  const previous = Object.fromEntries(Object.keys(values).map((key) => [key, process.env[key]]));
  Object.assign(process.env, values);
  try {
    const [consent, conversion, config] = await Promise.all([
      import(pathToFileURL(join(directory, "ads-consent.js"))),
      import(pathToFileURL(join(directory, "conversion.js"))),
      import(pathToFileURL(join(directory, "google-ads-config.js"))),
    ]);
    return { ...consent, ...conversion, ...config };
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

function browser(t, { hostname = "www.jmkerestes.com", data = new Map(), blockedStorage = false } = {}) {
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  const scripts = [];
  const window = new EventTarget();
  window.location = { hostname };
  window.localStorage = {
    getItem(key) {
      if (blockedStorage) throw new Error("Storage unavailable");
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      if (blockedStorage) throw new Error("Storage unavailable");
      data.set(key, value);
    },
  };
  globalThis.window = window;
  globalThis.document = {
    getElementById: (id) => scripts.find((script) => script.id === id),
    createElement: (name) => ({ tagName: name }),
    head: { appendChild: (script) => scripts.push(script) },
  };
  t.after(() => {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  });
  return { window, scripts, data, commands: () => (window.dataLayer || []).map((args) => [...args]) };
}

test("an undecided visitor loads no Google script and sends no conversion", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  assert.equal(m.getAdsConsent(), null);
  assert.equal(m.syncGoogleAdsConsent(), false);
  await m.reportConversion("Private virtual coaching");
  assert.equal(b.scripts.length, 0);
  assert.equal(b.window.gtag, undefined);
});

test("Decline persists and prevents measurement even if another gtag exists", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  const calls = [];
  b.window.gtag = (...args) => calls.push(args);
  m.setAdsConsent("denied");
  assert.equal(b.data.get(m.ADS_CONSENT_KEY), "denied");
  assert.equal(m.syncGoogleAdsConsent(), false);
  await m.reportConversion("Private virtual coaching");
  assert.equal(b.scripts.length, 0);
  assert.deepEqual(calls, []);
});

test("Allow loads one tag with consent defaults before config and no page-load lead", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  m.setAdsConsent("granted");
  assert.equal(m.syncGoogleAdsConsent(), true);
  m.syncGoogleAdsConsent();
  const commands = b.commands();
  assert.equal(b.scripts.length, 1);
  assert.equal(b.scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=AW-18601921291");
  assert.deepEqual(commands[0], ["consent", "default", {
    ad_storage: "denied", ad_user_data: "denied",
    ad_personalization: "denied", analytics_storage: "denied",
  }]);
  const grantedIndex = commands.findIndex((c) => c[0] === "consent" && c[1] === "update");
  const configIndex = commands.findIndex((c) => c[0] === "config");
  assert.ok(grantedIndex > 0 && grantedIndex < configIndex);
  assert.equal(commands[grantedIndex][2].ad_storage, "granted");
  assert.equal(commands[grantedIndex][2].ad_personalization, "denied");
  assert.equal(commands[grantedIndex][2].analytics_storage, "denied");
  assert.equal(commands[configIndex][2].send_page_view, false);
  assert.equal(commands.filter((c) => c[0] === "config").length, 1);
  assert.equal(commands.filter((c) => c[0] === "event").length, 0);
});

test("Preview and local builds never load tags or send events after Allow", async (t) => {
  for (const environment of ["preview", "development", ""]) {
    const m = await loadMeasurement(t, environment);
    const b = browser(t);
    const calls = [];
    b.window.gtag = (...args) => calls.push(args);
    m.setAdsConsent("granted");
    assert.equal(m.syncGoogleAdsConsent(), false, environment);
    await m.reportConversion("Combat fundamentals");
    assert.equal(b.scripts.length, 0, environment);
    assert.deepEqual(calls, [], environment);
  }
});

test("a production build on localhost or a Vercel URL never reports real leads", async (t) => {
  const m = await loadMeasurement(t);
  for (const hostname of ["localhost", "127.0.0.1", "preview.vercel.app"]) {
    const b = browser(t, { hostname });
    const calls = [];
    b.window.gtag = (...args) => calls.push(args);
    m.setAdsConsent("granted");
    assert.equal(m.syncGoogleAdsConsent(), false, hostname);
    await m.reportConversion("Combat fundamentals");
    assert.equal(b.scripts.length, 0, hostname);
    assert.deepEqual(calls, [], hostname);
  }
});

test("a consented application sends one conversion to the verified website action", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  m.setAdsConsent("granted");
  m.syncGoogleAdsConsent();
  const events = [];
  b.window.gtag = (...args) => {
    events.push(args);
    args[2].event_callback();
  };
  await m.reportConversion("Combat fundamentals");
  assert.equal(events.length, 1);
  assert.deepEqual(events[0].slice(0, 2), ["event", "conversion"]);
  assert.equal(events[0][2].send_to, "AW-18601921291/xmlQCPOMxcEdEIuWi6ZF");
  assert.equal(events[0][2].program, "Combat fundamentals");
  assert.deepEqual(Object.keys(events[0][2]).sort(),
    ["event_callback", "event_timeout", "program", "send_to", "transport_type"]);
});

test("withdrawing consent blocks future applications and updates Google consent", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  m.setAdsConsent("granted");
  m.syncGoogleAdsConsent();
  m.setAdsConsent("denied");
  assert.equal(m.syncGoogleAdsConsent(), false);
  await m.reportConversion("Private virtual coaching");
  const commands = b.commands();
  assert.equal(commands.filter((c) => c[0] === "event").length, 0);
  assert.equal(commands.at(-1)[1], "update");
  assert.ok(Object.values(commands.at(-1)[2]).every((value) => value === "denied"));
});

test("allowing later does not replay an application made without consent", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  await m.reportConversion("Private virtual coaching");
  m.setAdsConsent("granted");
  m.syncGoogleAdsConsent();
  assert.equal(b.commands().filter((c) => c[0] === "event").length, 0);
});

test("saved consent works on a new page and a saved decline remains off", async (t) => {
  const m = await loadMeasurement(t);
  const data = new Map([[m.ADS_CONSENT_KEY, "granted"]]);
  const b = browser(t, { data });
  assert.equal(m.syncGoogleAdsConsent(), true);
  assert.equal(b.scripts.length, 1);
  data.set(m.ADS_CONSENT_KEY, "denied");
  const nextPage = browser(t, { data });
  assert.equal(m.syncGoogleAdsConsent(), false);
  assert.equal(nextPage.scripts.length, 0);
});

test("blocked browser storage still requires an affirmative in-page choice", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t, { blockedStorage: true });
  assert.equal(m.syncGoogleAdsConsent(), false);
  m.setAdsConsent("granted");
  assert.equal(m.syncGoogleAdsConsent(), true);
  assert.equal(b.scripts.length, 1);
  m.setAdsConsent("denied");
  assert.equal(m.hasAdsConsent(), false);
});

test("opening the call page never creates a lead, including with a legacy env value", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  m.setAdsConsent("granted");
  m.syncGoogleAdsConsent();
  await m.reportCallConversion();
  await m.reportCallConversion();
  assert.equal(b.commands().filter((c) => c[0] === "event").length, 0);
});

test("a full browser store still applies a changed choice for the current page", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t, { data: new Map([[m.ADS_CONSENT_KEY, "denied"]]) });
  b.window.localStorage.setItem = () => { throw new Error("Quota exceeded"); };
  assert.equal(m.hasAdsConsent(), false);
  m.setAdsConsent("granted");
  assert.equal(m.hasAdsConsent(), true);
  assert.equal(m.syncGoogleAdsConsent(), true);
  m.setAdsConsent("denied");
  assert.equal(m.hasAdsConsent(), false);
});

test("mismatched configured identifiers fail closed", async (t) => {
  const m = await loadMeasurement(t, "production", { NEXT_PUBLIC_GOOGLE_TAG_ID: "AW-123" });
  const b = browser(t);
  m.setAdsConsent("granted");
  assert.equal(m.GOOGLE_ADS_CONFIGURED, false);
  assert.equal(m.syncGoogleAdsConsent(), false);
  await m.reportConversion("Private virtual coaching");
  assert.equal(b.scripts.length, 0);
});

test("a third-party tag exception never rejects a successful application", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  m.setAdsConsent("granted");
  b.window.gtag = () => { throw new Error("Tag blocked"); };
  await assert.doesNotReject(m.reportConversion("Private virtual coaching"));
});

test("a tag that never calls back releases the application after the bounded timeout", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  m.setAdsConsent("granted");
  b.window.gtag = () => {};
  const originalSetTimeout = globalThis.setTimeout;
  const originalClearTimeout = globalThis.clearTimeout;
  const delays = [];
  globalThis.setTimeout = (callback, delay) => {
    delays.push(delay);
    queueMicrotask(callback);
    return 1;
  };
  globalThis.clearTimeout = () => {};
  try {
    await m.reportConversion("Private virtual coaching");
    assert.deepEqual(delays, [1000]);
  } finally {
    globalThis.setTimeout = originalSetTimeout;
    globalThis.clearTimeout = originalClearTimeout;
  }
});

test("server rendering is inert without browser globals", async (t) => {
  const m = await loadMeasurement(t);
  const b = browser(t);
  delete globalThis.window;
  delete globalThis.document;
  assert.equal(m.syncGoogleAdsConsent(), false);
  await assert.doesNotReject(m.reportConversion("Private virtual coaching"));
  assert.equal(b.scripts.length, 0);
});
