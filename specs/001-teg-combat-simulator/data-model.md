# Data Model: TEG/Risk Combat Monte Carlo Simulator

## Entities

### `CombatConfiguration`
Represents the input settings for a simulation run (or batch).
- `attacker_min` (int): Minimum starting armies for the attacker (>= 2).
- `attacker_max` (int): Maximum starting armies for the attacker (>= attacker_min).
- `defender_min` (int): Minimum starting armies for the defender (>= 1).
- `defender_max` (int): Maximum starting armies for the defender (>= defender_min).
- `attacker_max_dice` (int): Maximum dice attacker can roll (default 3, >= 1).
- `defender_max_dice` (int): Maximum dice defender can roll (default 3, >= 1).
- `attacker_extra_dice` (int): Extra dice given if attacker >= 2 * defender (default 0).
- `iterations` (int): Monte Carlo iterations per configuration (default 10000).
- `seed` (int | null): Optional random seed for reproducibility.

### `SimulationResult`
Represents the aggregated statistics for a specific initial army configuration within a batch.
- `attacker_start` (int): Initial attacker armies.
- `defender_start` (int): Initial defender armies.
- `attacker_win_prob` (float): Probability of attacker victory (0.0 to 1.0).
- `defender_win_prob` (float): Probability of defender victory (0.0 to 1.0).
- `avg_attacker_remaining` (float): Mean attacker armies remaining.
- `avg_defender_remaining` (float): Mean defender armies remaining.
- `avg_rounds` (float): Mean rounds per combat.
- `attacker_loss_histogram_abs` (Dict[int, int]): Absolute counts of attacker armies lost.
- `defender_loss_histogram_abs` (Dict[int, int]): Absolute counts of defender armies lost.
- `attacker_loss_histogram_pct` (Dict[int, int]): Integer percentage of attacker armies lost.
- `defender_loss_histogram_pct` (Dict[int, int]): Integer percentage of defender armies lost.

### `BatchResult`
The complete output of a simulation request, stored in memory.
- `config` (CombatConfiguration): The configuration that generated this result.
- `results` (List[SimulationResult]): A list of results for every combination of attacker and defender armies.
- `timestamp` (string): ISO-8601 timestamp of execution.

Note: Only one active `BatchResult` exists in memory at any time. Executing a new simulation clears all previous data and overwrites this singleton.

## Relationships
- A `BatchResult` contains one `CombatConfiguration`.
- A `BatchResult` contains many `SimulationResult` entities (one for every permutation of `[attacker_min, attacker_max]` x `[defender_min, defender_max]`).
