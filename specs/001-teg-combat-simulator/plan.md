# Implementation Plan: TEG/Risk Combat Monte Carlo Simulator

**Branch**: `001-teg-combat-simulator` | **Date**: 2026-06-29 | **Spec**: [spec.md](file:///C:/Users/Usuario/Documents/Facultad%20-%20UTN%20-%20Ingenier%C3%ADa%20en%20Sistemas%20de%20Informaci%C3%B3n/Cuarto%20A%C3%B1o/Simulacion/U4%20-%20Modelos%20de%20Simulaci%C3%B3n%20Estad%C3%ADsticos/teg-montecarlo/specs/001-teg-combat-simulator/spec.md)

**Input**: Feature specification from `/specs/001-teg-combat-simulator/spec.md`

## Summary

Build a Web SPA with a Python/FastAPI backend and React/Vite frontend to simulate TEG/Risk combat using Monte Carlo methods. The simulation uses NumPy for vectorized batch processing to achieve high performance. The UI allows configuring simulations, viewing overall statistics, and visualizing partial loss histograms in interactive charts.

## Technical Context

**Language/Version**: Python 3.12+ (Backend), TypeScript (Frontend)

**Primary Dependencies**: 
- Backend: FastAPI, NumPy, uv (package manager)
- Frontend: React, Vite, React Router, Shadcn UI, Tailwind CSS, Recharts (charting library)

**Storage**: Ephemeral in-memory dictionary (`MemoryDB` singleton repository). Stores only the single most recent simulation run. All old data is wiped when starting a new simulation.

**Testing**: pytest (Backend)

**Target Platform**: Web application (SPA + REST API)

**Project Type**: Web application

**Performance Goals**: < 2 seconds for a 5x5 batch sweep with 10,000 iterations (achieved via NumPy vectorization in `CombatEngine`).

**Constraints**: Single-threaded execution.

**Scale/Scope**: 2 Frontend pages:
1. **Simulator**: Configuration form and overall simulation summary statistics.
2. **Analysis**: Visual graphs including win probability splits and partial loss histograms.

## Constitution Check

*GATE: Passed before Phase 0 research. Re-checked after Phase 1 design.*

- [x] **Modular Design**: Is the codebase partitioned into independent, cohesive modules?
- [x] **SOLID Principles**: Are structures aligned with SRP, OCP, LSP, ISP, and DIP?
- [x] **Design & Architecture First**: Have folders and flow designs been discussed and documented here prior to coding?
- [x] **Adaptive Refinement**: Is the layout planned to allow flexible refactoring during implementation?
- [x] **Simulation Observability & Reproducibility**: Do stochastic elements support seeding and telemetry?

## Project Structure

### Documentation (this feature)

```text
specs/001-teg-combat-simulator/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── checklists/
│   └── requirements.md  # Spec quality checklist
├── contracts/
│   └── api.md           # API endpoint contract schemas
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── api/             # FastAPI routes and controllers
│   ├── models/          # Pydantic data models (domain.py)
│   ├── services/        # Business logic (CombatEngine, MemoryDB)
│   └── main.py          # Application entrypoint
├── tests/
└── pyproject.toml       # uv configuration

frontend/
├── src/
│   ├── components/      # Reusable layout and UI elements
│   ├── context/         # Simulation context state
│   ├── pages/           # Simulator and Analysis pages
│   ├── services/        # API clients (axios client)
│   ├── App.tsx          # React Router and Providers setup
│   └── main.tsx         # React entrypoint
├── package.json
└── vite.config.ts
```

**Structure Decision**: Option 2 (Web application) selected due to the clear separation between the Python computational backend and the React UI frontend.
