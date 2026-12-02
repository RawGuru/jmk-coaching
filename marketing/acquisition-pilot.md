# Current coaching acquisition state

Last direct Google Ads read: December 2, 2026, approximately 4:03–4:05 p.m. America/New_York, through the existing authenticated Supermetrics connection. This file supersedes the historical plan preserved in `archive/acquisition-pilot.md`.

## Existing campaign — preserve and reuse

| Field | Verified value |
| --- | --- |
| Account | JMKerestes Coaching, customer `2906716791` |
| Campaign | `Campaign #1`, ID `24580351133` |
| Status | **PAUSED** |
| Average daily budget | **$1 USD** |
| Bidding | Maximize Clicks, **$4 maximum CPC** |
| Networks | Google Search only; Display and Search Partners off |
| Location | United States, presence |
| EU political advertising | False |
| Responsive search ad | ID `833306873191`, approved |
| Final URL | `https://www.jmkerestes.com/` |
| Tracking suffix | `utm_source=google&utm_medium=cpc&utm_campaign=personal_coaching_01&utm_term={keyword}&utm_content={creative}` |

The existing enabled keywords are:

| Keyword | Match type |
| --- | --- |
| online fitness coach | Phrase |
| online personal trainer | Exact |
| online personal coaching | Phrase |
| online strength coach | Phrase |
| fitness accountability coach | Phrase |
| online fitness accountability coach | Exact |

Twenty-five earlier broad keywords are paused and preserved. Twelve phrase negatives exclude coach education, certification, careers and free intent. The parent campaign's paused status prevents its enabled ad group, ad and keywords from serving. Do not duplicate this campaign or overwrite its current assets with the archived files.

The uncached November 1–December 2 report, including campaigns with zero impressions, returned **0 impressions, 0 clicks, $0 cost and 0 Ads conversions**. This is a report of this account's paid traffic; organic inquiries and paid clients require separate evidence.

## Measurement and account gates

Website conversion action `7922075251` (Submit lead form) exists with destination `AW-18601921291/xmlQCPOMxcEdEIuWi6ZF`. It remained primary and `MANY_PER_CLICK` at the last read. The hosted Google lead-form action `7921994147` also remained primary, with `ONE_PER_CLICK` counting. The intended website setting is one conversion per ad interaction; the unrelated hosted action should be secondary and excluded from the campaign's actual selected goal. Inspect any custom goal as well.

The connector supports ordinary campaign writes but its current write schema does not expose conversion-action changes, despite the read tool's description suggesting otherwise. Do not send undocumented payloads. Resolve these two settings in an authenticated Google Ads session or a documented account-scoped conversion-edit capability. Keep the campaign paused while that dependency remains.

At the December 2 public-browser check, neither the homepage nor application loaded an identifiable Google conversion-tag script. Source changes or a green build alone do not prove production measurement. Verify the deployed configuration and consent behavior after any tracking work. Count only an accepted Formspree application, never a `/call` page view or refresh. Leave the call conversion label unset. Do not make further live synthetic submissions or synthetic Ads conversions; use isolated tests with external calls blocked. Exclude the two prior internal tests from all demand metrics.

The connector's account-readiness response does not verify Google billing. Billing readiness remains unverified until shown by the account itself.

## Spending and subscription boundaries

No ad activation, budget increase or new spending is authorized. The working proposal is a $5 average daily test with a $50 cumulative review checkpoint, subject to J's explicit approval after the selected offer, landing page, conversion measurement and account settings are ready. A checkpoint does not guarantee a hard billing cap. No automatic scaling or follow-on spending.

The connected Supermetrics DEMO trial is valid December 1–15, 2026. The observed trial guidance says it expires automatically without converting itself into a paid subscription. Do not buy or renew a subscription without express approval. Before access expires, verify a no-fee management route or keep all campaigns paused. Recover and review the existing report-only spending-safeguard script and its actual source before considering authorized installation; a simulation is not a live safeguard.

## One-hour fundamentals hypothesis

J requested a one-hour beginner session built around transferable stance, balance and footwork, plus consideration of a campaign around it. The reviewable assets are in `fundamentals-campaign.md` and `fundamentals-search-assets.csv`. They are supplementary drafts and have not been created in Ads. Confirm delivery format and actual geography before selecting that test. Run one small hypothesis at a time so the sample remains interpretable.

## Evidence and next action

Continue the existing website work, verify the requested service and Scott W. review, finish success-only consent-aware tracking, correct conversion goals through a supported authenticated route, then present one concrete launch decision. Keep the whole coaching practice primary, service fees private and Craigslist excluded. Track actual qualified conversations, booked sessions, cleared payments and delivery costs when those events occur; do not infer them from clicks or successful deployments.
