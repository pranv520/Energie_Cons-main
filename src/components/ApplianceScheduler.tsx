'use strict';
'use client';

import React, { useState } from 'react';
import {
  Zap,
  Clock,
  CheckCircle,
  Sparkles,
  Flame,
  Shirt,
  UtensilsCrossed,
  AirVent,
  Sliders,
  DollarSign,
  Leaf,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { SmartApplianceSchedule, ClimateLocation, RooftopSolarConfig } from '../lib/types';
import { DEFAULT_APPLIANCE_SCHEDULES } from '../lib/sampleData';

interface ApplianceSchedulerProps {
  schedules: SmartApplianceSchedule[];
  climate: ClimateLocation;
  solarConfig: RooftopSolarConfig;
}

export const ApplianceScheduler: React.FC<ApplianceSchedulerProps> = ({
  schedules = DEFAULT_APPLIANCE_SCHEDULES,
  climate,
  solarConfig,
}) => {
  const [scheduledItems, setScheduledItems] = useState<SmartApplianceSchedule[]>(schedules);
  const [activeTab, setActiveTab] = useState<'all' | 'high_draw' | 'thermal'>('all');

  const getIcon = (category: SmartApplianceSchedule['category']) => {
    switch (category) {
      case 'EV Charging':
        return <Zap className="w-5 h-5 text-amber-500" />;
      case 'Water Heating':
        return <Flame className="w-5 h-5 text-red-500" />;
      case 'Heat Pump / HVAC':
        return <AirVent className="w-5 h-5 text-cyan-600" />;
      case 'Kitchen Dishwasher':
        return <UtensilsCrossed className="w-5 h-5 text-yellow-600" />;
      case 'Laundry':
        return <Shirt className="w-5 h-5 text-purple-600" />;
      default:
        return <Zap className="w-5 h-5 text-emerald-600" />;
    }
  };

  const totalCostAvoided = scheduledItems.reduce((sum, item) => sum + item.gridCostAvoidedUSD, 0);
  const totalCarbonAvoided = scheduledItems.reduce((sum, item) => sum + item.carbonAvoidedKg, 0);

  return (
    <div className="space-y-8">
      {/* Top Header Card */}
      <div className="p-8 rounded-3xl premium-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center gap-1.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> AI Demand Response
            </span>
            <span className="text-xs text-slate-500 font-semibold">Load Shifting Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Smart Appliance Dispatch & Renewable Self-Consumption
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            EnerGenie synchronizes high-draw residential loads with predicted peak solar generation windows to absorb 100% clean solar energy.
          </p>
        </div>

        <div className="flex items-center gap-5 bg-emerald-50/60 p-4 rounded-3xl border border-emerald-200 shrink-0 shadow-2xs">
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Daily Load Shift Benefit</div>
            <div className="text-2xl font-black text-emerald-600 mt-0.5">
              ${totalCostAvoided.toFixed(2)}{' '}
              <span className="text-xs font-normal text-slate-500">saved/day</span>
            </div>
          </div>
          <div className="h-9 w-px bg-emerald-200" />
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">CO₂ Prevented</div>
            <div className="text-2xl font-black text-teal-600 mt-0.5">
              {totalCarbonAvoided.toFixed(1)}{' '}
              <span className="text-xs font-normal text-slate-500">kg/day</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time AI Advisory Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 rounded-3xl bg-amber-50/70 border border-amber-200 flex items-start gap-4 shadow-2xs">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 shadow-2xs">
            <Sun className="w-5 h-5" />
          </div>
          <div className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-amber-800 font-bold block mb-1 text-sm">Solar Window Advisory:</strong>
            High solar generation is expected between 11 AM and 3 PM ({solarConfig.systemCapacityKW} kW peak). Run EV charging and water heating during this period to maximize direct renewable self-consumption.
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-4 shadow-2xs">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 shadow-2xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-emerald-800 font-bold block mb-1 text-sm">Nocturnal Grid Offset:</strong>
            Battery level is projected to reach 100% SoC by 2:30 PM. Evening grid consumption will be reduced by 78% tonight without drawing from the utility.
          </div>
        </div>
      </div>

      {/* Appliance Schedules Grid */}
      <div className="space-y-5">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-600" />
          AI-Optimized Appliance Dispatch Matrix
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scheduledItems.map((item) => (
            <div
              key={item.id}
              className="p-7 rounded-3xl premium-card space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-2xs">
                      {getIcon(item.category)}
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900">{item.name}</h4>
                      <span className="text-xs text-slate-500">{item.category}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl text-xs font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs">
                    {item.powerRatingKW} kW
                  </span>
                </div>

                <div className="my-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1 shadow-2xs">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Recommended Dispatch Window</div>
                  <div className="text-sm font-extrabold text-emerald-700 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    {item.recommendedTimeWindow}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{item.reasoning}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-emerald-600 font-black">
                  <DollarSign className="w-4 h-4" /> ${item.gridCostAvoidedUSD.toFixed(2)} saved
                </div>
                <div className="flex items-center gap-1 text-teal-600 font-mono text-xs font-bold">
                  <Leaf className="w-3.5 h-3.5 text-teal-500" /> -{item.carbonAvoidedKg} kg CO₂
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
