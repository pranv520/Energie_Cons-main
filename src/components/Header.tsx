'use strict';
'use client';

import React from 'react';
import {
  Sun,
  Wind,
  BatteryCharging,
  Zap,
  Home,
  Sliders,
  Cpu,
  Layers,
  FileText,
  MapPin,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { ClimateLocation, BlueprintData, EnerGenieGlobalState } from '../lib/types';
import { CLIMATE_LOCATIONS, SAMPLE_BLUEPRINTS } from '../lib/sampleData';

interface HeaderProps {
  state: EnerGenieGlobalState;
  onSelectLocation: (loc: ClimateLocation) => void;
  onSelectBlueprint: (bp: BlueprintData) => void;
  onChangeTab: (tab: EnerGenieGlobalState['activeViewTab']) => void;
  onOpenReportModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  state,
  onSelectLocation,
  onSelectBlueprint,
  onChangeTab,
  onOpenReportModal,
}) => {
  const currentHourPoint = state.hourlySimulation[state.currentSimHour] || state.hourlySimulation[12];

  const navTabs = [
    { id: 'blueprint', label: '1. Blueprint Studio', icon: Home, color: 'text-blue-600' },
    { id: 'renewable_intelligence', label: '2. Renewable Intelligence', icon: Sun, color: 'text-amber-500' },
    { id: 'energy_flow_node', label: '3. Hybrid Node (WindSol)', icon: Cpu, color: 'text-cyan-600' },
    { id: 'simulation_24h', label: '4. 24h Simulation', icon: Sliders, color: 'text-purple-600' },
    { id: 'appliance_scheduler', label: '5. Smart Dispatch', icon: Zap, color: 'text-emerald-600' },
    { id: 'sustainability_score', label: '6. Sustainability ESG', icon: ShieldCheck, color: 'text-teal-600' },
  ] as const;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/85 backdrop-blur-2xl shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Branding & Control Row */}
        <div className="flex items-center justify-between h-20 gap-6">
          {/* Logo & Platform Tagline */}
          <div className="flex items-center gap-3.5">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/25 shrink-0 animate-float">
              <Zap className="w-6 h-6 text-white fill-white" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Ener<span className="text-amber-500">Genie</span>
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center gap-1 shadow-2xs">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-600" /> Renewable Intelligence
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block mt-0.5">
                AI Smart Home Energy & Hybrid Renewable Infrastructure
              </p>
            </div>
          </div>

          {/* Location & Blueprint Quick Selectors + Executive Report CTA */}
          <div className="flex items-center gap-3">
            {/* Climate & Geo Selector */}
            <div className="relative flex items-center gap-2 bg-white/90 border border-slate-200 rounded-2xl px-4 py-2.5 shadow-xs hover:border-slate-300 transition">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
              <select
                value={state.selectedLocation.id}
                onChange={(e) => {
                  const loc = CLIMATE_LOCATIONS.find((l) => l.id === e.target.value);
                  if (loc) onSelectLocation(loc);
                }}
                className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
              >
                {CLIMATE_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id} className="bg-white text-slate-900 font-medium">
                    {loc.cityName}, {loc.country} ({loc.peakSunHours} PSH | {loc.avgWindSpeedMps} m/s)
                  </option>
                ))}
              </select>
            </div>

            {/* Blueprint Template Selector */}
            <div className="relative hidden md:flex items-center gap-2 bg-white/90 border border-slate-200 rounded-2xl px-4 py-2.5 shadow-xs hover:border-slate-300 transition">
              <Home className="w-4 h-4 text-teal-600 shrink-0" />
              <select
                value={state.selectedBlueprint.id}
                onChange={(e) => {
                  const bp = SAMPLE_BLUEPRINTS.find((b) => b.id === e.target.value);
                  if (bp) onSelectBlueprint(bp);
                }}
                className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
              >
                {SAMPLE_BLUEPRINTS.map((bp) => (
                  <option key={bp.id} value={bp.id} className="bg-white text-slate-900 font-medium">
                    {bp.name} ({bp.totalAreaSqFt.toLocaleString()} sq.ft)
                  </option>
                ))}
              </select>
            </div>

            {/* Executive Report Button */}
            <button
              onClick={onOpenReportModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md shadow-slate-900/15 hover:shadow-lg transition-all cursor-pointer active:scale-95 shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Executive</span> Report
            </button>
          </div>
        </div>

        {/* Live Telemetry Status Strip - Airy & Aesthetic */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 py-3.5 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-3 bg-gradient-to-r from-amber-50/70 to-white px-3.5 py-2.5 rounded-2xl border border-amber-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-amber-100/90 flex items-center justify-center text-amber-600 shrink-0 shadow-2xs">
              <Sun className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Solar Gen</div>
              <div className="font-extrabold text-slate-900">
                {currentHourPoint.solarGenKW.toFixed(1)} kW{' '}
                <span className="text-[10px] text-slate-400 font-normal">({state.solarConfig.estimatedDailyGenKWh} kWh/d)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gradient-to-r from-cyan-50/70 to-white px-3.5 py-2.5 rounded-2xl border border-cyan-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-cyan-100/90 flex items-center justify-center text-cyan-600 shrink-0 shadow-2xs">
              <Wind className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Wind Power</div>
              <div className="font-extrabold text-slate-900">
                {currentHourPoint.windGenKW > 0 ? `${currentHourPoint.windGenKW.toFixed(1)} kW` : 'Standby'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gradient-to-r from-emerald-50/70 to-white px-3.5 py-2.5 rounded-2xl border border-emerald-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-emerald-100/90 flex items-center justify-center text-emerald-600 shrink-0 shadow-2xs">
              <BatteryCharging className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Battery SoC</div>
              <div className="font-extrabold text-slate-900">
                {currentHourPoint.batterySocPct}%{' '}
                <span className="text-[10px] text-slate-400 font-normal">({state.batteryConfig.usableCapacityKWh} kWh)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gradient-to-r from-purple-50/70 to-white px-3.5 py-2.5 rounded-2xl border border-purple-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-purple-100/90 flex items-center justify-center text-purple-600 shrink-0 shadow-2xs">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Home Demand</div>
              <div className="font-extrabold text-slate-900">{currentHourPoint.homeDemandKW.toFixed(1)} kW</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gradient-to-r from-teal-50/70 to-white px-3.5 py-2.5 rounded-2xl border border-teal-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-teal-100/90 flex items-center justify-center text-teal-600 shrink-0 shadow-2xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Renewable Cov.</div>
              <div className="font-extrabold text-slate-900">{state.solarConfig.demandCoveragePct}% Coverage</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gradient-to-r from-emerald-50/70 to-white px-3.5 py-2.5 rounded-2xl border border-emerald-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-emerald-100/90 flex items-center justify-center text-emerald-600 shrink-0 shadow-2xs">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Eco Score</div>
              <div className="font-extrabold text-emerald-600">{state.sustainabilityMetric.score} / 100</div>
            </div>
          </div>
        </div>

        {/* Spacious Modern Pill Navigation Tabs */}
        <nav className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar border-t border-slate-100">
          {navTabs.map((tab) => {
            const isActive = state.activeViewTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onChangeTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-[1.02]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 bg-white/60 border border-slate-200/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : tab.color}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
