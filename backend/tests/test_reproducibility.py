from fastapi.testclient import TestClient
from src.main import app

client = TestClient(app)

def test_reproducibility():
    payload = {
        "min_attackers": 5,
        "max_attackers": 5,
        "min_defenders": 3,
        "max_defenders": 3,
        "max_dice_per_side": 3,
        "extra_dice_for_attacker": 0,
        "seed": 42
    }
    
    # Run first simulation
    response1 = client.post("/api/v1/simulations", json=payload)
    assert response1.status_code == 200
    data1 = response1.json()
    stats1 = data1["scenarios"][0]["stats"]
    
    # Run second simulation
    response2 = client.post("/api/v1/simulations", json=payload)
    assert response2.status_code == 200
    data2 = response2.json()
    stats2 = data2["scenarios"][0]["stats"]
    
    # Assert they are identical
    assert stats1["attacker_wins"] == stats2["attacker_wins"]
    assert stats1["avg_attackers_lost"] == stats2["avg_attackers_lost"]
    assert stats1["avg_turns"] == stats2["avg_turns"]
