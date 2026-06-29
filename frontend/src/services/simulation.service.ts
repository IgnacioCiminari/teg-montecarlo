import { api } from './api';

export interface CombatConfig {
  min_attackers: number;
  max_attackers: number;
  min_defenders: number;
  max_defenders: number;
  max_dice_per_side: number;
  extra_dice_for_attacker: number;
  num_simulations: number;
}

export const runSimulation = async (config: CombatConfig) => {
  const response = await api.post('/api/v1/simulations', config);
  return response.data;
};
