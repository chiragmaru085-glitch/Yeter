# AGENTS.md — Yeter Engineering Rules

These rules apply to all contributors and coding agents working in the `Yeter` repository.

## Core Principles

- Prioritize correctness over feature count.
- Use test-driven development (TDD) for domain logic.
- Prefer deterministic operations over AI-controlled execution.
- Keep business logic (`src/domain/`) completely independent of React, Supabase, and Wispr Flow.
- Validate all external input at trust boundaries.
- Require explicit user confirmation before modifying delivery or commitment records.
- Prevent duplicate processing (every confirmed operation must carry a unique event identifier).
- Handle offline failures gracefully with explicit conflict detection.
- Preserve privacy by default ("Remember the promise, not the conversation").
- Maintain accessible (WCAG 2.2 AA, minimum 48px touch targets) and responsive interfaces.
- Avoid premature optimization and unnecessary dependencies.
- Never expose secrets or commit real credentials.
- Never claim completion without actual verification evidence.
- Do not modify unrelated files.
- Do not perform destructive Git operations (`push --force`, `reset --hard`, etc.).
- Report unresolved issues honestly.

## Architecture Guardrails

- **No separate backend**: Use Supabase (PostgreSQL, Auth, Realtime, RLS, SQL functions) for Mode B. Do not introduce a separate Fastify/Express backend unless a demonstrated requirement justifies it.
- **No mandatory external LLM**: Voice parsing must use a deterministic contextual parser. Do not make Gemini, OpenAI, or any external LLM a mandatory dependency.
- **No Wispr reverse-engineering**: Integrate Wispr Flow strictly through standard supported text inputs.
- **Mode A (Local Evaluation) always works**: The app must start and run without `.env`, Supabase, Vercel, or external API keys.
- **Avoid**: Microservices, autonomous agents, vector databases, unnecessary queues, Redis, additional cloud providers, and premature native Android development.

## Verification Before Merging

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
docker compose up --build
```
