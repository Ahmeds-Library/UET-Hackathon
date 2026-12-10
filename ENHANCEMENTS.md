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

## Real-time jobs (Round 3)

The Job Radar now runs on genuinely live, honestly-labelled listings instead of a static-feeling feed.

### Server — `server/services/careerOpsScraper.ts`
- **New fields on `ScrapedJob` (additive, types stay compatible):** `postedAt: string | null` and `isLive: boolean`. Every live source populates `postedAt` from its own date field (Remotive `publication_date`, RemoteOK `date`/`epoch`, Arbeitnow `created_at`, Jobicy `pubDate`, The Muse `publication_date`, WeWorkRemotely RSS `<pubDate>`), normalized to ISO via a shared `normalizePostedAt` helper. Catalog (BASE) entries carry `isLive: false, postedAt: null`.
- **Honesty fix — dynamic city entries:** the generated `dyn-*` entries no longer invent a company or a salary. They are labelled `Search results — <city>`, show salary as `See listing`, and their `whyRecommended` states plainly that the entry is a live search link for the user's city, not a single verified vacancy. Ids and search URLs are unchanged.
- **No invented salaries for live jobs:** Remotive's hardcoded fallback salary (and the same invented defaults in RemoteOK, Arbeitnow, Jobicy, The Muse and WWR mappers) are gone. When a source does not publish a salary, the job now shows `Not listed`. BASE catalog salaries are untouched.
- **Dedupe:** after all sources merge, listings are deduped by normalized title + company, keeping the live listing when a catalog entry and a live entry collide.
- **Freshness sort:** results sort by `matchPercentage` descending, then `postedAt` newest first, with undated listings last.
- **Fetcher robustness:** per-source timeout raised from 3.5s to 6s, and The Muse / RemoteOK (plus the other fetchers) now send a full browser-style User-Agent, since those APIs reject default agents. The existing 3-minute in-memory cache of the global live job pool is retained, so repeated queries do not hammer the six source APIs.

### Client — `client/src/pages/JobRadarPage.tsx`
- **Auto-refresh:** the live jobs query now refetches every 60 seconds (`refetchInterval: 60_000`, plus refetch on window focus).
- **Live indicator:** a pulsing green "Live · Synced <relative time>" indicator sits in the hero next to the Sync Live Radar button, driven by the query's `dataUpdatedAt`.
- **Job cards:** live listings get a pulsing `Live` badge, catalog entries get a `Career page` badge, and cards with a `postedAt` show relative time (`3h ago`, `2d ago`) via a small local `formatPostedAgo` helper.
- `JobRecommendationsGrid` (dashboard) shows the same pulsing `Live` badge next to the company name for live listings.

### Verified
- Live test run (Wah Cantt profile): **145 jobs returned, 106 of them live**, all 106 with a real `postedAt`; 92 live jobs show `Not listed` salary (the rest carry a salary published by the source). Zero duplicates after dedupe, output sorted by match % then freshness. A Sargodha test run confirms the two dynamic entries appear as `Search results — Sargodha` with `See listing` salary.
- `npx tsc --noEmit`: 0 errors (same as before this round). `npx vite build`: passes.

## Round 4: Job Radar unlock + whole-web easy UX

### Job 1 — Job Radar works for guests (`client/src/pages/JobRadarPage.tsx`)

Root cause: the live jobs query was gated with `enabled: isAuthenticated`, so anyone signed out (or without working local OAuth) only ever saw four fake sample jobs behind a "Sign in to Unlock 100+ Live Jobs" wall — even though `careerProfile.fetchLiveJobs` is a public procedure that already defaults location, skills and role for guests.

- **Query ungated:** `fetchLiveJobs` now runs for everyone (same inputs, same 60s auto-refresh and stale time). Personalization still comes from the signed-in profile when present; the hero location falls back to the query's returned `userLocation`, then to Islamabad.
- **`SAMPLE_LOCKED_JOBS` deleted entirely**, along with the blurred locked-preview panel, the "Sign in to Unlock" hero copy, and the locked results-summary text. Guests now see the exact same live list, cards, filters, pagination, save/apply (localStorage) and Live badges as signed-in users.
- **Slim guest banner instead of a wall:** one dismissible line — "You are browsing live jobs as a guest. Sign in to personalize matches for your profile." — with a small Sign in button and a dismiss control persisted in localStorage (`careertwin_guest_banner_dismissed`).
- **No dead ends for anyone:** while the first load is in flight the grid shows skeleton cards; if the live boards fail, an error panel with a "Try again" button replaces the old silent empty state.
- The stale locked-preview test was rewritten to assert the new behaviour: guests see real listings (Capregsoft, "100 Opportunities") plus the personalize banner, and dismissing the banner removes it. All 6 JobRadarPage tests pass.

### Job 2 — Whole-web easy UX pass

Principles applied (UI/UX Pro Max, Emil, Taste, Impeccable Operate/Persuade): one shell, one H1 + one-line subtitle + one primary CTA per page, quiet secondary actions, visible labels, helpers where a field is confusing, errors next to the work, 44px targets, no dead ends. A new **Round 4 layer** at the end of `client/src/index.css` carries the shared patterns (Rounds 1–2 preserved): `.ct-page-head`, `.ct-guest-banner`, `.ct-more-options-toggle` / `.ct-more-options-panel`, `.ct-field-help`, underlined active nav links, 44px mobile drawer rows and toggle, and full-width submit buttons on small screens.

- **InterviewPerformanceDashboard** — the page previously opened with banners and no title. It now starts with a proper page head: H1 "Your interview performance", a one-line subtitle, and a single primary CTA (Resume practice / Start practice). The "No live measurements yet" empty state gained its own "Start a stage" button so it is no longer a dead end. Loading skeleton and the rest of the dashboard are unchanged.
- **PracticeSetup** — the three difficulty-tier previews no longer all start expanded: only Stages 1–3 are open by default, 4–7 and 8–10 sit behind their toggles. The tier cards are now keyboard-operable (`role="button"`, `tabIndex`, `aria-expanded`, Enter/Space), matching the collapsible context cards above them.
- **CompanyPreparation** — Step 02 now leads with just the two required fields (company name, target role). Company website and role description moved behind a "More options: Company website and role description" disclosure (`aria-expanded`/`aria-controls`); the role description gained helper text explaining why it helps. The validation/source-error alert moved from below the action bar to directly above it, next to the form it describes. No functionality was removed — the analysis payload is unchanged.
- **AuthPage** — the show/hide password button is keyboard-focusable again (it was `tabIndex={-1}`), and signup shows a short password helper ("Use 6 or more characters…") under the field instead of only a corner hint. Labels were already visible and stay as they are.
- **AccountDetails** — already the model page (visible labels on every field, loading and error states with retry, autosave status). Round 4 only adds the shared mobile rule: the Save submit is full-width on small screens via the Round 4 layer.
- **Home** — already follows the pattern (one H1, one primary CTA per screen, inline validation under each intake field); no changes were needed beyond the shared layer.
- **Navigation (`AccountNavigation`)** — labels and `aria-current` were already in place; the Round 4 layer makes the current page unmistakable (underlined active link) and guarantees 44px targets in the mobile drawer and on the menu toggle.

### Round-4 verification

- `npx tsc --noEmit` — 0 errors (same as the pre-round baseline; no new errors in any edited file).
- `npx vite build` — passes (only the pre-existing >500 kB chunk-size warning).
- Grep: `SAMPLE_LOCKED_JOBS` — zero matches anywhere in `client/src`, `server`, or `shared`; no "Sign in to Unlock" / locked-preview strings remain in `JobRadarPage.tsx`.
- Tests: JobRadarPage (6), CompanyPreparation (8), InterviewPerformanceDashboard (9), AccountDetails (26), AccountNavigation (9) and Home practice-leave suites all pass — 60/60 in the affected files. Two tests were updated for intended behaviour changes (guest radar, disclosure) and one SSR contract assertion is satisfied by the capitalized toggle label.
- Untouched: server logic, routes/URLs, auth logic, Supabase/tRPC calls and payloads, copy meaning, and the ember/slate brand identity.

## Round 5: Real-time interview fix

The live voice interview (Gemini Live) no longer dies silently, and it now recovers from mid-interview drops on its own.

**`client/src/lib/geminiLive.ts`**
- **Visible errors, not console-only:** every `onError` now carries a plain candidate-facing message. Technical detail (raw socket/server errors, deployment hints such as the old "Ensure GEMINI_API_KEY is configured in Vercel environment variables…" text) is logged with `console.warn` only and never shown to the candidate.
- **Friendly error mapping:** connection failures/drops → "Live voice connection dropped." Microphone failures are mapped by `DOMException` name: `NotAllowedError` → "Microphone permission was denied.", `NotFoundError`/`DevicesNotFoundError` → "No microphone was found.", `NotReadableError` → "Your microphone is being used by another app." `startMicrophone()` failures surface through `start()` with the mapped message and status `error`.
- **Automatic reconnect:** `LiveStatus` gained `"reconnecting"`. The session stores its last start config; when the socket closes unexpectedly after the session had reached `live`, it retries up to 3 times with 1s / 2.5s / 5s delays — re-resolving the endpoint (fresh ephemeral token on serverless), reopening the socket and resending the same setup/init message. On success it returns to `live`, resets the retry counter, and restarts the microphone pipeline if its stream had died. The opening greeting flow (`onReady`) is suppressed on a resumed session so the interview continues instead of restarting. `stop()` cancels any pending reconnect timer, and the existing connecting-phase direct-Google fallback is unchanged.

**`client/src/pages/LiveInterview.tsx`**
- `session.onError` now sets a `liveError` state (cleared on `live` status and on manual reconnect) instead of only `console.warn`.
- A clear error panel appears in the live stage area with the friendly message and two actions: **Reconnect** (restarts the live session) and **Continue without voice** (stops voice and continues with the existing structured fallback text questions — no new flow was built).
- If the error is the mic-denied message, the panel adds one line explaining how to allow the microphone from the browser address bar.
- Connection state is always visible in the status column: Connecting / Live / Reconnecting… / Voice disconnected (idle), alongside the existing "Voice offline — retry" control for error/closed. The idle avatar video keeps rendering during reconnecting (it is driven by speaking state, not connection state), so the stage never blanks.

**Verification:** `npx vitest run client/src/lib/geminiLive.test.ts client/src/pages/LiveInterview.multilingual.test.tsx` — 35/35 pass. `npx tsc --noEmit` — clean. `npx vite build` — passes (pre-existing >500 kB chunk warning only).

## Round 6: Automatic answer & conversation detection

The real-time interview now detects answers and the conversation BY ITSELF in both voice modes — the candidate no longer has to tap anything to submit an answer, and the whole conversation is visible while it happens.

**Turn detection tuning (Gemini Live)**
- Both setup objects — `buildDirectGoogleSetup` in `client/src/lib/geminiLive.ts` and the proxy setup in `server/geminiLiveProxy.ts` — now send the identical `realtimeInputConfig.automaticActivityDetection`: `disabled: false`, `START_SENSITIVITY_HIGH` / `END_SENSITIVITY_HIGH`, `prefixPaddingMs: 300`, `silenceDurationMs: 900`. Gemini's own end-of-speech detection no longer runs on its slow defaults, so turns close (and the interviewer replies) noticeably faster.

**VAD-driven answer detection (Gemini Live mode, `LiveInterview.tsx`)**
- The mic worklet's `onUserSpeaking` was already wired to the silence timer; it now discriminates: on the true→false speech edge, if the live transcript already holds a substantive answer (`countSubstantiveWords` ≥ `MIN_WORDS_FOR_AUTO_ADVANCE` = 3 non-filler words) and the candidate has spoken since the last question, `checkAndTriggerAutoAdvance("silence")` is attempted after a short **900ms** grace (`VAD_AUTO_ADVANCE_GRACE_MS`). Otherwise the existing 1500ms transcript-silence timer remains as backstop, and the server `turnComplete` path is unchanged. Filler-only speech never shortens the window, and the auto-advance function re-validates (noise, conversational/proctoring replies, ML classification, relevance) before advancing — no logic was duplicated.

**Fallback SpeechRecognition auto-detection (`LiveInterview.tsx`)**
- **Duplication bug fixed:** `onresult` used to loop from `resultIndex` and APPEND the whole interim+final text to `userAnswer` on every event, repeating phrases. It now rebuilds from the event's complete result list via the pure helper `buildSpeechTranscript(segments)` — finals accumulate in order, interim is kept separate as the live caption, and the same words can never be appended twice. Finals also accumulate correctly across browser-ended recognition restarts (`instanceBase` seeding).
- **Automatic answer end:** every result re-arms a silence timer (`RECOGNITION_SILENCE_AUTO_SUBMIT_MS` = 2500ms). When it fires, `shouldAutoSubmitRecognitionAnswer(finalText)` decides: ≥ 3 substantive (non-filler) words and not acoustic noise → recognition stops, a "Answer detected — submitting" toast shows, and the answer goes through the exact same `handleNextQuestion("auto")` path as the manual submit button (via `handleNextQuestionRef`, always current). Too short / filler-only → keep listening, nothing is submitted.
- **Continuous listening:** `recognition.onend` restarts recognition (fresh instance after 250ms) while the answer is still active; a manual mic tap-off sets a manual-stop flag that blocks both restart and auto-submit, and submit/finish/cheating paths mark the session inactive so `onend` never resurrects it. Permission/hardware errors (`not-allowed`, `audio-capture`) stop cleanly instead of looping.
- The transcript helpers (`buildSpeechTranscript`, `countSubstantiveWords`, `shouldAutoSubmitRecognitionAnswer`) are pure and exported, with unit tests in `client/src/pages/LiveInterview.autoDetect.test.ts` (9 tests, including a regression test proving successive events never duplicate).

**Conversation panel (`LiveInterview.tsx`)**
- A compact, collapsible "Conversation" card now sits in the right column (below the stage on mobile, since that column stacks after it). It lists completed turns in order — interviewer question (`askedQuestions`) with the candidate's answer (`recordedAnswers`) — followed by the in-progress turn: the current AI speech (with a speaking pulse) and the candidate's live caption (`liveCandidateCaption` in Live mode, `userAnswer` — final + interim — in fallback mode). It auto-scrolls to the newest turn as turns complete and captions grow, shows a turn count badge, and reuses the page's existing card styles. It updates live in BOTH modes.

**Verification:** `npx vitest run client/src/lib/geminiLive.test.ts client/src/pages/LiveInterview.multilingual.test.tsx client/src/pages/LiveInterview.autoDetect.test.ts` — 44/44 pass; `server/geminiLiveProxy.test.ts` — 8/8 pass. `npx tsc --noEmit` — clean. `npx vite build` — passes (pre-existing >500 kB chunk warning only).

**Caveats**
- The 900ms VAD grace relies on the existing worklet VAD + transcript content; in very noisy rooms the noise-floor tracker may hold "speaking" longer, in which case the 1500ms backstop and Gemini's own 900ms activity detection still close the turn.
- Fallback auto-submit depends on the browser's Web Speech API result cadence; the 2500ms silence window is measured from the last result event, not raw audio, so a browser that streams interim results slowly may submit slightly later — never earlier.
- The conversation panel pairs `askedQuestions[i]` with `recordedAnswers[i]`, the same pairing the end-of-interview report already uses; a question the AI re-asks verbatim is shown once as the current turn instead of being duplicated in the log.
