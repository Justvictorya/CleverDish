# Playful MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the live CleverDish entry with a zero-clutter 3-tap MVP (goal → time of day → tailored meal + Google Maps "near me" link) and count "Find it nearby" taps.

**Architecture:** A new `App.tsx` renders a single-screen state machine (`goal` -> `time` -> `result`) implemented in `src/components/PlayfulMVP.tsx`. Meal suggestions come from a small curated in-code catalog (`src/data/mvpMeals.ts`) with a pure picker (`pickMeal`). Tap tracking is a fire-and-forget POST to a Cloudflare Pages Function (`functions/api/tap.ts`) backed by D1 (`db/tap.sql`); the link opens Google Maps in a new tab regardless of tracking outcome. The previous app is preserved as `src/LegacyApp.tsx` (unrouted) and listed in `ROADMAP.md`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Vite, Cloudflare Pages Functions + D1, Node test runner (`tsx --test tests/*.test.ts`).

**Spec:** `docs/superpowers/specs/2026-12-16-playful-mvp-design.md`

## Global Constraints

- Brand burgundy is `#7A1C2C` (logo, primary CTA). Background is warm cream `#FFF9F3`.
- Goal bubble colors: Lose = `#2ECC71` (Fresh Emerald), Maintain = `#F4A623` (Warm Golden Amber), Gain = `#8E3B8C` (Rich Berry Purple). Text on bubbles must remain readable.
- No sign-up, no onboarding, no AI call, no delivery-app integrations, no location permission prompt.
- "Find it nearby" opens `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mealName + ' near me')}` in a new tab (`target="_blank" rel="noopener noreferrer"`).
- Tap tracking is fire-and-forget; tracking failure must never block navigation.
- Respect `prefers-reduced-motion`: disable bubble float/bob animation when reduced motion is requested.
- Keep old code in repo but not imported by the live entry; list parked features in `ROADMAP.md`.
- Free stack only (Cloudflare Pages + existing D1). No new paid services.

## Review Focus

- `pickMeal` returns a meal matching the selected goal+time and never returns the same meal as `excludeName` when an alternative exists (so "Another idea" actually changes).
- The Maps URL uses the meal name encoded via `encodeURIComponent` and the literal ` near me` suffix (so spaces/special chars don't break the link).
- The tap POST is fire-and-forget (`void`/catch) and the anchor/button still opens Maps even when `/api/tap` fails or is absent.
- `prefers-reduced-motion` disables the float animation (no infinite motion when reduced motion is set).
- The legacy app is not imported by `src/main.tsx`/`src/App.tsx` (so the MVP bundle is the live entry) but `tsc --noEmit` still passes.

---

### Task 1: Park the legacy app and create the MVP entry shell

**Files:**
- Move: `src/App.tsx` -> `src/LegacyApp.tsx` (content preserved, no logic changes)
- Create: `src/App.tsx`
- Create: `src/components/PlayfulMVP.tsx`
- Create: `ROADMAP.md`
- Modify: `index.html`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: none.
- Produces: `src/App.tsx` default-exports a React component that renders `<PlayfulMVP />`; `src/components/PlayfulMVP.tsx` default-exports `PlayfulMVP` (placeholder shell returning the cream background and brand header). `src/main.tsx` remains unchanged.

- [ ] **Step 1: Move the legacy app out of the entry**

Run:
```bash
cd /Users/viewnet/Projects/CleverDish && mv src/App.tsx src/LegacyApp.tsx
```
Expected: `src/LegacyApp.tsx` exists with the previous app; `src/App.tsx` no longer exists.

- [ ] **Step 2: Create the MVP shell component**

Create `src/components/PlayfulMVP.tsx`:
```tsx
export function PlayfulMVP() {
  return (
    <main className="min-h-screen bg-[#FFF9F3] text-stone-800 flex flex-col items-center px-5 py-10">
      <header className="flex items-center gap-3 mb-10">
        <div className="w-11 h-11 rounded-2xl bg-white shadow-sm ring-1 ring-black/5 overflow-hidden">
          <img src="/cleverdish-logo-white-bg.png" alt="CleverDish" className="w-full h-full object-cover" />
        </div>
        <span className="text-2xl font-extrabold tracking-tight text-[#7A1C2C]">CleverDish</span>
      </header>
      <p className="text-sm font-semibold text-stone-500">Pick a goal to get a meal idea.</p>
    </main>
  );
}
```

- [ ] **Step 3: Create the new app entry**

Create `src/App.tsx`:
```tsx
import { PlayfulMVP } from './components/PlayfulMVP';

export default function App() {
  return <PlayfulMVP />;
}
```

- [ ] **Step 4: Update page metadata for the MVP**

In `index.html`, replace the title/description/og/twitter text to reflect the MVP (keep icon/manifest/theme-color/font links). Set:
- `<title>CleverDish — Find your next meal</title>`
- meta description: `Pick your goal, pick your time, and CleverDish suggests a meal with a nearby place to buy it.`
- og:title `CleverDish — Find your next meal`
- og:description same as description
- body class: `class="bg-[#FFF9F3] text-[#1A1A1A] antialiased"` (cream, not `#FAFAFA`)

- [ ] **Step 5: Add the float animation (motion-safe)**

Append to `src/index.css`:
```css
@keyframes bubbleFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.bubble-float {
  animation: bubbleFloat 3.2s ease-in-out infinite;
}

.bubble-float-delay {
  animation: bubbleFloat 3.2s ease-in-out 0.6s infinite;
}

.bubble-float-delay-2 {
  animation: bubbleFloat 3.2s ease-in-out 1.2s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .bubble-float,
  .bubble-float-delay,
  .bubble-float-delay-2 {
    animation: none;
  }
}
```

- [ ] **Step 6: Write the roadmap**

Create `ROADMAP.md` listing parked features (to bring back after traction): sign-in + 20-user counter, 5-step onboarding, 28-day rotational meal plan, pocket money wallet, market price ledger, photo-lock streaks, pantry scanner, inflation swap, freezer vault, food log & body stats, reminders/notifications, travel mode, cookbook, send-food-home, pro subscription, accomplishments/badges. Note the MVP traction metric: "Find it nearby" taps.

- [ ] **Step 7: Verify the app builds and the legacy file typechecks**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsc --noEmit -p tsconfig.json`
Expected: PASS (exit 0).

Run: `cd /Users/viewnet/Projects/CleverDish && npm run build`
Expected: PASS, build completes.

- [ ] **Step 8: Commit**

```bash
cd /Users/viewnet/Projects/CleverDish && git add src/App.tsx src/LegacyApp.tsx src/components/PlayfulMVP.tsx src/index.css index.html ROADMAP.md && git commit -m "start the playful MVP entry and park the old app"
```

### Task 2: Curated meal catalog and picker

**Files:**
- Create: `src/data/mvpMeals.ts`
- Create: `tests/mvpMeals.test.ts`

**Interfaces:**
- Produces:
  - `export type Goal = 'lose_weight' | 'maintain_weight' | 'gain_weight'`
  - `export type TimeOfDay = 'morning' | 'afternoon' | 'evening'`
  - `export type MvpMeal = { name: string; goals: Goal[]; times: TimeOfDay[]; why: string; cue: string; calories: number }`
  - `export const MVP_MEALS: MvpMeal[]` (curated list; every meal has >=1 goal and >=1 time; names are real dish names suitable for a Maps search)
  - `export function pickMeal(goal: Goal, time: TimeOfDay, excludeName?: string): MvpMeal` — returns a random meal matching `goal` and `time`; when `excludeName` is given and another match exists, returns a different name.

- [ ] **Step 1: Write the failing tests**

Create `tests/mvpMeals.test.ts`:
```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { MVP_MEALS, pickMeal } from '../src/data/mvpMeals.ts';
import type { Goal, TimeOfDay } from '../src/data/mvpMeals.ts';

const goals: Goal[] = ['lose_weight', 'maintain_weight', 'gain_weight'];
const times: TimeOfDay[] = ['morning', 'afternoon', 'evening'];

test('every goal+time has at least two meal options', () => {
  for (const goal of goals) {
    for (const time of times) {
      const matches = MVP_MEALS.filter((m) => m.goals.includes(goal) && m.times.includes(time));
      assert.ok(matches.length >= 2, `${goal}/${time} has ${matches.length} meal(s)`);
    }
  }
});

test('pickMeal returns a meal that matches the goal and time', () => {
  for (const goal of goals) {
    for (const time of times) {
      const meal = pickMeal(goal, time);
      assert.ok(meal.goals.includes(goal), `${meal.name} missing goal ${goal}`);
      assert.ok(meal.times.includes(time), `${meal.name} missing time ${time}`);
    }
  }
});

test('pickMeal avoids the excluded name when alternatives exist', () => {
  for (let i = 0; i < 40; i++) {
    const first = pickMeal('lose_weight', 'afternoon');
    const second = pickMeal('lose_weight', 'afternoon', first.name);
    const pool = MVP_MEALS.filter((m) => m.goals.includes('lose_weight') && m.times.includes('afternoon'));
    if (pool.length > 1) {
      assert.notEqual(second.name, first.name);
    }
  }
});

test('every meal has the display fields needed by the result card', () => {
  for (const meal of MVP_MEALS) {
    assert.ok(meal.name.length > 2);
    assert.ok(meal.why.length > 10);
    assert.ok(meal.cue.length > 5);
    assert.ok(meal.calories > 100 && meal.calories < 1200);
  }
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsx --test tests/mvpMeals.test.ts`
Expected: FAIL because `../src/data/mvpMeals.ts` does not exist / exports missing.

- [ ] **Step 3: Implement the catalog and picker**

Create `src/data/mvpMeals.ts` with the exported types, `MVP_MEALS`, and `pickMeal`.

Implementation notes (follow exactly):
- `pickMeal`: filter `MVP_MEALS` by `goal` and `time`; if `excludeName` is set and filtered length > 1, remove the excluded name; pick a random element (`Math.floor(Math.random() * pool.length)`); fall back to the full match pool if exclusion empties it.
- Catalog: include at least 24 meals total covering all 9 goal/time combinations with >=2 options each. Use familiar, globally recognizable dish names that make sense in Google Maps search (e.g. "Grilled chicken salad", "Oatmeal with fruit", "Egg omelette", "Salmon with rice and vegetables", "Greek yogurt bowl", "Chicken stir fry", "Beef burrito bowl", "Avocado toast with eggs", "Lentil soup", "Pasta with chicken", "Rice and beans bowl", "Fruit smoothie bowl"). Keep cues honest and simple (portion/calorie cue), not medical claims.
- Each meal's `why` is one short sentence tying it to the goal and time (e.g. "Light, high-protein start that keeps you full without a heavy calorie load.").

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsx --test tests/mvpMeals.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/viewnet/Projects/CleverDish && git add src/data/mvpMeals.ts tests/mvpMeals.test.ts && git commit -m "add the MVP meal catalog and picker"
```

### Task 3: Tap counter (D1) and client reporter

**Files:**
- Create: `db/tap.sql`
- Create: `functions/api/tap.ts`
- Create: `src/utils/taps.ts`
- Create: `tests/tapApi.test.ts`

**Interfaces:**
- Produces:
  - `db/tap.sql` creates `tap_events` table: `id INTEGER PRIMARY KEY AUTOINCREMENT`, `kind TEXT NOT NULL`, `meal TEXT`, `goal TEXT`, `time_of_day TEXT`, `created_at TEXT NOT NULL`.
  - `functions/api/tap.ts` exports `onRequestPost` and `onRequestGet` (Cloudflare Pages Function). POST body `{ kind, meal, goal, timeOfDay }` inserts a row when `env.DB` is bound (kind defaults to `find_nearby`, strings truncated to 120 chars). GET returns `{ ok: true, count }` (count from `SELECT COUNT(*) ... WHERE kind='find_nearby'`). When DB missing, POST returns `{ ok:true, stored:false }`, GET returns `{ ok:true, count:null, stored:false }`.
  - `src/utils/taps.ts` exports `reportFindNearbyTap(input: { meal: string; goal: string; timeOfDay: string }): void` (fire-and-forget POST to `/api/tap`, swallows errors) and `mapsSearchUrl(mealName: string): string`.

- [ ] **Step 1: Write the failing tests**

Create `tests/tapApi.test.ts`:
```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, onRequestPost } from '../functions/api/tap.ts';
import { mapsSearchUrl } from '../src/utils/taps.ts';

function fakeDb() {
  const rows: any[] = [];
  return {
    rows,
    prepare(sql: string) {
      const stmt = {
        _binds: [] as unknown[],
        bind(...values: unknown[]) { stmt._binds = values; return stmt; },
        async run() { rows.push({ sql, binds: stmt._binds }); return { success: true }; },
        async first<T>() { return { count: rows.filter(r => r.sql.includes('INSERT')).length } as T; }
      };
      return stmt;
    }
  };
}

test('mapsSearchUrl builds a Google Maps search for the meal near me', () => {
  assert.equal(
    mapsSearchUrl('Grilled chicken & rice'),
    'https://www.google.com/maps/search/?api=1&query=Grilled%20chicken%20%26%20rice%20near%20me'
  );
});

test('POST /api/tap inserts a row when DB is bound', async () => {
  const db = fakeDb();
  const req = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ kind: 'find_nearby', meal: 'Jollof rice', goal: 'lose_weight', timeOfDay: 'afternoon' }) });
  const res = await onRequestPost({ request: req, env: { DB: db as any } });
  const body = await res.json() as any;
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.stored, true);
  assert.equal(db.rows.length, 1);
  assert.equal(db.rows[0].binds[1], 'Jollof rice');
});

test('GET /api/tap returns count when DB is bound', async () => {
  const db = fakeDb();
  const req = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ meal: 'Oatmeal', goal: 'maintain_weight', timeOfDay: 'morning' }) });
  await onRequestPost({ request: req, env: { DB: db as any } });
  const res = await onRequestGet({ env: { DB: db as any } });
  const body = await res.json() as any;
  assert.equal(body.ok, true);
  assert.equal(body.count, 1);
});

test('POST /api/tap is tolerant when DB is missing', async () => {
  const req = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ meal: 'Oatmeal' }) });
  const res = await onRequestPost({ request: req, env: {} as any });
  const body = await res.json() as any;
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.stored, false);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsx --test tests/tapApi.test.ts`
Expected: FAIL because modules do not exist.

- [ ] **Step 3: Implement schema, function, and client helper**

Create `db/tap.sql`:
```sql
-- CleverDish MVP tap ledger (Cloudflare D1).
-- Counts "Find it nearby" taps as the traction metric.
-- Apply once:
--   npx wrangler d1 execute cleverdish-signups --remote --file=db/tap.sql

CREATE TABLE IF NOT EXISTS tap_events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  kind        TEXT NOT NULL,
  meal        TEXT,
  goal        TEXT,
  time_of_day TEXT,
  created_at  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tap_events_kind ON tap_events (kind);
```

Create `functions/api/tap.ts` following the same small D1 style as `functions/api/signup.ts` (json helper, D1Like types). `onRequestPost`: parse JSON, default `kind` to `'find_nearby'`, clamp string fields to 120 chars, insert row with `created_at = new Date().toISOString()` when DB bound, return `{ok:true,stored:true|false}`. `onRequestGet`: return count of `kind='find_nearby'` (or null when no DB). Never throw on bad input; return 400 only for invalid JSON, otherwise be tolerant.

Create `src/utils/taps.ts`:
```ts
export function mapsSearchUrl(mealName: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mealName + ' near me')}`;
}

export function reportFindNearbyTap(input: { meal: string; goal: string; timeOfDay: string }): void {
  try {
    void fetch('/api/tap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'find_nearby', meal: input.meal, goal: input.goal, timeOfDay: input.timeOfDay }),
      keepalive: true
    }).catch(() => { /* static preview / offline / no function */ });
  } catch {
    /* nothing to do */
  }
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsx --test tests/tapApi.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/viewnet/Projects/CleverDish && git add db/tap.sql functions/api/tap.ts src/utils/taps.ts tests/tapApi.test.ts && git commit -m "add the find-nearby tap counter"
```

### Task 4: Build the playful MVP UI

**Files:**
- Modify: `src/components/PlayfulMVP.tsx`

**Interfaces:**
- Consumes: `Goal, TimeOfDay, pickMeal` from `src/data/mvpMeals.ts`; `mapsSearchUrl, reportFindNearbyTap` from `src/utils/taps.ts`.
- Produces: the complete 3-step interactive UI rendered at `/`.

- [ ] **Step 1: Implement the state machine and screens**

In `src/components/PlayfulMVP.tsx`, implement:
- state: `goal: Goal | null`, `time: TimeOfDay | null`, `meal` (current suggestion), `step` derived (`'goal' | 'time' | 'result'`).
- Screen 1 (goal): heading "What's your goal?" + sub "Pick one — we'll handle the rest." + three floating bubble buttons:
  - Lose weight — bg `#2ECC71`, text white, class includes `bubble-float`.
  - Maintain weight — bg `#F4A623`, text `#3a2500` (dark for contrast), `bubble-float-delay`.
  - Gain weight — bg `#8E3B8C`, text white, `bubble-float-delay-2`.
  Each bubble: large round (`rounded-full`), min size ~140-160px, shadow, press scale (`active:scale-95`), focus ring, `aria-label`.
- Screen 2 (time): back link/button, heading "When are you eating?" + three bubbles (Morning / Afternoon / Evening) in warm neutral/tinted styles that sit on cream (e.g. white/cream bubbles with burgundy text and soft border) with float classes; selecting time picks a meal via `pickMeal(goal, time)`.
- Screen 3 (result): back + "Start over"; meal name (big), why line, cue/calories small; primary CTA `<a>` styled as button, burgundy `#7A1C2C` white text, label "Find it nearby" that links to `mapsSearchUrl(meal.name)` with `target="_blank" rel="noopener noreferrer"`, and `onClick` calls `reportFindNearbyTap({ meal: meal.name, goal, timeOfDay: time })`. Secondary "Another idea" button swaps meal via `pickMeal(goal, time, meal.name)`. Tertiary "Start over" resets state.
- Layout: centered, max-w-md/lg, cream background `#FFF9F3`, brand header (logo + "CleverDish" in burgundy) visible on all steps. Mobile-first (390px) and fine on desktop.
- Accessibility: buttons are real `<button>`s/`<a>`, visible focus (`focus-visible:ring`), labels readable, no motion-only meaning. Animations already gated by `.bubble-float` media query in CSS.

Keep the component self-contained and small. No new dependencies.

- [ ] **Step 2: Typecheck and run all tests**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsc --noEmit -p tsconfig.json`
Expected: PASS.

Run: `cd /Users/viewnet/Projects/CleverDish && npm test`
Expected: PASS (existing tests + new mvpMeals/tap tests).

- [ ] **Step 3: Manual smoke check in dev**

Run: `cd /Users/viewnet/Projects/CleverDish && npm run dev` (background) then open the local URL in browser.
Verify by hand / browser snapshot:
- goal bubbles render on cream background;
- tapping goal shows time bubbles;
- tapping time shows result card with meal name and burgundy "Find it nearby";
- "Find it nearby" points to a `google.com/maps/search/?api=1&query=...%20near%20me` URL;
- "Another idea" changes the meal; "Start over" returns to goals.

- [ ] **Step 4: Commit**

```bash
cd /Users/viewnet/Projects/CleverDish && git add src/components/PlayfulMVP.tsx && git commit -m "build the playful three-tap meal finder"
```

### Task 5: Build, deploy, and verify the live MVP

**Files:**
- Modify (if needed): `public/manifest.webmanifest` (name/description to match MVP, keep icons/theme)

- [ ] **Step 1: Align manifest copy**

Update `public/manifest.webmanifest` name/short_name/description to the MVP ("CleverDish — Find your next meal" / "Pick a goal, pick a time, get a meal nearby."). Keep theme/background colors and icons.

- [ ] **Step 2: Full verification**

Run: `cd /Users/viewnet/Projects/CleverDish && npx tsc --noEmit -p tsconfig.json`
Expected: PASS.

Run: `cd /Users/viewnet/Projects/CleverDish && npm test`
Expected: PASS.

Run: `cd /Users/viewnet/Projects/CleverDish && npm run build`
Expected: PASS.

- [ ] **Step 3: Deploy to Cloudflare Pages**

Run:
```bash
cd /Users/viewnet/Projects/CleverDish && npx wrangler pages deploy dist --project-name=cleverdish --branch=main --commit-dirty=true
```
Expected: deployment succeeds with a `cleverdish.pages.dev` URL.

- [ ] **Step 4: Live smoke check**

Open `https://cleverdish.pages.dev` in browser. Confirm goal bubbles show, flow works to result, "Find it nearby" opens Google Maps search URL, no console errors blocking the flow. Confirm `GET https://cleverdish.pages.dev/api/tap` responds (count may be null until `db/tap.sql` is applied; endpoint should still return ok).

- [ ] **Step 5: Apply tap schema (operator step)**

Run (requires wrangler auth, uses existing D1):
```bash
cd /Users/viewnet/Projects/CleverDish && npx wrangler d1 execute cleverdish-signups --remote --file=db/tap.sql
```
Expected: table created. Then `GET /api/tap` returns `count: 0` (or current count).

- [ ] **Step 6: Commit any final polish**

```bash
cd /Users/viewnet/Projects/CleverDish && git add -A && git commit -m "polish the MVP for launch" # only if there are changes
```

## Notes

- The D1 database is `cleverdish-signups` (existing binding name `DB` in `wrangler.toml`). Reuse it; add the `tap_events` table via `db/tap.sql`.
- Do not reintroduce Google sign-in or the signup ledger into the MVP flow. They remain in code/history/roadmap.
- If a meal name feels too local for a global Maps search, prefer a widely recognizable dish name in the catalog; the "why" can still carry the personality.
