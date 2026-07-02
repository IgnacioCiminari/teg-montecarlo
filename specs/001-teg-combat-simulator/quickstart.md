# Quickstart Guide: TEG/Risk Combat Monte Carlo Simulator

This guide outlines how to run the application to validate the core features.

## Prerequisites
- **uv**: Python package and project manager (v0.1+)
- **Node.js**: (v18+) and npm
- **Python**: (3.12+)

## Setup

### Backend (FastAPI + NumPy)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Sync dependencies and create virtual environment using `uv`:
   ```bash
   uv sync
   ```
3. Start the API server:
   ```bash
   uv run uvicorn src.main:app --reload --port 8000
   ```
   *The API will be available at `http://localhost:8000`.*

### Frontend (React + Vite)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The UI will be available at `http://localhost:5173`.*

## Validation Steps

1. **Access the Simulator Page**:
   - Open `http://localhost:5173` in your browser.
   - You should see the **Simulador de Combate** dashboard, containing the configuration form on the left.

2. **Run a Single Battle (US1)**:
   - Enter Attacker = `5` and Defender = `3` under configuration.
   - Set Combates (Iteraciones) = `100` and Batallas a muerte = `100` (yielding 10,000 total iterations).
   - Set Máx. por bando = `3` and Dados Extra (Atacante) = `1`.
   - Click "Iniciar Batalla".
   - Toast notifications will appear, and the right side of the page will immediately populate with the battle results, showing the win percentages, average losses, and details.

3. **View Graphics and Histograms (US1/US2)**:
   - Navigate to the **Análisis Gráfico** page (via navigation links).
   - Verify that the global win probability bar displays the visual split between attacker and defender wins.
   - Look at the **Histograma de Pérdidas Parciales (%)**. Use the tabs to toggle between "Atacante" and "Defensor" views.
   - Confirm that the chart filters out the total wipeout cases (the maximum losses) to highlight only the partial loss frequencies of the winning scenarios.

4. **Verify Reproducibility (US3)**:
   - Use the backend API endpoints `/api/v1/simulations` to run a simulation using a specific seed (e.g., `"seed": 42`).
   - Note the resulting win probabilities.
   - Run another simulation using the exact same parameters and seed.
   - Verify that the new results are identical to the first run to 4 decimal places.
