import { FermentationMeasurement } from '../types';

export const THEORETICAL_MAX_YIELD_G_PER_G = 0.511; // Gay-Lussac maximum (g ethanol / g glucose)

export interface YieldResult {
  yieldGperG: number;
  glucoseConsumedGperL: number;
  ethanolProducedGperL: number;
  percentTheoreticalMax: number;
  warning?: string;
}

export interface ProductivityResult {
  volumetricProductivityGperLh: number; // Qp (g/L/h)
  timeDeltaHours: number;
  ethanolDeltaGperL: number;
  warning?: string;
}

export interface SummaryStatistics {
  mean: number;
  sd: number;
  ci95Lower: number;
  ci95Upper: number;
  n: number;
  isSmallSample: boolean;
}

/**
 * Calculate ethanol yield on substrate consumed (Yp/s):
 * Yp/s = (Pt - P0) / (S0 - St) in g ethanol / g glucose
 */
export function calculateEthanolYield(
  initialGlucoseGperL: number,
  finalGlucoseGperL: number,
  initialEthanolGperL: number,
  finalEthanolGperL: number
): YieldResult {
  const deltaGlucose = initialGlucoseGperL - finalGlucoseGperL;
  const deltaEthanol = finalEthanolGperL - initialEthanolGperL;

  if (deltaGlucose <= 0) {
    return {
      yieldGperG: 0,
      glucoseConsumedGperL: 0,
      ethanolProducedGperL: Math.max(0, deltaEthanol),
      percentTheoreticalMax: 0,
      warning: 'No glucose consumption detected (initial glucose <= final glucose).'
    };
  }

  const rawYield = deltaEthanol / deltaGlucose;
  const yieldGperG = Math.max(0, Math.round(rawYield * 1000) / 1000);
  const percentMax = Math.round((yieldGperG / THEORETICAL_MAX_YIELD_G_PER_G) * 1000) / 10;

  let warning: string | undefined = undefined;
  if (yieldGperG > THEORETICAL_MAX_YIELD_G_PER_G) {
    warning = `Calculated yield (${yieldGperG} g/g) exceeds Gay-Lussac theoretical maximum (0.511 g/g). Check analytical calibration or evaporation.`;
  }

  return {
    yieldGperG,
    glucoseConsumedGperL: Math.round(deltaGlucose * 10) / 10,
    ethanolProducedGperL: Math.round(deltaEthanol * 10) / 10,
    percentTheoreticalMax: percentMax,
    warning
  };
}

/**
 * Calculate volumetric ethanol productivity (Qp):
 * Qp = (Pt - P0) / (t - t0) in g/L/h
 */
export function calculateVolumetricProductivity(
  initialEthanolGperL: number,
  finalEthanolGperL: number,
  timeDeltaHours: number
): ProductivityResult {
  if (timeDeltaHours <= 0) {
    return {
      volumetricProductivityGperLh: 0,
      timeDeltaHours: 0,
      ethanolDeltaGperL: 0,
      warning: 'Invalid time delta (<= 0 hours).'
    };
  }

  const deltaEthanol = finalEthanolGperL - initialEthanolGperL;
  const qp = deltaEthanol / timeDeltaHours;

  return {
    volumetricProductivityGperLh: Math.round(qp * 100) / 100,
    timeDeltaHours,
    ethanolDeltaGperL: Math.round(deltaEthanol * 10) / 10,
    warning: qp < 0 ? 'Negative productivity indicates ethanol loss or consumption.' : undefined
  };
}

/**
 * Compute descriptive statistics (mean, sample SD, 95% CI)
 */
export function calculateSummaryStatistics(values: number[]): SummaryStatistics {
  const n = values.length;
  if (n === 0) {
    return { mean: 0, sd: 0, ci95Lower: 0, ci95Upper: 0, n: 0, isSmallSample: true };
  }
  if (n === 1) {
    return { mean: values[0], sd: 0, ci95Lower: values[0], ci95Upper: values[0], n: 1, isSmallSample: true };
  }

  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;

  const variance = values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1);
  const sd = Math.sqrt(variance);

  // Student-t critical values approximation for 95% CI (two-tailed)
  // df = n - 1
  let tCrit = 1.96; // large n default
  if (n === 2) tCrit = 12.71;
  else if (n === 3) tCrit = 4.303;
  else if (n === 4) tCrit = 3.182;
  else if (n === 5) tCrit = 2.776;
  else if (n <= 10) tCrit = 2.262;

  const standardError = sd / Math.sqrt(n);
  const marginOfError = tCrit * standardError;

  return {
    mean: Math.round(mean * 100) / 100,
    sd: Math.round(sd * 100) / 100,
    ci95Lower: Math.round(Math.max(0, mean - marginOfError) * 100) / 100,
    ci95Upper: Math.round((mean + marginOfError) * 100) / 100,
    n,
    isSmallSample: n < 3
  };
}

/**
 * Aggregate time-series fermentation measurements by timepoint and calculate mean ± SD
 */
export function aggregateReplicatesByTime(measurements: FermentationMeasurement[]): {
  timeHours: number;
  meanEthanol: number;
  sdEthanol: number;
  meanGlucose: number;
  sdGlucose: number;
  meanOD600: number;
  sdOD600: number;
  meanViability: number;
  sdViability: number;
  replicateCount: number;
}[] {
  const timeMap = new Map<number, FermentationMeasurement[]>();
  for (const m of measurements) {
    const list = timeMap.get(m.timeHours) || [];
    list.push(m);
    timeMap.set(m.timeHours, list);
  }

  const times = Array.from(timeMap.keys()).sort((a, b) => a - b);

  return times.map(t => {
    const group = timeMap.get(t) || [];
    const ethStats = calculateSummaryStatistics(group.map(g => g.ethanolConcentrationGperL));
    const gluStats = calculateSummaryStatistics(group.map(g => g.glucoseConcentrationGperL));
    const odStats = calculateSummaryStatistics(group.map(g => g.od600));
    const viaStats = calculateSummaryStatistics(group.map(g => g.viabilityPercent));

    return {
      timeHours: t,
      meanEthanol: ethStats.mean,
      sdEthanol: ethStats.sd,
      meanGlucose: gluStats.mean,
      sdGlucose: gluStats.sd,
      meanOD600: odStats.mean,
      sdOD600: odStats.sd,
      meanViability: viaStats.mean,
      sdViability: viaStats.sd,
      replicateCount: group.length
    };
  });
}
