# Feature Specification: TEG/Risk Combat Monte Carlo Simulator

**Feature Branch**: `001-teg-combat-simulator`

**Created**: 2026-06-26 | **Updated**: 2026-06-29

**Status**: Implemented

**Input**: User description: "Quiero crear un simulador de combate estilo TEG/Risk usando simulación de Montecarlo. La idea es especificar la cantidad minima y maxima de ejrcitos que va a tener el defensor y el atacante. Tambien hay que especificar la cantidad maxima de dados que se pueden utilizar por lado y la cantidad de dados extra que puede usar el atacante en caso de que duplique la cantidad de ejercitos del defensor. Los dados van a tener una distribución uniforme, se ordenan de menor a mayor antes de compararse y en caso de empate gana el defensor. Los dados extra luego de reordenar no se utilizan"

## Clarifications

### Session 2026-06-26
- Q: Ámbito del Histograma de Pérdidas y Persistencia → A: Las simulaciones (tanto individuales como por lotes) calculan en memoria los histogramas de ejércitos perdidos (absolutos y porcentajes enteros) para ambos bandos y los guardan en una base de datos. La interfaz de usuario permite seleccionar configuraciones específicas de un lote (ej. 5v5) para visualizar su información detallada.
- Q: Retención de Datos en Memoria → A: El almacenamiento en memoria (diccionario de simulación) es efímero y retiene únicamente la última simulación realizada. Al iniciar una nueva simulación, se descartan por completo todos los datos previos para evitar el consumo acumulativo de memoria. Las consultas de datos devuelven únicamente los resultados de la simulación activa actual.

### Session 2026-06-29 (Undocumented Changes Analysis)
- Q: Rango de Ejércitos en la UI → A: Aunque el backend de simulación soporta barridos de rangos (`min_attackers` a `max_attackers` y `min_defenders` a `max_defenders`), la interfaz de usuario actual (v1.0.0) se simplifica para simular una sola configuración a la vez, enviando los valores mínimo y máximo iguales.
- Q: Ordenamiento de Dados y Resolución → A: Para alinearse con las reglas de combate reales de TEG/Risk, los dados de ambos bandos se ordenan en orden descendente (de mayor a menor) antes de compararse. Esto asegura que se comparen los mejores dados de cada bando. Los dados sobrantes de la tirada tras realizar el emparejamiento no se utilizan.
- Q: Denominación de Parámetros → A: Los nombres de parámetros en el backend se actualizaron con respecto a la especificación original para seguir estándares de código limpio: `num_simulations` en lugar de `iterations`, `max_dice_per_side` como un valor común para ambos bandos, `extra_dice_for_attacker` en lugar de `attacker_extra_dice`, y nombres de ejércitos como `min_attackers`/`max_attackers` y `min_defenders`/`max_defenders`.
- Q: Visualización de Histogramas en la UI → A: El histograma de pérdidas de la UI filtra y excluye la pérdida total de ejércitos (el caso en el que un bando es completamente derrotado y pierde todas sus fuerzas) para enfocar el análisis en pérdidas parciales de combates no destructivos.

## User Scenarios & Testing

### User Story 1 - Single Battle Simulation (Priority: P1)

As a board game strategist, I want to simulate a single combat configuration between an attacker and a defender for a set number of Monte Carlo iterations (defined by multiplying `combates` * `batallas`), so that I can see the precise win probability and army loss expectations.

**Why this priority**: It is the core minimum viable product (MVP) simulation engine. All other features depend on this single-battle resolution engine.

**Independent Test**: Configure a single combat with Attacker = 5, Defender = 3, Max Dice = 3, Extra Dice = 1. Run 10,000 iterations and verify that the simulation returns a valid probability of victory (between 0% and 100%) and consistent average armies lost.

**Acceptance Scenarios**:

1. **Given** an attacker with 5 armies, a defender with 3 armies, maximum 3 dice per side, 1 extra die for 2x ratio, and 10,000 iterations:
   **When** the simulation is executed:
   **Then** the output MUST display the Attacker Victory Probability, Defender Victory Probability, average attacker armies lost, and average defender armies lost.
2. **Given** an attacker with 1 army (minimum):
   **When** a simulation is attempted:
   **Then** the system MUST prevent combat and report that the attacker requires at least 2 armies to attack (or minimum 1 attacker to deploy in territory, resulting in >= 2 starting attackers required to launch an attack).

---

### User Story 2 - Range Batch Simulation (Priority: P2)

As a game researcher, I want to define a range of attacker and defender armies (minimum to maximum) via API and run Monte Carlo simulations for all combinations, so that I can analyze a matrix of combat outcomes.

**Why this priority**: Allows large-scale statistical analysis of TEG/Risk rules, which is the primary value of Monte Carlo modeling.

**Independent Test**: Set Attacker range to [3, 5] and Defender range to [2, 3]. Run the simulation and check that it evaluates the 6 combinations (3x2, 3x3, 4x2, 4x3, 5x2, 5x3) and outputs a structured matrix of win probabilities.

**Acceptance Scenarios**:

1. **Given** Attacker range [2, 4] and Defender range [1, 2]:
   **When** the batch simulation is executed:
   **Then** the API output MUST contain results for exactly 6 distinct combat pairs, and the system MUST store this active simulation run in memory for querying.

---

### User Story 3 - Custom Dice Rules and Seeding (Priority: P3)

As a developer or tester, I want to configure the simulation with a fixed random seed and run it, so that the simulation runs are deterministic and reproducible.

**Why this priority**: Directly aligned with Principle V of the Constitution (Simulation Observability & Reproducibility) to enable testing and auditing of simulator correctness.

**Independent Test**: Run two separate simulations of 10,000 iterations with the same seed (e.g., 42) and verify that the results (victory probability, average losses) are identical.

**Acceptance Scenarios**:

1. **Given** a specific seed value (e.g., 12345) and a combat scenario:
   **When** two separate simulation runs are performed:
   **Then** both runs MUST produce exactly identical numerical results.

## Requirements

### Functional Requirements

- **FR-001: Simulation Inputs**:
  - The system MUST allow configuring the initial army ranges:
    - Attacker armies: `min_attackers` to `max_attackers` (integers >= 1, for active combat >= 2).
    - Defender armies: `min_defenders` to `max_defenders` (integers >= 1).
  - The system MUST allow configuring the maximum dice per side:
    - Common maximum dice per side: `max_dice_per_side` (integer between 1 and 10, default 3).
  - The system MUST allow configuring the extra dice for the attacker:
    - Attacker extra dice: `extra_dice_for_attacker` (integer >= 0).
  - The system MUST allow configuring the Monte Carlo iteration count:
    - Iteration count: `num_simulations` (integer >= 1, defaulting to 10,000).
  - The system MUST accept an optional integer random seed:
    - Random seed: `seed` (integer or null).

- **FR-002: Combat Resolution Logic**:
  - In each round of a single combat, the number of dice rolled MUST be calculated as follows:
    - Defender rolls: $N_D = \min(\text{current\_defender\_armies}, \text{max\_dice\_per\_side})$.
    - Attacker rolls base: $B_A = \min(\text{current\_attacker\_armies} - 1, \text{max\_dice\_per\_side})$.
    - If $\text{current\_attacker\_armies} > 2 \times \text{current\_defender\_armies}$ (strictly greater than twice the defenders), the attacker rolls $N_A = B_A + \text{extra\_dice\_for\_attacker}$ dice. Otherwise, the attacker rolls $N_A = B_A$ dice.
  - The system MUST generate random dice rolls for both sides using a uniform distribution between 1 and 6 (inclusive).
  - The attacker's rolls ($N_A$) and defender's rolls ($N_D$) MUST be independently sorted in descending order (from highest to lowest).
  - The system MUST compare the sorted dice pair-by-pair for the first $K = \min(N_A, N_D)$ elements:
    - For each index $i$ from 0 to $K-1$:
      - If Attacker Die at index $i$ > Defender Die at index $i$, the defender loses 1 army.
      - If Attacker Die at index $i$ <= Defender Die at index $i$ (tie or defender higher), the attacker loses 1 army.
  - Any extra dice at indices >= $K$ (or values masked to 0) MUST NOT be used and MUST be discarded.

- **FR-003: Single Battle Termination**:
  - A single combat simulation run MUST terminate when:
    - Defender armies reach 0 (Attacker wins).
    - Attacker armies reach 1 (Defender wins, as the attacker cannot attack with only 1 army remaining).

- **FR-004: Monte Carlo Aggregation and Histograms**:
  - The simulator MUST run the combat loop for the configured number of iterations.
  - The simulator MUST aggregate and output the following metrics for each combat configuration:
    - Attacker Victory Probability (fraction of runs where defender armies reached 0).
    - Defender Victory Probability (fraction of runs where attacker armies reached 1).
    - Average attacker armies lost (`avg_attackers_lost`).
    - Average defender armies lost (`avg_defenders_lost`).
    - Average rounds/turns per combat (`avg_turns`).
  - The simulator MUST calculate in memory the detailed distribution of armies lost for each side:
    - **Absolute Histograms**: `attackers_lost_histogram` and `defenders_lost_histogram`.
    - **Percentage Histograms**: `attackers_lost_percentages` and `defenders_lost_percentages`.
  - The UI MUST visualize these histograms, filtering out the total loss category to highlight partial losses of the winning battles.

- **FR-005: Seeding and Reproducibility**:
  - If a seed is provided, all pseudo-random number generator outputs MUST be deterministic based on that seed.

- **FR-006: Persistence & Storage**:
  - The system MUST store the simulation statistics in an in-memory database (`MemoryDB` singleton dict).
  - The in-memory database MUST retain only the single most recent simulation run.
  - When a new simulation is initiated, the system MUST completely clear the in-memory database beforehand.
  - The database records MUST support querying statistics for the active simulation run.

### Key Entities

- **SimulationConfig**: Represents the settings for a simulation (min/max attackers, min/max defenders, max dice per side, extra dice for attacker, iteration count, seed).
- **CombatStats**: Holds the aggregated statistics (attacker_wins, defender_wins, attacker_win_percentage, average losses, average turns, and the loss histograms) for a specific initial army configuration.
- **ScenarioResult**: Combines an initial configuration (attackers and defenders count) with its calculated `CombatStats`.
- **SimulationResult**: Holds the complete results of a simulation request, containing the configuration, total scenarios count, and a list of `ScenarioResult` entries.

## Success Criteria

### Measurable Outcomes

- **SC-001**: A batch simulation of a 5x5 army range grid (25 combinations) with 10,000 iterations per grid cell (including histogram calculations) MUST complete execution in under 2 seconds.
- **SC-002**: Verification of reproducibility: 100% of multiple runs using the same configuration and seed MUST yield identical win probability results to 4 decimal places.
- **SC-003**: The simulator output MUST contain 0% undefined or NaN values for all output statistics.

## Assumptions

- **Dice faces**: The dice are standard 6-sided dice (values 1 to 6).
- **Attacker minimum to attack**: The attacker must leave at least 1 army in their territory, meaning they can only attack if they have 2 or more armies.
- **Uniform distribution**: Random number generation is uniformly distributed from 1 to 6.
- **Output representation**: The batch result is presented in a web-based dashboard with a configuration panel, victory indicators, and interactive charts.
