# Implementation Plan: Fast I/O Logging

## Technical Context

The system requires performing an I/O operation (DB or CSV write) per iteration for 10,000,000 iterations, while maintaining a total execution time of under 4 seconds. 
This is technically very challenging since standard synchronous I/O writes (especially 10 million of them) usually take much longer than 4 seconds on typical hardware.

### Technology Stack

- **Language:** Go
- **Storage:** CSV or DB
- **Architecture Pattern:** CLI / local script

## Constitution Check

- Matches project principles: We are simulating a high performance scenario.

## Phases

### Phase 1: Storage Layer Design
- Implement a logging mechanism that can accept 10,000,000 records.
- We need to find a way to perform the writes efficiently, possibly batching or asynchronous writes. But the requirement states "entre cada iteración quiero que me guarde el registro en una DB o en un CSV".

### Phase 2: Simulation Loop Update
- Integrate the I/O operation into the existing simulation loop.
- Ensure the total execution time remains under 4 seconds.
