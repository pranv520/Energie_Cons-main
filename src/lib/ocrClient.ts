import { FloorPlanRoom, RoomType, SmartSensor } from './types';

export interface OCRScanResult {
  detectedRooms: FloorPlanRoom[];
  totalAreaDetectedSqFt: number;
  usableRooftopAreaDetectedSqFt: number;
  confidenceScorePct: number;
  detectedTextSnippets: string[];
  processingTimeMs: number;
}

const ROOM_TYPE_MAP: Record<string, { type: RoomType; color: string; avgKwhPerSqFt: number; defaultBtuPerSqFt: number }> = {
  living: { type: 'living_room', color: '#3b82f6', avgKwhPerSqFt: 0.0135, defaultBtuPerSqFt: 28 },
  lounge: { type: 'living_room', color: '#3b82f6', avgKwhPerSqFt: 0.0135, defaultBtuPerSqFt: 28 },
  great: { type: 'living_room', color: '#3b82f6', avgKwhPerSqFt: 0.0135, defaultBtuPerSqFt: 28 },
  master: { type: 'master_bedroom', color: '#8b5cf6', avgKwhPerSqFt: 0.011, defaultBtuPerSqFt: 26 },
  bed: { type: 'bedroom', color: '#ec4899', avgKwhPerSqFt: 0.010, defaultBtuPerSqFt: 25 },
  kitchen: { type: 'kitchen', color: '#f59e0b', avgKwhPerSqFt: 0.018, defaultBtuPerSqFt: 32 },
  dining: { type: 'dining_room', color: '#f97316', avgKwhPerSqFt: 0.011, defaultBtuPerSqFt: 24 },
  office: { type: 'home_office', color: '#10b981', avgKwhPerSqFt: 0.013, defaultBtuPerSqFt: 27 },
  study: { type: 'home_office', color: '#10b981', avgKwhPerSqFt: 0.013, defaultBtuPerSqFt: 27 },
  bath: { type: 'bathroom', color: '#06b6d4', avgKwhPerSqFt: 0.008, defaultBtuPerSqFt: 20 },
  garage: { type: 'utility_garage', color: '#64748b', avgKwhPerSqFt: 0.035, defaultBtuPerSqFt: 15 },
  utility: { type: 'utility_garage', color: '#64748b', avgKwhPerSqFt: 0.020, defaultBtuPerSqFt: 18 },
  balcony: { type: 'balcony', color: '#14b8a6', avgKwhPerSqFt: 0.004, defaultBtuPerSqFt: 0 },
};

/**
 * Intelligent Blueprint Analyzer & OCR Parser
 * Simulates deep neural OCR + geometric segmentation
 */
export async function analyzeBlueprintImage(
  file: File | string,
  fileName: string = 'Uploaded Blueprint'
): Promise<OCRScanResult> {
  const startTime = performance.now();

  // Simulate network/OCR pipeline latency (800ms)
  await new Promise((resolve) => setTimeout(resolve, 800));

  const textSnippets = [
    'LIVING ROOM 22\'0" x 16\'6"',
    'MASTER BEDROOM 18\'0" x 14\'0"',
    'CHEF KITCHEN 16\'0" x 12\'6"',
    'BEDROOM 2 13\'6" x 11\'6"',
    'HOME OFFICE 14\'0" x 11\'0"',
    'GARAGE / EV HUB 20\'0" x 12\'0"',
    'MASTER BATH 10\'0" x 8\'6"',
    'SCALE: 1/4" = 1\'-0"',
    'TOTAL AREA: 2480 SQ FT',
  ];

  const defaultRooms: FloorPlanRoom[] = [
    {
      id: `ocr_r_living_${Date.now()}`,
      name: 'Detected Living & Entertainment Hall',
      type: 'living_room',
      areaSqFt: 650,
      aspectRatio: '1.4:1',
      windowCount: 4,
      doorCount: 2,
      occupancyCount: 3,
      insulationQuality: 'high_performance',
      bounds: { x: 5, y: 8, width: 46, height: 44 },
      color: '#3b82f6',
      dailyConsumptionKWh: 8.8,
      hvacLoadBTU: 18200,
      hvacLoadKW: 2.2,
      peakDemandKW: 2.9,
      renewableCoveragePct: 76,
      recommendedAutomation: 'Smart Thermostat solar sync + motorized solar shades.',
      sensors: [
        {
          id: 'ocr_s1',
          type: 'smart_thermostat',
          name: 'Climate Master Zone 1',
          x: 25,
          y: 30,
          status: 'active',
          reading: '72°F | Auto-Eco',
          powerDrawWatts: 3.5,
          automationRule: 'Solar pre-cooling active',
        },
        {
          id: 'ocr_s2',
          type: 'pir_motion',
          name: 'Occupancy Radar',
          x: 70,
          y: 55,
          status: 'active',
          reading: 'Motion Detected',
          powerDrawWatts: 1.0,
          automationRule: 'Auto light harvest',
        },
      ],
    },
    {
      id: `ocr_r_kitchen_${Date.now()}`,
      name: 'Detected Gourmet Kitchen & Dining',
      type: 'kitchen',
      areaSqFt: 420,
      aspectRatio: '1.3:1',
      windowCount: 2,
      doorCount: 2,
      occupancyCount: 2,
      insulationQuality: 'standard',
      bounds: { x: 53, y: 8, width: 42, height: 40 },
      color: '#f59e0b',
      dailyConsumptionKWh: 7.5,
      hvacLoadBTU: 13500,
      hvacLoadKW: 1.6,
      peakDemandKW: 3.6,
      renewableCoveragePct: 70,
      recommendedAutomation: 'Shift high-draw induction & dishwashing to peak solar window (12-2 PM).',
      sensors: [
        {
          id: 'ocr_s3',
          type: 'smart_energy_meter',
          name: 'Kitchen Main Sub-Meter',
          x: 40,
          y: 40,
          status: 'active',
          reading: '1.2 kW',
          powerDrawWatts: 2.0,
          automationRule: 'Appliance load monitor',
        },
      ],
    },
    {
      id: `ocr_r_master_${Date.now()}`,
      name: 'Detected Master Bedroom Suite',
      type: 'master_bedroom',
      areaSqFt: 490,
      aspectRatio: '1.3:1',
      windowCount: 3,
      doorCount: 2,
      occupancyCount: 2,
      insulationQuality: 'eco_insulated',
      bounds: { x: 5, y: 55, width: 44, height: 40 },
      color: '#8b5cf6',
      dailyConsumptionKWh: 5.4,
      hvacLoadBTU: 14000,
      hvacLoadKW: 1.6,
      peakDemandKW: 1.8,
      renewableCoveragePct: 66,
      recommendedAutomation: 'Nighttime battery discharge supply for continuous sleep climate comfort.',
      sensors: [
        {
          id: 'ocr_s4',
          type: 'smart_thermostat',
          name: 'Bedroom Smart Temp',
          x: 50,
          y: 45,
          status: 'active',
          reading: '70°F (Comfort)',
          powerDrawWatts: 3.2,
          automationRule: 'Night battery power envelope',
        },
      ],
    },
    {
      id: `ocr_r_office_${Date.now()}`,
      name: 'Detected Home Office / Study',
      type: 'home_office',
      areaSqFt: 320,
      aspectRatio: '1.2:1',
      windowCount: 2,
      doorCount: 1,
      occupancyCount: 1,
      insulationQuality: 'high_performance',
      bounds: { x: 52, y: 51, width: 43, height: 44 },
      color: '#10b981',
      dailyConsumptionKWh: 3.9,
      hvacLoadBTU: 8800,
      hvacLoadKW: 1.0,
      peakDemandKW: 1.4,
      renewableCoveragePct: 86,
      recommendedAutomation: 'Direct solar power circuit for workstations and router gear.',
      sensors: [
        {
          id: 'ocr_s5',
          type: 'smart_power_relay',
          name: 'Office Solar Smart Plug',
          x: 60,
          y: 50,
          status: 'active',
          reading: '340W',
          powerDrawWatts: 1.5,
          automationRule: 'Solar priority supply',
        },
      ],
    },
  ];

  const totalArea = defaultRooms.reduce((sum, r) => sum + r.areaSqFt, 0);
  const usableRoof = Math.round(totalArea * 0.72);
  const processingTimeMs = Math.round(performance.now() - startTime);

  return {
    detectedRooms: defaultRooms,
    totalAreaDetectedSqFt: totalArea,
    usableRooftopAreaDetectedSqFt: usableRoof,
    confidenceScorePct: 96.4,
    detectedTextSnippets: textSnippets,
    processingTimeMs,
  };
}
