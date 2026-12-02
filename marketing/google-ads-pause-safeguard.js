/**
 * REPLACEMENT proposal, prepared 2026-12-02. Earlier claimed test evidence did
 * not include recoverable source. This file is a new, separately tested script.
 *
 * REPORT-ONLY DEFAULTS. Not installed, scheduled or authorized for live use.
 * Only a later expressly approved configuration may request a pause. This never
 * enables ads, changes budgets, installs itself or sends data outside Google Ads.
 *
 * Reported cost can lag and a scheduled run can fail or be late. The proposed
 * USD 40 trigger ahead of a USD 50 review checkpoint is NOT a hard spending cap.
 * See safeguard.md for scope, limitations, verification and official references.
 */

const ALLOWED_ACCOUNT_ID = "2906716791";
const ALLOWED_CAMPAIGN_IDS = Object.freeze(["24580351133"]);
const SAFEGUARD_CONFIG = Object.freeze({
  dryRun: true,
  livePauseApproved: false,
  // Required YYYY-MM-DD, in the Google Ads account's time zone. Never inferred.
  experimentStartDate: "",
  expectedCurrency: "USD",
  pauseAtCost: 40,
  reviewCheckpoint: 50,
});

// Google Ads Scripts entry point. Defining main does not install or run it.
function main() {
  const result = runPauseSafeguard({
    adsApp: AdsApp,
    now: new Date(),
    formatDate: function (date, timeZone, format) {
      return Utilities.formatDate(date, timeZone, format);
    },
  }, SAFEGUARD_CONFIG);
  console.log(JSON.stringify(result));
  return result;
}

// Strict calendar validation uses UTC only to validate components; reporting
// dates are derived separately from the account time zone via Utilities.
function validCalendarDate(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 2000 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function runPauseSafeguard(environment, config = SAFEGUARD_CONFIG) {
  const report = {
    version: "replacement-2026-12-02",
    status: "BLOCKED",
    action: "NONE",
    reason: "not_evaluated",
    dryRun: config.dryRun !== false,
    accountId: null,
    campaignId: null,
    currency: null,
    timeZone: null,
    from: null,
    through: null,
    reportedCost: null,
    proposedPauseAtCost: config.pauseAtCost,
    proposedReviewCheckpoint: config.reviewCheckpoint,
    reviewCheckpointReached: false,
    limitation: "Reported cost may lag. This is not a hard spending cap.",
  };
  function finish(status, reason, action = "NONE") {
    report.status = status;
    report.reason = reason;
    report.action = action;
    return report;
  }

  try {
    if (typeof config.dryRun !== "boolean" || typeof config.livePauseApproved !== "boolean" ||
        config.expectedCurrency !== "USD" ||
        !Number.isFinite(config.pauseAtCost) || config.pauseAtCost <= 0 ||
        !Number.isFinite(config.reviewCheckpoint) || config.reviewCheckpoint <= config.pauseAtCost) {
      return finish("BLOCKED", "invalid_configuration");
    }

    const account = environment.adsApp.currentAccount();
    report.accountId = String(account.getCustomerId()).replace(/-/g, "");
    if (report.accountId !== ALLOWED_ACCOUNT_ID) return finish("BLOCKED", "account_not_allowlisted");

    report.currency = account.getCurrencyCode();
    if (report.currency !== config.expectedCurrency) return finish("BLOCKED", "currency_mismatch");

    if (!config.experimentStartDate) return finish("BLOCKED", "experiment_start_required");
    if (!validCalendarDate(config.experimentStartDate)) return finish("BLOCKED", "invalid_experiment_start");

    report.timeZone = account.getTimeZone();
    if (typeof report.timeZone !== "string" || !report.timeZone) return finish("BLOCKED", "invalid_account_time_zone");
    const today = environment.formatDate(environment.now, report.timeZone, "yyyy-MM-dd");
    if (!validCalendarDate(today)) return finish("BLOCKED", "invalid_account_today");
    if (config.experimentStartDate > today) return finish("BLOCKED", "experiment_not_started");
    report.from = config.experimentStartDate;
    report.through = today;

    // Select only the immutable allowlist, then verify both count and returned
    // entity ID before reading statistics or reaching the sole mutation below.
    const iterator = environment.adsApp.campaigns().withIds(ALLOWED_CAMPAIGN_IDS.slice()).get();
    if (!iterator.hasNext()) return finish("BLOCKED", "allowlisted_campaign_missing");
    const campaign = iterator.next();
    if (iterator.hasNext()) return finish("BLOCKED", "unexpected_campaign_count");
    report.campaignId = String(campaign.getId());
    if (report.campaignId !== ALLOWED_CAMPAIGN_IDS[0]) return finish("BLOCKED", "campaign_not_allowlisted");

    // getStatsFor uses inclusive YYYYMMDD dates and getCost uses account currency.
    const cost = campaign.getStatsFor(report.from.replace(/-/g, ""), report.through.replace(/-/g, "")).getCost();
    if (typeof cost !== "number" || !Number.isFinite(cost) || cost < 0) return finish("BLOCKED", "invalid_reported_cost");
    report.reportedCost = cost;
    report.reviewCheckpointReached = cost >= config.reviewCheckpoint;
    if (cost < config.pauseAtCost) return finish("NO_ACTION", "below_proposed_threshold");

    const enabled = campaign.isEnabled();
    const paused = campaign.isPaused();
    if (typeof enabled !== "boolean" || typeof paused !== "boolean" || (enabled && paused)) {
      return finish("BLOCKED", "inconsistent_campaign_status");
    }
    if (paused) return finish("NO_ACTION", "already_paused");
    if (!enabled) return finish("NO_ACTION", "campaign_not_enabled");
    if (config.dryRun) return finish("REPORT_ONLY", "dry_run", "WOULD_PAUSE");
    if (!config.livePauseApproved) return finish("REPORT_ONLY", "live_pause_not_authorized", "WOULD_PAUSE");

    // The only write in this file. A caller must separately verify actual
    // provider state afterward; do not describe this return value as a hard cap.
    report.action = "PAUSE_REQUESTED";
    campaign.pause();
    return finish("PAUSE_REQUESTED", "reported_threshold_reached", "PAUSE_REQUESTED");
  } catch (error) {
    const action = report.action === "PAUSE_REQUESTED" ? "PAUSE_FAILED_OR_UNCONFIRMED" : "NONE";
    report.error = String(error && error.message ? error.message : error);
    return finish("ERROR", "provider_or_runtime_error", action);
  }
}
