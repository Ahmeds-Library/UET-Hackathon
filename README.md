# CareerTwin AI

<p align="center">
  <img src="client/public/branding/logo-256.png" alt="CareerTwin AI logo" width="180" />
</p>

<p align="center">
  <strong>Your private, AI-powered career preparation twin.</strong><br />
  Build a stronger profile, rehearse realistic interviews, measure every stage, and discover relevant opportunities.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/tRPC-11-398CCB" alt="tRPC" />
  <img src="https://img.shields.io/badge/PostgreSQL-Supabase-3FCF8E?logo=supabase&logoColor=white" alt="Supabase PostgreSQL" />
  <img src="https://img.shields.io/badge/Gemini-AI-4285F4?logo=google&logoColor=white" alt="Google Gemini" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License" />
</p>

---

## Why CareerTwin AI?

Career preparation is more than reading interview questions. It requires understanding the role, knowing your own experience, practicing live answers, receiving honest feedback, and tracking improvement over time.

CareerTwin AI combines these workflows into one focused workspace:

- upload a resume and turn its details into a structured career profile;
- prepare for a specific company and role;
- follow a personalized 10-stage interview progression;
- practice through text or live, speech-to-speech conversations;
- receive stage diagnostics, model answers, and measurable performance scores;
- explore job opportunities and keep saved and applied roles organized; and
- continue from an existing session across authenticated devices.

The interface is designed to feel calm and intentional: dark and light themes, responsive layouts, clear navigation, private account settings, and no fake performance numbers for empty sessions.

---

## Hackathon Enhancements

This build was enhanced for the UET Hackathon (see `ENHANCEMENTS.md` for the full changelog):

- **Job Radar is fully live and login-free:** 200+ real jobs from 12 public sources (Remotive, RemoteOK, Arbeitnow, Jobicy, We Work Remotely, Working Nomads, Himalayas, Landing.jobs, GetOnBoard, Greenhouse and Ashby company boards), auto-refreshing every 60 seconds with real posted dates and no fake sample listings.
- **Real-time interview that detects answers by itself:** tuned Gemini Live speech detection plus mic voice-activity detection end a turn in about a second, filler words never advance the interview, the connection auto-reconnects if it drops, and a live Conversation panel shows the whole exchange as it happens. The standard mic mode also auto-detects the end of an answer and submits it hands-free.
- **Polished, easy UX across the whole app:** consistent layout shell, equal-height responsive cards, 44px touch targets, one clear primary action per screen, progressive disclosure for optional fields, and visible focus states.

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="client/public/screenshots/live_interview_active.png" alt="CareerTwin AI live interview" />
      <br />
      <strong>Live AI Interview</strong>
    </td>
    <td align="center" width="50%">
      <img src="client/public/screenshots/dashboard_hero.png" alt="CareerTwin AI performance dashboard" />
      <br />
      <strong>Performance Dashboard</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="client/public/screenshots/job_radar_dashboard.png" alt="CareerTwin AI Job Radar" />
      <br />
      <strong>Job Radar</strong>
    </td>
    <td align="center" width="50%">
      <img src="client/public/screenshots/single_report.png" alt="CareerTwin AI interview report" />
      <br />
      <strong>Interview Report</strong>
    </td>
  </tr>
</table>

---

## Core Features

### Career Profile and Resume Workspace

- Complete personal, education, career, skills, experience, project, certification, language, and portfolio details.
- Upload PDF, DOC, or DOCX resumes up to 5 MB.
- Preview or replace resumes and profile photos.
- Analyze resume content with Gemini and review structured extraction suggestions.
- Cache AI resume analysis for faster follow-up reviews.
- Control personalization, job recommendation, and professional connection preferences.

### Company and Role Preparation

- Enter a target company, role, and job description.
- Analyze company context, role priorities, and likely interview themes.
- Personalize practice using the candidate profile and resume summary.
- Carry preparation context into the interview roadmap and live session.

### 10-Level Interview Roadmap

CareerTwin generates a progressive interview matrix covering:

1. Icebreaking and cultural motivation
2. Core fundamentals and technical concepts
3. Project architecture and technology depth
4. Live problem solving and practical scenarios
5. System design, scalability, and data modeling
6. Code quality and performance
7. Behavioral competencies and teamwork
8. Leadership and conflict resolution
9. Modern tooling, cloud security, and industry trends
10. Executive-level fit and strategic vision

The roadmap records the active level, session status, progress, and context for future visits.

### Live AI Interview

- Real-time speech-to-speech interviewing through Gemini Live.
- Camera and microphone controls.
- English and Roman Urdu-friendly language normalization.
- Live answer transcripts and private rehearsal notes.
- MediaPipe-based candidate metrics, where supported by the browser.
- Answer classification, filler-word detection, pacing, relevance, and delivery analysis.
- Pause, resume, submit, and stage-completion controls.
- Persistent stage reinforcement profiles and session history.

### Interview Reports and Analytics

- Overall score and interview readiness.
- Communication, confidence, and radar-based metrics.
- Strengths, improvements, and next goals.
- Stage diagnosis and question-by-question breakdown.
- STAR-oriented model answer guidance.
- Honest zero states when no measured interview data exists.

### Job Radar

- Search, filter, sort, save, and mark jobs as applied.
- Filter by platform, location, work mode, city, and seniority.
- Compare salary, match signals, skills, and proximity.
- Integrate live job discovery through the scraper-backed API.
- Store saved and applied job state locally in the browser.

### Account and Security

- Managed OAuth sign-in/sign-up flow.
- Google OAuth support when configured.
- HTTP-only application session cookies.
- CSRF-bound OAuth state.
- Supabase/PostgreSQL-backed user and career profile persistence.
- Server-side resume size, MIME, and extension validation.
- Protected tRPC procedures for account-owned data and interviews.

---

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite 7, Wouter |
| UI | Tailwind CSS 4, Radix UI, Lucide React, Framer Motion |
| Data and API | tRPC 11, Express 4, Zod, TanStack React Query |
| Database | PostgreSQL, Supabase, Drizzle ORM |
| Authentication | Managed OAuth callback, Google OAuth 2.0, signed HTTP-only cookies |
| AI | Google Gemini, Gemini Live WebSocket audio, OpenAI-compatible fallback |
| Browser AI | MediaPipe Tasks Vision, Web Speech and MediaStream APIs |
| File and storage | Server-side upload proxy, private/local/Supabase storage integrations |
| Testing | Vitest, Testing Library, jsdom |
| Deployment | Vercel serverless build or persistent Node server, Docker support |

---

## Architecture

```text
CareerTwin AI
├── client/src
│   ├── pages                 React routes and main workflows
│   ├── components            reusable UI and dashboard modules
│   ├── lib                   API client, metrics, audio, and navigation
│   ├── contexts              theme and application context
│   └── _core                authentication and framework hooks
├── server
│   ├── _core                 Express, tRPC, auth, env, and Vite setup
│   ├── api / routers         typed API presentation layer
│   ├── domain / services     company prep, roadmap, Gemini, TTS, scraping
│   ├── repository / db       persistence and storage access
│   └── controllers           REST-compatible handlers
├── shared                    shared types, schemas, constants, and utilities
├── drizzle / supabase        ORM definitions and PostgreSQL schemas
└── api/index.js              generated Vercel serverless entry
```

The browser communicates with typed tRPC procedures for profiles and interview sessions. Express handles OAuth callbacks, health checks, storage, TTS, roadmap routes, Gemini Live token creation, and the Gemini Live WebSocket proxy on persistent Node deployments.

---

## Requirements

- Node.js 22 or later
- pnpm 10 or later
- A modern Chromium, Edge, or Safari browser for full interview features
- Optional: Supabase/PostgreSQL database
- Required: Gemini API key
- Optional: Google OAuth client

Microphone and camera permissions are required for live interview media. Gemini Live is best supported by a persistent Node host because WebSockets are not available directly through a Vercel serverless function.

---

## Quick Start

### 1. Clone the project

```bash
git clone https://github.com/Ahmeds-Library/UET-Hackathon.git
cd UET-Hackathon
```

### 2. Install dependencies

```bash
corepack enable
pnpm install
```

Plain npm works too, with no extra flags:

```bash
npm install
npm run dev
```

### 3. Configure environment variables

Create a `.env` file in the repository root. It is not committed by the project.

```env
# Required for persistent users and preparation history
DATABASE_URL="postgresql://..."

# Optional but recommended for direct Supabase storage/API access
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-server-only-service-role-key"

# Secure session signing secret (32+ characters)
JWT_SECRET="replace-with-a-long-random-secret"

# AI coaching and live speech
GEMINI_API_KEY="your-server-side-gemini-api-key"
GEMINI_MODEL="gemini-1.5-flash"

# Or use a compatible OpenAI endpoint
OPENAI_API_KEY=""
OPENAI_BASE_URL="https://api.openai.com/v1/chat/completions"

# Optional Google OAuth
GOOGLE_OAUTH_CLIENT_ID=""
GOOGLE_OAUTH_CLIENT_SECRET=""
GOOGLE_OAUTH_REDIRECT_URI="http://localhost:3000/api/auth/google/callback"

# Optional managed OAuth
VITE_APP_ID=""
OAUTH_SERVER_URL=""
OWNER_OPEN_ID=""

# Optional browser-side Supabase and Live WebSocket configuration
VITE_SUPABASE_URL=""
VITE_SUPABASE_ANON_KEY=""
VITE_GEMINI_LIVE_WS_URL=""
```

Never expose `SUPABASE_SERVICE_ROLE_KEY`, database credentials, OAuth client secrets, or AI keys in client-side `VITE_*` variables.

### 4. Initialize the database

For a new Supabase project, open the SQL editor and run [`supabase/schema.sql`](supabase/schema.sql).

Alternatively, generate and apply the Drizzle migration from the project root:

```bash
pnpm db:push
```

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for connection and pooling details.

### 5. Start the application

```bash
pnpm dev
```

Open `http://localhost:3000`.

The development command starts Express and Vite in the same process. You do not need a separate Vite server. The server chooses the next available port if port 3000 is already in use.

---

## Environment Variables

| Variable | Required | Purpose |
|---|---:|---|
| `DATABASE_URL` | For persistence | PostgreSQL/Supabase connection string |
| `SUPABASE_DATABASE_URL` / `SUPABASE_DB_URL` | Alternative | Database URL fallbacks |
| `JWT_SECRET` | Production | Signs CareerTwin application sessions |
| `SUPABASE_URL` / `SUPABASE_ANON_KEY` | Optional | Supabase server/client integration |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-side privileged operations |
| `GEMINI_API_KEY` | AI features | Gemini text and live interview access |
| `GEMINI_MODEL` | Optional | Overrides the default Gemini text model |
| `OPENAI_API_KEY` | Alternative | OpenAI-compatible text-generation provider |
| `OPENAI_BASE_URL` | Optional | OpenAI-compatible endpoint |
| `GOOGLE_OAUTH_CLIENT_ID` | Optional | Google OAuth client ID |
| `GOOGLE_OAUTH_CLIENT_SECRET` | Optional | Google OAuth client secret |
| `GOOGLE_OAUTH_REDIRECT_URI` | Optional | Exact Google callback URL |
| `VITE_APP_ID` / `OAUTH_SERVER_URL` | Managed OAuth | Managed OAuth application settings |
| `OWNER_OPEN_ID` | Optional | Project owner identity |
| `VITE_GEMINI_LIVE_WS_URL` | Optional | External persistent Gemini Live WebSocket host |
| `PORT` | Optional | Application port; defaults to 3000 |

The Google flow is disabled until all three `GOOGLE_OAUTH_*` values are supplied. Full setup is documented in [GOOGLE_OAUTH_SETUP.md](GOOGLE_OAUTH_SETUP.md).

---

## Authentication

CareerTwin supports:

- the managed OAuth callback at `/api/oauth/callback`;
- Google OAuth at `/api/auth/google/start`;
- optional Supabase-backed profile and session persistence;
- an HTTP-only session cookie; and
- protected tRPC procedures for account-owned resources.

OAuth callback origins must exactly match the provider configuration. For local development, the managed callback is normally:

```text
http://localhost:3000/api/oauth/callback
```

For Google:

```text
http://localhost:3000/api/auth/google/callback
```

See [LOCAL_DEVELOPMENT_AUTH_GUIDE.md](LOCAL_DEVELOPMENT_AUTH_GUIDE.md) for testing and troubleshooting details.

---

## Application Routes

| Route | Page |
|---|---|
| `/` | Landing page and authenticated practice workspace |
| `/login` | Sign-in page |
| `/signup` | Account creation page |
| `/auth/callback` | Browser authentication callback |
| `/account` | Profile, resume, photo, and preference settings |
| `/practice-setup` | Target role and 10-stage roadmap setup |
| `/live-interview` | Live interview session |
| `/dashboard` | Interview performance analytics |
| `/interview-dashboard` | Dashboard alias |
| `/interview-report` | Stage and question-level report |
| `/interview-result` | Report alias |
| `/jobs` | Job Radar |

The practice workspace uses query-based screens such as `/?screen=intake`, `/?screen=company-prep`, `/?screen=question-plan`, and `/?screen=session`. Protected practice screens redirect unauthenticated users to login.

---

## Available Commands

| Command | Description |
|---|---|
| `pnpm dev` | Start Express and Vite with hot reload |
| `pnpm build` | Build the frontend, Node server, and Vercel API bundle |
| `pnpm start` | Run the built production server |
| `pnpm check` | Run TypeScript type checking |
| `pnpm test` | Run the Vitest suite once |
| `pnpm db:push` | Generate and apply Drizzle migrations |
| `pnpm format` | Format the repository with Prettier |

Run focused tests during development, for example:

```bash
pnpm vitest run client/src/pages/JobRadarPage.test.tsx
pnpm vitest run server/routers/practicePreparation.diagnostics.test.ts
```

---

## Testing

The repository includes unit and integration-style tests for:

- authentication and account behavior;
- resume and career profile operations;
- company preparation and interview diagnostics;
- Gemini API and Gemini Live proxy behavior;
- database configuration;
- roadmap generation;
- live interview language handling;
- job radar filters;
- navigation and leave-confirmation behavior;
- profile photos and GitHub metadata.

Run the complete suite:

```bash
pnpm test
```

Before committing, also run:

```bash
pnpm check
pnpm build
```

---

## Deployment

### Docker

The included Dockerfile uses Node 22 and a Java 21 runtime image, builds the project, and starts the persistent Node server:

```bash
docker build -t careertwin-ai .
docker run --rm -p 3000:3000 --env-file .env careertwin-ai
```

### Vercel

The included `vercel.json` serves `dist/public` and routes `/api/*` and storage paths to `api/index.js`.

```bash
pnpm build
vercel deploy
```

Add private environment variables in Vercel project settings, initialize the database, and configure the production OAuth callbacks.

Gemini Live WebSockets require a persistent Node host or external WebSocket service. Set `VITE_GEMINI_LIVE_WS_URL` for direct client connections from serverless deployments.

### Health Check

```text
GET /api/health
```

Example response:

```json
{
  "status": "ok",
  "uptime": 12.4,
  "timestamp": 1730000000000,
  "platform": "node-server"
}
```

---

## Troubleshooting

### Port already in use

`pnpm dev` checks ports from `PORT` or 3000 through 3019 and starts on the first available port. Open the URL printed in the terminal.

### Login redirects but no account appears

- confirm the provider callback origin is registered exactly;
- open a private browser window;
- verify `JWT_SECRET` and database settings;
- verify OAuth provider configuration; and
- remember that hosted-preview cookies are separate from `localhost` cookies.

### Gemini features are unavailable

Set `GEMINI_API_KEY` on the server. If using an OpenAI-compatible gateway, configure `BUILT_IN_FORGE_API_KEY`, `OPENAI_API_KEY`, or `OPENAI_BASE_URL` as appropriate.

### Live interview has no voice

- allow microphone and camera permissions;
- use `http://localhost` or HTTPS;
- verify `GEMINI_API_KEY`;
- confirm WebSocket support on a persistent Node host; and
- set `VITE_GEMINI_LIVE_WS_URL` when deploying behind a serverless provider.

### Database or profile operations fail

- verify `DATABASE_URL`;
- run `supabase/schema.sql` or `pnpm db:push`;
- verify that the Supabase database allows the configured connection; and
- for pooled connections, use the Supabase pooler URL on port 6543.

---

## Project Resources

- [Supabase setup](SUPABASE_SETUP.md)
- [Supabase URL configuration](SUPABASE_URL_CONFIGURATION_GUIDE.md)
- [Local development authentication](LOCAL_DEVELOPMENT_AUTH_GUIDE.md)
- [Google OAuth activation](GOOGLE_OAUTH_SETUP.md)
- [Security boundary](SECURITY.md)
- [Server architecture](server/README.md)

---

## Contributing

1. Create a focused feature branch.
2. Follow the existing TypeScript, React, tRPC, and Drizzle patterns.
3. Keep secrets in server environment variables.
4. Add or update focused tests for changed behavior.
5. Run `pnpm check`, `pnpm test`, and `pnpm build`.
6. Open a pull request with a clear summary and validation steps.

---

## License

CareerTwin AI is distributed under the MIT license.