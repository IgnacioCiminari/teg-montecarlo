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

1. **Access the Configuration Page**:
   - Open `http://localhost:5173` in your browser.
   - You should see a form to configure a new simulation.

2. **Run a Single Battle (US1)**:
   - Set Attacker range to [5, 5] and Defender range to [3, 3].
   - Ensure Max Dice is 3 and Iterations is 10000.
   - Click "Run Simulation".
   - You should be redirected to the **Statistics Page** showing the overall summary of the batch.
   - Click on the specific `5v3` combat row to navigate to the **Combat Graphics Page**.
   - Verify that the detailed loss histograms (percentages and absolute counts) are visualized correctly.

3. **Run a Batch Sweep (US2)**:
   - Go back to the **Configuration Page**.
   - Set Attacker range to [3, 5] and Defender range to [2, 3].
   - Click "Run Simulation".
   - You should see 6 configurations on the **Statistics Page**.
   - Verify you can easily switch between them, and the navigation keeps you in the context of the selected combat configuration whether you are in the statistics view or the graphics view.

4. **Verify Reproducibility (US3)**:
   - Run a simulation using a specific seed (e.g., `42`).
   - Note the resulting win probabilities.
   - Run another simulation using the exact same parameters and seed (which will clear the previous run and store the new one).
   - Verify that the new results are identical to the first run to 4 decimal places.
