# API Contracts: TEG/Risk Combat Monte Carlo Simulator

## Base URL
`/api/v1`

## Endpoints

### 1. Run Simulation Batch
**POST** `/simulations`

Triggers a new Monte Carlo simulation batch. This operation clears any previously stored simulation run from memory.

**Request Body** (`SimulationConfig`):
```json
{
  "min_attackers": 5,
  "max_attackers": 5,
  "min_defenders": 3,
  "max_defenders": 3,
  "max_dice_per_side": 3,
  "extra_dice_for_attacker": 1,
  "num_simulations": 10000,
  "seed": 42
}
```

**Response** (200 OK):
Returns the complete detailed results (`SimulationResult`) for the newly executed simulation.
```json
{
  "config": {
    "min_attackers": 5,
    "max_attackers": 5,
    "min_defenders": 3,
    "max_defenders": 3,
    "max_dice_per_side": 3,
    "extra_dice_for_attacker": 1,
    "num_simulations": 10000,
    "seed": 42
  },
  "total_scenarios": 1,
  "scenarios": [
    {
      "attackers": 5,
      "defenders": 3,
      "stats": {
        "attacker_wins": 6543,
        "defender_wins": 3457,
        "attacker_win_percentage": 65.43,
        "avg_attackers_lost": 1.25,
        "avg_defenders_lost": 2.15,
        "avg_turns": 2.1,
        "attackers_lost_histogram": { "0": 1200, "1": 3400, "2": 5400 },
        "attackers_lost_percentages": { "0": 12.0, "1": 34.0, "2": 54.0 },
        "defenders_lost_histogram": { "0": 1000, "1": 2000, "2": 7000 },
        "defenders_lost_percentages": { "0": 10.0, "1": 20.0, "2": 70.0 }
      }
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
    "min_attackers": 5,
    "max_attackers": 5,
    "min_defenders": 3,
    "max_defenders": 3,
    "max_dice_per_side": 3,
    "extra_dice_for_attacker": 1,
    "num_simulations": 10000,
    "seed": 42
  },
  "total_scenarios": 1,
  "scenarios": [
    {
      "attackers": 5,
      "defenders": 3,
      "stats": {
        "attacker_wins": 6543,
        "defender_wins": 3457,
        "attacker_win_percentage": 65.43,
        "avg_attackers_lost": 1.25,
        "avg_defenders_lost": 2.15,
        "avg_turns": 2.1,
        "attackers_lost_histogram": { "0": 1200, "1": 3400, "2": 5400 },
        "attackers_lost_percentages": { "0": 12.0, "1": 34.0, "2": 54.0 },
        "defenders_lost_histogram": { "0": 1000, "1": 2000, "2": 7000 },
        "defenders_lost_percentages": { "0": 10.0, "1": 20.0, "2": 70.0 }
      }
    }
  ]
}
```

**Response** (404 Not Found):
Returned if no simulation run has been executed since the application started.
```json
{
  "detail": "No active simulation found"
}
```
