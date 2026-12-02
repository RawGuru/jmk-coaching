# Replacement Google Ads pause safeguard

Prepared December 2, 2026. This is a **new replacement proposal**, not recovered source from the earlier report of 11 passing simulations. Its source and mock tests are now retained in this repository.

Status: **report-only defaults; not installed, scheduled or activated in Google Ads.** This file does not authorize ad spending. The proposed USD 40 pause threshold and USD 50 review checkpoint still require the owner's exact spending decision before live use.

## Scope and behavior

The immutable account allowlist is `2906716791`, and the only selectable campaign is `24580351133`. Returned account/campaign IDs and the number of returned campaigns are checked again before any possible write. Account currency must be USD.

The required `experimentStartDate` is blank by default. A missing, malformed or future date blocks campaign evaluation. Once explicitly configured as `YYYY-MM-DD`, reported campaign cost is read cumulatively from that date through today in the Google Ads account's own time zone. Both calendar dates are inclusive; if the campaign spent money earlier on the chosen start day, that spend is included. Do not move the start date forward to reset accumulated experiment spend.

With valid configuration and reported cost at or above USD 40, an enabled campaign produces a `WOULD_PAUSE` report. Only both `dryRun: false` and `livePauseApproved: true`, set following a later exact authorization, permit a `campaign.pause()` request. An already paused campaign remains paused. The script has no action to enable ads, change budgets or targeting, create campaigns, install or schedule itself, send email, start subscriptions or contact an external service. Logs contain the decision and reporting period.

**This cannot enforce a hard spending cap.** Google reports performance data with delay; future runs could also fail or run late. The USD 10 difference between proposed trigger and review checkpoint is a proposed buffer, not a guaranteed maximum overshoot. A successful function return records a pause request; the operator must check actual Google Ads campaign state and subsequently reconciled spend. Provider exceptions are reported without automatic retries.

## Verification and later activation dependency

Run the local behavioral suite with:

```sh
node --test tests/pause-safeguard.test.mjs
```

The tests use strict mocks only. They cover identity allowlists, narrow selection, no inferred start date, calendar validation, account-local date boundaries, finite cost, threshold comparisons, report-only/approval gates, active and paused states, provider errors and the sole permitted pause request. Passing these tests does not establish Google Ads installation, scheduling, authorization, real-time reporting or a live pause.

Before any later live use, retain the exact owner-approved spend/scope and start date, verify account/campaign identity and settings in Google Ads, and validate the configured script using Google's Preview. Installation, scheduling and changing the report-only gates remain separate authorized steps. Keep the campaign paused until the broader acquisition experiment is ready and its spending is expressly approved.

## Official API references checked December 2, 2026

- [CampaignSelector.withIds](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_campaignselector): selects the specified campaign IDs.
- [Campaign.getStatsFor, status methods and pause](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_campaign): custom inclusive date ranges, enabled/paused state and pause action.
- [Stats.getCost](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_stats): reported cost uses the account's currency.
- [Account methods](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account): customer ID, currency and time zone.
- [Working with dates and times](https://developers.google.com/google-ads/scripts/docs/elements/dates): account time zone through `Utilities.formatDate` and `getTimeZone`; avoid the script runtime's default time zone for reporting dates.
- [Google Ads data freshness](https://support.google.com/google-ads/answer/2544985): statistics are not instantaneous and can be delayed or adjusted.
