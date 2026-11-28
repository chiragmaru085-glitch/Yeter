# Contributing to Yeter

## Workflow

1. Create a feature branch from `main` (e.g., `feat/domain-engine`, `feat/voice-parser`, `ops/docker-ci`).
2. Follow [AGENTS.md](AGENTS.md) engineering rules and write tests first for domain logic.
3. Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `docs:`, `test:`).
4. Run all local checks before opening a pull request:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

5. Open a pull request against `main` using the PR template. Never force-push shared branches.
