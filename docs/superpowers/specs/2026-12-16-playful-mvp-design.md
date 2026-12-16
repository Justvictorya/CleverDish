# Playful MVP — CleverDish

**Date:** 2026-12-16  
**Status:** Approved by owner in chat

## Intent

Replace the current full-featured CleverDish app with a zero-clutter, playful MVP that proves demand. The old experience overwhelms first-time visitors; this version gives one useful result in three taps and measures real intent.

## Goals

- A first-time visitor understands what to do immediately, with no sign-up or setup.
- In 3 taps (goal → time of day → result) they get one tailored meal suggestion.
- A clear **Find it nearby** action lets them act on the suggestion right away.
- Count “Find it nearby” taps as the traction metric (real intent to buy).

## Non-goals (now)

- No sign-up / Google auth, no onboarding, no 28-day plan, no wallet/ledger/streaks/logs/modals.
- No delivery-app integrations, no restaurant partnerships, no AI calls.
- No user accounts. (Old sign-up counter is parked, not the MVP metric.)

## Constraints

- Free hosting: Cloudflare Pages static + existing D1 binding (`DB`).
- Works worldwide with no country-specific integrations.
- Instant result, no loading spinners for meal generation.
- Keep the old code in the repo; remove it from the live entry. Bring back from git/roadmap when earned.

## Approach (chosen)

**Replace the live entry with the new MVP; park the old app.** The `App.tsx` entry renders only the new 3-step flow. Old feature code remains in the repo but is not routed/imported by the live entry. A `ROADMAP.md` lists parked features for later.  
*Why not a hidden `/app` route?* It keeps old complexity/bundle in the live experience and dilutes the zero-clutter goal.  
*Why not delete old code?* It’s working, tested work we may bring back after traction.

## The flow

```text
[ open cleverdish.pages.dev ]
          ↓
  "What's your goal?"
  ( Lose weight )  ( Maintain weight )  ( Gain weight )   ← floating bubbles
          ↓ tap
  "When are you eating?"
  ( Morning )  ( Afternoon )  ( Evening )                 ← floating bubbles
          ↓ tap
  Result card
    - meal name
    - one-line "why it fits" (goal + time)
    - simple portion/calorie cue
    [ Find it nearby ]  (primary)  → opens Google Maps search: "<meal> near me"
    [ Another idea ]     (secondary) → swaps to another matching meal
    [ Start over ]       (tertiary)
```

- “Find it nearby” opens `https://www.google.com/maps/search/?api=1&query=<encoded meal + " near me">` in a new tab. No location permission prompt from us; Maps handles location.
- On tap of “Find it nearby”, record a tap event (fire-and-forget) to D1; never block the link.

## Visual direction (owner-specified)

- **Brand / logo / primary button:** existing Burgundy `#7A1C2C` (logo + **Find it nearby** button).
- **Background:** warm soft cream `#FFF9F3` (bright, appetizing).
- **Goal bubbles (vibrant, playful, complement Burgundy):**
  - Lose weight → Fresh Emerald Green `#2ECC71` (with accessible text treatment).
  - Maintain weight → Warm Golden Amber `#F4A623`.
  - Gain weight → Rich Berry Purple `#8E3B8C`.
- **Time bubbles:** lighter/tinted variants or neutral playful chips that sit comfortably on cream and don’t fight the goal colors (exact tints at build discretion, keeping contrast readable).
- Feel: playful floating bubbles, generous rounding, light motion (float/bob), zero clutter. Respect `prefers-reduced-motion` (no float/bob, instant states).

## Data

- A small curated in-code meal list, each tagged with `goals` and `timeOfDay` and a short “why” string + portion/calorie cue. Reuse/reshape existing food knowledge from the repo where sensible; no runtime AI.
- Pick one matching meal at random; “Another idea” picks a different one from the same pool.

## Traction metric

- D1 table for tap events (countable). `POST /api/tap` records a `find_nearby` tap (meal, goal, time, timestamp). `GET /api/tap` returns `{ count }`.
- Fire-and-forget from the client; failure never blocks navigation.

## Parked (roadmap)

Document in `ROADMAP.md`: sign-in + 20-user counter, 5-step onboarding, 28-day rotational plan, pocket money wallet, market ledger, photo-lock streaks, pantry scanner, inflation swap, freezer vault, food log/body stats, reminders/notifications, travel mode, cookbook, send-food-home, pro/subscription, accomplishments/badges. Reintroduce behind traction.

## Acceptance

- Opening `/` shows the goal bubbles only (no onboarding, no nav clutter).
- Goal → time → result works in 3 taps.
- “Find it nearby” opens a Google Maps search for the suggested meal near the user.
- Tap is recorded in D1 and countable via `GET /api/tap`.
- “Another idea” and “Start over” work.
- Layout works at 390px and desktop; bubbles are keyboard/touch accessible.
- `prefers-reduced-motion` disables float animation.
- Old features listed in `ROADMAP.md`; app builds and deploys to Cloudflare Pages.
