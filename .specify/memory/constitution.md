<!--
CONSTITUTION SYNC IMPACT REPORT
Version change: [CONSTITUTION_VERSION] -> 1.0.0
Modified principles:
- None (Initial configuration)
Added principles:
- I. Modular Design (Modularización)
- II. SOLID Principles Compliance
- III. Design & Architecture First
- IV. Adaptive Refinement (Refinamiento Adaptativo)
- V. Simulation Observability & Reproducibility
Templates checked:
- .specify/templates/plan-template.md: ✅ updated / aligned
- .specify/templates/spec-template.md: ✅ checked (no changes required)
- .specify/templates/tasks-template.md: ✅ checked (no changes required)
Follow-up TODOs:
- None
-->

# TEG Montecarlo Constitution

## Core Principles

### I. Modular Design (Modularización)
The codebase MUST be structured into independent, highly cohesive modules (such as the Montecarlo
simulation engine, game state representation, rule validator, and battle simulators).
Inter-module dependencies MUST be minimized and defined through clean interfaces.
Rationale: High modularity prevents the simulator logic from becoming tangled, makes it easy to
write unit tests, and allows swapping simulation strategies without affecting the game logic.

### II. SOLID Principles Compliance
All codebase structures and components MUST comply with the SOLID principles:
- **Single Responsibility Principle (SRP)**: Each class/file must have exactly one reason to
  change (e.g., separating dice rolling logic from player/country selection logic).
- **Open/Closed Principle (OCP)**: Entities must be open for extension (e.g., new player
  strategies) but closed for modification.
- **Liskov Substitution Principle (LSP)**: Derived types must be fully substitutable for
  their base abstractions or interfaces without breaking program behavior.
- **Interface Segregation Principle (ISP)**: Interfaces must be small and client-specific.
- **Dependency Inversion Principle (DIP)**: High-level game/simulation policies must not
  depend on low-level details (e.g., console output, storage); both must depend on abstractions.
Rationale: Adherence to SOLID prevents cascading breakage and facilitates expanding board rules,
countries, cards, or simulation heuristics.

### III. Design & Architecture First
Before code implementation starts, folder structures, file structures, module interfaces, and
control/data flows MUST be documented and discussed in the spec/plan phase. Major directories
and flow designs MUST NOT be created or introduced without prior architectural agreement.
Rationale: Discussion prevents arbitrary structure drift and guarantees developer alignment on
responsibilities and boundaries early.

### IV. Adaptive Refinement (Refinamiento Adaptativo)
Once a folder, file structure, or system flow has been established after discussion, developers
MUST feel free to refine, refactor, and improve them during implementation. Approved architecture
is a guiding foundation, not an immutable constraint.
Rationale: Refactoring is a necessary part of the implementation process to remove unforeseen
technical debt and optimize complexity.

### V. Simulation Observability & Reproducibility
All stochastic operations (such as combat rolls and random draws) MUST support seeding to guarantee
reproducibility. Simulation loops MUST output structured telemetry (e.g., progress, win/loss
statistics) to make simulation runs transparent and easy to debug.
Rationale: Montecarlo simulations require statistical verification and deterministic testing
capability.

## Additional Constraints & Technology Stack
The backend codebase stack MUST use Python as the primary programming language. The codebase stack MUST use lightweight and performant modular libraries that fit statistical and probabilistic modeling. Test coverage MUST verify modular boundaries and SOLID conformance.

## Development Workflow & Architecture Approval
1. **Spec & Plan Phase**: Document requirements and design folders/flows.
2. **Approval**: Discuss and merge the plan.md.
3. **Coding**: Implement the approved layout.
4. **Refactor**: Modify and optimize the created structures as needed, verifying all tests pass.

## Governance
- This Constitution is the supreme design guide for the TEG Montecarlo project.
- All pull requests, design documents, and tasks MUST be verified against these principles.
- Any proposed changes to this Constitution must increment the version:
  - **MAJOR** bump for removals or redefinitions of existing principles.
  - **MINOR** bump for adding new principles or sections.
  - **PATCH** bump for clarifications, typos, or minor wording improvements.

**Version**: 1.1.0 | **Ratified**: 2026-06-26 | **Last Amended**: 2026-07-01
