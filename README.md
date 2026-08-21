# IELTS Writing 8.0

**365 Missions to Master IELTS Academic Writing**

A structured, AI-guided path from your current IELTS Writing band to Band 8.0. This is not a sample-essay
library — it's a continuous learning loop:

```
LEARN → WRITE → ANALYSE → UNDERSTAND → PRACTISE → REWRITE → REMEMBER → MASTER
```

You learn a focused skill, write a real response, get scored by four specialised AI evaluators, see 1-3
prioritised reasons your writing isn't Band 8 yet, practise exercises generated from *your own* recurring
errors, rewrite the essay, and watch a personal error bank and band-progress chart compound over time.

## Table of contents

- [Quick start](#quick-start)
- [Demo mode vs live mode](#demo-mode-vs-live-mode)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [The AI IELTS Examiner](#the-ai-ielts-examiner)
- [Supabase setup (live mode)](#supabase-setup-live-mode)
- [Environment variables](#environment-variables)
- [Development commands](#development-commands)
- [Deployment (Vercel)](#deployment-vercel)
- [Design decisions & known trade-offs](#design-decisions--known-trade-offs)
- [Roadmap](#roadmap)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required — the app boots
straight into **demo mode** with a fully seeded learner profile, mission history, error bank, vocabulary
bank, and a deterministic mock AI examiner. Every screen in the product works out of the box.

## Demo mode vs live mode

The entire app is designed to run — fully, with no placeholder screens — whether or not you've configured a
real database or AI provider.

| Subsystem | Unconfigured | Configured |
|---|---|---|
| Data (`lib/repo/*`) | In-memory `demoStore` singleton (`lib/demo/store.ts`), pre-seeded from `lib/demo/seed.ts` | Supabase Postgres, via `@supabase/ssr` clients, with row-level security |
| Auth | Every visitor is the seeded demo learner; sign-in/sign-up routes straight into the app | Real Supabase Auth (email + password) |
| AI Examiner | Deterministic heuristic "mock" provider (`lib/ai/providers/mock.ts`) using text statistics — lexical diversity, sentence length, linking-word density — clearly labelled as a heuristic, never presented as a real grade | OpenAI or Anthropic, chosen by `AI_DEFAULT_PROVIDER` and whichever API key(s) you set |

Mode detection is centralised in `lib/env.ts` (`isSupabaseConfigured`, `isOpenAIConfigured`,
`isAnthropicConfigured`, `appMode`, `defaultAIProviderName`) — every repository function and the AI provider
factory branch on these instead of assuming credentials exist. Nothing about demo mode is "fake
functionality" grafted on afterward; it's a first-class adapter implementing the same interfaces as the live
code paths.

## Tech stack

- **Next.js 16** (App Router, Turbopack, Server Actions) + **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** with an OKLCH-based design system (`app/globals.css`) — calm, academic, minimal; no
  childish gamification
- Hand-built **shadcn/ui-style components** on top of **Radix UI** primitives (the `shadcn` CLI couldn't reach
  its registry in this build environment, so the 22 primitives under `components/ui/` were authored directly
  from the same Radix + `class-variance-authority` + `tailwind-merge` pattern the CLI would have generated)
- **Supabase** (Postgres + Auth) via `@supabase/ssr`, with Row Level Security so a user only ever sees their
  own data
- **AI provider abstraction** (`lib/ai/`) — a single `AIProvider` interface with **Mock**, **OpenAI**, and
  **Anthropic** implementations, so the product is never tightly coupled to one vendor
- **Zod** for validating structured AI output
- **Recharts** for the band-over-time and error-frequency charts
- **next-themes** for light/dark mode

## Project structure

```
app/
  (app)/            Authenticated shell — dashboard, missions, practice, exam,
                     errors, grammar, vocabulary, essay-lab, analytics, history,
                     profile, settings. Shares layout.tsx (sidebar + topbar).
  (auth)/           /login, /signup — outside the app shell
  onboarding/        Post-signup wizard (target band, current band, exam date,
                     daily minutes) -> lib/actions/profile.ts
  page.tsx           Public landing page
components/
  ui/                Hand-built shadcn-style primitives (button, card, dialog, ...)
  layout/            Sidebar nav, topbar, theme toggle
  marketing/         Landing page sections (hero, learning loop, band progression, ...)
  features/          Feature-specific components, one subfolder per domain area
                      (missions, writing, feedback, errors, vocabulary, essay-lab,
                      analytics, exam, settings, onboarding, auth)
data/
  missions/          The 365-mission curriculum (data-driven, not hardcoded pages):
                      missions 1-30 fully authored, representative samples through
                      the later phases, everything else seeded with metadata only
                      (see data/missions/README below and getTotalMissionCount())
  topics.ts, vocabulary-catalogue.ts, band-milestones.ts, writing-prompts.ts,
  band-transformer-examples.ts, essay-anatomy.ts
lib/
  ai/                The AI Examiner pipeline (see below)
  repo/               Repository layer — one function set per domain, each
                      branching on demo vs live mode
  actions/            Server actions ("use server") that call the repo layer
  demo/               In-memory demo store + seed data
  supabase/           Browser/server Supabase client factories
  env.ts              Central mode-detection flags
  nav.ts              Sidebar navigation config
types/domain.ts        All shared domain types
supabase/migrations/   SQL schema + seed data for live mode
proxy.ts                Next.js 16's middleware replacement (session refresh)
```

### The 365-mission architecture

Missions are **data, not pages** — a single dynamic route (`app/(app)/missions/[number]/page.tsx`) renders
whichever mission number is requested by reading from `data/missions/`. Missions 1-30 (`authored/phase1-*.ts`)
are fully written lessons with real prompts and instructions; a representative sample exists at missions 60,
95, 135, 170, 200, 240, 290, and 340 (`authored/samples.ts`) to demonstrate every later curriculum phase; the
remaining missions are generated with correct metadata (title, phase, difficulty, estimated time) via
`generated.ts` so the full 365-mission learning path, progress bar, and lock/unlock logic all work end to end
today. Authoring the remaining missions is pure content work — no architecture changes are needed.

## The AI IELTS Examiner

`lib/ai/pipeline.ts` is the single orchestrator every submission surface calls through
(`lib/repo/essays.ts` -> `submitEssay`, and `lib/repo/exam.ts` -> `completeExam`). It never talks to a
provider directly:

```
Essay Submission
  → Task Response / Task Achievement Evaluator   ┐
  → Coherence & Cohesion Evaluator                │  run in parallel,
  → Lexical Resource Evaluator                    │  one IELTS criterion each
  → Grammatical Range & Accuracy Evaluator        ┘
  → Score Aggregator        (pure arithmetic — not an AI call)
  → Feedback Generator      (sees all four evaluator outputs)
  → Weakness Detector       ("Why Isn't This Band 8?" — capped at 3 insights)
  → Exercise Generator      (built from the errors just found in this essay)
```

Every AI call returns Zod-validated structured JSON (`lib/ai/schemas.ts`, `lib/ai/json-schemas.ts`) —
OpenAI via Structured Outputs (`response_format: json_schema`, strict mode), Anthropic via forced tool use.
Every band number shown anywhere in the product is labelled an **estimate**, never an official IELTS score.

### Cost control

`lib/ai/model-config.ts` splits each provider into a `cheap` and `strong` model. High-stakes calls (the four
scoring evaluators, feedback generation) use the strong model; high-volume, lower-stakes calls (exercise
generation) use the cheap one. Override either via environment variables (see `.env.example`).

## Supabase setup (live mode)

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run the migrations in order:
   - `supabase/migrations/0001_init.sql` — schema (profiles, missions progress, essays, essay_versions,
     essay_evaluations, error records, vocabulary, exercises, exam_sessions, streaks) with RLS policies
     scoping every table to `auth.uid()`.
   - `supabase/migrations/0002_seed_reference_data.sql` — reference data that isn't user-specific.
3. Copy the Project URL and anon public key from **Settings → API** into `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Restart the dev server (or redeploy) — the app switches to live mode automatically once both variables are
   present; nothing else needs to change.

Row Level Security is enabled on every user-owned table with an `auth.uid() = user_id` ownership policy, so
one learner can never read or write another's essays, errors, or vocabulary.

## Environment variables

See [`.env.example`](.env.example) for the full list with comments. Summary:

| Variable | Required for | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Live mode (real accounts + persistence) | Both unset = demo mode |
| `SUPABASE_SERVICE_ROLE_KEY` | Future privileged server-side writes | Server-only, never expose to the client |
| `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` | Real AI evaluation | Neither set = deterministic mock examiner |
| `AI_DEFAULT_PROVIDER` | Choosing between OpenAI/Anthropic when both are set | `openai` \| `anthropic` |
| `OPENAI_MODEL_CHEAP` / `OPENAI_MODEL_STRONG` | Cost control | Defaults to `gpt-4o-mini` / `gpt-4o` |
| `ANTHROPIC_MODEL_CHEAP` / `ANTHROPIC_MODEL_STRONG` | Cost control | Defaults to `claude-3-5-haiku-latest` / `claude-sonnet-4-5` |

No secrets are committed anywhere in this repository.

## Development commands

```bash
npm run dev      # start the dev server (Turbopack)
npm run build    # production build
npm run start    # run a production build
npx eslint .     # lint (next lint was removed in Next.js 16; use the ESLint CLI directly)
npx tsc --noEmit # type-check
```

## Deployment (Vercel)

The app is a standard Next.js 16 App Router project — deploy it to Vercel with no special configuration.
Add the environment variables from `.env.example` in the Vercel project settings for live mode; leave them
unset to ship the demo-mode build (still fully functional, useful for a public preview/demo deployment).

## Design decisions & known trade-offs

A few pragmatic calls made while building this in a network-restricted sandbox, documented here rather than
hidden:

- **No `shadcn` CLI.** `ui.shadcn.com` was unreachable, so `components/ui/*` are hand-written directly from
  Radix UI primitives in the same style the CLI would scaffold. Functionally equivalent; just authored by
  hand.
- **System fonts, not `next/font/google`.** Google Fonts was unreachable at build time, so `app/globals.css`
  defines `--font-sans` / `--font-serif` as literal system font stacks instead of fetching Inter / Source
  Serif.
- **Supabase clients are untyped** (no `Database` generic on `createBrowserClient` / `createServerClient`).
  `lib/supabase/types.ts` is a hand-written approximation of the schema for reference, not a real
  `supabase gen types` output — generate real types from your own project for full type safety on Supabase
  queries.
- **Some live-mode read paths are scaffolded, not fully wired**, where they can't be exercised without real
  credentials (for example, the mission-attempt join in `getEssayByMission`'s live branch). These are called
  out with comments in the code rather than silently pretended complete — demo mode exercises the full
  read/write path end to end today.

## Roadmap

- Author the remaining mission content beyond the current fully-written (1-30) and sample (60-340) set
- Wire up the remaining live-mode Supabase read paths called out above
- Add password reset / email verification flows once a real Supabase project is attached
- Expand the Exam Simulator with a saved session history view (`exam_sessions` schema already supports it)
- Add spaced-repetition scheduling for the Vocabulary Bank
