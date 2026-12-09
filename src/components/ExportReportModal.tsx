'use strict';
'use client';

import React from 'react';
import {
  X,
  Printer,
  Download,
  CheckCircle2,
  Zap,
  Sun,
  Wind,
  Battery,
  ShieldCheck,
  Award,
  Sparkles,
} from 'lucide-react';
import { EnerGenieGlobalState } from '../lib/types';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: EnerGenieGlobalState;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  state,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const recOption = state.hybridOptions.find((o) => o.isRecommended) || state.hybridOptions[2];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl overflow-y-auto flex flex-col p-6 sm:p-8 space-y-6 text-slate-800 dark:text-slate-200">
        {/* Modal Top Actions */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-emerald-500 to-teal-500 flex items-center justify-center text-white font-black shadow-md">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">EnerGenie Executive Feasibility Report</h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Generated {new Date().toLocaleDateString()} | ISO 50001 Energy Audit Aligned
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer shadow-md"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Content */}
        <div className="space-y-6 text-xs" id="printable-report">
          {/* Executive Overview Header */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">Property Evaluation</span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">{state.selectedBlueprint.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-1">
                  Location: {state.selectedLocation.cityName}, {state.selectedLocation.country} (Latitude: {state.selectedLocation.latitude}°, {state.selectedLocation.climateZone} Climate)
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">Sustainability Rating</span>
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                  {state.sustainabilityMetric.score} / 100
                </div>
              </div>
            </div>
          </div>

          {/* Sizing & Recommendation 3-Column Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-amber-200 dark:border-amber-500/30 space-y-2.5 shadow-xs">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase">
                <Sun className="w-4 h-4 text-amber-500" /> Solar PV Architecture
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{state.solarConfig.systemCapacityKW} kWp</div>
              <div className="text-slate-600 dark:text-slate-400 space-y-1 text-xs">
                <div>• Panel Count: {state.solarConfig.panelCount} Monocrystalline</div>
                <div>• Usable Roof Area: {state.solarConfig.usableRoofAreaSqFt.toLocaleString()} sq. ft.</div>
                <div>• Daily Solar Gen: {state.solarConfig.estimatedDailyGenKWh} kWh/day</div>
                <div>• Annual Solar Gen: {state.solarConfig.estimatedAnnualGenKWh.toLocaleString()} kWh/yr</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-purple-200 dark:border-purple-500/30 space-y-2.5 shadow-xs">
              <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 font-bold text-xs uppercase">
                <Battery className="w-4 h-4 text-purple-500" /> Energy Storage System
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{state.batteryConfig.recommendedCapacityKWh} kWh</div>
              <div className="text-slate-600 dark:text-slate-400 space-y-1 text-xs">
                <div>• Chemistry: {state.batteryConfig.batteryType}</div>
                <div>• Usable Capacity: {state.batteryConfig.usableCapacityKWh} kWh (90% DoD)</div>
                <div>• Critical Backup: {state.batteryConfig.criticalLoadBackupHours} Hours</div>
                <div>• Roundtrip Efficiency: {state.batteryConfig.roundTripEfficiencyPct}%</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-cyan-200 dark:border-cyan-500/30 space-y-2.5 shadow-xs">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400 font-bold text-xs uppercase">
                <Wind className="w-4 h-4 text-cyan-600" /> Wind Assessment
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{state.windAssessment.avgWindSpeedMps} m/s</div>
              <div className="text-slate-600 dark:text-slate-400 space-y-1 text-xs">
                <div>• Status: {state.windAssessment.suitabilityStatus.replace('_', ' ').toUpperCase()}</div>
                <div>• Recommended Turbine: {state.windAssessment.recommendedTurbineKW > 0 ? `${state.windAssessment.recommendedTurbineKW} kW` : 'None (Rooftop PV Prioritized)'}</div>
                <div>• Annual Wind Gen: {state.windAssessment.estimatedAnnualGenKWh.toLocaleString()} kWh/yr</div>
              </div>
            </div>
          </div>

          {/* Financial ROI & Capex Table */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Economic & ROI Summary ({recOption.title})
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Gross Investment</div>
                <div className="text-base font-black text-slate-900 dark:text-white mt-1 font-mono">
                  ${recOption.installationCostUSD.toLocaleString()}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 uppercase font-bold">Net Cost (30% ITC)</div>
                <div className="text-base font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
                  ${recOption.netCostUSD.toLocaleString()}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Annual Bill Savings</div>
                <div className="text-base font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
                  ${recOption.annualSavingsUSD.toLocaleString()}/yr
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="text-[10px] text-purple-700 dark:text-purple-400 uppercase font-bold">Amortized Payback</div>
                <div className="text-base font-black text-purple-600 dark:text-purple-300 mt-1 font-mono">
                  {recOption.paybackPeriodYears} Years
                </div>
              </div>
            </div>
          </div>

          {/* Environmental Carbon Offsets */}
          <div className="p-5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-500/30 text-slate-700 dark:text-slate-300 text-xs flex items-center justify-between gap-4">
            <div>
              <strong className="text-teal-800 dark:text-teal-300 block font-bold text-sm">Annual Carbon Abatement:</strong>
              This installation avoids <span className="font-bold text-slate-900 dark:text-white">{recOption.annualCarbonReductionTonnes} metric tonnes</span> of CO₂ emissions annually (equivalent to planting {Math.round(recOption.annualCarbonReductionTonnes * 45)} mature trees).
            </div>
            <div className="text-3xl font-black text-teal-600 dark:text-teal-400 font-mono shrink-0">
              {recOption.annualCarbonReductionTonnes} t/yr
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md cursor-pointer"
          >
            Download / Print Summary
          </button>
        </div>
      </div>
    </div>
  );
};
