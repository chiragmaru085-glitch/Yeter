# System Architecture

## Operating Modes

- **Mode A — Local Evaluation (Default):** Runs without `.env`, Supabase, Vercel, or external API keys. Planned local persistence uses IndexedDB via Dexie.js.
- **Mode B — Connected Workspace (Planned):** Activated when `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are configured. Uses Supabase Auth, PostgreSQL, Realtime, RLS, and idempotent sync.

Both modes share the exact same pure TypeScript domain engine (`src/domain/`) and validation rules.

## Layering (Planned)

- `src/domain/`: Pure business logic, invariants, and reconciliation rules (independent of React, Supabase, and Wispr Flow).
- `src/voice/`: Deterministic contextual parser for English, Hindi, and Hinglish instructions.
- `src/storage/` & `src/sync/`: IndexedDB persistence, offline queue, idempotency, and conflict detection.
- `src/app/`, `src/features/`, `src/components/`: React + TypeScript + Tailwind UI.
