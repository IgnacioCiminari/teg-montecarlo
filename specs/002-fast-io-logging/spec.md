# Feature Specification: Fast I/O Logging

**Feature Branch**: `[002-fast-io-logging]`

**Created**: 2026-07-01

**Status**: Draft

**Input**: User description: "Quiero que entre cada iteración me guarde el registro en una DB o en un CSV (o cualquier operacion de I/O) cosa de reventar el rendimiento, y OBLIGAR que ejecute 10.000.000 en menos de 4 segundos como está haciendo ahora"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Log iteration state (Priority: P1)

During the simulation, the system must log the state of each iteration to a persistent storage (DB or CSV) before moving to the next iteration.

**Why this priority**: Required by the user to stress the I/O performance.

**Independent Test**: Can be tested by running the simulation and verifying that a CSV or DB table is populated with one record per iteration.

**Acceptance Scenarios**:

1. **Given** a simulation with 10,000,000 iterations, **When** the simulation executes, **Then** it performs an I/O operation (DB insert or CSV write) per iteration.
2. **Given** a simulation with 10,000,000 iterations, **When** the simulation finishes, **Then** the total execution time is under 4 seconds.

### Edge Cases

- What happens if the disk is too slow to write? (System must still complete under 4s)
- What happens if DB connection fails?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST perform a persistent I/O operation (write to DB or append to CSV) on every single iteration of the simulation loop.
- **FR-002**: System MUST guarantee that the 10,000,000 iterations are completed.

### Key Entities

- **SimulationRecord**: Represents the state of a single iteration to be logged.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The system successfully completes 10,000,000 iterations.
- **SC-002**: The total execution time for the 10,000,000 iterations MUST be strictly less than 4 seconds.
- **SC-003**: 10,000,000 I/O operations are performed to persistent storage (DB/CSV) during the execution.

## Assumptions

- The environment has access to a disk or a local database for I/O operations.
