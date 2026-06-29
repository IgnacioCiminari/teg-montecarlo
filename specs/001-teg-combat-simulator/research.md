# Phase 0: Research & Technical Decisions

## Vectorized Batch Processing with NumPy
- **Decision**: Use NumPy for Monte Carlo simulation logic rather than pure Python `for` loops.
- **Rationale**: Python `for` loops are too slow for evaluating thousands of iterations per grid cell (e.g., 25 combinations x 10,000 iterations = 250,000 combats). NumPy allows "vectorized batch processing", which means generating random dice rolls and comparing them across all 10,000 iterations simultaneously in highly optimized C code. This easily meets the `< 2 seconds` performance constraint without requiring multi-threading.
- **Alternatives considered**: Multi-threading or multiprocessing (rejected per user constraints, and usually slower due to Python's GIL overhead for CPU bound tasks unless using multiprocessing which adds complexity).

## Frontend Tooling (Vite + React)
- **Decision**: Use Vite as the bundler and dev server for the React SPA.
- **Rationale**: Vite provides extremely fast HMR (Hot Module Replacement) and optimized builds out-of-the-box compared to Create React App or Webpack.
- **Alternatives considered**: Vue (rejected as user specified React with TSX). Next.js (rejected as user requested a pure SPA with React Router).

## UI Component Library
- **Decision**: Use Shadcn UI built on top of Tailwind CSS.
- **Rationale**: User explicitly requested Shadcn for a "bonita" (beautiful) UI. It provides highly customizable, accessible components that integrate perfectly with React and Tailwind without adding heavy runtime dependencies.
- **Alternatives considered**: Material UI, Bootstrap (rejected in favor of the requested Shadcn UI).

## In-Memory Storage
- **Decision**: Use a Python dictionary acting as a single-batch singleton key-value store for simulation results, abstracted behind a repository interface. Old simulation data is cleared entirely when running a new one.
- **Rationale**: Meets the user's requirement to hold only a single active simulation in memory and prevent memory bloat from old simulation runs, while fulfilling SOLID principles (Dependency Inversion). The repository pattern allows cleanly swapping to persistent SQL databases later without changing business logic.
- **Alternatives considered**: SQLite or keeping a growing in-memory log of runs (rejected as it violates the memory efficiency and ephemeral constraint requested by the user).
