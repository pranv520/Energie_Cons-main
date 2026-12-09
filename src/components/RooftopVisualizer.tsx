'use strict';
'use client';

import React, { useState } from 'react';
import {
  Sun,
  Maximize2,
  Sliders,
  Compass,
  AlertTriangle,
  Sparkles,
  Zap,
  ShieldAlert,
  Info,
  CheckCircle,
} from 'lucide-react';
import { BlueprintData, ClimateLocation, RooftopSolarConfig } from '../lib/types';

interface RooftopVisualizerProps {
  blueprint: BlueprintData;
  climate: ClimateLocation;
  solarConfig: RooftopSolarConfig;
  onUpdateSolarConfig?: (config: Partial<RooftopSolarConfig>) => void;
}

export const RooftopVisualizer: React.FC<RooftopVisualizerProps> = ({
  blueprint,
  climate,
  solarConfig,
  onUpdateSolarConfig,
}) => {
  const [selectedTilt, setSelectedTilt] = useState<number>(solarConfig.tiltAngleDeg || 28);
  const [panelWattage, setPanelWattage] = useState<number>(solarConfig.panelWattage || 400);
  const [highlightZone, setHighlightZone] = useState<'all' | 'solar_array' | 'setbacks' | 'obstructions'>('all');

  const rows = 4;
  const cols = 5;
  const totalPanels = Math.min(solarConfig.panelCount, rows * cols);

  return (
    <div className="space-y-8">
      {/* Module Header Card */}
      <div className="p-8 rounded-3xl premium-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/80 flex items-center gap-1 shadow-2xs">
              <Sun className="w-3.5 h-3.5" /> Spatial Rooftop PV Simulator
            </span>
            <span className="text-xs text-slate-500 font-medium">Geometric PV Array Optimization</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Blueprint Rooftop & Usable Solar Zone Analysis
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Spatial segmentation computes boundary setbacks, mechanical vents, and roof pitch to derive maximum safe PV generation capacity.
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold shrink-0 shadow-2xs">
          <Info className="w-4 h-4 shrink-0 text-amber-600" />
          <span>Engineering Simulation</span>
        </div>
      </div>

      {/* KPI Cards: Spacious & Clean */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-3xl premium-card">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total House Footprint</div>
          <div className="text-3xl font-black text-slate-900 mt-2">
            {blueprint.totalAreaSqFt.toLocaleString()}{' '}
            <span className="text-sm font-normal text-slate-500">sq. ft.</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">From architectural blueprint</p>
        </div>

        <div className="p-6 rounded-3xl premium-card bg-gradient-to-br from-amber-50/40 to-white">
          <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">Usable Rooftop Area</div>
          <div className="text-3xl font-black text-amber-600 mt-2">
            {solarConfig.usableRoofAreaSqFt.toLocaleString()}{' '}
            <span className="text-sm font-normal text-slate-500">sq. ft.</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            Excludes 3 ft setbacks & obstructions
          </p>
        </div>

        <div className="p-6 rounded-3xl premium-card bg-gradient-to-br from-emerald-50/40 to-white">
          <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Recommended Capacity</div>
          <div className="text-3xl font-black text-emerald-600 mt-2">
            {solarConfig.systemCapacityKW}{' '}
            <span className="text-sm font-normal text-slate-500">kWp</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            {solarConfig.panelCount} Modules ({panelWattage}W each)
          </p>
        </div>

        <div className="p-6 rounded-3xl premium-card bg-gradient-to-br from-cyan-50/40 to-white">
          <div className="text-xs font-bold text-cyan-700 uppercase tracking-wider">Daily Solar Generation</div>
          <div className="text-3xl font-black text-cyan-600 mt-2">
            {solarConfig.estimatedDailyGenKWh}{' '}
            <span className="text-sm font-normal text-slate-500">kWh/day</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            {solarConfig.estimatedMonthlyGenKWh.toLocaleString()} kWh/month
          </p>
        </div>
      </div>

      {/* Main Visualizer: Interactive 2D Rooftop Array Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Visual Rooftop Canvas */}
        <div className="lg:col-span-8 p-7 rounded-3xl premium-card space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-bold text-slate-900">
                Rooftop Solar Array Spatial Layout (180° South Orientation)
              </span>
            </div>

            {/* Zone Highlight Filters */}
            <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold shadow-2xs">
              <button
                onClick={() => setHighlightZone('all')}
                className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer ${
                  highlightZone === 'all' ? 'bg-amber-500 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Full Roof
              </button>
              <button
                onClick={() => setHighlightZone('solar_array')}
                className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer ${
                  highlightZone === 'solar_array' ? 'bg-amber-500 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                PV Array
              </button>
              <button
                onClick={() => setHighlightZone('setbacks')}
                className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer ${
                  highlightZone === 'setbacks' ? 'bg-amber-500 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Setbacks
              </button>
            </div>
          </div>

          {/* Simulated Rooftop Blueprint Plane */}
          <div className="relative w-full h-[460px] rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-6 shadow-inner">
            {/* Compass */}
            <div className="absolute top-5 right-5 flex flex-col items-center bg-white border border-slate-200 px-3.5 py-2 rounded-2xl text-xs font-mono font-bold text-slate-800 shadow-md">
              <span className="text-amber-500">N ↑</span>
              <span className="text-[10px] text-slate-400 font-normal">Azimuth: 180° S</span>
            </div>

            {/* Roof Perimeter Container */}
            <div className="relative w-[92%] h-[88%] rounded-3xl bg-white border-2 border-slate-300 p-6 flex flex-col justify-between shadow-md">
              {/* Fire Setback Perimeter */}
              {(highlightZone === 'all' || highlightZone === 'setbacks') && (
                <div className="absolute inset-2.5 rounded-2xl border-2 border-dashed border-red-300 pointer-events-none flex items-start justify-end p-2">
                  <span className="text-[10px] text-red-600 font-mono bg-red-50 px-2.5 py-0.5 rounded-md border border-red-200">
                    3 ft Safety Setback
                  </span>
                </div>
              )}

              {/* Central Usable Solar Area */}
              <div className="relative w-full h-full rounded-2xl bg-amber-50/30 border border-amber-200 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-bold text-amber-800">
                  <span className="flex items-center gap-1.5">
                    <Sun className="w-4 h-4 text-amber-500" /> Optimal Southern Solar Plane (Tilt: {selectedTilt}°)
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">
                    {climate.peakSunHours} PSH Irradiance
                  </span>
                </div>

                {/* Modular Solar Panel Grid Array */}
                {(highlightZone === 'all' || highlightZone === 'solar_array') && (
                  <div className="grid grid-cols-5 gap-3 my-auto p-4 rounded-2xl bg-white border border-amber-200 shadow-xs">
                    {Array.from({ length: 20 }).map((_, idx) => {
                      const isActive = idx < totalPanels;
                      return (
                        <div
                          key={idx}
                          title={isActive ? `PV Module #${idx + 1}: ${panelWattage}W Monocrystalline` : 'Spare Space'}
                          className={`h-14 rounded-xl border flex flex-col items-center justify-center p-1 transition-all duration-200 ${
                            isActive
                              ? 'bg-gradient-to-br from-blue-50 via-sky-100 to-indigo-50 border-sky-400 shadow-2xs hover:border-amber-400 hover:scale-105'
                              : 'bg-slate-100/50 border-slate-200 opacity-40'
                          }`}
                        >
                          <div className="w-full h-0.5 bg-blue-300 my-0.5" />
                          <span className="text-[10px] font-mono font-extrabold text-sky-800">
                            {isActive ? `${panelWattage}W` : 'Empty'}
                          </span>
                          <div className="w-full h-0.5 bg-blue-300 my-0.5" />
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-bold text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" /> Active PV Array
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" /> HVAC Setbacks
                    </span>
                  </div>
                  <span className="text-amber-600 font-bold font-mono">
                    Efficiency: 21.6% Monocrystalline
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Status Tag */}
            <div className="absolute bottom-5 left-7 px-4 py-2 rounded-2xl bg-white/95 border border-slate-200 text-xs text-slate-700 shadow-md backdrop-blur-md">
              <span className="text-emerald-600 font-bold">Estimated Annual Yield:</span>{' '}
              <strong className="text-slate-900 font-mono">{solarConfig.estimatedAnnualGenKWh.toLocaleString()} kWh/yr</strong>
            </div>
          </div>
        </div>

        {/* Right Tuning Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-7 rounded-3xl premium-card space-y-6">
            <div className="pb-3 border-b border-slate-100">
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-600">
                PV Parametric Sizing
              </span>
              <h3 className="text-lg font-black text-slate-900 mt-0.5">Rooftop Engineering Parameters</h3>
            </div>

            {/* Tilt Angle Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-800">Rooftop Tilt Angle</span>
                <span className="font-mono text-amber-600 font-black">{selectedTilt}° (Optimized)</span>
              </div>
              <input
                type="range"
                min={15}
                max={45}
                value={selectedTilt}
                onChange={(e) => setSelectedTilt(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>15° (Low Pitch)</span>
                <span>Latitude: ~{Math.round(Math.abs(climate.latitude))}°</span>
                <span>45° (Steep)</span>
              </div>
            </div>

            {/* Panel Wattage Selector */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-800">Module Wattage Rating</span>
                <span className="font-mono text-emerald-600 font-black">{panelWattage}W / Panel</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[380, 400, 430].map((w) => (
                  <button
                    key={w}
                    onClick={() => setPanelWattage(w)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      panelWattage === w
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {w}W Tier-1
                  </button>
                ))}
              </div>
            </div>

            {/* Derating Factors */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-amber-500" /> Engineering Derate Factors
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Inverter Efficiency:</span>
                  <span className="font-mono font-bold text-slate-900">97.5%</span>
                </div>
                <div className="flex justify-between">
                  <span>Temperature Derate (NOCT):</span>
                  <span className="font-mono font-bold text-slate-900">-0.35%/°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Soiling & Wiring Loss:</span>
                  <span className="font-mono font-bold text-slate-900">3.2%</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-700 pt-2 border-t border-slate-200">
                  <span>Performance Ratio (PR):</span>
                  <span className="font-mono">82.4%</span>
                </div>
              </div>
            </div>

            {/* Technical Disclaimer */}
            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs text-slate-600">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed">
                <strong className="text-slate-800">Technical Note:</strong> Figures are labeled as engineering estimates. Exact on-site shading profiles and utility interconnect permits should be verified prior to installation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
