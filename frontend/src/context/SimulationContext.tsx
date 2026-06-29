import React, { createContext, useContext, useState } from "react";

interface SimulationContextType {
  simulationResult: any;
  setSimulationResult: React.Dispatch<React.SetStateAction<any>>;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [simulationResult, setSimulationResult] = useState<any>(null);

  return (
    <SimulationContext.Provider value={{ simulationResult, setSimulationResult }}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error("useSimulation must be used within a SimulationProvider");
  }
  return context;
}
