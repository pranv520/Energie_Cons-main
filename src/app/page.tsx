'use strict';
'use client';

import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Header } from '../components/Header';
import { BlueprintAnalyzer } from '../components/BlueprintAnalyzer';
import { RenewablePlanner } from '../components/RenewablePlanner';
import { EnergyFlowDiagram } from '../components/EnergyFlowDiagram';
import { Simulation24h } from '../components/Simulation24h';
import { ApplianceScheduler } from '../components/ApplianceScheduler';
import { RoomEnergyBreakdown } from '../components/RoomEnergyBreakdown';
import { SustainabilityScore } from '../components/SustainabilityScore';
import { ExportReportModal } from '../components/ExportReportModal';
import {
  BlueprintData,
  ClimateLocation,
  EnerGenieGlobalState,
} from '../lib/types';
import {
  CLIMATE_LOCATIONS,
  SAMPLE_BLUEPRINTS,
  DEFAULT_APPLIANCE_SCHEDULES,
} from '../lib/sampleData';
import {
  calculateSolarPotential,
  calculateWindAssessment,
  calculateBatteryStorage,
  calculateHybridOptions,
  generate24HourSimulation,
  calculateSustainabilityScore,
} from '../lib/energyCalculations';
import {
  Sparkles,
  Sun,
  Wind,
  Battery,
  Zap,
  Home,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

export default function HomeDashboard() {
  const [selectedBlueprint, setSelectedBlueprint] = useState<BlueprintData>(SAMPLE_BLUEPRINTS[0]);
  const [selectedLocation, setSelectedLocation] = useState<ClimateLocation>(CLIMATE_LOCATIONS[0]);
  const [currentSimHour, setCurrentSimHour] = useState<number>(12); // Default to noon
  const [isSimPlaying, setIsSimPlaying] = useState<boolean>(false);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [activeViewTab, setActiveViewTab] = useState<EnerGenieGlobalState['activeViewTab']>('blueprint');
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  // Derived Reactive Computations
  const solarConfig = useMemo(
    () => calculateSolarPotential(selectedBlueprint, selectedLocation),
    [selectedBlueprint, selectedLocation]
  );

  const windAssessment = useMemo(
    () => calculateWindAssessment(selectedLocation, solarConfig.estimatedDailyGenKWh),
    [selectedLocation, solarConfig.estimatedDailyGenKWh]
  );

  const batteryConfig = useMemo(
    () => calculateBatteryStorage(selectedBlueprint, solarConfig.estimatedDailyGenKWh),
    [selectedBlueprint, solarConfig.estimatedDailyGenKWh]
  );

  const hybridOptions = useMemo(
    () => calculateHybridOptions(selectedBlueprint, selectedLocation, solarConfig, windAssessment, batteryConfig),
    [selectedBlueprint, selectedLocation, solarConfig, windAssessment, batteryConfig]
  );

  const hourlySimulation = useMemo(
    () => generate24HourSimulation(selectedBlueprint, selectedLocation, solarConfig, windAssessment, batteryConfig),
    [selectedBlueprint, selectedLocation, solarConfig, windAssessment, batteryConfig]
  );

  const recommendedOption = useMemo(
    () => hybridOptions.find((opt) => opt.isRecommended) || hybridOptions[2],
    [hybridOptions]
  );

  const sustainabilityMetric = useMemo(
    () =>
      calculateSustainabilityScore(
        selectedBlueprint,
        selectedLocation,
        solarConfig,
        batteryConfig,
        recommendedOption
      ),
    [selectedBlueprint, selectedLocation, solarConfig, batteryConfig, recommendedOption]
  );

  const globalState: EnerGenieGlobalState = {
    selectedBlueprint,
    selectedLocation,
    solarConfig,
    windAssessment,
    batteryConfig,
    hybridOptions,
    hourlySimulation,
    applianceSchedules: DEFAULT_APPLIANCE_SCHEDULES,
    sustainabilityMetric,
    currentSimHour,
    isSimPlaying,
    simSpeed,
    activeViewTab,
  };

  const handleTriggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#10b981', '#f59e0b', '#a855f7'],
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Top Header Navigation */}
      <Header
        state={globalState}
        onSelectLocation={setSelectedLocation}
        onSelectBlueprint={setSelectedBlueprint}
        onChangeTab={setActiveViewTab}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      {/* Main App Body - Spacious, Breathable, Aesthetic */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* VIEW 1: BLUEPRINT & OCR STUDIO */}
        {activeViewTab === 'blueprint' && (
          <div className="space-y-8 animate-fadeIn">
            <BlueprintAnalyzer
              blueprint={selectedBlueprint}
              onUpdateBlueprint={setSelectedBlueprint}
              onNavigateToRenewables={() => setActiveViewTab('renewable_intelligence')}
            />
            <RoomEnergyBreakdown blueprint={selectedBlueprint} />
          </div>
        )}

        {/* VIEW 2: RENEWABLE INTELLIGENCE */}
        {activeViewTab === 'renewable_intelligence' && (
          <div className="animate-fadeIn">
            <RenewablePlanner
              blueprint={selectedBlueprint}
              climate={selectedLocation}
              solarConfig={solarConfig}
              windAssessment={windAssessment}
              batteryConfig={batteryConfig}
              hybridOptions={hybridOptions}
              onNavigateToSimulation={() => setActiveViewTab('simulation_24h')}
              onNavigateToNode={() => setActiveViewTab('energy_flow_node')}
            />
          </div>
        )}

        {/* VIEW 3: WINDSOL HYBRID ENERGY NODE */}
        {activeViewTab === 'energy_flow_node' && (
          <div className="animate-fadeIn">
            <EnergyFlowDiagram
              currentSimHour={currentSimHour}
              hourlyPoints={hourlySimulation}
              batteryConfig={batteryConfig}
              climate={selectedLocation}
              onChangeHour={setCurrentSimHour}
            />
          </div>
        )}

        {/* VIEW 4: 24-HOUR ENERGY SIMULATION */}
        {activeViewTab === 'simulation_24h' && (
          <div className="animate-fadeIn">
            <Simulation24h
              hourlyPoints={hourlySimulation}
              currentHour={currentSimHour}
              batteryConfig={batteryConfig}
              climate={selectedLocation}
              onChangeHour={setCurrentSimHour}
            />
          </div>
        )}

        {/* VIEW 5: SMART APPLIANCE SCHEDULER */}
        {activeViewTab === 'appliance_scheduler' && (
          <div className="animate-fadeIn">
            <ApplianceScheduler
              schedules={DEFAULT_APPLIANCE_SCHEDULES}
              climate={selectedLocation}
              solarConfig={solarConfig}
            />
          </div>
        )}

        {/* VIEW 6: SUSTAINABILITY SCORE & CARBON IMPACT */}
        {activeViewTab === 'sustainability_score' && (
          <div className="space-y-8 animate-fadeIn">
            <SustainabilityScore
              metric={sustainabilityMetric}
              climate={selectedLocation}
              blueprint={selectedBlueprint}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/80 bg-white py-8 mt-16 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-black text-slate-800">Smart Home Builder + EnerGenie</span>
            <span className="text-slate-300">|</span>
            <span className="text-amber-600 font-bold">Renewable Intelligence Extension</span>
          </div>
          <div className="text-slate-500">
            AI Decision-Making Platform for Architectural Energy Optimization & Hybrid Renewables
          </div>
        </div>
      </footer>

      {/* Printable Executive Report Modal */}
      <ExportReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        state={globalState}
      />
    </div>
  );
}
