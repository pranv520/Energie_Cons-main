'use strict';
'use client';

import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Leaf,
  Sparkles,
  Zap,
  Sun,
  Battery,
  Award,
  Globe,
  ArrowRight,
  Info,
} from 'lucide-react';
import { SustainabilityMetric, ClimateLocation, BlueprintData } from '../lib/types';

interface SustainabilityScoreProps {
  metric: SustainabilityMetric;
  climate: ClimateLocation;
  blueprint: BlueprintData;
}

export const SustainabilityScore: React.FC<SustainabilityScoreProps> = ({
  metric,
  climate,
  blueprint,
}) => {
  const pillars = [
    { name: 'Renewable Generation Fraction', score: metric.renewableFractionRating, max: 30, color: 'bg-amber-500', textColor: 'text-amber-600' },
    { name: 'Grid Independence & Autonomy', score: metric.gridIndependenceRating, max: 20, color: 'bg-emerald-500', textColor: 'text-emerald-600' },
    { name: 'Envelope & Thermal Insulation', score: metric.energyEfficiencyRating, max: 20, color: 'bg-blue-500', textColor: 'text-blue-600' },
    { name: 'Smart IoT Automation & Dispatch', score: metric.smartAutomationRating, max: 15, color: 'bg-cyan-500', textColor: 'text-cyan-600' },
    { name: 'Carbon Abatement & Decarbonization', score: metric.carbonAbatementRating, max: 15, color: 'bg-teal-500', textColor: 'text-teal-600' },
  ];

  const waterfall = [
    {
      stage: '1. Standard Grid Baseline',
      co2: metric.co2AnnualTonnes.baselineGridOnly,
      desc: 'Standard utility grid electricity with zero local renewable offsets',
      color: 'bg-red-500',
      badge: 'Un-optimized',
    },
    {
      stage: '2. Smart Automation & IoT',
      co2: metric.co2AnnualTonnes.withSmartAutomation,
      desc: 'Smart thermostats, PIR zoning & appliance load shifting',
      color: 'bg-amber-500',
      badge: '-22% Emissions',
    },
    {
      stage: '3. Rooftop Solar Addition',
      co2: metric.co2AnnualTonnes.withSolarOnly,
      desc: 'Direct clean daytime solar generation offset',
      color: 'bg-cyan-500',
      badge: '-65% Emissions',
    },
    {
      stage: '4. Solar + Battery Hybrid Node',
      co2: metric.co2AnnualTonnes.withSolarBatteryHybrid,
      desc: 'All-weather 24/7 battery dispatch & near-zero grid dependency',
      color: 'bg-emerald-500',
      badge: '-92% Emissions',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner Card */}
      <div className="p-8 rounded-3xl premium-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200/80 flex items-center gap-1.5 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" /> EnerGenie Sustainability Index
            </span>
            <span className="text-xs text-slate-500 font-semibold">ESG & Carbon Decarbonization</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            EnerGenie Sustainability Score & Decarbonization
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Holistic rating evaluating structural energy efficiency, renewable generation fraction, grid autonomy, and annual metric tonnes of carbon emissions avoided.
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold shrink-0 shadow-2xs">
          <Info className="w-4 h-4 text-teal-600 shrink-0" />
          <span>Scope 1 & 2 Decarbonization</span>
        </div>
      </div>

      {/* Main Score Showcase: Gauge Box + 5 Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Big Circular Score Gauge */}
        <div className="lg:col-span-5 p-8 rounded-3xl premium-card flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs pb-4 border-b border-slate-100">
            <span className="text-slate-500 uppercase font-bold tracking-wider">Overall Sustainability Score</span>
            <span className="text-emerald-600 font-mono font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +{metric.score - metric.previousScore} pts gain
            </span>
          </div>

          {/* Big Score Visual Circle */}
          <div className="relative my-8 flex items-center justify-center">
            <div className="w-56 h-56 rounded-full border-12 border-slate-100 flex items-center justify-center relative shadow-inner">
              <div className="absolute inset-0 rounded-full border-12 border-emerald-500 animate-gentle-pulse" />
              <div className="text-center z-10">
                <div className="text-6xl font-black text-slate-900 tracking-tight">
                  {metric.score}
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                  out of 100
                </div>
                <span className="inline-block mt-3 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
                  Grade A+ Eco-Resilient
                </span>
              </div>
            </div>
          </div>

          {/* Progression Comparison Pill */}
          <div className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-bold">
            <div>
              <div className="text-[10px] text-slate-500 uppercase">Baseline Home</div>
              <div className="text-lg font-black text-slate-700">{metric.previousScore} / 100</div>
            </div>
            <ArrowRight className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-[10px] text-emerald-700 uppercase">With EnerGenie Hybrid</div>
              <div className="text-lg font-black text-emerald-600">{metric.score} / 100</div>
            </div>
          </div>
        </div>

        {/* Right Column: 5 Multi-Pillar Dimension Bars */}
        <div className="lg:col-span-7 p-8 rounded-3xl premium-card space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              5-Pillar Sustainability Dimension Breakdown
            </h3>
            <span className="text-xs text-slate-500 font-mono">Weighted Model</span>
          </div>

          <div className="space-y-4">
            {pillars.map((pillar) => (
              <div key={pillar.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">{pillar.name}</span>
                  <span className={`font-mono font-bold ${pillar.textColor}`}>
                    {pillar.score} / {pillar.max} pts
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden shadow-inner">
                  <div
                    className={`h-full ${pillar.color} transition-all duration-500 rounded-full`}
                    style={{ width: `${(pillar.score / pillar.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-900">Compliance & Energy Benchmarks:</strong> Meets ASHRAE 90.2 Energy Efficient Residential Building standards and exceeds Title 24 Zero Net Energy (ZNE) readiness benchmarks.
          </div>
        </div>
      </div>

      {/* Carbon Impact Progression Waterfall */}
      <div className="p-8 rounded-3xl premium-card space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-900">
              Carbon Footprint Progression (Annual Tonnes CO₂ / Year)
            </h3>
          </div>
          <span className="text-xs text-emerald-600 font-bold">Estimated Emissions Waterfall</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {waterfall.map((item) => (
            <div
              key={item.stage}
              className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between shadow-2xs hover:shadow-xs transition"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-slate-500">{item.stage}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-800 border border-slate-200 shadow-2xs">
                    {item.badge}
                  </span>
                </div>
                <div className="text-3xl font-black text-slate-900 mt-2 font-mono">
                  {item.co2}{' '}
                  <span className="text-xs font-normal text-slate-500">t CO₂/yr</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>

              {/* Graphical Bar */}
              <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden mt-3">
                <div
                  className={`h-full ${item.color}`}
                  style={{
                    width: `${Math.max(5, (item.co2 / (metric.co2AnnualTonnes.baselineGridOnly || 1)) * 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
