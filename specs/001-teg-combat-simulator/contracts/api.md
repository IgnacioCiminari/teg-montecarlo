# API Contracts: TEG/Risk Combat Monte Carlo Simulator

## Base URL
`/api/v1`

## Endpoints

### 1. Run Simulation Batch
**POST** `/simulations`

Triggers a new Monte Carlo simulation batch. This operation clears any previously stored simulation run from memory.

**Request Body** (`CombatConfiguration`):
```json
{
  "attacker_min": 3,
  "attacker_max": 5,
  "defender_min": 2,
  "defender_max": 3,
  "attacker_max_dice": 3,
  "defender_max_dice": 3,
  "attacker_extra_dice": 1,
  "iterations": 10000,
  "seed": 42
}
```

**Response** (200 OK):
Returns the complete detailed results (`BatchResult`) for the newly executed simulation.
```json
{
  "config": {
    "attacker_min": 3,
    "attacker_max": 5,
    "defender_min": 2,
    "defender_max": 3,
    "attacker_max_dice": 3,
    "defender_max_dice": 3,
    "attacker_extra_dice": 1,
    "iterations": 10000,
    "seed": 42
  },
  "timestamp": "2026-06-26T18:00:00Z",
  "results": [
    {
      "attacker_start": 3,
      "defender_start": 2,
      "attacker_win_prob": 0.6543,
      "defender_win_prob": 0.3457,
      "avg_attacker_remaining": 1.2,
      "avg_defender_remaining": 0.4,
      "avg_rounds": 2.1,
      "attacker_loss_histogram_abs": { "0": 1200, "1": 3400, "2": 5400 },
      "defender_loss_histogram_abs": { "0": 1000, "1": 2000, "2": 7000 },
      "attacker_loss_histogram_pct": { "0": 12, "1": 34, "2": 54 },
      "defender_loss_histogram_pct": { "0": 10, "1": 20, "2": 70 }
    }
  ]
}
```
*(Note: Since it uses fast NumPy vectorization, this is a synchronous request taking < 2s).*

### 2. Get Active Simulation Batch
**GET** `/simulations/active`

Retrieves the detailed results of the single active simulation run currently stored in memory.

**Response** (200 OK):
```json
{
  "config": {
    "attacker_min": 3,
    "attacker_max": 5,
    "defender_min": 2,
    "defender_max": 3,
    "attacker_max_dice": 3,
    "defender_max_dice": 3,
    "attacker_extra_dice": 1,
    "iterations": 10000,
    "seed": 42
  },
  "timestamp": "2026-06-26T18:00:00Z",
  "results": [
    {
      "attacker_start": 3,
      "defender_start": 2,
      "attacker_win_prob": 0.6543,
      "defender_win_prob": 0.3457,
      "avg_attacker_remaining": 1.2,
      "avg_defender_remaining": 0.4,
      "avg_rounds": 2.1,
      "attacker_loss_histogram_abs": { "0": 1200, "1": 3400, "2": 5400 },
      "defender_loss_histogram_abs": { "0": 1000, "1": 2000, "2": 7000 },
      "attacker_loss_histogram_pct": { "0": 12, "1": 34, "2": 54 },
      "defender_loss_histogram_pct": { "0": 10, "1": 20, "2": 70 }
    }
  ]
}
```

**Response** (404 Not Found):
Returned if no simulation run has been executed since the application started.
```json
{
  "detail": "No active simulation found."
}
```
