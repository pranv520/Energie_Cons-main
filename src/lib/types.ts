export type RoomType =
  | 'living_room'
  | 'master_bedroom'
  | 'bedroom'
  | 'kitchen'
  | 'bathroom'
  | 'home_office'
  | 'dining_room'
  | 'balcony'
  | 'utility_garage'
  | 'hallway';

export type SensorType =
  | 'smart_thermostat'
  | 'pir_motion'
  | 'ambient_light'
  | 'air_quality_pm25'
  | 'smart_energy_meter'
  | 'window_door_sensor'
  | 'smart_power_relay';

export interface SmartSensor {
  id: string;
  type: SensorType;
  name: string;
  x: number; // percentage in room 0-100
  y: number; // percentage in room 0-100
  status: 'active' | 'standby' | 'optimizing';
  reading: string;
  powerDrawWatts: number;
  automationRule: string;
}

export interface FloorPlanRoom {
  id: string;
  name: string;
  type: RoomType;
  areaSqFt: number;
  aspectRatio: string;
  windowCount: number;
  doorCount: number;
  occupancyCount: number;
  insulationQuality: 'standard' | 'high_performance' | 'eco_insulated';
  // Coordinates for 2D polygon/rectangle on blueprint canvas (in % 0-100)
  bounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color: string;
  // Energy & HVAC metrics
  dailyConsumptionKWh: number;
  hvacLoadBTU: number;
  hvacLoadKW: number;
  peakDemandKW: number;
  renewableCoveragePct: number;
  recommendedAutomation: string;
  sensors: SmartSensor[];
}

export interface BlueprintData {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  totalAreaSqFt: number;
  usableRooftopAreaSqFt: number;
  estimatedOccupants: number;
  stories: number;
  rooms: FloorPlanRoom[];
}

export interface ClimateLocation {
  id: string;
  cityName: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  peakSunHours: number; // Average daily Peak Sun Hours (PSH)
  avgWindSpeedMps: number; // Annual mean wind speed at 10m (m/s)
  electricityTariffPerKWh: number; // $/kWh
  feedInTariffPerKWh: number; // $/kWh for solar export
  gridCarbonIntensityKgPerKWh: number; // kg CO2 / kWh
  climateZone: 'Hot-Arid' | 'Warm-Humid' | 'Temperate' | 'Cold' | 'Marine';
}

export interface RooftopSolarConfig {
  totalRoofAreaSqFt: number;
  usableRoofAreaSqFt: number;
  setbackMarginFt: number;
  obstructionLossPct: number;
  panelCount: number;
  panelWattage: number; // Watts per panel (e.g. 400W)
  systemCapacityKW: number; // e.g. 8.0 kW
  tiltAngleDeg: number;
  azimuthDeg: number; // 180 = South
  estimatedDailyGenKWh: number;
  estimatedMonthlyGenKWh: number;
  estimatedAnnualGenKWh: number;
  demandCoveragePct: number;
  annualBillSavingsUSD: number;
  carbonOffsetTonnesPerYear: number;
}

export interface WindAssessment {
  avgWindSpeedMps: number;
  suitabilityStatus: 'highly_suitable' | 'moderate_feasibility' | 'not_recommended';
  recommendedTurbineKW: number; // 0, 1.5, or 2.5 kW micro-wind turbine
  estimatedAnnualGenKWh: number;
  annualBillSavingsUSD: number;
  feasibilityHeadline: string;
  detailedRationale: string;
  solarWindComplementarity: string;
}

export interface BatteryConfig {
  recommendedCapacityKWh: number;
  usableCapacityKWh: number; // based on 90% DoD
  batteryType: 'LiFePO4 (LFP)' | 'Lithium-Ion NMC';
  backupDurationHours: number;
  criticalLoadBackupHours: number;
  optimalChargeWindow: string;
  optimalDischargeWindow: string;
  roundTripEfficiencyPct: number;
  lifecycleYears: number;
  estimatedCostUSD: number;
}

export interface HybridSystemOption {
  id: 'grid_only' | 'solar_only' | 'solar_battery' | 'solar_wind_battery';
  title: string;
  tagline: string;
  isRecommended: boolean;
  installationCostUSD: number;
  federalIncentivesUSD: number;
  netCostUSD: number;
  annualGenerationKWh: number;
  gridDependencyPct: number;
  batteryBackupHours: number;
  annualCarbonReductionTonnes: number;
  annualSavingsUSD: number;
  paybackPeriodYears: number;
  pros: string[];
  cons: string[];
}

export interface HourlySimulationPoint {
  hour: number; // 0 to 23
  timeLabel: string; // e.g. "12:00 PM"
  solarGenKW: number;
  windGenKW: number;
  totalRenewableKW: number;
  homeDemandKW: number;
  batteryChargeKW: number;
  batteryDischargeKW: number;
  batterySocPct: number; // 0-100%
  gridImportKW: number;
  gridExportKW: number;
  netPowerKW: number;
  directRenewableConsumedKW: number;
  statusHeadline: string;
}

export interface SmartApplianceSchedule {
  id: string;
  name: string;
  category: 'EV Charging' | 'Heat Pump / HVAC' | 'Water Heating' | 'Laundry' | 'Kitchen Dishwasher';
  powerRatingKW: number;
  durationHours: number;
  recommendedTimeWindow: string;
  recommendedStartHour: number;
  solarSurplusMatchedKW: number;
  gridCostAvoidedUSD: number;
  carbonAvoidedKg: number;
  reasoning: string;
  iconName: string;
}

export interface SustainabilityMetric {
  score: number; // 0 to 100
  previousScore: number;
  energyEfficiencyRating: number;
  renewableFractionRating: number;
  gridIndependenceRating: number;
  smartAutomationRating: number;
  carbonAbatementRating: number;
  co2AnnualTonnes: {
    baselineGridOnly: number;
    withSmartAutomation: number;
    withSolarOnly: number;
    withSolarBatteryHybrid: number;
  };
}

export interface EnerGenieGlobalState {
  selectedBlueprint: BlueprintData;
  selectedLocation: ClimateLocation;
  solarConfig: RooftopSolarConfig;
  windAssessment: WindAssessment;
  batteryConfig: BatteryConfig;
  hybridOptions: HybridSystemOption[];
  hourlySimulation: HourlySimulationPoint[];
  applianceSchedules: SmartApplianceSchedule[];
  sustainabilityMetric: SustainabilityMetric;
  currentSimHour: number;
  isSimPlaying: boolean;
  simSpeed: number;
  activeViewTab:
    | 'blueprint'
    | 'renewable_intelligence'
    | 'energy_flow_node'
    | 'simulation_24h'
    | 'appliance_scheduler'
    | 'sustainability_score';
}
