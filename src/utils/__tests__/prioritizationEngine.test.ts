import { describe, it, expect } from 'vitest';
import { 
  normalizeWeights, 
  calculateCandidateScore, 
  runSensitivityAnalysis,
  DEFAULT_SCORING_WEIGHTS 
} from '../prioritizationEngine';
import { INITIAL_CANDIDATE_GENES } from '../../data/seedData';

describe('Prioritization Engine', () => {
  it('normalizes arbitrary non-negative weights to sum to 1.0', () => {
    const raw = {
      stressRelevance: 2,
      expressionReproducibility: 2,
      functionalEvidence: 2,
      biologicalPlausibility: 2,
      dataQuality: 1,
      tradeoffFeasibility: 1,
    };
    const { normalized, isValid } = normalizeWeights(raw);
    expect(isValid).toBe(true);
    const sum = Object.values(normalized).reduce((a, b) => a + b, 0);
    expect(sum).toBeCloseTo(1.0, 5);
    expect(normalized.stressRelevance).toBeCloseTo(0.2, 5);
  });

  it('preserves preliminary scores when present and flags audit requirement', () => {
    const pdr18 = INITIAL_CANDIDATE_GENES.find(g => g.symbol === 'PDR18')!;
    expect(pdr18.preliminaryScore).toBe(84.21);
    expect(pdr18.scoreVerificationStatus).toContain('AUDIT REQUIRED');

    const result = calculateCandidateScore(pdr18);
    expect(result.isPreliminary).toBe(true);
    expect(result.isAuditRequired).toBe(true);
    expect(result.contributions.length).toBe(6);
  });

  it('accurately distinguishes missing data from zero biological quality', () => {
    const ctt1 = INITIAL_CANDIDATE_GENES.find(g => g.symbol === 'CTT1')!;
    const result = calculateCandidateScore(ctt1);
    
    // CTT1 lacks GSE44863 data (0 values available)
    const exprContrib = result.contributions.find(c => c.criterion === 'expressionReproducibility')!;
    expect(exprContrib.status).toBe('not_assessed');
    expect(result.missingCriteriaCount).toBeGreaterThan(0);
    expect(result.notes).toContain('not assessed');
  });

  it('runs sensitivity analysis and tracks rank deltas', () => {
    const adjustedWeights = {
      ...DEFAULT_SCORING_WEIGHTS,
      tradeoffFeasibility: 0.50 // heavily penalize trade-offs
    };
    const sensitivity = runSensitivityAnalysis(INITIAL_CANDIDATE_GENES, DEFAULT_SCORING_WEIGHTS, adjustedWeights);
    expect(sensitivity.length).toBe(INITIAL_CANDIDATE_GENES.length);
    expect(sensitivity[0].baseRank).toBe(1);
    // FPS1 has severe trade-off (osmotic sensitivity); check that rank delta is recorded
    const fps1 = sensitivity.find(s => s.symbol === 'FPS1');
    expect(fps1).toBeDefined();
    expect(typeof fps1?.rankDelta).toBe('number');
  });
});
