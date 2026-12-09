'use strict';
'use client';

import React, { useState } from 'react';
import {
  Sun,
  Wind,
  Battery,
  Zap,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Sliders,
  Scale,
  Award,
  Leaf,
  Clock,
} from 'lucide-react';
import {
  BlueprintData,
  ClimateLocation,
  RooftopSolarConfig,
  WindAssessment,
  BatteryConfig,
  HybridSystemOption,
} from '../lib/types';
import { RooftopVisualizer } from './RooftopVisualizer';

interface RenewablePlannerProps {
  blueprint: BlueprintData;
  climate: ClimateLocation;
  solarConfig: RooftopSolarConfig;
  windAssessment: WindAssessment;
  batteryConfig: BatteryConfig;
  hybridOptions: HybridSystemOption[];
  onNavigateToSimulation: () => void;
  onNavigateToNode: () => void;
}

export const RenewablePlanner: React.FC<RenewablePlannerProps> = ({
  blueprint,
  climate,
  solarConfig,
  windAssessment,
  batteryConfig,
  hybridOptions,
  onNavigateToSimulation,
  onNavigateToNode,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'hybrid_comparison' | 'solar_dashboard' | 'wind_module' | 'battery_planner' | 'rooftop_analysis'>('hybrid_comparison');

  const recommendedOption = hybridOptions.find((opt) => opt.isRecommended) || hybridOptions[2];

  return (
    <div className="space-y-8">
      {/* Top Header Card */}
      <div className="p-8 rounded-3xl premium-card relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/80 flex items-center gap-1.5 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> EnerGenie Renewable Intelligence
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                Multi-Source Hybrid Infrastructure
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Hybrid Renewable Sizing & Decision Matrix
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              AI evaluates your blueprint's usable rooftop ({solarConfig.usableRoofAreaSqFt.toLocaleString()} sq.ft), local solar irradiance ({climate.peakSunHours} PSH), and wind velocity ({climate.avgWindSpeedMps} m/s) to architect the optimal setup.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onNavigateToNode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-cyan-800 text-xs font-bold border border-slate-200 transition cursor-pointer shadow-xs"
            >
              <Zap className="w-4 h-4 text-cyan-600" />
              <span>Explore Hybrid Node →</span>
            </button>
            <button
              onClick={onNavigateToSimulation}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow-md shadow-purple-600/20 cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              <span>Simulate 24-Hour Dispatch →</span>
            </button>
          </div>
        </div>

        {/* Sub-tab Navigation - Spacious & Clean */}
        <div className="flex items-center gap-2 mt-6 pt-5 border-t border-slate-100 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveSubTab('hybrid_comparison')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeSubTab === 'hybrid_comparison'
                ? 'bg-amber-500 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>4-Way Hybrid Comparison</span>
          </button>

          <button
            onClick={() => setActiveSubTab('solar_dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeSubTab === 'solar_dashboard'
                ? 'bg-amber-500 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Solar Potential Dashboard</span>
          </button>

          <button
            onClick={() => setActiveSubTab('wind_module')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeSubTab === 'wind_module'
                ? 'bg-amber-500 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Wind Energy Assessment</span>
          </button>

          <button
            onClick={() => setActiveSubTab('battery_planner')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeSubTab === 'battery_planner'
                ? 'bg-amber-500 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Battery className="w-3.5 h-3.5" />
            <span>Battery Storage Planning</span>
          </button>

          <button
            onClick={() => setActiveSubTab('rooftop_analysis')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeSubTab === 'rooftop_analysis'
                ? 'bg-amber-500 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Rooftop Panel Layout</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: 4-WAY HYBRID COMPARISON TABLE & AI SPOTLIGHT */}
      {activeSubTab === 'hybrid_comparison' && (
        <div className="space-y-8">
          {/* AI Recommended Choice Spotlight Box */}
          <div className="p-8 rounded-3xl premium-card-highlight relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-emerald-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                    AI Recommendation Spotlight
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2 mt-0.5">
                    {recommendedOption.title}
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-200 text-emerald-800 text-xs font-bold shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Optimal ROI & Grid Resilience
              </div>
            </div>

            {/* Recommendation Reasons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-6">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
                <div className="text-xs font-bold text-emerald-800">1. High Self-Consumption</div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  High daytime solar yield ({solarConfig.estimatedDailyGenKWh} kWh/d) paired with {batteryConfig.recommendedCapacityKWh} kWh battery eliminates high evening peak tariffs.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
                <div className="text-xs font-bold text-emerald-800">2. Outage Security</div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Provides {recommendedOption.batteryBackupHours} hours of whole-home backup during blackout emergencies with automatic seamless transfer.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
                <div className="text-xs font-bold text-emerald-800">3. Accelerated Payback</div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Delivers ${recommendedOption.annualSavingsUSD.toLocaleString()}/yr savings with a rapid {recommendedOption.paybackPeriodYears}-year amortized payback after 30% Federal ITC.
                </p>
              </div>
            </div>

            {/* Quick Metrics Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-emerald-100 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Net Cost (After 30% ITC):</span>
                <span className="font-mono font-bold text-slate-900 text-sm">${recommendedOption.netCostUSD.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Grid Dependency:</span>
                <span className="font-mono font-bold text-emerald-600 text-sm">{recommendedOption.gridDependencyPct}% (Low)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Annual CO₂ Offset:</span>
                <span className="font-mono font-bold text-teal-600 text-sm">{recommendedOption.annualCarbonReductionTonnes} Tonnes</span>
              </div>
            </div>
          </div>

          {/* Full Comparison Matrix Table */}
          <div className="p-7 rounded-3xl premium-card space-y-4 overflow-x-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-bold text-slate-900">
                  Intelligent Hybrid Configuration Comparison Matrix
                </h3>
              </div>
              <span className="text-xs text-slate-500 font-medium">All financial calculations factor 30% Clean Energy ITC</span>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-4">Configuration Option</th>
                  <th className="py-4 px-4">Gross Capex</th>
                  <th className="py-4 px-4">Net Cost (30% ITC)</th>
                  <th className="py-4 px-4">Annual Gen</th>
                  <th className="py-4 px-4">Grid Dependency</th>
                  <th className="py-4 px-4">Battery Backup</th>
                  <th className="py-4 px-4">Annual Savings</th>
                  <th className="py-4 px-4">Payback Period</th>
                  <th className="py-4 px-4">CO₂ Offset</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {hybridOptions.map((opt) => {
                  const isRec = opt.isRecommended;
                  return (
                    <tr
                      key={opt.id}
                      className={`transition-colors ${
                        isRec
                          ? 'bg-emerald-50/70 text-slate-900 font-bold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          {isRec && (
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                          )}
                          <div>
                            <div className={`font-bold ${isRec ? 'text-emerald-700 text-sm' : 'text-slate-900'}`}>
                              {opt.title}
                            </div>
                            <div className="text-[10px] text-slate-500 font-normal">{opt.tagline}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono font-semibold">${opt.installationCostUSD.toLocaleString()}</td>
                      <td className="py-4 px-4 font-mono text-emerald-600 font-bold">
                        ${opt.netCostUSD.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 font-mono text-amber-600 font-semibold">
                        {opt.annualGenerationKWh.toLocaleString()} kWh
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            opt.gridDependencyPct <= 10
                              ? 'bg-emerald-100 text-emerald-800'
                              : opt.gridDependencyPct <= 40
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {opt.gridDependencyPct}%
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono text-cyan-700 font-semibold">
                        {opt.batteryBackupHours > 0 ? `${opt.batteryBackupHours} Hours` : 'None'}
                      </td>
                      <td className="py-4 px-4 font-mono text-emerald-600 font-bold">
                        ${opt.annualSavingsUSD.toLocaleString()}/yr
                      </td>
                      <td className="py-4 px-4 font-mono text-purple-700 font-semibold">
                        {opt.paybackPeriodYears > 0 ? `${opt.paybackPeriodYears} Yrs` : 'N/A'}
                      </td>
                      <td className="py-4 px-4 font-mono text-teal-700 font-semibold">
                        {opt.annualCarbonReductionTonnes} t/yr
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: SOLAR POTENTIAL DASHBOARD */}
      {activeSubTab === 'solar_dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">Recommended Capacity</div>
              <div className="text-3xl font-black text-amber-600 mt-2">
                {solarConfig.systemCapacityKW}{' '}
                <span className="text-sm font-normal text-slate-500">kWp</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {solarConfig.panelCount} Monocrystalline Modules ({solarConfig.panelWattage}W)
              </p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Daily Solar Generation</div>
              <div className="text-3xl font-black text-emerald-600 mt-2">
                {solarConfig.estimatedDailyGenKWh}{' '}
                <span className="text-sm font-normal text-slate-500">kWh/day</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {solarConfig.estimatedMonthlyGenKWh.toLocaleString()} kWh/month
              </p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-cyan-700 uppercase tracking-wider">Home Demand Covered</div>
              <div className="text-3xl font-black text-cyan-600 mt-2">
                {solarConfig.demandCoveragePct}%
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Major daytime HVAC & appliance offset
              </p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-teal-700 uppercase tracking-wider">Annual Bill Savings</div>
              <div className="text-3xl font-black text-teal-600 mt-2">
                ${solarConfig.annualBillSavingsUSD.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Avoids {solarConfig.carbonOffsetTonnesPerYear} Tonnes CO₂/yr
              </p>
            </div>
          </div>

          {/* Detailed Profile Card */}
          <div className="p-8 rounded-3xl premium-card space-y-4">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <Sun className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-slate-900">Solar Irradiance & Yield Breakdown</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900 text-sm">Local Solar Regime</div>
                <div className="text-slate-600">
                  Location: <strong className="text-slate-900">{climate.cityName}, {climate.country}</strong>
                </div>
                <div className="text-slate-600">
                  Peak Sun Hours: <strong className="text-amber-600">{climate.peakSunHours} Hours/day</strong>
                </div>
                <div className="text-slate-600">
                  Azimuth / Tilt: <strong className="text-cyan-600">{solarConfig.azimuthDeg}° / {solarConfig.tiltAngleDeg}°</strong>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900 text-sm">Financial Modeling</div>
                <div className="text-slate-600">
                  Grid Retail Tariff: <strong className="text-slate-900">${climate.electricityTariffPerKWh}/kWh</strong>
                </div>
                <div className="text-slate-600">
                  Feed-in Tariff (Export): <strong className="text-emerald-600">${climate.feedInTariffPerKWh}/kWh</strong>
                </div>
                <div className="text-slate-600">
                  Self-Consumption Rate: <strong className="text-purple-600">72% Direct / Battery</strong>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900 text-sm">Environmental Offset</div>
                <div className="text-slate-600">
                  Grid Carbon Intensity: <strong className="text-slate-900">{climate.gridCarbonIntensityKgPerKWh} kg CO₂/kWh</strong>
                </div>
                <div className="text-slate-600">
                  Carbon Abated: <strong className="text-teal-600">{solarConfig.carbonOffsetTonnesPerYear} Tonnes/yr</strong>
                </div>
                <div className="text-slate-600">
                  Trees Planted Equivalent: <strong className="text-emerald-600">{Math.round(solarConfig.carbonOffsetTonnesPerYear * 45)} Trees</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: WIND ENERGY ASSESSMENT MODULE */}
      {activeSubTab === 'wind_module' && (
        <div className="space-y-6">
          <div className="p-8 rounded-3xl premium-card space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-cyan-50 text-cyan-700 border border-cyan-200 flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5" /> Residential Micro-Wind Assessment
              </span>
              <span className="text-xs text-slate-500 font-semibold">Technical Credibility Module</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {windAssessment.feasibilityHeadline}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
              {windAssessment.detailedRationale}
            </p>

            {/* Guardrail Notice */}
            {windAssessment.suitabilityStatus === 'not_recommended' ? (
              <div className="mt-4 p-5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3.5">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-red-800 font-bold block mb-1">
                    AI Technical Guardrail Active:
                  </strong>
                  Wind energy is not recommended for this location. Rooftop solar PV provides a significantly higher return on investment, lower mechanical maintenance, and zero noise restrictions for urban residential properties.
                </div>
              </div>
            ) : (
              <div className="mt-4 p-5 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-cyan-800 font-bold block mb-1">
                    Solar + Wind Complementarity Active:
                  </strong>
                  {windAssessment.solarWindComplementarity}
                </div>
              </div>
            )}
          </div>

          {/* Wind Specs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-slate-500 uppercase">Annual Mean Wind Speed</div>
              <div className="text-3xl font-black text-cyan-600 mt-2">
                {windAssessment.avgWindSpeedMps}{' '}
                <span className="text-sm font-normal text-slate-500">m/s</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">At 10m elevation</p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-slate-500 uppercase">Recommended Micro-Turbine</div>
              <div className="text-3xl font-black text-slate-900 mt-2">
                {windAssessment.recommendedTurbineKW > 0
                  ? `${windAssessment.recommendedTurbineKW} kW`
                  : '0.0 kW (None)'}
              </div>
              <p className="text-xs text-slate-500 mt-1">Low-noise micro-turbine</p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-slate-500 uppercase">Estimated Wind Yield</div>
              <div className="text-3xl font-black text-emerald-600 mt-2">
                {windAssessment.estimatedAnnualGenKWh.toLocaleString()}{' '}
                <span className="text-sm font-normal text-slate-500">kWh/yr</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                ${windAssessment.annualBillSavingsUSD.toLocaleString()}/yr savings
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: BATTERY STORAGE PLANNING */}
      {activeSubTab === 'battery_planner' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider">Recommended Battery</div>
              <div className="text-3xl font-black text-purple-600 mt-2">
                {batteryConfig.recommendedCapacityKWh}{' '}
                <span className="text-sm font-normal text-slate-500">kWh</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {batteryConfig.batteryType} ({batteryConfig.usableCapacityKWh} kWh Usable @ 90% DoD)
              </p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Critical Backup Time</div>
              <div className="text-3xl font-black text-emerald-600 mt-2">
                {batteryConfig.criticalLoadBackupHours}{' '}
                <span className="text-sm font-normal text-slate-500">Hours</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Refrigeration, Wi-Fi & essential circuits
              </p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-cyan-700 uppercase tracking-wider">Whole-Home Backup</div>
              <div className="text-3xl font-black text-cyan-600 mt-2">
                {batteryConfig.backupDurationHours}{' '}
                <span className="text-sm font-normal text-slate-500">Hours</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Unconstrained HVAC and major kitchen appliances
              </p>
            </div>

            <div className="p-6 rounded-3xl premium-card">
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">Roundtrip Efficiency</div>
              <div className="text-3xl font-black text-amber-600 mt-2">
                {batteryConfig.roundTripEfficiencyPct}%
              </div>
              <p className="text-xs text-slate-500 mt-2">
                15-Year Life expectancy (&gt;6k cycles)
              </p>
            </div>
          </div>

          {/* Battery Dispatch Windows */}
          <div className="p-8 rounded-3xl premium-card space-y-4">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <Battery className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-bold text-slate-900">AI Time-of-Use Battery Dispatch Strategy</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
                <div className="font-bold text-amber-800 text-sm flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-500" /> Optimal Solar Charge Window
                </div>
                <div className="text-base font-black text-slate-900">{batteryConfig.optimalChargeWindow}</div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Surplus PV energy above home baseline is automatically directed into LiFePO4 cells before any grid export occurs.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-2">
                <div className="font-bold text-purple-800 text-sm flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-purple-500" /> Optimal Peak Discharge Window
                </div>
                <div className="text-base font-black text-slate-900">{batteryConfig.optimalDischargeWindow}</div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Discharges stored green energy during utility on-peak rates (5:30 PM - 10:30 PM), reducing expensive evening grid import by up to 88%.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 5: ROOFTOP PANEL LAYOUT */}
      {activeSubTab === 'rooftop_analysis' && (
        <RooftopVisualizer
          blueprint={blueprint}
          climate={climate}
          solarConfig={solarConfig}
        />
      )}
    </div>
  );
};
