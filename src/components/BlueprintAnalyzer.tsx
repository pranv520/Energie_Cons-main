'use strict';
'use client';

import React, { useState } from 'react';
import {
  Upload,
  Layers,
  Scan,
  CheckCircle2,
  Thermometer,
  Zap,
  Activity,
  Maximize2,
  Sparkles,
  Sliders,
  Shield,
  Eye,
  Radio,
  Cpu,
  Flame,
  Armchair,
  Bed,
  ChefHat,
  Laptop,
  Car,
  Bath,
  TreePine,
} from 'lucide-react';
import { BlueprintData, FloorPlanRoom, SmartSensor } from '../lib/types';
import { analyzeBlueprintImage } from '../lib/ocrClient';

interface BlueprintAnalyzerProps {
  blueprint: BlueprintData;
  onUpdateBlueprint: (updated: BlueprintData) => void;
  onNavigateToRenewables: () => void;
}

export const BlueprintAnalyzer: React.FC<BlueprintAnalyzerProps> = ({
  blueprint,
  onUpdateBlueprint,
  onNavigateToRenewables,
}) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(blueprint.rooms[0]?.id || '');
  const [heatmapMode, setHeatmapMode] = useState<'blueprint' | 'thermal' | 'energy' | 'sensors'>('blueprint');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [lastOcrSnippets, setLastOcrSnippets] = useState<string[]>([]);
  const [scanConfidence, setScanConfidence] = useState<number>(96.4);

  const selectedRoom = blueprint.rooms.find((r) => r.id === selectedRoomId) || blueprint.rooms[0];

  const getRoomIcon = (type: FloorPlanRoom['type']) => {
    switch (type) {
      case 'living_room':
        return <Armchair className="w-4 h-4 text-blue-600" />;
      case 'master_bedroom':
      case 'bedroom':
        return <Bed className="w-4 h-4 text-purple-600" />;
      case 'kitchen':
      case 'dining_room':
        return <ChefHat className="w-4 h-4 text-amber-600" />;
      case 'home_office':
        return <Laptop className="w-4 h-4 text-emerald-600" />;
      case 'utility_garage':
        return <Car className="w-4 h-4 text-slate-600" />;
      case 'bathroom':
        return <Bath className="w-4 h-4 text-cyan-600" />;
      case 'balcony':
        return <TreePine className="w-4 h-4 text-teal-600" />;
      default:
        return <Layers className="w-4 h-4 text-blue-600" />;
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setIsScanning(true);
    setScanProgress(15);

    const interval = setInterval(() => {
      setScanProgress((prev) => (prev < 90 ? prev + 15 : prev));
    }, 150);

    try {
      const ocrResult = await analyzeBlueprintImage(file, file.name);
      clearInterval(interval);
      setScanProgress(100);

      setTimeout(() => {
        setIsScanning(false);
        setLastOcrSnippets(ocrResult.detectedTextSnippets);
        setScanConfidence(ocrResult.confidenceScorePct);

        const updatedBlueprint: BlueprintData = {
          ...blueprint,
          id: `custom_${Date.now()}`,
          name: file.name.replace(/\.[^/.]+$/, ''),
          description: `Custom blueprint analyzed via Deep Neural OCR with ${ocrResult.detectedRooms.length} detected structural zones.`,
          totalAreaSqFt: ocrResult.totalAreaDetectedSqFt,
          usableRooftopAreaSqFt: ocrResult.usableRooftopAreaDetectedSqFt,
          rooms: ocrResult.detectedRooms,
        };

        onUpdateBlueprint(updatedBlueprint);
        if (ocrResult.detectedRooms[0]) {
          setSelectedRoomId(ocrResult.detectedRooms[0].id);
        }
      }, 500);
    } catch (err) {
      clearInterval(interval);
      setIsScanning(false);
      console.error('Error during OCR blueprint processing:', err);
    }
  };

  const handleRoomInsulationChange = (insulation: FloorPlanRoom['insulationQuality']) => {
    if (!selectedRoom) return;
    const updatedRooms = blueprint.rooms.map((r) => {
      if (r.id === selectedRoom.id) {
        const factor = insulation === 'eco_insulated' ? 0.75 : insulation === 'high_performance' ? 0.85 : 1.0;
        return {
          ...r,
          insulationQuality: insulation,
          hvacLoadKW: Number((r.hvacLoadKW * factor).toFixed(2)),
          dailyConsumptionKWh: Number((r.dailyConsumptionKWh * (factor * 0.9 + 0.1)).toFixed(2)),
        };
      }
      return r;
    });

    onUpdateBlueprint({
      ...blueprint,
      rooms: updatedRooms,
    });
  };

  const getRoomHeatmapColor = (room: FloorPlanRoom) => {
    if (heatmapMode === 'thermal') {
      const btu = room.hvacLoadBTU;
      if (btu > 18000) return 'rgba(239, 68, 68, 0.18)';
      if (btu > 12000) return 'rgba(245, 158, 11, 0.18)';
      return 'rgba(59, 130, 246, 0.18)';
    }

    if (heatmapMode === 'energy') {
      const kwh = room.dailyConsumptionKWh;
      if (kwh > 8) return 'rgba(168, 85, 247, 0.18)';
      if (kwh > 5) return 'rgba(249, 115, 22, 0.18)';
      return 'rgba(16, 185, 129, 0.18)';
    }

    if (heatmapMode === 'sensors') {
      return 'rgba(6, 182, 212, 0.15)';
    }

    return '#ffffff';
  };

  return (
    <div className="space-y-8">
      {/* Top Banner Card */}
      <div className="p-8 rounded-3xl premium-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/80 shadow-2xs">
              Module 1: Blueprint OCR & Spatial AI
            </span>
            <span className="text-xs text-slate-500 font-medium">Computer Vision Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            {blueprint.name}
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs">
              {blueprint.totalAreaSqFt.toLocaleString()} sq. ft. Total
            </span>
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            {blueprint.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto shrink-0 relative z-10">
          <label className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-200 transition cursor-pointer shadow-xs">
            <Upload className="w-4 h-4 text-blue-600" />
            <span>Upload Blueprint</span>
            <input type="file" accept="image/*,.pdf,.svg" onChange={handleFileUpload} className="hidden" />
          </label>

          <button
            onClick={onNavigateToRenewables}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-white text-xs font-bold transition shadow-md shadow-amber-500/20 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Analyze Solar & Wind →</span>
          </button>
        </div>
      </div>

      {/* OCR Scanning Progress Modal / Banner if active */}
      {isScanning && (
        <div className="p-6 rounded-3xl bg-blue-50 border border-blue-200 shadow-md animate-pulse">
          <div className="flex items-center justify-between text-xs font-bold text-blue-900 mb-2.5">
            <span className="flex items-center gap-2">
              <Scan className="w-4 h-4 text-blue-600 animate-spin" /> Deep OCR Scanning & Room Boundary Segmentation...
            </span>
            <span>{scanProgress}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-blue-200 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Studio Grid: 2D Floor Plan Canvas + Room Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive 2D Blueprint Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl premium-card space-y-5">
            {/* View Mode Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-bold text-slate-900">Interactive 2D Floor Plan Studio</span>
              </div>

              {/* Heatmap Mode Toggles */}
              <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold shadow-2xs">
                <button
                  onClick={() => setHeatmapMode('blueprint')}
                  className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer ${
                    heatmapMode === 'blueprint'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Architectural
                </button>
                <button
                  onClick={() => setHeatmapMode('thermal')}
                  className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 ${
                    heatmapMode === 'thermal'
                      ? 'bg-white text-amber-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 text-amber-500" /> Thermal
                </button>
                <button
                  onClick={() => setHeatmapMode('energy')}
                  className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 ${
                    heatmapMode === 'energy'
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-emerald-500" /> Energy
                </button>
                <button
                  onClick={() => setHeatmapMode('sensors')}
                  className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 ${
                    heatmapMode === 'sensors'
                      ? 'bg-white text-cyan-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-cyan-500" /> Sensors
                </button>
              </div>
            </div>

            {/* 2D Canvas Viewport - Architectural Drawing Board */}
            <div className="relative w-full h-[480px] rounded-3xl bg-slate-50 border border-slate-200/80 shadow-inner overflow-hidden flex items-center justify-center p-5">
              {/* Subtle Drafting Dot Grid */}
              <div className="absolute inset-0 dot-pattern opacity-60 pointer-events-none" />

              {/* Blueprint Exterior Perimeter Boundary */}
              <div className="relative w-full h-full border-2 border-slate-300 rounded-2xl p-3 bg-white/80 backdrop-blur-md shadow-sm">
                {/* Rooms Overlay */}
                {blueprint.rooms.map((room) => {
                  const isSelected = room.id === selectedRoom?.id;
                  const roomBg = getRoomHeatmapColor(room);

                  return (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      style={{
                        left: `${room.bounds.x}%`,
                        top: `${room.bounds.y}%`,
                        width: `${room.bounds.width}%`,
                        height: `${room.bounds.height}%`,
                        backgroundColor: roomBg,
                        borderColor: isSelected ? '#0284c7' : '#cbd5e1',
                      }}
                      className={`absolute rounded-2xl border-2 transition-all duration-200 cursor-pointer p-3 flex flex-col justify-between group overflow-hidden ${
                        isSelected
                          ? 'ring-4 ring-sky-500/30 z-20 shadow-md shadow-sky-500/10'
                          : 'hover:border-slate-400 hover:z-10 shadow-2xs'
                      }`}
                    >
                      {/* Room Header & Badges */}
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          {getRoomIcon(room.type)}
                          <span className="text-xs font-extrabold text-slate-900 truncate">
                            {room.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
                          {room.areaSqFt} sq ft
                        </span>
                      </div>

                      {/* Middle Sensor Markers */}
                      <div className="flex items-center gap-1.5 my-auto flex-wrap">
                        {room.sensors.map((sensor) => (
                          <div
                            key={sensor.id}
                            title={`${sensor.name}: ${sensor.reading}`}
                            className="flex items-center justify-center w-6 h-6 rounded-full bg-white border border-cyan-500 text-cyan-600 shadow-2xs"
                          >
                            <Radio className="w-3 h-3 animate-pulse" />
                          </div>
                        ))}
                      </div>

                      {/* Bottom Live Metrics */}
                      <div className="flex items-center justify-between text-[11px] text-slate-800 font-mono pt-1.5 border-t border-slate-100 bg-slate-50/80 px-2 py-1 rounded-xl">
                        <span className="flex items-center gap-1 text-amber-700 font-bold">
                          <Zap className="w-3 h-3 text-amber-500" /> {room.dailyConsumptionKWh} kWh/d
                        </span>
                        <span className="flex items-center gap-1 text-cyan-700 font-bold">
                          <Thermometer className="w-3 h-3 text-cyan-500" /> {room.hvacLoadKW} kW
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Canvas Overlay Info Legend */}
              <div className="absolute bottom-7 left-7 px-4 py-2 rounded-2xl bg-white/95 border border-slate-200 text-xs text-slate-700 flex items-center gap-3 backdrop-blur-md shadow-md">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> Click any zone to inspect & tune
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-emerald-600 font-bold">
                  OCR Accuracy: {scanConfidence}%
                </span>
              </div>
            </div>

            {/* OCR Detection Snippets Tag Strip */}
            <div className="pt-2 flex items-center gap-2 overflow-x-auto text-xs text-slate-500 no-scrollbar">
              <span className="font-bold text-slate-800 shrink-0 flex items-center gap-1">
                <Scan className="w-3.5 h-3.5 text-blue-600" /> Detected Zones:
              </span>
              {blueprint.rooms.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRoomId(r.id)}
                  className={`px-3 py-1 rounded-xl border text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                    r.id === selectedRoom?.id
                      ? 'bg-blue-50 text-blue-700 border-blue-300 font-bold shadow-2xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                  }`}
                >
                  {r.name} ({r.areaSqFt} sq ft)
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Room-Level Inspector & IoT Automation */}
        <div className="lg:col-span-5 space-y-4">
          {selectedRoom ? (
            <div className="p-7 rounded-3xl premium-card space-y-6">
              {/* Room Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600">
                    Zone Inspector & Energy Profiling
                  </span>
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 mt-0.5">
                    {selectedRoom.name}
                  </h3>
                </div>
                <span
                  style={{ backgroundColor: `${selectedRoom.color}15`, borderColor: selectedRoom.color, color: selectedRoom.color }}
                  className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs"
                >
                  {selectedRoom.type.replace('_', ' ')}
                </span>
              </div>

              {/* Key Zone Metrics 4-Pack */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Floor Area</div>
                  <div className="text-xl font-black text-slate-900 mt-1">
                    {selectedRoom.areaSqFt}{' '}
                    <span className="text-xs font-normal text-slate-500">sq. ft.</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {selectedRoom.occupancyCount} Occupants | {selectedRoom.windowCount} Windows
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
                  <div className="text-[10px] text-amber-700 font-bold uppercase">Daily Energy</div>
                  <div className="text-xl font-black text-amber-600 mt-1">
                    {selectedRoom.dailyConsumptionKWh}{' '}
                    <span className="text-xs font-normal text-slate-500">kWh/day</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Peak: {selectedRoom.peakDemandKW} kW
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-200">
                  <div className="text-[10px] text-cyan-700 font-bold uppercase">HVAC Sizing</div>
                  <div className="text-xl font-black text-cyan-600 mt-1">
                    {selectedRoom.hvacLoadKW}{' '}
                    <span className="text-xs font-normal text-slate-500">kW</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Load: {selectedRoom.hvacLoadBTU.toLocaleString()} BTU
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <div className="text-[10px] text-emerald-700 font-bold uppercase">Solar Coverage</div>
                  <div className="text-xl font-black text-emerald-600 mt-1">
                    {selectedRoom.renewableCoveragePct}%
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">
                    High Renewable Sync
                  </div>
                </div>
              </div>

              {/* Thermal Insulation Tuning */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-blue-600" /> Building Envelope & Insulation
                  </span>
                  <span className="text-[11px] text-slate-500 capitalize font-medium">
                    {selectedRoom.insulationQuality.replace('_', ' ')}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['standard', 'high_performance', 'eco_insulated'] as const).map((grade) => (
                    <button
                      key={grade}
                      onClick={() => handleRoomInsulationChange(grade)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer capitalize ${
                        selectedRoom.insulationQuality === grade
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {grade.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Smart Sensor Suite & Recommendations */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <Radio className="w-4 h-4 text-cyan-600" /> Recommended IoT Sensors (
                    {selectedRoom.sensors.length})
                  </span>
                  <span className="text-xs text-emerald-600 font-bold">Auto-Commissioned</span>
                </div>

                {selectedRoom.sensors.length > 0 ? (
                  <div className="space-y-2.5">
                    {selectedRoom.sensors.map((sensor) => (
                      <div
                        key={sensor.id}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start justify-between gap-3 text-xs shadow-2xs"
                      >
                        <div>
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <Cpu className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                            {sensor.name}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{sensor.automationRule}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold border border-emerald-200 shrink-0">
                          {sensor.reading}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-500 text-center">
                    Default ambient multi-sensor array recommended for this space.
                  </div>
                )}
              </div>

              {/* Recommended Automation Directive */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-2xs">
                <div className="text-xs uppercase font-bold text-amber-800 flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" /> EnerGenie Smart Automation Directive
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {selectedRoom.recommendedAutomation}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
