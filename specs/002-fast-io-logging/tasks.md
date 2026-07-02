# Tasks: Fast I/O Logging

## Phase 1: Setup
- [ ] T001 Setup test infrastructure for performance validation.

## Phase 2: Foundational
- [ ] T002 Implement DB/CSV connection logic in `internal/storage/logger.go`.

## Phase 3: User Story 1 (Log iteration state)
- [ ] T003 [US1] Inject logger into the main simulation loop in `cmd/simulate.go`.
- [ ] T004 [US1] Add a synchronous write call to the logger inside the iteration loop.
- [ ] T005 [US1] Run performance test to verify 10,000,000 writes in under 4 seconds.
