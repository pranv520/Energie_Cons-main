'use strict';
'use client';

import React, { useState } from 'react';
import {
  Home,
  Zap,
  Thermometer,
  Radio,
  Sliders,
  Sparkles,
  Shield,
  Layers,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { FloorPlanRoom, BlueprintData } from '../lib/types';

interface RoomEnergyBreakdownProps {
  blueprint: BlueprintData;
}

export const RoomEnergyBreakdown: React.FC<RoomEnergyBreakdownProps> = ({ blueprint }) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(blueprint.rooms[0]?.id || '');

  const totalDailyKWh = blueprint.rooms.reduce((sum, r) => sum + r.dailyConsumptionKWh, 0);
  const totalHvacKW = blueprint.rooms.reduce((sum, r) => sum + r.hvacLoadKW, 0);
  const avgRenewableCoverage = Math.round(
    blueprint.rooms.reduce((sum, r) => sum + r.renewableCoveragePct, 0) / Math.max(1, blueprint.rooms.length)
  );

  return (
    <div className="space-y-8">
      {/* Module Banner */}
      <div className="p-8 rounded-3xl premium-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/80 flex items-center gap-1.5 shadow-2xs">
              <Layers className="w-3.5 h-3.5 text-blue-600" /> Spatial Energy Profiling
            </span>
            <span className="text-xs text-slate-500 font-semibold">Room-Level Integration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Room-by-Room Energy, HVAC & Renewable Intelligence
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Connects blueprint architectural zones to thermodynamic HVAC loads, IoT sensor streams, and micro-grid renewable coverage percentages.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 bg-slate-50 p-4 rounded-3xl border border-slate-200 shrink-0 text-center shadow-xs">
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Total Daily Load</div>
            <div className="text-2xl font-black text-amber-600 mt-0.5">{totalDailyKWh.toFixed(1)} kWh</div>
          </div>
          <div className="border-x border-slate-200 px-5">
            <div className="text-[10px] text-slate-500 uppercase font-bold">HVAC Peak</div>
            <div className="text-2xl font-black text-cyan-600 mt-0.5">{totalHvacKW.toFixed(1)} kW</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Avg Renewable</div>
            <div className="text-2xl font-black text-emerald-600 mt-0.5">{avgRenewableCoverage}%</div>
          </div>
        </div>
      </div>

      {/* Room Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blueprint.rooms.map((room) => {
          const isSelected = room.id === selectedRoomId;
          return (
            <div
              key={room.id}
              onClick={() => setSelectedRoomId(room.id)}
              className={`p-7 rounded-3xl premium-card space-y-4 flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'border-blue-500 ring-3 ring-blue-500/20 shadow-md shadow-blue-500/10'
                  : 'hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{ backgroundColor: room.color }}
                      className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs"
                    />
                    <h3 className="text-base font-bold text-slate-900 truncate">{room.name}</h3>
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                    {room.areaSqFt} sq. ft.
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 my-4 text-center">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-[9px] text-slate-500 font-bold uppercase">Daily</div>
                    <div className="text-xs font-black text-amber-600 mt-0.5 font-mono">
                      {room.dailyConsumptionKWh} kWh
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-[9px] text-slate-500 font-bold uppercase">HVAC</div>
                    <div className="text-xs font-black text-cyan-600 mt-0.5 font-mono">
                      {room.hvacLoadKW} kW
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-[9px] text-slate-500 font-bold uppercase">Solar Cov.</div>
                    <div className="text-xs font-black text-emerald-600 mt-0.5 font-mono">
                      {room.renewableCoveragePct}%
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-1">
                  <div className="text-[10px] font-bold text-blue-700 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-blue-500" /> Recommended Automation
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {room.recommendedAutomation}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Radio className="w-3.5 h-3.5 text-cyan-600" />
                  {room.sensors.length} Active IoT Sensors
                </span>
                <span className="text-slate-500 text-xs capitalize font-medium">
                  {room.insulationQuality.replace('_', ' ')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
