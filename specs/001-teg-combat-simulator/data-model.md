# Data Model: TEG/Risk Combat Monte Carlo Simulator

## Entities

### `SimulationConfig`
Represents the input settings for a simulation run.
- `min_attackers` (int): Minimum starting armies for the attacker (>= 1, in active combat >= 2).
- `max_attackers` (int): Maximum starting armies for the attacker.
- `min_defenders` (int): Minimum starting armies for the defender (>= 1).
- `max_defenders` (int): Maximum starting armies for the defender.
- `max_dice_per_side` (int): Maximum dice allowed per side in a single roll (default 3, ge 1, le 10).
- `extra_dice_for_attacker` (int): Extra dice given if attackers > 2 * defenders (default 0).
- `num_simulations` (int): Total Monte Carlo iterations to run (default 10,000).
- `seed` (int | null): Optional random seed for reproducibility.

### `CombatStats`
Holds the aggregated statistics for a specific initial army configuration within a batch scenario.
- `attacker_wins` (int): Total iterations where attacker won.
- `defender_wins` (int): Total iterations where defender won.
- `attacker_win_percentage` (float): Probability of attacker victory (0% to 100%).
- `avg_attackers_lost` (float): Mean attacker armies lost.
- `avg_defenders_lost` (float): Mean defender armies lost.
- `avg_turns` (float): Mean combat rounds per battle.
- `attackers_lost_histogram` (Dict[int, int]): Absolute counts of attacker armies lost.
- `attackers_lost_percentages` (Dict[int, float]): Percentage frequency of attacker armies lost.
- `defenders_lost_histogram` (Dict[int, int]): Absolute counts of defender armies lost.
- `defenders_lost_percentages` (Dict[int, float]): Percentage frequency of defender armies lost.

### `ScenarioResult`
Combines the configuration parameters with its simulation results.
- `attackers` (int): Starting attacker armies.
- `defenders` (int): Starting defender armies.
- `stats` (CombatStats): Calculated combat stats.

### `SimulationResult`
The complete output of a simulation request, stored in the ephemeral memory database.
- `config` (SimulationConfig): The configuration that generated this result.
- `total_scenarios` (int): Total distinct scenario combinations evaluated.
- `scenarios` (List[ScenarioResult]): A list of results for every permutation of attacker and defender armies.

Note: Only one active `SimulationResult` exists in memory at any time. Executing a new simulation clears all previous data and overwrites this singleton.

## Relationships
- A `SimulationResult` contains one `SimulationConfig`.
- A `SimulationResult` contains one or more `ScenarioResult` entities (one for every permutation of `[min_attackers, max_attackers]` x `[min_defenders, max_defenders]`).
- Each `ScenarioResult` contains a single `CombatStats` object.
