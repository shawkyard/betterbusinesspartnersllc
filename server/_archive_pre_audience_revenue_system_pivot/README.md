# Archived: pre–Audience Revenue System tests

These vitest specs were written against the **old single-product story**:

- One offer: 20-page Audience Sales Website at **$495 setup + $495/mo** (later reduced to $395/mo)
- Single sticky CTA: "Pay $495 & start"
- Funnel locked to "Get the Free ICP Audit" → "Pick My 20 Pages" → Stripe checkout
- Partner program: 30% on the setup fee + 10% recurring lifetime on $495/mo
- Home.tsx hero copy locked to "$495/mo after launch", "Built by Alma personally"
- TrustBadgeRow locked to "30-day money-back" chip
- PagePickList, /start checkout, conversionFunnel pages all part of that single-product flow

## Why archived

In May 2026 we pivoted to the **Audience Revenue System** category positioning:

- **Six canonical retail packages** (defined in `shared/retailPricing.ts`):
  - Revenue Opportunity Audit ($495 one-time)
  - Restricted Landing-Page Pilot ($595 + $95/mo)
  - Audience Revenue Launch ($2,295 + $449/mo)
  - Audience Revenue Engine ($3,595 + $695/mo — most popular)
  - AI Growth System ($7,495 + $1,395/mo)
  - Custom AI Revenue Platform ($14,995 + $2,795/mo)
- **Nine add-ons** (extra audience page, AI chatbot, lead-router forms, ROI calculator, CRM-light, dashboard, AI sales messaging, AI phone agent, managed IT/cybersecurity)
- **Referral partners only** — 20% commission for life on all sales (no white-label, no markup tiers)
- **One canonical retail price list** — same prices on BBP, Wasatch ROI AI, and any partner site
- **No specials baked in yet** — clean retail catalog only
- "Built by Alma personally" → softened to "Built by the BBP team, with Alma in the chair"
- "30-day money-back" → removed (12-month initial agreement still on retainer-style packages, but stated up front in package terms, not as a risk-reversal chip)
- "Free ICP Audit" → renamed (originally "Free Website Audience Audit"; now simply "Run Free AI Scan")
- PagePickList interactive form → removed; homepage now summarizes the catalog and routes to /pricing

These archived tests would all fail against the current site because they assert exact copy that has now been replaced. They are kept here for historical reference and so that any future regression-style tests can be diffed against them.

**Do not re-import these files into the live test suite.** Write fresh tests against `shared/retailPricing.ts` instead.

## Files

- `conversionFunnel.test.ts` — old offer-first homepage contract + /start checkout wiring
- `homeMobileGrids.test.ts` — locked `mobile-collapse` class to old grid layout (deal-grid no longer exists)
- `homepageReferral.test.ts` — old /pricing page comparison strip + DIYWebsiteBuilder card prices + IndustryPage CTA
- `liveHomeUntouched.test.ts` — Scott-protected contract that locks the Home.tsx hero copy to the old product
- `partnerFunnel.test.ts` — sticky CTA bar locked to "$495" + Pricing primary CTA fires Stripe directly
- `partnerPayouts.test.ts` — old 30% setup + 10% recurring lifetime commission math on $495 base
- `policies.test.ts` — POLICIES export with old refund/hosting/email language
- `sectionArrow.test.ts` — Home.tsx pick-list anchor wiring (pick-list section deleted)
- `trustBadgeRow.test.ts` — "30-day money-back" chip + Pay $495 button anchor

## Replacement test pending

A fresh `server/audienceRevenueSystem.test.ts` should lock in:

- `shared/retailPricing.ts` exports six packages with the canonical prices
- `shared/retailPricing.ts` exports nine add-ons
- `RETAIL_PACKAGES.find(p => p.id === "audience-revenue-engine").featured === true`
- The /pricing page renders all six package cards
- The Home.tsx hero uses "Audience Revenue System" category language and routes to /pricing
- StickyCTABar primary CTA points to /pricing or /contact (not the old /start checkout)
- Footer + Navbar do not contain banned phrases
