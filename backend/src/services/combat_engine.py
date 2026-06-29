import numpy as np
from src.models.domain import SimulationConfig, CombatStats, ScenarioResult, SimulationResult

class CombatEngine:
    def __init__(self, config: SimulationConfig, num_simulations: int = 10000):
        self.config = config
        self.num_simulations = num_simulations
        if config.seed is not None:
            np.random.seed(config.seed)

    def _simulate_combat_batch(self, initial_attackers: int, initial_defenders: int) -> CombatStats:
        """
        Simulate a batch of combats vectorially using NumPy.
        """
        N = self.num_simulations
        attackers = np.full(N, initial_attackers, dtype=np.int32)
        defenders = np.full(N, initial_defenders, dtype=np.int32)
        turns = np.zeros(N, dtype=np.int32)

        active = np.ones(N, dtype=bool)

        while np.any(active):
            active_count = np.sum(active)
            turns[active] += 1
            
            att_dice_counts = np.minimum(attackers[active] - 1, self.config.max_dice_per_side)
            
            # Extra dice if attackers > 2 * defenders
            double_advantage = attackers[active] > (2 * defenders[active])
            att_dice_counts[double_advantage] += self.config.extra_dice_for_attacker
            
            def_dice_counts = np.minimum(defenders[active], self.config.max_dice_per_side)
            
            max_att_dice = np.max(att_dice_counts) if active_count > 0 else 0
            max_def_dice = np.max(def_dice_counts) if active_count > 0 else 0
            
            if max_att_dice == 0 or max_def_dice == 0:
                break
                
            att_rolls = np.random.randint(1, 7, size=(active_count, max_att_dice), dtype=np.int32)
            def_rolls = np.random.randint(1, 7, size=(active_count, max_def_dice), dtype=np.int32)
            
            col_indices_att = np.arange(max_att_dice)
            att_rolls[col_indices_att >= att_dice_counts[:, None]] = 0
            
            col_indices_def = np.arange(max_def_dice)
            def_rolls[col_indices_def >= def_dice_counts[:, None]] = 0
            
            att_rolls = -np.sort(-att_rolls, axis=1)
            def_rolls = -np.sort(-def_rolls, axis=1)
            
            compare_counts = np.minimum(att_dice_counts, def_dice_counts)
            
            att_losses = np.zeros(active_count, dtype=np.int32)
            def_losses = np.zeros(active_count, dtype=np.int32)
            
            for i in range(min(max_att_dice, max_def_dice)):
                valid_compare = (compare_counts > i)
                if not np.any(valid_compare):
                    continue
                    
                # Attacker wins if strictly greater. Tie goes to defender.
                att_wins_die = att_rolls[valid_compare, i] > def_rolls[valid_compare, i]
                def_wins_die = att_rolls[valid_compare, i] <= def_rolls[valid_compare, i]
                
                att_losses_round = np.zeros(active_count, dtype=np.int32)
                def_losses_round = np.zeros(active_count, dtype=np.int32)
                
                att_losses_round[valid_compare] = def_wins_die
                def_losses_round[valid_compare] = att_wins_die
                
                att_losses += att_losses_round
                def_losses += def_losses_round
                
            attackers[active] -= att_losses
            defenders[active] -= def_losses
            
            active = (attackers > 1) & (defenders > 0)
            
        attacker_wins = np.sum(defenders == 0)
        defender_wins = np.sum(attackers == 1)
        
        attackers_lost = initial_attackers - attackers
        defenders_lost = initial_defenders - defenders
        
        att_lost_counts = np.bincount(attackers_lost, minlength=initial_attackers + 1)
        def_lost_counts = np.bincount(defenders_lost, minlength=initial_defenders + 1)
        
        att_hist = {i: int(att_lost_counts[i]) for i in range(len(att_lost_counts)) if att_lost_counts[i] > 0}
        def_hist = {i: int(def_lost_counts[i]) for i in range(len(def_lost_counts)) if def_lost_counts[i] > 0}
        
        att_pct = {k: v / N * 100 for k, v in att_hist.items()}
        def_pct = {k: v / N * 100 for k, v in def_hist.items()}
        
        return CombatStats(
            attacker_wins=int(attacker_wins),
            defender_wins=int(defender_wins),
            attacker_win_percentage=float(attacker_wins) / N * 100,
            avg_attackers_lost=float(np.mean(attackers_lost)),
            avg_defenders_lost=float(np.mean(defenders_lost)),
            avg_turns=float(np.mean(turns)),
            attackers_lost_histogram=att_hist,
            attackers_lost_percentages=att_pct,
            defenders_lost_histogram=def_hist,
            defenders_lost_percentages=def_pct
        )

    def run_all(self) -> SimulationResult:
        scenarios = []
        for a in range(self.config.min_attackers, self.config.max_attackers + 1):
            for d in range(self.config.min_defenders, self.config.max_defenders + 1):
                stats = self._simulate_combat_batch(a, d)
                scenarios.append(ScenarioResult(attackers=a, defenders=d, stats=stats))
                
        return SimulationResult(
            config=self.config,
            total_scenarios=len(scenarios),
            scenarios=scenarios
        )
