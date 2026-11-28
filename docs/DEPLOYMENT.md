# Deployment Guide

## Local Evaluation (Docker Compose)

```bash
docker compose up --build
```

Accessible at `http://localhost:3000`. No `.env` file or external credentials required.

## Frontend Hosting (Vercel — Planned)

- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Production Branch:** `main`
- **SPA Routing:** Configured in `vercel.json`

## Optional Cloud Backend (Supabase — Planned)

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Vercel project settings when enabling Mode B. Never expose service-role keys.
