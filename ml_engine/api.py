"""
EnerGenie FastAPI Backend Server
Provides REST API endpoints for Blueprint Analysis, Energy Forecasting, and Renewable Optimization.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

from energy_predictor import SmartHomeEnergyPredictor
from renewable_optimizer import HybridRenewableOptimizer
from ocr_parser import BlueprintOCRParser

app = FastAPI(
    title="Smart Home Builder + EnerGenie AI API",
    description="Intelligent Energy Optimization & Renewable Planning API",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

energy_predictor = SmartHomeEnergyPredictor()
renewable_optimizer = HybridRenewableOptimizer()
ocr_parser = BlueprintOCRParser()

class RoomPredictRequest(BaseModel):
    room_type: str
    area_sqft: float
    occupants: Optional[int] = 2
    windows: Optional[int] = 2
    insulation: Optional[str] = "standard"
    climate_zone: Optional[str] = "Temperate"

class RenewableOptimizeRequest(BaseModel):
    usable_roof_sqft: float
    daily_home_demand_kwh: float
    peak_sun_hours: float
    avg_wind_speed_mps: float
    tariff_per_kwh: Optional[float] = 0.22
    grid_carbon_intensity: Optional[float] = 0.38

class OCRRequest(BaseModel):
    raw_text: str

@app.get("/")
def root():
    return {
        "status": "online",
        "service": "EnerGenie Renewable Intelligence API",
        "version": "2.0.0",
        "endpoints": [
            "/api/predict-room-energy",
            "/api/optimize-renewables",
            "/api/parse-blueprint-ocr"
        ]
    }

@app.post("/api/predict-room-energy")
def predict_room(req: RoomPredictRequest):
    return energy_predictor.predict_room_energy(
        room_type=req.room_type,
        area_sqft=req.area_sqft,
        occupants=req.occupants or 2,
        windows=req.windows or 2,
        insulation=req.insulation or "standard",
        climate_zone=req.climate_zone or "Temperate"
    )

@app.post("/api/optimize-renewables")
def optimize_renewables(req: RenewableOptimizeRequest):
    return renewable_optimizer.optimize_hybrid_system(
        usable_roof_sqft=req.usable_roof_sqft,
        daily_home_demand_kwh=req.daily_home_demand_kwh,
        peak_sun_hours=req.peak_sun_hours,
        avg_wind_speed_mps=req.avg_wind_speed_mps,
        tariff_per_kwh=req.tariff_per_kwh or 0.22,
        grid_carbon_intensity=req.grid_carbon_intensity or 0.38
    )

@app.post("/api/parse-blueprint-ocr")
def parse_ocr(req: OCRRequest):
    return ocr_parser.parse_blueprint_metadata(req.raw_text)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)
