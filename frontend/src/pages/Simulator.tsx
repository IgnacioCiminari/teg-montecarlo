import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { runSimulation } from '../services/simulation.service';
import { useSimulation } from '../context/SimulationContext';
import { Swords, Shield, Settings2, Loader2, Play, ChevronRight, Dices, Trophy, Activity } from 'lucide-react';

interface FormValues {
  attacker_armies: number;
  defender_armies: number;
  max_dice_per_side: number;
  extra_dice: number;
  combates: number;
  batallas: number;
}

export default function Simulator() {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      attacker_armies: 3,
      defender_armies: 2,
      max_dice_per_side: 3,
      extra_dice: 0,
      combates: 100,
      batallas: 100
    }
  });

  const { simulationResult, setSimulationResult } = useSimulation();
  const [isSimulating, setIsSimulating] = useState(false);

  const onSubmit = async (data: FormValues) => {
    setIsSimulating(true);
    const startTime = performance.now();
    try {
      const config = {
        min_attackers: Number(data.attacker_armies),
        max_attackers: Number(data.attacker_armies),
        min_defenders: Number(data.defender_armies),
        max_defenders: Number(data.defender_armies),
        max_dice_per_side: Number(data.max_dice_per_side),
        extra_dice_for_attacker: Number(data.extra_dice),
        num_simulations: Number(data.combates) * Number(data.batallas)
      };
      
      const result = await runSimulation(config);
      const endTime = performance.now();
      result.execution_time_ms = endTime - startTime;
      
      setSimulationResult(result);
      
      toast.success("¡Simulación completada!", {
        description: `Se procesaron ${config.num_simulations.toLocaleString()} iteraciones en ${((endTime - startTime) / 1000).toFixed(3)}s.`,
      });
    } catch (error: any) {
      toast.error("Error en la simulación", {
        description: error?.response?.data?.detail || error.message,
      });
    } finally {
      setIsSimulating(false);
    }
  };

  const scenario = simulationResult?.scenarios?.[0];
  const stats = scenario?.stats;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Simulador de Combate</h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Configura los ejércitos, batallas y combates para obtener probabilidades exactas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 shadow-sm flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Settings2 className="w-24 h-24" />
            </div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-zinc-500" />
              Configuración
            </h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 relative z-10">
              {/* Ejército */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium flex items-center gap-1.5 text-red-600 dark:text-red-400">
                    <Swords className="w-4 h-4" /> Atacante
                  </label>
                  <input 
                    type="number" 
                    min="1"
                    {...register("attacker_armies", { required: true, min: 1 })}
                    className="flex h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:focus-visible:ring-zinc-300"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                    <Shield className="w-4 h-4" /> Defensor
                  </label>
                  <input 
                    type="number" 
                    min="1"
                    {...register("defender_armies", { required: true, min: 1 })}
                    className="flex h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:focus-visible:ring-zinc-300"
                  />
                </div>
              </div>

              {/* Iteraciones y Series */}
              <div className="pt-4 mt-2 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-medium flex items-center gap-1.5 mb-4 text-zinc-500">
                  <Activity className="w-4 h-4" /> Volumen de Simulación
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-zinc-500">Combates (Iteraciones)</label>
                    <input 
                      type="number" 
                      min="1"
                      {...register("combates", { required: true, min: 1 })}
                      className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:focus-visible:ring-zinc-300"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-zinc-500">Batallas a muerte</label>
                    <input 
                      type="number" 
                      min="1"
                      {...register("batallas", { required: true, min: 1 })}
                      className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:focus-visible:ring-zinc-300"
                    />
                  </div>
                </div>
              </div>

              {/* Dados */}
              <div className="pt-4 mt-2 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-medium flex items-center gap-1.5 mb-4 text-zinc-500">
                  <Dices className="w-4 h-4" /> Reglas de dados
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-zinc-500">Máx. por bando</label>
                    <input 
                      type="number" 
                      min="1" max="10"
                      {...register("max_dice_per_side", { required: true, min: 1, max: 10 })}
                      className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:focus-visible:ring-zinc-300"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-zinc-500">Dados Extra (Atacante)</label>
                    <input 
                      type="number" 
                      min="0"
                      {...register("extra_dice", { min: 0 })}
                      className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:focus-visible:ring-zinc-300"
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSimulating}
                className="mt-4 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 bg-zinc-900 text-zinc-50 shadow hover:bg-zinc-900/90 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 h-10 px-4 py-2 w-full"
              >
                {isSimulating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Simulando...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Iniciar Batalla
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8">
          {stats ? (
            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                Resultados de la Simulación
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-red-200 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/10 p-6 flex flex-col gap-2 relative overflow-hidden transition-all hover:shadow-md">
                  <div className="text-sm font-medium text-red-600 dark:text-red-400 flex items-center gap-1">
                    <Swords className="w-4 h-4" /> Victoria Atacante
                  </div>
                  <div className="text-4xl font-bold tracking-tighter">
                    {stats.attacker_win_percentage.toFixed(1)}%
                  </div>
                  <div className="text-sm text-zinc-500 mt-2 flex justify-between">
                    <span>Pérdidas promedio:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-300">
                      {stats.avg_attackers_lost.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-sm text-zinc-500 flex justify-between">
                    <span>Victorias totales:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-300">
                      {stats.attacker_wins.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-950/10 p-6 flex flex-col gap-2 relative overflow-hidden transition-all hover:shadow-md">
                  <div className="text-sm font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1">
                    <Shield className="w-4 h-4" /> Victoria Defensor
                  </div>
                  <div className="text-4xl font-bold tracking-tighter">
                    {Math.max(0, 100 - stats.attacker_win_percentage).toFixed(1)}%
                  </div>
                  <div className="text-sm text-zinc-500 mt-2 flex justify-between">
                    <span>Pérdidas promedio:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-300">
                      {stats.avg_defenders_lost.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-sm text-zinc-500 flex justify-between">
                    <span>Victorias totales:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-300">
                      {stats.defender_wins.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
                 <h3 className="text-sm font-medium text-zinc-500 mb-4">Detalles de la Simulación</h3>
                 <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Iteraciones totales</span>
                      <span className="text-xl font-medium">{simulationResult.config.num_simulations.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Tiempo</span>
                      <span className="text-xl font-medium">{simulationResult.execution_time_ms ? (simulationResult.execution_time_ms / 1000).toFixed(3) + 's' : '-'}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Fuerzas (A vs D)</span>
                      <span className="text-xl font-medium">{scenario.attackers} vs {scenario.defenders}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Dados Máx</span>
                      <span className="text-xl font-medium">{simulationResult.config.max_dice_per_side}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Turnos Prom.</span>
                      <span className="text-xl font-medium">{stats.avg_turns?.toFixed(2) || '-'}</span>
                    </div>
                 </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800 flex flex-col items-center justify-center p-8 text-center text-zinc-500 bg-zinc-50/50 dark:bg-zinc-900/20 transition-colors">
              <div className="w-16 h-16 mb-4 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <ChevronRight className="w-8 h-8 text-zinc-400" />
              </div>
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">Listo para la Simulación</h3>
              <p className="max-w-sm text-sm">
                Configura los parámetros a la izquierda y presiona "Iniciar Batalla". El motor calculará todo en base a las iteraciones especificadas.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
