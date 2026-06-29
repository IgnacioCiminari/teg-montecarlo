# Tasks: TEG/Risk Combat Monte Carlo Simulator

**Input**: Design documents from `/specs/001-teg-combat-simulator/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Test tasks are included below as T015, T024, and T031. pytest will be used on the backend.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure for backend/ and frontend/ directories
- [X] T002 Initialize Python backend with FastAPI and uv package manager in backend/pyproject.toml
- [X] T003 Initialize React + Vite frontend with TypeScript in frontend/package.json
- [X] T004 [P] Configure backend linting and formatting tools in backend/pyproject.toml
- [X] T005 [P] Configure frontend linting and formatting tools in frontend/package.json

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 Setup FastAPI application routing and main entry point in backend/src/main.py
- [X] T007 Implement ephemeral in-memory storage (singleton dict) repository in backend/src/services/memory_db.py
- [X] T008 [P] Configure CORS middleware for local frontend communication in backend/src/main.py
- [X] T009 Configure Tailwind CSS and initialize Shadcn UI in frontend/tailwind.config.js
- [X] T010 Setup React Router navigation and paths in frontend/src/App.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Single Battle Simulation (Priority: P1) 🎯 MVP

**Goal**: Configure and execute a single battle simulation between an attacker and defender and visualize its statistics and loss histograms.

**Independent Test**: Configure a single combat with Attacker = 5, Defender = 3, Max Dice = 3, Extra Dice = 1. Run 10,000 iterations and verify victory probabilities and average armies lost.

### Tests for User Story 1
- [X] T015 [US1] Write unit tests for single battle logic and API endpoints in backend/tests/test_single_battle.py

### Implementation for User Story 1
- [X] T011 [P] [US1] Create domain models for SimulationConfig and SimulationResult in backend/src/models/domain.py
- [X] T012 [US1] Implement single combat resolution Monte Carlo engine with NumPy vectorization in backend/src/services/combat_engine.py
- [X] T013 [US1] Implement POST /simulations endpoint for single battle runs (which wipes memory_db) in backend/src/api/simulations.py
- [X] T014 [US1] Implement GET /simulations/active endpoint to retrieve the current simulation in backend/src/api/simulations.py
- [X] T016 [P] [US1] Create API client service client for REST communication in frontend/src/services/api.ts
- [X] T017 [US1] Create Configuration Page with inputs for single attacker/defender counts, max dice, and iterations in frontend/src/pages/ConfigurationPage.tsx
- [X] T018 [US1] Create Statistics Page displaying overall victory probabilities and remaining armies in frontend/src/pages/StatisticsPage.tsx
- [X] T019 [US1] Create Combat Graphics Page visualizing loss histograms for single battle in frontend/src/pages/GraphicsPage.tsx
- [X] T020 [US1] Integrate configuration form submission, page routing, and results retrieval in frontend/src/App.tsx

**Checkpoint**: At this point, User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - Range Batch Simulation (Priority: P2)

**Goal**: Define ranges of attacker and defender armies and run Monte Carlo sweep simulations for all configurations, viewing results in a summary matrix.

**Independent Test**: Set Attacker range to [3, 5] and Defender range to [2, 3]. Run the simulation and check that it evaluates the 6 combinations (3x2, 3x3, 4x2, 4x3, 5x2, 5x3) and outputs a structured matrix of win probabilities.

### Tests for User Story 2
- [X] T024 [US2] Write unit/integration tests for batch matrix sweep in backend/tests/test_batch_sweep.py

### Implementation for User Story 2
- [X] T021 [P] [US2] Update Pydantic models to support min/max army ranges and lists of SimulationResult in backend/src/models/simulation.py
- [X] T022 [US2] Update NumPy combat engine to evaluate matrix sweep of all combinations in backend/src/services/combat_engine.py
- [X] T023 [US2] Update POST /simulations endpoint to execute batch sweeps and update memory_db in backend/src/api/simulations.py
- [X] T025 [US2] Update Configuration Page to allow min/max range input values in frontend/src/pages/ConfigurationPage.tsx
- [X] T026 [US2] Update Statistics Page with a grid matrix visualization of all range combinations in frontend/src/pages/StatisticsPage.tsx
- [X] T027 [US2] Implement navigation from matrix grid cell selection to detailed Combat Graphics Page in frontend/src/pages/StatisticsPage.tsx
- [X] T028 [US2] Update Graphics Page to show loss histograms for the selected configuration in frontend/src/pages/GraphicsPage.tsx

**Checkpoint**: User Stories 1 and 2 are fully integrated and functional.

---

## Phase 5: User Story 3 - Custom Dice Rules and Seeding (Priority: P3)

**Goal**: Configure the simulation with random seeds for reproducibility and apply extra dice rules when attacker doubles defender.

**Independent Test**: Run two separate simulations of 10,000 iterations with the same seed (e.g., 42) and verify that the results (victory probability, average losses) are identical.

### Tests for User Story 3
- [X] T031 [US3] Write reproducibility unit tests verifying seed results in backend/tests/test_reproducibility.py

### Implementation for User Story 3
- [X] T029 [US3] Add optional random seed support in NumPy combat engine in backend/src/services/combat_engine.py
- [X] T030 [US3] Implement extra dice rules (attacker rolls base + extra dice if attacker >= 2x defender) in backend/src/services/combat_engine.py
- [X] T032 [US3] Add input fields for seed, extra dice, and max dice per side in frontend/src/pages/ConfigurationPage.tsx
- [X] T033 [US3] Bind form state and update API payload with seed, max dice, and extra dice parameters in frontend/src/pages/ConfigurationPage.tsx

**Checkpoint**: All user stories are complete and reproducible.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T034 [P] Update API documentation and quickstart instructions in README.md
- [X] T035 Review and optimize memory usage in backend/src/services/memory_db.py
- [X] T036 Perform performance sanity checks for a 5x5 grid sweep with 10k iterations in specs/001-teg-combat-simulator/spec.md
- [X] T037 Run quickstart.md validation checklist end-to-end in specs/001-teg-combat-simulator/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phases 3+)**: All depend on Foundational phase completion.
  - User stories can then proceed in parallel (if staffed).
  - Or sequentially in priority order (P1 → P2 → P3).
- **Polish (Final Phase)**: Depends on all user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories.
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable.
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable.

### Within Each User Story

- Models before services.
- Services before endpoints.
- Backend endpoints before frontend components.
- Story complete before moving to next priority.

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel.
- All Foundational tasks marked [P] can run in parallel (within Phase 2).
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows).
- Models within a story marked [P] can run in parallel.

---

## Parallel Example: User Story 1

```bash
# Launch models and frontend service client in parallel:
Task: "Create Pydantic models for CombatConfiguration and SimulationResult in backend/src/models/simulation.py"
Task: "Create API client service client for REST communication in frontend/src/services/api.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories).
3. Complete Phase 3: User Story 1.
4. **STOP and VALIDATE**: Test User Story 1 independently.
5. Deploy/demo if ready.

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready.
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!).
3. Add User Story 2 → Test independently → Deploy/Demo.
4. Add User Story 3 → Test independently → Deploy/Demo.
5. Each story adds value without breaking previous stories.
