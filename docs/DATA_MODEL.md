# Data Model (Planned)

## Core Entities

- `Shop`, `User`
- `Customer`, `Product`
- `Order`, `Delivery`
- `OutstandingCommitment`, `Cancellation`, `Reschedule`
- `DispatchSheet`, `DispatchEntry`
- `ReturnedStock`
- `LedgerEvent`, `CorrectionHistory`, `SyncEvent`

## Non-Negotiable Invariants

- `Ordered quantity = Delivered quantity + Cancelled quantity + Outstanding quantity`
- Scheduling a delivery does not mark it as fulfilled.
- Returned physical stock remains separate from outstanding customer commitments.
- Every commitment references its original order.
- Every confirmed operation has a unique event identifier; duplicate submissions must never mutate records twice.
- Unconfirmed instructions never modify the ledger.
- Conflicting cross-device updates never silently overwrite confirmed records.
