# Threat Model

## Key Risks & Mitigations (Planned & Active)

- **Secret Leakage:** Mitigated via `.gitignore`, `.env.example` placeholders, and Gitleaks CI scanning.
- **Cross-Shop Data Leakage (Mode B):** Mitigated via Supabase Row Level Security (RLS) enforcing shop-level isolation and worker-level permissions, tested with pgTAP.
- **Duplicate / Replayed Mutations:** Mitigated via unique event identifiers (`event_id`) and atomic PostgreSQL transactions.
- **Silent Overwrite on Sync Conflict:** Mitigated via explicit conflict detection and user resolution.
- **Unconfirmed Voice Misinterpretation:** Mitigated via mandatory confirmation UI before any ledger write.
