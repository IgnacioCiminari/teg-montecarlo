import { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, BarChart3, Swords, Shield } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Analysis() {
  const { simulationResult } = useSimulation();
  const [histogramView, setHistogramView] = useState<'attacker' | 'defender'>('attacker');

  if (!simulationResult || !simulationResult.scenarios || simulationResult.scenarios.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-in fade-in duration-500">
        <AlertCircle className="w-12 h-12 text-zinc-400" />
        <h2 className="text-xl font-medium">No hay datos de análisis</h2>
        <p className="text-zinc-500 max-w-md text-center">
          Debes ejecutar una simulación primero para poder visualizar los gráficos y métricas avanzadas.
        </p>
        <NavLink 
          to="/simulator" 
          className="mt-4 px-4 py-2 bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 rounded-md font-medium shadow-sm hover:opacity-90 transition-opacity"
        >
          Ir al Simulador
        </NavLink>
      </div>
    );
  }

  const scenario = simulationResult.scenarios[0];
  const stats = scenario.stats;

  const attackerWin = stats.attacker_win_percentage;
  const defenderWin = Math.max(0, 100 - attackerWin);

  const histData = [];
  const attHist = stats.attackers_lost_percentages || {};
  const defHist = stats.defenders_lost_percentages || {};
  
  const currentHist = histogramView === 'attacker' ? attHist : defHist;
  
  // Extraemos las keys y ordenamos. Luego filtramos para no incluir la pérdida total
  // (ya que es simplemente el % de veces que ganó el otro).
  const keys = Array.from(new Set(Object.keys(currentHist)))
    .map(Number)
    .sort((a, b) => a - b);
    
  let filteredKeys = keys;
  if (keys.length > 0) {
    const maxKey = keys[keys.length - 1];
    filteredKeys = keys.filter(k => k !== maxKey);
  }
  
  for (const k of filteredKeys) {
    histData.push({
      perdidas: k.toString(),
      Frecuencia: currentHist[k] || 0,
    });
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Análisis Gráfico</h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Visualización del histograma de pérdidas tras simular {simulationResult.config.num_simulations.toLocaleString()} iteraciones.
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full">
        
        {/* Barra de Probabilidad VS */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-4 shadow-sm transition-all">
          <h3 className="text-lg font-medium flex items-center gap-2 mb-2">
            <Swords className="w-5 h-5 text-zinc-500" />
            Probabilidad de Victoria Global (A vs D)
          </h3>
          <div className="flex w-full h-12 rounded-lg overflow-hidden shadow-inner font-bold text-lg text-white">
            <div 
              className="bg-red-500 flex items-center justify-center transition-all duration-1000 ease-out" 
              style={{ width: `${attackerWin}%` }}
              title={`Atacante: ${attackerWin.toFixed(1)}%`}
            >
              {attackerWin > 5 && `${attackerWin.toFixed(1)}%`}
            </div>
            <div 
              className="bg-blue-500 flex items-center justify-center transition-all duration-1000 ease-out" 
              style={{ width: `${defenderWin}%` }}
              title={`Defensor: ${defenderWin.toFixed(1)}%`}
            >
              {defenderWin > 5 && `${defenderWin.toFixed(1)}%`}
            </div>
          </div>
          <div className="flex justify-between text-sm font-medium px-2 mt-1">
            <span className="text-red-600 dark:text-red-400">Atacante Gana</span>
            <span className="text-blue-600 dark:text-blue-400">Defensor Gana</span>
          </div>
        </div>

        {/* Histograma de Pérdidas Parciales */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-medium flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-500" />
                Histograma de Pérdidas Parciales (%)
              </h3>
              <p className="text-sm text-zinc-500">
                Muestra la probabilidad de perder exactamente N ejércitos cuando dicho bando sale victorioso.
              </p>
            </div>
            
            <div className="flex bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-lg shrink-0">
              <button
                onClick={() => setHistogramView('attacker')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  histogramView === 'attacker' 
                    ? 'bg-white dark:bg-zinc-700 shadow-sm text-red-600 dark:text-red-400' 
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                }`}
              >
                <Swords className="w-4 h-4" />
                Atacante
              </button>
              <button
                onClick={() => setHistogramView('defender')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  histogramView === 'defender' 
                    ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' 
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                }`}
              >
                <Shield className="w-4 h-4" />
                Defensor
              </button>
            </div>
          </div>

          <div className="h-96 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={histData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#52525b" opacity={0.2} />
                <XAxis dataKey="perdidas" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false}>
                   <text x="50%" y={40} fill="#a1a1aa" fontSize={12} textAnchor="middle">Ejércitos Perdidos</text>
                </XAxis>
                <YAxis tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} />
                <Tooltip 
                  cursor={{fill: '#27272a', opacity: 0.1}}
                  formatter={(value: any) => [`${Number(value).toFixed(2)}%`, 'Probabilidad']}
                  labelFormatter={(label) => `${label} ejércitos perdidos`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #3f3f46', backgroundColor: '#18181b', color: '#f4f4f5' }}
                />
                <Bar dataKey="Frecuencia" radius={[4, 4, 0, 0]}>
                  {histData.map((_entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={histogramView === 'attacker' ? '#ef4444' : '#3b82f6'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
