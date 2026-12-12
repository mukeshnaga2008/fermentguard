import { describe, it, expect } from 'vitest';
import { 
  calculateEthanolYield, 
  calculateVolumetricProductivity, 
  calculateSummaryStatistics,
  THEORETICAL_MAX_YIELD_G_PER_G 
} from '../fermentationMath';

describe('Fermentation Math Engine', () => {
  it('calculates ethanol yield accurately from substrate consumption', () => {
    // Initial: 200 g/L glucose, 0 g/L ethanol
    // Final: 20 g/L glucose, 81 g/L ethanol
    // Delta S = 180 g/L, Delta P = 81 g/L
    // Yield = 81 / 180 = 0.450 g/g
    const res = calculateEthanolYield(200, 20, 0, 81);
    expect(res.yieldGperG).toBe(0.45);
    expect(res.glucoseConsumedGperL).toBe(180);
    expect(res.ethanolProducedGperL).toBe(81);
    expect(res.percentTheoreticalMax).toBeCloseTo((0.45 / THEORETICAL_MAX_YIELD_G_PER_G) * 100, 1);
    expect(res.warning).toBeUndefined();
  });

  it('flags yields exceeding theoretical maximum', () => {
    // 100 g/L consumed, 60 g/L ethanol produced => 0.600 g/g > 0.511 g/g
    const res = calculateEthanolYield(100, 0, 0, 60);
    expect(res.yieldGperG).toBe(0.60);
    expect(res.warning).toContain('exceeds Gay-Lussac theoretical maximum');
  });

  it('handles zero or negative substrate consumption gracefully', () => {
    const res = calculateEthanolYield(50, 60, 0, 10);
    expect(res.yieldGperG).toBe(0);
    expect(res.warning).toContain('No glucose consumption detected');
  });

  it('calculates volumetric productivity correctly', () => {
    // Pt = 72 g/L, P0 = 0 g/L over 36 hours => 2.00 g/L/h
    const res = calculateVolumetricProductivity(0, 72, 36);
    expect(res.volumetricProductivityGperLh).toBe(2.0);
    expect(res.timeDeltaHours).toBe(36);
    expect(res.ethanolDeltaGperL).toBe(72);
  });

  it('computes mean, sample SD, and 95% CI correctly', () => {
    const replicates = [84.0, 85.5, 85.2];
    const stats = calculateSummaryStatistics(replicates);
    expect(stats.n).toBe(3);
    expect(stats.mean).toBeCloseTo(84.9, 1);
    expect(stats.sd).toBeGreaterThan(0.5);
    expect(stats.isSmallSample).toBe(false);
    expect(stats.ci95Lower).toBeLessThan(stats.mean);
    expect(stats.ci95Upper).toBeGreaterThan(stats.mean);
  });

  it('flags small sample size when n < 3', () => {
    const stats = calculateSummaryStatistics([84.0, 85.0]);
    expect(stats.isSmallSample).toBe(true);
  });
});
