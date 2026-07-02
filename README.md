# TEG Combat Simulator

Monte Carlo statistical analyzer for TEG (Táctica y Estrategia de la Guerra) board game combat mechanics. 
This application runs thousands of combat iterations using vectorized operations with NumPy to provide precise probabilities of winning, armies lost, and duration of combat.

## Tech Stack
- **Backend**: Python 3.11, FastAPI, NumPy, Pydantic
- **Frontend**: React, TypeScript, Vite, TailwindCSS, Recharts

## Architecture
The application runs as a local SPA (Single Page Application). The backend maintains an ephemeral single-simulation memory database. Every time a new simulation is requested, the old one is discarded to maintain a low memory footprint. Simulations are executed concurrently over multiple configurations using a highly optimized NumPy matrix-sweep methodology.

## Getting Started

### 1. Start the Backend
```bash
cd backend
# Install dependencies using uv
uv sync
# Start FastAPI dev server on port 8000
uv run fastapi dev src/main.py --port 8000
```

### 2. Start the Frontend
```bash
cd frontend
# Install dependencies
npm install
# Start Vite dev server on port 5173
npm run dev
```

### 3. Open the App
Navigate to `http://localhost:5173` in your browser.

## Run with Docker Compose

If you prefer to run the application using Docker, a configuration is provided to spin up both the frontend and the backend automatically.

### 1. Build and Start the Containers
Run the following command at the root of the project:
```bash
docker compose up --build
```

This will:
- Build the backend using `python:3.12-slim` (using `uv` to install dependencies system-wide).
- Build the frontend using `node:20-alpine` and serve it using `nginx:alpine` (port `8080`).
- Wait for the backend health check to pass before starting the frontend container.

### 2. Open the App
Navigate to `http://localhost:8080` in your browser.

## Features
- **Range Simulations**: Test up to 100 scenarios at once (e.g. 1-10 attackers vs 1-10 defenders).
- **Fast execution**: 10,000 iterations per scenario evaluated simultaneously with Vectorized NumPy logic.
- **Custom Dice Rules**: Setup custom maximum dice per roll and extra dice advantage rules.
- **Data visualization**: View histograms showing the distribution of armies lost.
