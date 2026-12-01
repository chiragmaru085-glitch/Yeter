# Deployment Guide

## Live Production Deployment (Vercel)

- **Public URL:** <https://yeter-kappa.vercel.app>
- **Framework:** Vite
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Production Branch:** `main` (with pull request preview deployments enabled)
- **SPA Routing:** Configured in `vercel.json` (excludes `/assets/` and service-worker/manifest paths from HTML fallback)

## Local Evaluation (Docker Compose)

**Required runtime:** Docker + Docker Compose (no `.env` file or cloud credentials required).

```bash
docker compose up --build
```

Accessible at `http://localhost:3000` (health check at `http://localhost:3000/health`).

## Local Development (Node.js)

**Required runtime:** Node.js 22 LTS (`>=22.12.0`, CI uses `22.14.0`) and npm 10+.

```bash
npm ci
npm run dev
```

## Optional Cloud Backend (Supabase — Prepared, Not Yet Active)

Copy `.env.example` to `.env` only when enabling Mode B in future steps:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

In Vercel, `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are configured for connected-mode development. Never commit `.env`, service-role keys, or database passwords.

## Team Development Workflow

1. Branch from `main` (e.g. `feat/...` or `fix/...`).
2. Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
3. Open a Pull Request targeting `main`.
4. Wait for required CI checks (`Format, Lint, Typecheck, Test & Build`, `Docker Compose Smoke Test`, `Gitleaks Secret Scan`) and at least 1 peer approval before merging.
