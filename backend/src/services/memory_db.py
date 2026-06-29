from typing import Dict, Any, Optional

class MemoryDB:
    """
    Ephemeral in-memory storage (singleton dict) repository.
    Stores only the single most recent simulation run. All old data is wiped
    when starting a new simulation.
    """
    _instance = None
    _active_simulation: Optional[Dict[str, Any]] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(MemoryDB, cls).__new__(cls)
        return cls._instance

    def clear(self) -> None:
        """Wipe the database clean."""
        self._active_simulation = None

    def save_simulation(self, data: Dict[str, Any]) -> None:
        """Save the single active simulation."""
        self._active_simulation = data

    def get_active_simulation(self) -> Optional[Dict[str, Any]]:
        """Retrieve the currently active simulation run."""
        return self._active_simulation

# Singleton instance
db = MemoryDB()
