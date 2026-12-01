# Yeter (יֶתֶר — Remainder)

**Spoken today. Remembered tomorrow.**  
_Remember the promise, not the conversation._

A privacy-first, voice-first delivery ledger for rural businesses, featuring offline persistence, customer commitment tracking, and cross-device synchronization.

Built for **Scaler × Wispr Flow — Build for Bharat 2026** (Theme: Livelihoods and small business).

---

## 1. What Yeter Is & The Problem It Solves

Rural cattle feed shops and small distribution businesses handle partial deliveries, cancellations, and rescheduled promises daily. When a delivery worker delivers 6 of 8 ordered bags and promises the remaining 2 tomorrow, paper slips and memory fail—leading to duplicated orders or forgotten commitments when the next day's dispatch sheet arrives.

Yeter enables delivery workers to dictate outcomes naturally via **Wispr Flow** into standard text inputs:

> _"Ravi took six. Bring the other two on Friday."_

Yeter is designed to parse the instruction deterministically, require explicit confirmation, record the remaining commitment, and reconcile it against future dispatch sheets without silently guessing.

## 2. Intended Users

- **Delivery Workers (Mobile / Android PWA):** Dictate partial deliveries, cancellations, and reschedules with large touch targets and offline-first persistence.
- **Shop Owners (Desktop PWA):** Manage dispatch sheets, review outstanding commitments, reconcile new dispatches against open promises, and inspect audit history.

## 3. Current Implementation Status

> **Current Stage: Step 00 — Foundation & Infrastructure**

- **Implemented:** Project foundation, Vite + React + TypeScript + Tailwind CSS shell, light/dark/system theme support, runtime mode detection (`Mode A — Local Evaluation` by default), reproducible `package-lock.json`, Docker & Docker Compose setup on port 3000, live Vercel production deployment ([yeter-kappa.vercel.app](https://yeter-kappa.vercel.app)), GitHub Actions CI (`verify`, `docker-smoke`, `secret-scan`), `main` branch protection, and initial architecture documentation.
- **Planned (not yet implemented):** Core domain ledger engine, deterministic Hindi/Hinglish/English voice parser, IndexedDB/Dexie offline persistence, CSV dispatch import/export, reconciliation engine, and optional Supabase Mode B sync/auth.
- **Known Limitations:** Product workflows (delivery recording, voice parsing, dispatch reconciliation, and cloud sync) are not yet implemented; the current application renders the Step 00 foundation shell only.

## 4. Planned Technology Architecture

- **Frontend (Foundation installed):** React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons. _(Planned: shadcn/ui, Motion, Zustand, TanStack Query, Sonner, Zod, date-fns, i18next, Papa Parse, Dexie.js, Vite PWA/Workbox)._
- **Voice Input:** Wispr Flow via standard text inputs + deterministic contextual parser (no mandatory external LLM).
- **Optional Cloud Backend (Mode B, Planned):** Supabase (PostgreSQL, Auth, Realtime, RLS, SQL functions, migrations).
- **Testing & Quality:** Vitest, ESLint, Prettier, GitHub Actions, Gitleaks. _(Planned: Playwright, fast-check, pgTAP, axe-core, Trivy, CodeQL)._

## 5. Operating Modes

- **Mode A — Local Evaluation (Default):** Requires no `.env` file, no Supabase account, no Vercel account, and no API keys.
- **Mode B — Connected Workspace (Planned):** Activated only when `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are provided.

## 6. Local Startup

**Required runtime:** Node.js 22 LTS (`>=22.12.0`, CI uses `22.14.0`) and npm 10+.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. No `.env` file is required.

Verification commands:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

## 7. Docker Startup (Evaluation Environment)

```bash
docker compose up --build
```

Open `http://localhost:3000`.

## 8. Optional Supabase Configuration

Copy `.env.example` to `.env` and fill in your project values only when enabling Mode B (once implemented):

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

## 9. Deployment & Team Workflow

- **Live Frontend (Vercel):** [https://yeter-kappa.vercel.app](https://yeter-kappa.vercel.app) (`npm ci` -> `npm run build` -> `dist/`, SPA rewrites configured in `vercel.json`).
- **Backend (Mode B, Prepared):** Supabase project provisioned in Mumbai (`ap-south-1`); schema, auth, and sync are deferred to upcoming steps.
- **Team Workflow:** Create a feature/fix branch from `main`, open a pull request targeting `main`, ensure all CI checks (`verify`, `docker-smoke`, `secret-scan`) pass, and obtain at least 1 team approval before merging. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## 10. Privacy Principles

- Local-first architecture; cloud sync is an explicit choice.
- No collection of raw audio by Yeter and no transmission of raw transcripts to Supabase.
- Wispr Flow is an external speech-processing service that requires internet connectivity; Yeter does not claim offline Wispr transcription or control over Wispr's privacy settings.
- Synthetic data only in public demonstrations; no GPS tracking, no Aadhaar/ID collection, no contact scraping, and no ad trackers.

See [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md) for details.
