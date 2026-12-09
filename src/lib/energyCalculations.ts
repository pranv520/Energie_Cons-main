import {
  BlueprintData,
  ClimateLocation,
  RooftopSolarConfig,
  WindAssessment,
  BatteryConfig,
  HybridSystemOption,
  HourlySimulationPoint,
  SustainabilityMetric,
} from './types';

/**
 * Calculates Rooftop Solar System Sizing and Expected Generation
 */
export function calculateSolarPotential(
  blueprint: BlueprintData,
  climate: ClimateLocation
): RooftopSolarConfig {
  const totalRoofArea = blueprint.usableRooftopAreaSqFt > 0 ? blueprint.usableRooftopAreaSqFt * 1.35 : blueprint.totalAreaSqFt;
  const setbackMarginFt = 3;
  const obstructionLossPct = 12; // 12% loss for vents, chimneys, shadows

  // Usable area after setbacks and obstructions
  const usableRoofArea = Math.round(
    blueprint.usableRooftopAreaSqFt || totalRoofArea * 0.7
  );

  // Standard 400W monocrystalline panel is approx 18.5 sq. ft.
  const sqFtPerPanel = 18.5;
  const packingFactor = 0.82; // Walkways and spacing between panel rows
  const panelCount = Math.floor((usableRoofArea * packingFactor) / sqFtPerPanel);

  const panelWattage = 400; // Watts
  const systemCapacityKW = Number(((panelCount * panelWattage) / 1000).toFixed(1));

  // Derate factor (inverter efficiency, wiring losses, soiling, temp coefficient): ~0.82
  const derateFactor = 0.82;
  const estimatedDailyGenKWh = Number(
    (systemCapacityKW * climate.peakSunHours * derateFactor).toFixed(1)
  );
  const estimatedMonthlyGenKWh = Math.round(estimatedDailyGenKWh * 30.4);
  const estimatedAnnualGenKWh = Math.round(estimatedDailyGenKWh * 365);

  const totalHomeDailyDemandKWh = blueprint.rooms.reduce(
    (sum, r) => sum + r.dailyConsumptionKWh,
    0
  );
  const demandCoveragePct = Math.min(
    100,
    Math.round((estimatedDailyGenKWh / Math.max(1, totalHomeDailyDemandKWh)) * 100)
  );

  // Financial bill savings: self-consumed at retail tariff + export at feed-in tariff
  const selfConsumptionFraction = 0.72; // average home self-consumes 72% directly or via battery
  const annualBillSavingsUSD = Math.round(
    estimatedAnnualGenKWh * selfConsumptionFraction * climate.electricityTariffPerKWh +
      estimatedAnnualGenKWh * (1 - selfConsumptionFraction) * climate.feedInTariffPerKWh
  );

  // Carbon emissions avoided: kg CO2 / 1000 = metric tonnes
  const carbonOffsetTonnesPerYear = Number(
    ((estimatedAnnualGenKWh * climate.gridCarbonIntensityKgPerKWh) / 1000).toFixed(2)
  );

  return {
    totalRoofAreaSqFt: Math.round(totalRoofArea),
    usableRoofAreaSqFt: usableRoofArea,
    setbackMarginFt,
    obstructionLossPct,
    panelCount,
    panelWattage,
    systemCapacityKW,
    tiltAngleDeg: Math.round(Math.abs(climate.latitude) * 0.9), // Optimal rule of thumb
    azimuthDeg: climate.latitude >= 0 ? 180 : 0, // South facing in Northern hemisphere
    estimatedDailyGenKWh,
    estimatedMonthlyGenKWh,
    estimatedAnnualGenKWh,
    demandCoveragePct,
    annualBillSavingsUSD,
    carbonOffsetTonnesPerYear,
  };
}

/**
 * Calculates Wind Assessment with Technical Credibility Guardrails
 */
export function calculateWindAssessment(
  climate: ClimateLocation,
  solarDailyGenKWh: number
): WindAssessment {
  const windSpeed = climate.avgWindSpeedMps;

  if (windSpeed < 4.5) {
    return {
      avgWindSpeedMps: windSpeed,
      suitabilityStatus: 'not_recommended',
      recommendedTurbineKW: 0,
      estimatedAnnualGenKWh: 0,
      annualBillSavingsUSD: 0,
      feasibilityHeadline: 'Wind Energy Not Recommended for This Location',
      detailedRationale: `The average annual wind speed in ${climate.cityName} is ${windSpeed} m/s, which is below the minimum economic threshold (4.5 m/s) for residential micro-wind turbines. Rooftop solar PV provides a significantly higher return on investment and faster payback without mechanical moving parts or zoning hurdles.`,
      solarWindComplementarity:
        'Because local wind resources are limited, capital budget is best deployed toward expanding rooftop solar capacity or adding battery storage.',
    };
  }

  if (windSpeed >= 4.5 && windSpeed < 5.5) {
    const turbineKW = 1.5;
    // Capacity factor ~18% at moderate wind
    const annualGen = Math.round(turbineKW * 8760 * 0.18);
    const savings = Math.round(annualGen * climate.electricityTariffPerKWh);

    return {
      avgWindSpeedMps: windSpeed,
      suitabilityStatus: 'moderate_feasibility',
      recommendedTurbineKW: turbineKW,
      estimatedAnnualGenKWh: annualGen,
      annualBillSavingsUSD: savings,
      feasibilityHeadline: `Moderate Wind Feasibility (${windSpeed} m/s)`,
      detailedRationale: `The wind regime in ${climate.cityName} (${windSpeed} m/s) allows a small 1.5 kW rooftop or pole-mounted micro-turbine to generate supplemental renewable energy.`,
      solarWindComplementarity:
        'Wind generation frequently operates during evening hours (6 PM - 11 PM) when solar is inactive, directly trimming nocturnal grid import.',
    };
  }

  // Highly suitable wind (> 5.5 m/s)
  const turbineKW = 2.5;
  // Capacity factor ~26% in coastal / open windy areas
  const annualGen = Math.round(turbineKW * 8760 * 0.26);
  const savings = Math.round(annualGen * climate.electricityTariffPerKWh);

  return {
    avgWindSpeedMps: windSpeed,
    suitabilityStatus: 'highly_suitable',
    recommendedTurbineKW: turbineKW,
    estimatedAnnualGenKWh: annualGen,
    annualBillSavingsUSD: savings,
    feasibilityHeadline: `Strong Wind Potential (${windSpeed} m/s) — Hybrid Node Recommended`,
    detailedRationale: `${climate.cityName} experiences strong mean wind speeds of ${windSpeed} m/s. Installing a 2.5 kW residential micro-wind turbine creates a resilient WindSol-style dual-source hybrid power node.`,
    solarWindComplementarity:
      'High seasonal & diurnal complementarity: wind power continues generating overnight and through cloudy weather fronts, balancing solar intermittency and extending battery life.',
  };
}

/**
 * Sizes Battery Storage based on Blueprint daily consumption & night profile
 */
export function calculateBatteryStorage(
  blueprint: BlueprintData,
  solarGenKWh: number
): BatteryConfig {
  const totalDailyDemand = blueprint.rooms.reduce(
    (sum, r) => sum + r.dailyConsumptionKWh,
    0
  );
  // Evening & night consumption (roughly 45% of 24h demand)
  const nightDemandKWh = totalDailyDemand * 0.45;

  let recommendedCapacityKWh = 10;
  if (nightDemandKWh <= 6) recommendedCapacityKWh = 5;
  else if (nightDemandKWh <= 12) recommendedCapacityKWh = 10;
  else if (nightDemandKWh <= 18) recommendedCapacityKWh = 15;
  else recommendedCapacityKWh = 20;

  const usableCapacityKWh = Number((recommendedCapacityKWh * 0.9).toFixed(1)); // 90% DoD
  const averageHourlyNightLoad = nightDemandKWh / 10; // 10 evening/night hours
  const backupDurationHours = Number(
    (usableCapacityKWh / Math.max(0.5, averageHourlyNightLoad)).toFixed(1)
  );
  const criticalLoadBackupHours = Number(
    (usableCapacityKWh / Math.max(0.4, averageHourlyNightLoad * 0.45)).toFixed(1)
  );

  const estimatedCostUSD = recommendedCapacityKWh * 650; // ~$650/kWh installed for LFP

  return {
    recommendedCapacityKWh,
    usableCapacityKWh,
    batteryType: 'LiFePO4 (LFP)',
    backupDurationHours: Math.min(24, backupDurationHours),
    criticalLoadBackupHours: Math.min(48, criticalLoadBackupHours),
    optimalChargeWindow: '11:00 AM – 3:30 PM (Solar Peak Window)',
    optimalDischargeWindow: '5:30 PM – 10:30 PM (Peak TOU Tariff Window)',
    roundTripEfficiencyPct: 94,
    lifecycleYears: 15,
    estimatedCostUSD,
  };
}

/**
 * 4-Way Hybrid System Comparison & AI Recommendation Engine
 */
export function calculateHybridOptions(
  blueprint: BlueprintData,
  climate: ClimateLocation,
  solar: RooftopSolarConfig,
  wind: WindAssessment,
  battery: BatteryConfig
): HybridSystemOption[] {
  const totalHomeAnnualDemandKWh =
    blueprint.rooms.reduce((sum, r) => sum + r.dailyConsumptionKWh, 0) * 365;

  const baseAnnualElectricityCost = Math.round(
    totalHomeAnnualDemandKWh * climate.electricityTariffPerKWh
  );

  const baseCarbonTonnes = Number(
    ((totalHomeAnnualDemandKWh * climate.gridCarbonIntensityKgPerKWh) / 1000).toFixed(2)
  );

  // 1. Grid Only
  const option1: HybridSystemOption = {
    id: 'grid_only',
    title: 'Option 1: Grid Only',
    tagline: 'Standard Utility Power (No Renewables)',
    isRecommended: false,
    installationCostUSD: 0,
    federalIncentivesUSD: 0,
    netCostUSD: 0,
    annualGenerationKWh: 0,
    gridDependencyPct: 100,
    batteryBackupHours: 0,
    annualCarbonReductionTonnes: 0,
    annualSavingsUSD: 0,
    paybackPeriodYears: 0,
    pros: ['Zero upfront capital expenditure', 'Simple utility billing'],
    cons: [
      '100% vulnerability to power outages and grid blackouts',
      'Highest exposure to escalating electricity tariffs (avg +5%/yr)',
      'Maximum carbon footprint',
    ],
  };

  // 2. Solar Only
  const solarGrossCost = Math.round(solar.systemCapacityKW * 2600); // $2.60/W
  const solarIncentive = Math.round(solarGrossCost * 0.3); // 30% Federal ITC
  const solarNetCost = solarGrossCost - solarIncentive;
  const solarAnnualGen = solar.estimatedAnnualGenKWh;
  const solarGridDep = Math.max(
    15,
    Math.round(
      ((totalHomeAnnualDemandKWh - Math.min(solarAnnualGen * 0.65, totalHomeAnnualDemandKWh)) /
        totalHomeAnnualDemandKWh) *
        100
    )
  );
  const solarAnnualSavings = Math.round(
    Math.min(solarAnnualGen, totalHomeAnnualDemandKWh) * climate.electricityTariffPerKWh * 0.75 +
      Math.max(0, solarAnnualGen - totalHomeAnnualDemandKWh) * climate.feedInTariffPerKWh
  );
  const solarPayback = Number((solarNetCost / Math.max(100, solarAnnualSavings)).toFixed(1));
  const solarCarbonRed = Number(
    ((Math.min(solarAnnualGen, totalHomeAnnualDemandKWh) * climate.gridCarbonIntensityKgPerKWh) / 1000).toFixed(2)
  );

  const option2: HybridSystemOption = {
    id: 'solar_only',
    title: 'Option 2: Solar Only',
    tagline: 'Direct Rooftop PV Array with Net Metering',
    isRecommended: false,
    installationCostUSD: solarGrossCost,
    federalIncentivesUSD: solarIncentive,
    netCostUSD: solarNetCost,
    annualGenerationKWh: solarAnnualGen,
    gridDependencyPct: solarGridDep,
    batteryBackupHours: 0,
    annualCarbonReductionTonnes: solarCarbonRed,
    annualSavingsUSD: solarAnnualSavings,
    paybackPeriodYears: solarPayback,
    pros: [
      'High daytime electricity offset (slashes daytime bills)',
      'Lowest cost per installed kilowatt of renewable energy',
      '30% Federal ITC eligible',
    ],
    cons: [
      'Zero power during grid outages (anti-islanding shutoff)',
      'Cannot shift solar surplus to expensive evening peak hours',
    ],
  };

  // 3. Solar + Battery (Most suitable for most urban/suburban homes)
  const batteryCost = battery.estimatedCostUSD;
  const solarBatGrossCost = solarGrossCost + batteryCost;
  const solarBatIncentive = Math.round(solarBatGrossCost * 0.3);
  const solarBatNetCost = solarBatGrossCost - solarBatIncentive;
  const solarBatGridDep = Math.max(
    8,
    Math.round(
      ((totalHomeAnnualDemandKWh - Math.min(solarAnnualGen * 0.92, totalHomeAnnualDemandKWh)) /
        totalHomeAnnualDemandKWh) *
        100
    )
  );
  const solarBatSavings = Math.round(
    Math.min(solarAnnualGen, totalHomeAnnualDemandKWh) * climate.electricityTariffPerKWh * 0.94
  );
  const solarBatPayback = Number(
    (solarBatNetCost / Math.max(100, solarBatSavings)).toFixed(1)
  );
  const solarBatCarbonRed = Number(
    ((Math.min(solarAnnualGen * 0.95, totalHomeAnnualDemandKWh) * climate.gridCarbonIntensityKgPerKWh) / 1000).toFixed(2)
  );

  const isWindGood = wind.suitabilityStatus === 'highly_suitable';

  const option3: HybridSystemOption = {
    id: 'solar_battery',
    title: 'Option 3: Solar + Battery',
    tagline: 'Self-Sufficient Smart Energy Storage System',
    isRecommended: !isWindGood, // Recommended if wind is low/moderate
    installationCostUSD: solarBatGrossCost,
    federalIncentivesUSD: solarBatIncentive,
    netCostUSD: solarBatNetCost,
    annualGenerationKWh: solarAnnualGen,
    gridDependencyPct: solarBatGridDep,
    batteryBackupHours: battery.backupDurationHours,
    annualCarbonReductionTonnes: solarBatCarbonRed,
    annualSavingsUSD: solarBatSavings,
    paybackPeriodYears: solarBatPayback,
    pros: [
      `Full backup protection during blackouts (${battery.criticalLoadBackupHours} hrs critical load)`,
      'Stores daytime solar surplus to eliminate expensive evening peak TOU rates',
      'High self-consumption (> 90%)',
    ],
    cons: ['Higher initial upfront investment compared to Solar-only'],
  };

  // 4. Solar + Wind + Battery Hybrid System (WindSol inspired)
  const windTurbineCost = wind.recommendedTurbineKW > 0 ? wind.recommendedTurbineKW * 2800 : 5500;
  const hybridGrossCost = solarBatGrossCost + windTurbineCost;
  const hybridIncentive = Math.round(hybridGrossCost * 0.3);
  const hybridNetCost = hybridGrossCost - hybridIncentive;
  const hybridAnnualGen = solarAnnualGen + (wind.estimatedAnnualGenKWh || 1800);
  const hybridGridDep = Math.max(3, Math.round(solarBatGridDep * 0.5));
  const hybridSavings = Math.round(
    Math.min(hybridAnnualGen, totalHomeAnnualDemandKWh) * climate.electricityTariffPerKWh * 0.98
  );
  const hybridPayback = Number(
    (hybridNetCost / Math.max(100, hybridSavings)).toFixed(1)
  );
  const hybridCarbonRed = Number(
    ((Math.min(hybridAnnualGen, totalHomeAnnualDemandKWh) * climate.gridCarbonIntensityKgPerKWh) / 1000).toFixed(2)
  );

  const option4: HybridSystemOption = {
    id: 'solar_wind_battery',
    title: 'Option 4: Solar + Wind + Battery (WindSol Node)',
    tagline: 'All-Weather Hybrid Micro-Generation Power Plant',
    isRecommended: isWindGood, // Recommended if high wind area
    installationCostUSD: hybridGrossCost,
    federalIncentivesUSD: hybridIncentive,
    netCostUSD: hybridNetCost,
    annualGenerationKWh: hybridAnnualGen,
    gridDependencyPct: hybridGridDep,
    batteryBackupHours: Number((battery.backupDurationHours * 1.4).toFixed(1)),
    annualCarbonReductionTonnes: hybridCarbonRed,
    annualSavingsUSD: hybridSavings,
    paybackPeriodYears: hybridPayback,
    pros: [
      '24/7 continuous all-weather renewable power generation',
      'Nighttime wind power keeps battery charged without sunlight',
      'Maximum grid independence (> 95% off-grid resilience)',
    ],
    cons: [
      'Requires adequate open area / zoning clearance for micro-turbine',
      'Higher mechanical maintenance compared to static solar PV',
    ],
  };

  return [option1, option2, option3, option4];
}

/**
 * 24-Hour Energy Simulation Dispatch Logic
 */
export function generate24HourSimulation(
  blueprint: BlueprintData,
  climate: ClimateLocation,
  solar: RooftopSolarConfig,
  wind: WindAssessment,
  battery: BatteryConfig
): HourlySimulationPoint[] {
  const points: HourlySimulationPoint[] = [];

  const totalDailyDemandKWh = blueprint.rooms.reduce(
    (sum, r) => sum + r.dailyConsumptionKWh,
    0
  );

  // Hourly demand curve normalized weights (sum to 1.0)
  // Low at night, morning spike (7-8am), midday baseload, major evening peak (6-9pm)
  const demandWeights = [
    0.022, 0.019, 0.018, 0.017, 0.019, 0.025, // 00:00 - 05:00
    0.045, 0.065, 0.060, 0.048, 0.042, 0.045, // 06:00 - 11:00
    0.052, 0.050, 0.048, 0.046, 0.055, 0.075, // 12:00 - 17:00
    0.088, 0.082, 0.068, 0.052, 0.038, 0.026, // 18:00 - 23:00
  ];

  // Battery capacity tracker
  const maxBatteryKWh = battery.usableCapacityKWh;
  const maxChargeRateKW = battery.recommendedCapacityKWh * 0.4; // 0.4C charge rate
  const maxDischargeRateKW = battery.recommendedCapacityKWh * 0.5; // 0.5C discharge rate
  let currentBatteryKWh = maxBatteryKWh * 0.35; // Start at 35% SoC at midnight

  for (let hour = 0; hour < 24; hour++) {
    // 1. Solar Generation Model (Gaussian Bell Curve)
    let solarKW = 0;
    if (hour >= 6 && hour <= 19) {
      const peakHour = 12.5;
      const sigma = 2.4;
      const gaussian = Math.exp(-Math.pow(hour - peakHour, 2) / (2 * Math.pow(sigma, 2)));
      solarKW = Number(
        (solar.systemCapacityKW * 0.88 * gaussian * (climate.peakSunHours / 5.5)).toFixed(2)
      );
    }

    // 2. Wind Generation Model (Diurnal breeze variation)
    let windKW = 0;
    if (wind.recommendedTurbineKW > 0) {
      // Wind is often higher late afternoon & night
      const windProfile = 0.65 + 0.35 * Math.sin(((hour - 14) / 24) * 2 * Math.PI);
      windKW = Number(
        (wind.recommendedTurbineKW * (wind.avgWindSpeedMps / 6.0) * windProfile).toFixed(2)
      );
    }

    const totalRenewableKW = Number((solarKW + windKW).toFixed(2));
    const homeDemandKW = Number(
      (totalDailyDemandKWh * demandWeights[hour] * 1.05).toFixed(2)
    );

    // Dispatch priority
    let directRenewableConsumedKW = 0;
    let batteryChargeKW = 0;
    let batteryDischargeKW = 0;
    let gridImportKW = 0;
    let gridExportKW = 0;
    let statusHeadline = '';

    if (totalRenewableKW >= homeDemandKW) {
      // Renewable surplus
      directRenewableConsumedKW = homeDemandKW;
      const surplusKW = totalRenewableKW - homeDemandKW;

      // Charge battery if space available
      const roomInBattery = maxBatteryKWh - currentBatteryKWh;
      if (roomInBattery > 0) {
        batteryChargeKW = Math.min(surplusKW, maxChargeRateKW, roomInBattery);
        currentBatteryKWh += batteryChargeKW * 0.94; // roundtrip eff
        const remainingSurplus = surplusKW - batteryChargeKW;
        if (remainingSurplus > 0.1) {
          gridExportKW = Number(remainingSurplus.toFixed(2));
        }
        statusHeadline = `Solar Surplus (${surplusKW.toFixed(1)} kW) powering home & charging battery (${(
          (currentBatteryKWh / maxBatteryKWh) *
          100
        ).toFixed(0)}% SoC)`;
      } else {
        gridExportKW = Number(surplusKW.toFixed(2));
        statusHeadline = `Battery 100% Full — Exporting ${gridExportKW.toFixed(1)} kW green power to grid`;
      }
    } else {
      // Renewable deficit
      directRenewableConsumedKW = totalRenewableKW;
      const deficitKW = homeDemandKW - totalRenewableKW;

      // Discharge battery to cover deficit
      if (currentBatteryKWh > maxBatteryKWh * 0.1) {
        // above 10% reserve
        const availableInBattery = currentBatteryKWh - maxBatteryKWh * 0.1;
        batteryDischargeKW = Math.min(deficitKW, maxDischargeRateKW, availableInBattery);
        currentBatteryKWh -= batteryDischargeKW;
        const unservedDeficit = deficitKW - batteryDischargeKW;
        if (unservedDeficit > 0.05) {
          gridImportKW = Number(unservedDeficit.toFixed(2));
          statusHeadline = `Battery supplying ${batteryDischargeKW.toFixed(1)} kW + minimal grid backup (${gridImportKW.toFixed(1)} kW)`;
        } else {
          statusHeadline = `100% Off-Grid on Battery Power (${batteryDischargeKW.toFixed(1)} kW load)`;
        }
      } else {
        // Battery depleted to minimum reserve
        gridImportKW = Number(deficitKW.toFixed(2));
        statusHeadline = `Grid Backup Active (${gridImportKW.toFixed(1)} kW) — Battery in eco-reserve`;
      }
    }

    const batterySocPct = Math.round(
      Math.min(100, Math.max(10, (currentBatteryKWh / maxBatteryKWh) * 100))
    );

    const netPowerKW = Number((totalRenewableKW - homeDemandKW).toFixed(2));

    // Time formatting
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    const timeLabel = `${displayHour}:00 ${ampm}`;

    points.push({
      hour,
      timeLabel,
      solarGenKW: solarKW,
      windGenKW: windKW,
      totalRenewableKW,
      homeDemandKW,
      batteryChargeKW: Number(batteryChargeKW.toFixed(2)),
      batteryDischargeKW: Number(batteryDischargeKW.toFixed(2)),
      batterySocPct,
      gridImportKW,
      gridExportKW,
      netPowerKW,
      directRenewableConsumedKW: Number(directRenewableConsumedKW.toFixed(2)),
      statusHeadline,
    });
  }

  return points;
}

/**
 * Calculates EnerGenie Sustainability Score (0-100) & Carbon Abatement
 */
export function calculateSustainabilityScore(
  blueprint: BlueprintData,
  climate: ClimateLocation,
  solar: RooftopSolarConfig,
  battery: BatteryConfig,
  hybridOption: HybridSystemOption
): SustainabilityMetric {
  const totalDailyDemand = blueprint.rooms.reduce(
    (sum, r) => sum + r.dailyConsumptionKWh,
    0
  );
  const totalAnnualDemandKWh = totalDailyDemand * 365;

  const baselineCO2 = Number(
    ((totalAnnualDemandKWh * climate.gridCarbonIntensityKgPerKWh) / 1000).toFixed(2)
  );
  const withAutomationCO2 = Number((baselineCO2 * 0.78).toFixed(2));
  const withSolarCO2 = Number(
    (Math.max(0.4, baselineCO2 - solar.carbonOffsetTonnesPerYear)).toFixed(2)
  );
  const withSolarBatteryCO2 = Number(
    (Math.max(0.2, baselineCO2 - hybridOption.annualCarbonReductionTonnes)).toFixed(2)
  );

  // Score dimensions (each out of 20)
  const energyEfficiencyRating = 18; // Smart insulation + HVAC
  const renewableFractionRating = Math.round(
    Math.min(30, (solar.demandCoveragePct / 100) * 30)
  );
  const gridIndependenceRating = Math.round(
    Math.min(20, ((100 - hybridOption.gridDependencyPct) / 100) * 20)
  );
  const smartAutomationRating = 17; // Sensors & appliance dispatch
  const carbonAbatementRating = Math.round(
    Math.min(15, (hybridOption.annualCarbonReductionTonnes / Math.max(1, baselineCO2)) * 15)
  );

  const overallScore = Math.min(
    98,
    energyEfficiencyRating +
      renewableFractionRating +
      gridIndependenceRating +
      smartAutomationRating +
      carbonAbatementRating
  );

  return {
    score: overallScore,
    previousScore: 46, // Baseline un-optimized home
    energyEfficiencyRating,
    renewableFractionRating,
    gridIndependenceRating,
    smartAutomationRating,
    carbonAbatementRating,
    co2AnnualTonnes: {
      baselineGridOnly: baselineCO2,
      withSmartAutomation: withAutomationCO2,
      withSolarOnly: withSolarCO2,
      withSolarBatteryHybrid: withSolarBatteryCO2,
    },
  };
}
