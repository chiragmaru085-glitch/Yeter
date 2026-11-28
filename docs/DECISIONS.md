# Architecture Decision Records (Summary)

- **ADR-001 (No Separate Backend):** Use Supabase (PostgreSQL + Auth + Realtime + RLS + SQL functions) for Mode B instead of a separate Fastify/Express server.
- **ADR-002 (Local-First Default):** Mode A (Local Evaluation) is the default whenever Supabase env vars are absent; no `.env` or cloud account is required.
- **ADR-003 (Deterministic Voice Parsing):** Use a deterministic contextual parser for English, Hindi, and Hinglish instead of requiring external LLM APIs.
- **ADR-004 (Docker Evaluation Server):** Serve the compiled Vite `dist/` bundle via a zero-dependency Node.js static server on port 3000 as non-root `node` user.
