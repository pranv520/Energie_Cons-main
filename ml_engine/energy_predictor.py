"""
EnerGenie ML Engine - Energy Predictor & HVAC Load Estimator
Provides regression modeling for room-level energy demand, HVAC psychrometrics, and peak demand profiling.
"""

import math
from typing import Dict, List, Any

class SmartHomeEnergyPredictor:
    def __init__(self):
        # Base consumption coefficients (kWh / sq.ft / day) by room archetype
        self.room_coefficients = {
            'living_room': {'base_kwh_sqft': 0.0135, 'hvac_btu_sqft': 28, 'diversity_factor': 0.85},
            'master_bedroom': {'base_kwh_sqft': 0.0110, 'hvac_btu_sqft': 26, 'diversity_factor': 0.75},
            'bedroom': {'base_kwh_sqft': 0.0100, 'hvac_btu_sqft': 25, 'diversity_factor': 0.70},
            'kitchen': {'base_kwh_sqft': 0.0180, 'hvac_btu_sqft': 32, 'diversity_factor': 0.90},
            'dining_room': {'base_kwh_sqft': 0.0110, 'hvac_btu_sqft': 24, 'diversity_factor': 0.65},
            'home_office': {'base_kwh_sqft': 0.0130, 'hvac_btu_sqft': 27, 'diversity_factor': 0.80},
            'bathroom': {'base_kwh_sqft': 0.0080, 'hvac_btu_sqft': 20, 'diversity_factor': 0.50},
            'utility_garage': {'base_kwh_sqft': 0.0250, 'hvac_btu_sqft': 15, 'diversity_factor': 0.95},
            'balcony': {'base_kwh_sqft': 0.0030, 'hvac_btu_sqft': 0, 'diversity_factor': 0.20},
        }

        # Insulation modifiers (U-value thermal resistance multiplier)
        self.insulation_factors = {
            'standard': 1.0,
            'high_performance': 0.82,
            'eco_insulated': 0.68,
        }

    def predict_room_energy(
        self,
        room_type: str,
        area_sqft: float,
        occupants: int = 2,
        windows: int = 2,
        insulation: str = 'standard',
        climate_zone: str = 'Temperate'
    ) -> Dict[str, Any]:
        coeffs = self.room_coefficients.get(room_type, self.room_coefficients['living_room'])
        insul_mult = self.insulation_factors.get(insulation, 1.0)

        # Baseline appliance + lighting load
        base_load_kwh = area_sqft * coeffs['base_kwh_sqft']
        occupancy_load = occupants * 0.45  # 0.45 kWh/person/day for devices & personal activity
        window_solar_gain = windows * 0.35 * insul_mult

        daily_kwh = round(base_load_kwh + occupancy_load + window_solar_gain, 2)

        # HVAC sensible and latent cooling load (BTU/hr)
        base_btu = area_sqft * coeffs['hvac_btu_sqft'] * insul_mult
        sensible_btu = base_btu + (occupants * 400) + (windows * 800 * insul_mult)
        latent_btu = occupants * 200  # Latent occupant moisture
        total_btu = round(sensible_btu + latent_btu)
        hvac_kw = round(total_btu / 12000 * 1.05, 2)  # Assuming standard SEER 16 heat pump (1 ton = 1.05 kW draw)

        # Peak electrical demand (kW)
        peak_kw = round((daily_kwh / 24) * 2.8 * coeffs['diversity_factor'], 2)

        return {
            'room_type': room_type,
            'area_sqft': area_sqft,
            'daily_kwh': daily_kwh,
            'monthly_kwh': round(daily_kwh * 30.4, 1),
            'annual_kwh': round(daily_kwh * 365, 1),
            'hvac_load_btu': total_btu,
            'hvac_load_kw': hvac_kw,
            'peak_demand_kw': peak_kw,
            'recommended_seer': 18 if insulation != 'eco_insulated' else 20
        }

if __name__ == '__main__':
    predictor = SmartHomeEnergyPredictor()
    result = predictor.predict_room_energy('living_room', 650, occupants=3, windows=4, insulation='high_performance')
    print("EnerGenie ML Predictor Test Output:")
    for k, v in result.items():
        print(f"  {k}: {v}")
