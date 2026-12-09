'use strict';
'use client';

import React from 'react';
import {
  Sun,
  Wind,
  BatteryCharging,
  Home,
  Zap,
  Globe,
  ArrowRight,
  Cpu,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { HourlySimulationPoint, BatteryConfig, ClimateLocation } from '../lib/types';

interface EnergyFlowDiagramProps {
  currentSimHour: number;
  hourlyPoints: HourlySimulationPoint[];
  batteryConfig: BatteryConfig;
  climate: ClimateLocation;
  onChangeHour: (hour: number) => void;
}

export const EnergyFlowDiagram: React.FC<EnergyFlowDiagramProps> = ({
  currentSimHour,
  hourlyPoints,
  batteryConfig,
  climate,
  onChangeHour,
}) => {
  const currentPoint = hourlyPoints[currentSimHour] || hourlyPoints[12];

  const isSolarActive = currentPoint.solarGenKW > 0.1;
  const isWindActive = currentPoint.windGenKW > 0.1;
  const isBatteryCharging = currentPoint.batteryChargeKW > 0.05;
  const isBatteryDischarging = currentPoint.batteryDischargeKW > 0.05;
  const isGridImporting = currentPoint.gridImportKW > 0.05;
  const isGridExporting = currentPoint.gridExportKW > 0.05;

  return (
    <div className="space-y-8">
      {/* Top Banner Card */}
      <div className="p-8 rounded-3xl premium-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-50 text-cyan-700 border border-cyan-200/80 flex items-center gap-1.5 shadow-2xs">
              <Cpu className="w-3.5 h-3.5" /> WindSol Hybrid Energy Node
            </span>
            <span className="text-xs text-slate-500 font-semibold">Residential Micro-Grid Dispatch</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Dynamic Real-Time Power Flow & AI Dispatch Engine
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Multi-source energy flux between Solar, Micro-Wind, Battery Storage, Home Loads, and the Utility Grid managed in real time by the EnerGenie AI Gateway.
          </p>
        </div>

        {/* Time Scrubber Mini Control */}
        <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-xs shrink-0">
          <Clock className="w-5 h-5 text-amber-500" />
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Simulation Hour</div>
            <div className="text-lg font-black text-slate-900 font-mono">{currentPoint.timeLabel}</div>
          </div>
          <input
            type="range"
            min={0}
            max={23}
            value={currentSimHour}
            onChange={(e) => onChangeHour(Number(e.target.value))}
            className="w-32 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
          />
        </div>
      </div>

      {/* Main Interactive Diagram Canvas */}
      <div className="p-8 sm:p-10 rounded-3xl premium-card relative overflow-hidden">
        {/* Live Status Headline Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 text-xs shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
            </span>
            <span className="font-bold text-slate-800">AI Dispatch Mode:</span>
            <span className="text-cyan-700 font-semibold">{currentPoint.statusHeadline}</span>
          </div>

          <div className="text-xs font-mono text-slate-500">
            Net Balance:{' '}
            <strong className={currentPoint.netPowerKW >= 0 ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
              {currentPoint.netPowerKW >= 0 ? `+${currentPoint.netPowerKW}` : currentPoint.netPowerKW} kW
            </strong>
          </div>
        </div>

        {/* 5-Node Interactive Spatial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10 max-w-5xl mx-auto">
          {/* COLUMN 1: Generation Sources (Solar & Wind) */}
          <div className="space-y-6">
            {/* Solar PV Node */}
            <div
              className={`p-6 rounded-3xl border-2 transition-all duration-300 ${
                isSolarActive
                  ? 'bg-gradient-to-br from-amber-50/70 to-white border-amber-400 shadow-md shadow-amber-500/10'
                  : 'bg-white/60 border-slate-200 opacity-70'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shadow-2xs">
                    <Sun className={`w-5 h-5 ${isSolarActive ? 'animate-spin' : ''}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Rooftop Solar</h4>
                    <span className="text-[10px] text-slate-500">PV Monocrystalline Array</span>
                  </div>
                </div>
                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                    isSolarActive ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isSolarActive ? 'Active' : 'Offline'}
                </span>
              </div>
              <div className="text-3xl font-black text-amber-600 font-mono mt-2">
                {currentPoint.solarGenKW.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-500">kW</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Peak Output Window: 11 AM - 3 PM
              </div>
            </div>

            {/* Wind Turbine Node */}
            <div
              className={`p-6 rounded-3xl border-2 transition-all duration-300 ${
                isWindActive
                  ? 'bg-gradient-to-br from-cyan-50/70 to-white border-cyan-400 shadow-md shadow-cyan-500/10'
                  : 'bg-white/60 border-slate-200 opacity-70'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 shadow-2xs">
                    <Wind className={`w-5 h-5 ${isWindActive ? 'animate-pulse' : ''}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Micro-Wind Turbine</h4>
                    <span className="text-[10px] text-slate-500">WindSol Node</span>
                  </div>
                </div>
                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                    isWindActive ? 'bg-cyan-100 text-cyan-800' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isWindActive ? 'Spinning' : 'Calm'}
                </span>
              </div>
              <div className="text-3xl font-black text-cyan-600 font-mono mt-2">
                {currentPoint.windGenKW.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-500">kW</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Speed: {climate.avgWindSpeedMps} m/s
              </div>
            </div>
          </div>

          {/* COLUMN 2: Central AI Gateway */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-full p-8 rounded-3xl bg-white border-2 border-blue-400 shadow-xl shadow-blue-500/10 text-center relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-500 mx-auto flex items-center justify-center text-white shadow-md mb-3 animate-float">
                <Cpu className="w-8 h-8 animate-pulse" />
              </div>

              <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700">
                Hybrid Energy Node
              </span>
              <h3 className="text-xl font-black text-slate-900 tracking-tight mt-0.5">
                EnerGenie AI Gateway
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Real-Time 5-Tier Dispatch Engine
              </p>

              {/* Total Renewable Intake */}
              <div className="my-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Total Clean Generation</div>
                <div className="text-3xl font-black text-emerald-600 font-mono mt-0.5">
                  {currentPoint.totalRenewableKW.toFixed(2)} kW
                </div>
              </div>

              <div className="text-xs text-cyan-700 font-mono font-bold">
                Efficiency: 98.2% Solid-State
              </div>
            </div>
          </div>

          {/* COLUMN 3: Demands, Battery & Grid */}
          <div className="space-y-6">
            {/* Home Load Node */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-50/70 to-white border-2 border-purple-300 shadow-md shadow-purple-500/10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 shadow-2xs">
                    <Home className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Smart Home Demand</h4>
                    <span className="text-[10px] text-slate-500">HVAC + Appliances</span>
                  </div>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase bg-purple-100 text-purple-800">
                  Load
                </span>
              </div>
              <div className="text-3xl font-black text-purple-600 font-mono mt-2">
                {currentPoint.homeDemandKW.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-500">kW</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Renewable Direct: {currentPoint.directRenewableConsumedKW.toFixed(2)} kW
              </div>
            </div>

            {/* Battery Storage Node */}
            <div
              className={`p-6 rounded-3xl border-2 transition-all duration-300 ${
                isBatteryCharging || isBatteryDischarging
                  ? 'bg-gradient-to-br from-emerald-50/70 to-white border-emerald-400 shadow-md shadow-emerald-500/10'
                  : 'bg-white/60 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-2xs">
                    <BatteryCharging className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">LiFePO4 Battery</h4>
                    <span className="text-[10px] text-slate-500">
                      {batteryConfig.recommendedCapacityKWh} kWh ({currentPoint.batterySocPct}% SoC)
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                    isBatteryCharging
                      ? 'bg-emerald-100 text-emerald-800'
                      : isBatteryDischarging
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isBatteryCharging ? 'Charging' : isBatteryDischarging ? 'Discharging' : 'Idle'}
                </span>
              </div>
              <div className="text-3xl font-black text-emerald-600 font-mono mt-2">
                {isBatteryCharging
                  ? `+${currentPoint.batteryChargeKW.toFixed(2)} kW`
                  : isBatteryDischarging
                  ? `-${currentPoint.batteryDischargeKW.toFixed(2)} kW`
                  : '0.00 kW'}
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 mt-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300"
                  style={{ width: `${currentPoint.batterySocPct}%` }}
                />
              </div>
            </div>

            {/* Grid Utility Node */}
            <div
              className={`p-6 rounded-3xl border-2 transition-all duration-300 ${
                isGridImporting
                  ? 'bg-gradient-to-br from-red-50/70 to-white border-red-400'
                  : isGridExporting
                  ? 'bg-gradient-to-br from-teal-50/70 to-white border-teal-400'
                  : 'bg-white/60 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700 shadow-2xs">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Utility Power Grid</h4>
                    <span className="text-[10px] text-slate-500">Net Metering</span>
                  </div>
                </div>
                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                    isGridImporting
                      ? 'bg-red-100 text-red-800'
                      : isGridExporting
                      ? 'bg-teal-100 text-teal-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isGridImporting ? 'Importing' : isGridExporting ? 'Exporting' : 'Zero Net'}
                </span>
              </div>
              <div className="text-3xl font-black font-mono mt-2 text-slate-900">
                {isGridImporting
                  ? `${currentPoint.gridImportKW.toFixed(2)} kW`
                  : isGridExporting
                  ? `${currentPoint.gridExportKW.toFixed(2)} kW`
                  : '0.00 kW'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Tier AI Energy Management Logic Explainer */}
      <div className="p-8 rounded-3xl premium-card space-y-4">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-bold text-slate-900">
            EnerGenie 5-Tier Energy Management Logic
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-amber-600 uppercase">Priority 1</span>
            <div className="font-bold text-slate-900 mt-1">Direct Demand Match</div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Rooftop solar and wind power immediately feed real-time home loads.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-emerald-600 uppercase">Priority 2</span>
            <div className="font-bold text-slate-900 mt-1">Battery Storage Charge</div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Surplus clean generation charges the {batteryConfig.recommendedCapacityKWh} kWh LiFePO4 battery.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-cyan-600 uppercase">Priority 3</span>
            <div className="font-bold text-slate-900 mt-1">Smart Appliance Shift</div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Excess power activates EV charging & heat pump water heating.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-purple-600 uppercase">Priority 4</span>
            <div className="font-bold text-slate-900 mt-1">Evening Battery Discharge</div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              When solar ceases at dusk, battery powers evening peak load.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-blue-600 uppercase">Priority 5</span>
            <div className="font-bold text-slate-900 mt-1">Grid Backup Safeguard</div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Utility grid supplements only during low battery reserves.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
