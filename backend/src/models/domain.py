from pydantic import BaseModel, Field

class SimulationConfig(BaseModel):
    min_attackers: int = Field(ge=1, description="Minimum number of attackers")
    max_attackers: int = Field(ge=1, description="Maximum number of attackers")
    min_defenders: int = Field(ge=1, description="Minimum number of defenders")
    max_defenders: int = Field(ge=1, description="Maximum number of defenders")
    max_dice_per_side: int = Field(default=3, ge=1, le=10, description="Maximum dice allowed per side in a single roll")
    extra_dice_for_attacker: int = Field(default=0, ge=0, description="Extra dice if attackers are more than double defenders")
    num_simulations: int = Field(default=10000, ge=1, description="Number of simulations to run")
    seed: int | None = Field(default=None, description="Random seed for reproducibility")

    class Config:
        schema_extra = {
            "example": {
                "min_attackers": 5,
                "max_attackers": 8,
                "min_defenders": 3,
                "max_defenders": 5,
                "max_dice_per_side": 3,
                "extra_dice_for_attacker": 1
            }
        }

class CombatStats(BaseModel):
    attacker_wins: int = 0
    defender_wins: int = 0
    attacker_win_percentage: float = 0.0
    avg_attackers_lost: float = 0.0
    avg_defenders_lost: float = 0.0
    avg_turns: float = 0.0
    attackers_lost_histogram: dict[int, int] = {}
    attackers_lost_percentages: dict[int, float] = {}
    defenders_lost_histogram: dict[int, int] = {}
    defenders_lost_percentages: dict[int, float] = {}

class ScenarioResult(BaseModel):
    attackers: int
    defenders: int
    stats: CombatStats

class SimulationResult(BaseModel):
    config: SimulationConfig
    total_scenarios: int
    scenarios: list[ScenarioResult]
