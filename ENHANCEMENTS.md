# CareerTwin AI — Hackathon Enhancement Notes

UI/UX polish pass on the Muzammil-2007/CareerTwinAi codebase (React 19 + Vite + Tailwind CSS 4 + Radix UI).
Goal: a cleaner, simpler, fully responsive interface with consistent cards and alignment, without touching any functionality, routes, API calls, auth, Supabase, or tRPC logic. No server code was changed.

## What changed, file by file

### `client/src/index.css` — global design layer (appended, nothing rewritten)
The stylesheet is ~21,500 lines of legacy page CSS. Instead of rewriting it (high risk), a single clearly-marked **Enhancement Layer** was appended at the end of the file. Because it is unlayered, it wins over the older layered rules without `!important` and can be removed in one block to revert everything.

- **One page shell:** new `.ct-container` / `.page-shell` utilities (max-width 72rem, fluid gutter `clamp(1rem, 4vw, 2rem)`) plus `.section-stack` and `.card-grid` helpers, with spacing/radius tokens on `:root` (`--ct-container-max`, `--ct-gutter`, `--ct-section-gap`, `--ct-card-radius`, `--ct-card-pad`).
- **Card consistency:** legacy surfaces (`.ct-panel`, `.ct-intake-card`, `.ct-requirement`, `.ct-stored-item`) share one radius and fluid padding; stored-item lists become a tidy grid with a 0.75rem gap.
- **Typography:** balanced headings (`text-wrap: balance`), prettier paragraph wrapping, fluid lede size, images/video/SVG can no longer overflow their container.
- **Responsive behaviour:** below 640px, page views tighten to a 1rem gutter, action rows (`.ct-action-row`, `.ct-actions-split`, modal actions) stack vertically with full-width buttons (one clear primary action per row), the consent card padding shrinks, the topbar compacts to 64px and the mobile menu toggle appears. Modals are capped to the viewport with internal scrolling.
- **Focus & motion:** one identical visible focus ring for every interactive element; `prefers-reduced-motion` disables decorative animation globally.

### `client/src/components/ui/card.tsx` — shared Card primitive
- Radius `xl → 2xl`, vertical padding tightens on mobile (`py-5`, `sm:py-6`), gap `6 → 5`, subtle shadow lift on hover, `h-full` so cards in a grid row are equal height.
- Header/content/footer horizontal padding is now responsive (`px-5 sm:px-6`); the footer wraps instead of squeezing; titles get snug leading + tight tracking, descriptions get relaxed leading for readability.

### `client/src/components/ui/button.tsx` — shared Button primitive
- Rounder corners (`rounded-xl`), touch-friendly sizes (default height 40px, large 44px, small 36px), `touch-manipulation`, and a small press-down scale so taps feel responsive. Variants, API and focus-ring behaviour are unchanged.

### `client/src/pages/InterviewPerformanceDashboard.tsx` — main dashboard
- The hand-rolled page wrapper (`max-w-7xl … px-4 sm:px-6 lg:px-8 space-y-8`) is replaced by the shared `.ct-container` shell with a calmer rhythm (`space-y-6 sm:space-y-8`), so the dashboard aligns exactly with every other page.
- Performance-breakdown grid gap tightens on smaller screens (`gap-5 lg:gap-6`) while keeping the 12-column desktop layout.

### `client/src/components/dashboard/JobRecommendationsGrid.tsx` — job cards
- Card grid no longer jumps straight from 1 column to 3 at `md`: it now flows **1 → 2 (sm) → 3 (xl)** columns with a smaller mobile gap. The loading-skeleton grid matches, so there is no layout shift.
- Job cards are equal height (`h-full`, flex column with actions pinned to the bottom), lift slightly on hover (`-translate-y-0.5` + shadow) instead of only changing border colour. Section spacing tightens on mobile.

### `client/src/components/dashboard/StrengthsAndImprovements.tsx`
- Three-card row now flows **1 → 2 (md) → 3 (xl)** columns instead of squeezing three cards onto small tablets.

### `client/src/components/dashboard/DashboardHeroSummary.tsx`
- Metric-card grid class order normalised (same 1 → 2 → 4 flow); no visual change, keeps the file consistent with the other grids.

### Not changed (on purpose)
`server/`, `shared/`, auth flows, Supabase/tRPC clients, all routes in `App.tsx`, page logic in `Home.tsx` (identical flow), `LiveInterview`, `JobRadarPage`, and every API call. The separate legacy `frontend/` folder was left untouched.

## Routes at a glance
`/` practice home (splash → consent → company prep → question plan), `/login`, `/signup`, `/auth/callback`, `/account`, `/dashboard` (performance dashboard), `/jobs` (Job Radar), `/live-interview`, `/practice-setup`, `/interview-report`.

## How to run

```bash
npm install --ignore-scripts --legacy-peer-deps   # legacy-peer-deps: pre-existing vite peer conflict in @builder.io/vite-plugin-jsx-loc
cp .env.example .env                              # fill in your own values, never commit .env
npm run dev                                       # app on http://localhost:3000
npx vite build                                    # production client build -> dist/public
npx tsc --noEmit                                  # type check (see known issue below)
```

**Build check performed:** `npx vite build` ✅ passes (2,234 modules, CSS compiles cleanly).
`npx tsc --noEmit` reports 23 errors, **all inside `*.test.*` files** (`@testing-library/react` export mismatch when dependencies are installed with npm instead of pnpm) — pre-existing, unrelated to this UI pass; zero errors in application source files. Using `pnpm install` (the repo's `packageManager`) avoids them.

## Screenshot / demo suggestions for the hackathon README
1. **Hero shot:** landing page (desktop, dark) — full width, browser chrome cropped out.
2. **Dashboard shot:** `/dashboard` with the score ring and 4 metric cards visible.
3. **Mobile trio:** landing, dashboard, and job cards at ~390px wide, side by side — this is where the responsive work shows.
4. **Job cards:** `/dashboard` scrolled to Top Job Recommendations, or `/jobs`, showing equal-height cards.
5. **60–90s demo video/GIF:** sign in → paste resume + job description → generate blueprint → one live-interview stage → dashboard scores → job recommendations. Keep one action per screen; that is the flow the simplified UI is built around.
6. Put the screenshots in a `docs/screenshots/` folder and link them from the top of `README.md`, above the feature list.

## `.env.example` checklist (variable names only — never commit real values)
Copy `.env.example` to `.env` and fill in:

- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- `DATABASE_URL`
- `GEMINI_API_KEY`, `GEMINI_MODEL`
- `JWT_SECRET`, `VITE_APP_ID`
- `PORT`, `NODE_ENV`
- `VITE_GOOGLE_MAPS_API_KEY`, `GOOGLE_MAPS_API_KEY` (optional)

> Security note: the service-role key and database URL are server-only secrets. If any real key was ever pasted into chat, a doc, or a commit, rotate it in the Supabase/Gemini dashboards before the hackathon demo.

## Remaining risks / follow-ups
- The legacy stylesheet is still very large (~21.5k lines, ~724 KB CSS before gzip, ~97 KB gzipped). A future cleanup pass could delete dead `ct-welcome`/`ref-site` rules, but that was deliberately not done in this urgent pass.
- The main JS bundle is ~1.75 MB (build warns about chunk size). Route-level code-splitting for `LiveInterview` would be the highest-value next step.
- Visual QA was done by build + code inspection, not by clicking through a running instance with real Supabase data — do one manual pass on a phone and a laptop before presenting.

---

## Round 2 — Skill-driven polish (UI/UX Pro Max · Emil Kowalski · Taste · Impeccable)

A second pass built on top of the Round-1 Enhancement Layer (nothing from Round 1 was removed). Principles applied, by source:

- **Emil Kowalski (design-eng) — micro-interactions:** every button now presses in at `scale(0.97)` on `:active`; transitions run 160–200ms with an ease-out curve and name their exact properties. `transition: all` and pure `ease-in` no longer exist anywhere in the edited files (verified by grep; the only remaining `ease-in-out` strings are pre-existing legacy rules outside the edited components). The 9 legacy `transition: all` rules in `index.css` (account toggle, status pill, clear button, quick chip, brief chip, topnav account/sign-out, tag, card button) were converted in place to named-property transitions at their original durations.
- **Taste (anti-slop):** one radius/spacing system (Round-1 tokens, reused), equal left/right edges via the `.ct-container` shell, no new gradients or mixed styles, no captions added under any image, and media frames are `overflow: hidden` with `object-fit: cover` so no visual area renders empty.
- **Impeccable — modes:** Landing (`.ref-site`) is **Persuade**: hero typography tightened, the primary CTA in `.ref-actions` is now a 48px, wide-padding single clear action. App screens are **Operate**: the consent/intake/session screens in `Home.tsx` carry a new `ct-operate` class; the Round-2 layer removes the decorative side rails on those screens, caps copy at a 65ch measure, and keeps the surface calm and scannable.
- **Impeccable — polish/distill + Pro Max accessibility floor:** scoped heading scale (h1 1.12 / h2 1.2 / h3 1.3 line-height, scoped to `.ct-app`/`.ref-site` so Tailwind dashboard utilities are never overridden), body copy at 1.55 line-height, muted landing copy pinned to contrast-safe `#94a3b8` on the dark ground, focus rings gain a 2px offset, primary actions are at least 44px tall, and `prefers-reduced-motion` now also cancels the new lift/zoom/press transforms (not just durations).

### Files changed in Round 2
- `client/src/index.css` — new clearly-marked **Round 2 polish layer** appended at the end (ease-out/motion tokens, press states, 2px linked-card lift, image zoom frames, underline draw-in for `.ref-link` replacing its static border, Operate-mode rail removal, contrast pin, reduced-motion additions) + the 9 in-place `transition: all` conversions above.
- `client/src/components/ui/button.tsx` — `transition-all` → `transition-[transform,opacity] duration-200 ease-out`, press `scale-[0.98]` → `scale-[0.97]`, sizes raised to the 44px touch floor (default `h-11`, lg `h-12`, icon `size-10`, icon-lg `size-11`).
- `client/src/components/ui/card.tsx` — Card root is now `group/card` with a named-property transition; new exported `CardMedia` component (overflow-hidden frame, cover-fit image, 1.03 zoom on card hover) for image-bearing cards.
- `client/src/components/dashboard/DashboardHeroSummary.tsx` — stat cards and the progress ring use named-property transitions (`border-color/box-shadow`, `stroke-dashoffset`).
- `client/src/components/dashboard/JobRecommendationsGrid.tsx` — all 11 `transition-all` occurrences converted to the named-property 200ms ease-out set; job card keeps its 2px hover lift; press states unified to `scale-[0.97]`.
- `client/src/components/dashboard/StrengthsAndImprovements.tsx` — progress ring transition converted to `stroke-dashoffset`.
- `client/src/components/dashboard/DashboardNavbar.tsx` — nav pill and account chip use named-property colour transitions.
- `client/src/pages/Home.tsx` — className-only change: `ct-operate` added to the consent, intake and session `<main>` elements. No logic, data, routes, copy, or the `React.Fragment` splash block was touched.

### Round-2 verification
- `npx vite build` — passes (only the pre-existing >500 kB chunk-size warning).
- Grep over every edited file: `transition: all` / `transition-all` — none; pure `ease-in` — none.
- Untouched, as in Round 1: `server/`, `shared/`, auth, Supabase/tRPC, all API logic, and the incumbent ember/slate colour identity (no rebrand).
