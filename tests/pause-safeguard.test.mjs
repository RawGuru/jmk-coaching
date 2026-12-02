import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";

const source = fs.readFileSync(new URL("../marketing/google-ads-pause-safeguard.js", import.meta.url), "utf8");
const { runPauseSafeguard, SAFEGUARD_CONFIG } = vm.runInNewContext(
  source + "\n;({ runPauseSafeguard, SAFEGUARD_CONFIG });",
);

function harness(options = {}) {
  const calls = { selections: 0, ids: [], ranges: [], pauses: [], formats: [], forbidden: [] };
  function onlyReadMethods(object, label) {
    return new Proxy(object, {
      get(target, key) {
        if (!(key in target)) {
          calls.forbidden.push(label + "." + String(key));
          throw new Error("Unexpected API method: " + label + "." + String(key));
        }
        return target[key];
      },
    });
  }
  function makeCampaign(id, initialState = options.state || "ENABLED") {
    let state = initialState;
    return onlyReadMethods({
      getId: () => id,
      getStatsFor: (from, through) => {
        calls.ranges.push([from, through]);
        if (options.statsError) throw new Error("Stats unavailable");
        return { getCost: () => Object.hasOwn(options, "cost") ? options.cost : 40 };
      },
      isEnabled: () => state === "ENABLED",
      isPaused: () => state === "PAUSED",
      pause: () => {
        calls.pauses.push(id);
        if (options.pauseError) throw new Error("Pause result uncertain");
        state = "PAUSED";
      },
    }, "campaign");
  }
  const account = onlyReadMethods({
    getCustomerId: () => options.accountId || "290-671-6791",
    getCurrencyCode: () => options.currency || "USD",
    getTimeZone: () => options.timeZone || "America/New_York",
  }, "account");
  const campaigns = options.missing ? [] : [makeCampaign(options.campaignId || "24580351133")];
  if (options.extraCampaign) campaigns.push(makeCampaign("99999999999"));
  const adsApp = onlyReadMethods({
    currentAccount: () => account,
    campaigns: () => {
      calls.selections += 1;
      return onlyReadMethods({
        withIds: (ids) => {
          calls.ids = Array.from(ids);
          return {
            get: () => {
              let cursor = 0;
              return { hasNext: () => cursor < campaigns.length, next: () => campaigns[cursor++] };
            },
          };
        },
      }, "selector");
    },
  }, "AdsApp");
  const environment = {
    adsApp,
    // UTC date is Dec 3; account date is Dec 2. This detects timezone mistakes.
    now: new Date("2026-12-03T02:30:00Z"),
    formatDate: (date, timeZone, pattern) => {
      calls.formats.push({ timeZone, pattern });
      const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
        timeZone, year: "numeric", month: "2-digit", day: "2-digit",
      }).formatToParts(date).map(part => [part.type, part.value]));
      return parts.year + "-" + parts.month + "-" + parts.day;
    },
  };
  return {
    calls,
    run: (overrides = {}) => runPauseSafeguard(environment, {
      ...SAFEGUARD_CONFIG, experimentStartDate: "2026-12-01", ...overrides,
    }),
  };
}

const liveTestConfig = { dryRun: false, livePauseApproved: true };

test("replacement ships report-only with no inferred experiment start", () => {
  assert.equal(SAFEGUARD_CONFIG.dryRun, true);
  assert.equal(SAFEGUARD_CONFIG.livePauseApproved, false);
  assert.equal(SAFEGUARD_CONFIG.experimentStartDate, "");
  assert.equal(SAFEGUARD_CONFIG.pauseAtCost, 40);
  assert.equal(SAFEGUARD_CONFIG.reviewCheckpoint, 50);
  const h = harness();
  assert.equal(h.run({ experimentStartDate: "" }).reason, "experiment_start_required");
  assert.equal(h.calls.selections, 0);
});

test("wrong account exits before campaign selection", () => {
  const h = harness({ accountId: "999-999-9999" });
  assert.equal(h.run(liveTestConfig).reason, "account_not_allowlisted");
  assert.equal(h.calls.selections, 0);
  assert.deepEqual(h.calls.pauses, []);
});

test("wrong campaign ID is rejected even if the selector returns it", () => {
  const h = harness({ campaignId: "24580351134" });
  assert.equal(h.run(liveTestConfig).reason, "campaign_not_allowlisted");
  assert.deepEqual(h.calls.ranges, []);
  assert.deepEqual(h.calls.pauses, []);
});

test("dry run reports a would-pause decision without writing", () => {
  const h = harness();
  const result = h.run();
  assert.equal(result.status, "REPORT_ONLY");
  assert.equal(result.action, "WOULD_PAUSE");
  assert.equal(result.reason, "dry_run");
  assert.deepEqual(h.calls.pauses, []);
});

test("livePauseApproved must be explicit even when dryRun is false", () => {
  const h = harness();
  assert.equal(h.run({ dryRun: false }).reason, "live_pause_not_authorized");
  assert.deepEqual(h.calls.pauses, []);
});

test("missing or invalid start dates block all live requests", () => {
  for (const experimentStartDate of ["", undefined, "2026-02-29", "2026-13-01", "2026-12-00", "12/01/2026", "2026-12-01T00:00:00Z"]) {
    const h = harness();
    assert.equal(h.run({ ...liveTestConfig, experimentStartDate }).status, "BLOCKED");
    assert.equal(h.calls.selections, 0);
    assert.deepEqual(h.calls.pauses, []);
  }
});

test("a future account-local start date does not count earlier spend", () => {
  const h = harness();
  assert.equal(h.run({ ...liveTestConfig, experimentStartDate: "2026-12-03" }).reason, "experiment_not_started");
  assert.equal(h.calls.selections, 0);
});

test("cost must be finite, numeric and nonnegative", () => {
  for (const cost of [NaN, Infinity, -Infinity, -1, null, "40"]) {
    const h = harness({ cost });
    assert.equal(h.run(liveTestConfig).reason, "invalid_reported_cost");
    assert.deepEqual(h.calls.pauses, []);
  }
});

test("cost below the proposed threshold leaves campaign unchanged", () => {
  const h = harness({ cost: 39.99 });
  const result = h.run(liveTestConfig);
  assert.equal(result.reason, "below_proposed_threshold");
  assert.equal(result.action, "NONE");
  assert.deepEqual(h.calls.pauses, []);
});

test("exact threshold may request only the allowlisted campaign pause in an authorized mock", () => {
  const h = harness({ cost: 40 });
  const result = h.run(liveTestConfig);
  assert.equal(result.status, "PAUSE_REQUESTED");
  assert.deepEqual(h.calls.ids, ["24580351133"]);
  assert.deepEqual(h.calls.pauses, ["24580351133"]);
  assert.deepEqual(h.calls.forbidden, []);
  assert.equal(result.reviewCheckpointReached, false);
});

test("already paused campaign receives no write, including above review checkpoint", () => {
  const h = harness({ cost: 55, state: "PAUSED" });
  const result = h.run(liveTestConfig);
  assert.equal(result.reason, "already_paused");
  assert.equal(result.reviewCheckpointReached, true);
  assert.deepEqual(h.calls.pauses, []);
});

test("removed or otherwise inactive campaign is never enabled or altered", () => {
  const h = harness({ state: "REMOVED" });
  assert.equal(h.run(liveTestConfig).reason, "campaign_not_enabled");
  assert.deepEqual(h.calls.pauses, []);
  assert.deepEqual(h.calls.forbidden, []);
});

test("report period accumulates from explicit start through account-local today", () => {
  const h = harness({ cost: 1 });
  const result = h.run();
  assert.equal(result.timeZone, "America/New_York");
  assert.equal(result.through, "2026-12-02");
  assert.deepEqual(h.calls.ranges, [["20261201", "20261202"]]);
  assert.deepEqual(h.calls.formats, [{ timeZone: "America/New_York", pattern: "yyyy-MM-dd" }]);
});

test("empty or unexpectedly broad selection cannot mutate any campaign", () => {
  for (const options of [{ missing: true }, { extraCampaign: true }]) {
    const h = harness(options);
    assert.equal(h.run(liveTestConfig).status, "BLOCKED");
    assert.deepEqual(h.calls.pauses, []);
    assert.deepEqual(h.calls.ranges, []);
    assert.deepEqual(h.calls.forbidden, []);
  }
});

test("wrong currency or malformed threshold settings fail closed", () => {
  assert.equal(harness({ currency: "EUR" }).run(liveTestConfig).reason, "currency_mismatch");
  for (const overrides of [{ dryRun: "false" }, { pauseAtCost: NaN }, { pauseAtCost: -40 }, { reviewCheckpoint: 40 }]) {
    const h = harness();
    assert.equal(h.run({ ...liveTestConfig, ...overrides }).reason, "invalid_configuration");
    assert.equal(h.calls.selections, 0);
  }
});

test("provider read failure never reaches the pause action", () => {
  const h = harness({ statsError: true });
  assert.equal(h.run(liveTestConfig).status, "ERROR");
  assert.deepEqual(h.calls.pauses, []);
});

test("pause exception reports uncertainty without retrying or claiming success", () => {
  const h = harness({ pauseError: true });
  const result = h.run(liveTestConfig);
  assert.equal(result.status, "ERROR");
  assert.equal(result.action, "PAUSE_FAILED_OR_UNCONFIRMED");
  assert.deepEqual(h.calls.pauses, ["24580351133"]);
});
