from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="TEG/Risk Combat Monte Carlo Simulator",
    description="API for simulating TEG combat using Monte Carlo methods.",
    version="1.0.0"
)

from src.api.simulations import router as simulations_router

# Configure CORS for local frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(simulations_router, prefix="/api/v1/simulations")

@app.get("/health")
def health_check():
    return {"status": "ok"}
