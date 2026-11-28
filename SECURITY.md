# Security Policy

## Core Security Commitments

- Never commit `.env` files, API keys, service-role keys, or real shop/customer records.
- Public demonstrations must use synthetic data only.
- When Mode B (Supabase) is implemented:
  - Row Level Security (RLS) must be enabled on all exposed tables.
  - Shop-level isolation and worker-level permissions must be enforced server-side.
  - Ledger mutations must use atomic database transactions and idempotent event IDs.
- Automated secret scanning (Gitleaks) runs in CI on pushes and pull requests.

## Reporting a Vulnerability

If you discover a security issue, please report it privately to the repository maintainers before opening a public issue.
