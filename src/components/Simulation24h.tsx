'use strict';
'use client';

import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Clock,
  Sun,
  Wind,
  Battery,
  Zap,
  Activity,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { HourlySimulationPoint, BatteryConfig, ClimateLocation } from '../lib/types';

interface Simulation24hProps {
  hourlyPoints: HourlySimulationPoint[];
  currentHour: number;
  batteryConfig: BatteryConfig;
  climate: ClimateLocation;
  onChangeHour: (hour: number) => void;
}

export const Simulation24h: React.FC<Simulation24hProps> = ({
  hourlyPoints,
  currentHour,
  batteryConfig,
  climate,
  onChangeHour,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      const delay = playbackSpeed === 1 ? 1200 : playbackSpeed === 5 ? 400 : 150;
      interval = setInterval(() => {
        onChangeHour((currentHour + 1) % 24);
      }, delay);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentHour, playbackSpeed, onChangeHour]);

  const currentPoint = hourlyPoints[currentHour] || hourlyPoints[12];

  const milestones = [
    { hour: 6, title: '6:00 AM', desc: 'Solar Wakes Up', color: 'text-amber-500' },
    { hour: 12, title: '12:00 PM', desc: 'Peak Solar (7.8 kW)', color: 'text-amber-600' },
    { hour: 14, title: '2:00 PM', desc: 'Battery Full / EV Sync', color: 'text-emerald-600' },
    { hour: 18, title: '6:00 PM', desc: 'Evening Battery Supply', color: 'text-purple-600' },
    { hour: 23, title: '11:00 PM', desc: 'Night Baseline Load', color: 'text-cyan-600' },
  ];

  // Dynamic diurnal gradient based on time of day
  const getSkyGradient = (hour: number) => {
    if (hour >= 6 && hour < 9) return 'from-amber-500/10 via-orange-500/5 to-transparent';
    if (hour >= 9 && hour < 16) return 'from-sky-500/10 via-blue-500/5 to-transparent';
    if (hour >= 16 && hour < 19) return 'from-amber-500/15 via-rose-500/10 to-purple-500/5';
    return 'from-indigo-900/10 via-purple-900/5 to-transparent';
  };

  return (
    <div className="space-y-8">
      {/* Simulation Header Card */}
      <div className={`p-8 rounded-3xl premium-card bg-gradient-to-r ${getSkyGradient(currentHour)} transition-all duration-700 flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200/80 flex items-center gap-1.5 shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-purple-600" /> 24-Hour Micro-Grid Timeline
            </span>
            <span className="text-xs text-slate-500 font-semibold">Dynamic Physics Simulation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            24-Hour Generation & Demand Synchronization
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Inspect how solar production, micro-wind flux, home demand, and battery charge/discharge interact in real time across the full diurnal cycle.
          </p>
        </div>

        {/* Player Controls */}
        <div className="flex flex-wrap items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm shrink-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition cursor-pointer active:scale-95"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              onChangeHour(12);
            }}
            title="Reset to Noon"
            className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Speed */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            {[1, 5, 20].map((s) => (
              <button
                key={s}
                onClick={() => setPlaybackSpeed(s)}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  playbackSpeed === s
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-black text-purple-700 font-mono shadow-2xs">
            {currentPoint.timeLabel}
          </div>
        </div>
      </div>

      {/* 24-Hour Range Scrubber */}
      <div className="p-6 rounded-3xl premium-card space-y-3">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>00:00 (Midnight)</span>
          <span className="text-purple-600 font-black font-mono">
            Active Scrubber: {currentPoint.timeLabel}
          </span>
          <span>23:00 (Late Night)</span>
        </div>
        <input
          type="range"
          min={0}
          max={23}
          value={currentHour}
          onChange={(e) => onChangeHour(Number(e.target.value))}
          className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-purple-600"
        />
      </div>

      {/* Timeline Milestones Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {milestones.map((m) => {
          const isCurrent = currentHour === m.hour;
          return (
            <button
              key={m.hour}
              onClick={() => onChangeHour(m.hour)}
              className={`p-5 rounded-3xl text-left border transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-purple-50 border-purple-400 ring-3 ring-purple-400/30 shadow-md shadow-purple-500/10'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs hover:shadow-xs'
              }`}
            >
              <div className={`text-xs font-bold ${m.color}`}>{m.title}</div>
              <div className="text-xs font-bold text-slate-900 mt-1 truncate">
                {m.desc}
              </div>
            </button>
          );
        })}
      </div>

      {/* Synchronized Multi-Curve Chart Viewport */}
      <div className="p-8 rounded-3xl premium-card space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-bold text-slate-900">24-Hour Diurnal Power Generation vs Load Curve</h3>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <div className="flex items-center gap-1.5 text-amber-600">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Solar Gen (kW)
            </div>
            <div className="flex items-center gap-1.5 text-cyan-600">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> Wind Power (kW)
            </div>
            <div className="flex items-center gap-1.5 text-purple-600">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Home Load (kW)
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Battery SoC (%)
            </div>
          </div>
        </div>

        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyPoints} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="solarGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="windGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="timeLabel" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="kw" stroke="#94a3b8" tick={{ fontSize: 11 }} unit=" kW" />
              <YAxis
                yAxisId="soc"
                orientation="right"
                stroke="#10b981"
                domain={[0, 100]}
                tick={{ fontSize: 11 }}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#cbd5e1',
                  borderRadius: '16px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                  fontSize: '12px',
                }}
              />
              <ReferenceLine
                x={currentPoint.timeLabel}
                yAxisId="kw"
                stroke="#0284c7"
                strokeWidth={2.5}
                label={{ value: 'NOW', fill: '#0284c7', fontSize: 10, position: 'top' }}
              />

              <Area
                yAxisId="kw"
                type="monotone"
                dataKey="solarGenKW"
                name="Solar Gen"
                stroke="#f59e0b"
                strokeWidth={2.5}
                fill="url(#solarGradient)"
              />
              <Area
                yAxisId="kw"
                type="monotone"
                dataKey="windGenKW"
                name="Wind Gen"
                stroke="#06b6d4"
                strokeWidth={2}
                fill="url(#windGradient)"
              />
              <Area
                yAxisId="kw"
                type="monotone"
                dataKey="homeDemandKW"
                name="Home Demand"
                stroke="#a855f7"
                strokeWidth={2.5}
                fill="url(#demandGradient)"
              />
              <Area
                yAxisId="soc"
                type="monotone"
                dataKey="batterySocPct"
                name="Battery SoC"
                stroke="#10b981"
                strokeWidth={2}
                fill="none"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
