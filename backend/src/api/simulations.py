from fastapi import APIRouter, HTTPException
from src.models.domain import SimulationConfig, SimulationResult
from src.services.combat_engine import CombatEngine
from src.services.memory_db import db

router = APIRouter(tags=["simulations"])

@router.post("", response_model=SimulationResult)
def run_simulation(config: SimulationConfig):
    db.clear()
    
    engine = CombatEngine(config=config, num_simulations=config.num_simulations)
    result = engine.run_all()
    
    db.save_simulation(result.model_dump())
    
    return result

@router.get("/active", response_model=SimulationResult)
def get_active_simulation():
    active = db.get_active_simulation()
    if not active:
        raise HTTPException(status_code=404, detail="No active simulation found")
    return active
