from fastapi.testclient import TestClient
from src.main import app
import pytest

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_run_simulation():
    payload = {
        "min_attackers": 3,
        "max_attackers": 5,
        "min_defenders": 3,
        "max_defenders": 5,
        "max_dice_per_side": 3,
        "extra_dice_for_attacker": 0,
        "num_simulations": 10000,
        "seed": None
    }
    response = client.post("/api/v1/simulations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "total_scenarios" in data
    assert data["total_scenarios"] == 9  # 3x3 scenarios (3-5 attackers, 3-5 defenders)
    assert "scenarios" in data
    assert len(data["scenarios"]) == 9
    
    # Check that active simulation is retrievable and matches
    response_active = client.get("/api/v1/simulations/active")
    assert response_active.status_code == 200
    data_active = response_active.json()
    assert data_active["total_scenarios"] == 9
    assert data_active["config"] == payload
