import { CandidateGene, ScoringWeights } from '../types';

export const DEFAULT_SCORING_WEIGHTS: ScoringWeights = {
  stressRelevance: 0.25,
  expressionReproducibility: 0.20,
  functionalEvidence: 0.20,
  biologicalPlausibility: 0.15,
  dataQuality: 0.10,
  tradeoffFeasibility: 0.10,
};

export interface CriterionContribution {
  criterion: keyof ScoringWeights;
  name: string;
  weight: number;
  rawScore: number; // 0.0 - 1.0 (or null if not assessed)
  weightedContribution: number; // weighted contribution to 0-100 score
  status: 'assessed' | 'not_assessed' | 'unsupported';
}

export interface CandidatePrioritizationResult {
  symbol: string;
  score: number; // 0.0 - 100.0
  isPreliminary: boolean;
  isAuditRequired: boolean;
  contributions: CriterionContribution[];
  missingCriteriaCount: number;
  notes: string;
}

export interface SensitivityItem {
  symbol: string;
  baseScore: number;
  baseRank: number;
  adjustedScore: number;
  adjustedRank: number;
  rankDelta: number;
}

/**
 * Validates and normalizes weights so they sum to 1.0
 */
export function normalizeWeights(weights: ScoringWeights): { normalized: ScoringWeights; isValid: boolean } {
  const sum = 
    Math.max(0, weights.stressRelevance) +
    Math.max(0, weights.expressionReproducibility) +
    Math.max(0, weights.functionalEvidence) +
    Math.max(0, weights.biologicalPlausibility) +
    Math.max(0, weights.dataQuality) +
    Math.max(0, weights.tradeoffFeasibility);

  if (sum <= 0) {
    return {
      normalized: { ...DEFAULT_SCORING_WEIGHTS },
      isValid: false
    };
  }

  return {
    normalized: {
      stressRelevance: Math.max(0, weights.stressRelevance) / sum,
      expressionReproducibility: Math.max(0, weights.expressionReproducibility) / sum,
      functionalEvidence: Math.max(0, weights.functionalEvidence) / sum,
      biologicalPlausibility: Math.max(0, weights.biologicalPlausibility) / sum,
      dataQuality: Math.max(0, weights.dataQuality) / sum,
      tradeoffFeasibility: Math.max(0, weights.tradeoffFeasibility) / sum,
    },
    isValid: true
  };
}

/**
 * Map candidate evidence profile to standardized 0.0 - 1.0 scores per criterion
 */
export function extractCriterionValues(candidate: CandidateGene): Record<keyof ScoringWeights, { value: number | null; status: 'assessed' | 'not_assessed' | 'unsupported' }> {
  // 1. Stress relevance
  let stressVal: number | null = null;
  let stressStatus: 'assessed' | 'not_assessed' | 'unsupported' = 'not_assessed';
  if (candidate.cellularCategory === 'membrane' || candidate.cellularCategory === 'proteostasis') {
    stressVal = 0.85;
    stressStatus = 'assessed';
  } else if (candidate.cellularCategory === 'metabolic') {
    stressVal = 0.70;
    stressStatus = 'assessed';
  } else {
    stressVal = 0.50;
    stressStatus = 'assessed';
  }

  // 2. Expression reproducibility (based on GSE44863 available values and magnitude)
  let exprVal: number | null = null;
  let exprStatus: 'assessed' | 'not_assessed' | 'unsupported' = 'not_assessed';
  const gse = candidate.dossier.gse44863Data;
  if (!gse || gse.availableValues === 0) {
    exprVal = null;
    exprStatus = 'not_assessed';
  } else {
    const mean1h = Math.abs(gse.mean_1h ?? 0);
    // Higher reproducible induction gives higher score
    exprVal = Math.min(1.0, Math.max(0.1, (mean1h / 4.0) * (gse.availableValues / 4.0)));
    exprStatus = 'assessed';
  }

  // 3. Functional evidence
  let funcVal: number | null = null;
  let funcStatus: 'assessed' | 'not_assessed' | 'unsupported' = 'not_assessed';
  if (candidate.evidenceCoverage === 'High') {
    funcVal = 0.90;
    funcStatus = 'assessed';
  } else if (candidate.evidenceCoverage === 'Medium') {
    funcVal = 0.65;
    funcStatus = 'assessed';
  } else if (candidate.evidenceCoverage === 'Preliminary') {
    funcVal = 0.45;
    funcStatus = 'assessed';
  } else {
    funcVal = null;
    funcStatus = 'not_assessed';
  }

  // 4. Biological plausibility
  let bioVal: number = 0.75; // All 14 targets have published mechanistic literature
  let bioStatus: 'assessed' | 'not_assessed' | 'unsupported' = 'assessed';
  if (candidate.dossier.potentialMechanism.length > 20) {
    bioVal = 0.85;
  }

  // 5. Data quality
  let dataVal: number | null = null;
  let dataStatus: 'assessed' | 'not_assessed' | 'unsupported' = 'not_assessed';
  if (gse && gse.availableValues === 4) {
    dataVal = 0.85;
    dataStatus = 'assessed';
  } else if (gse && gse.availableValues > 0) {
    dataVal = 0.50;
    dataStatus = 'assessed';
  } else {
    dataVal = null;
    dataStatus = 'not_assessed';
  }

  // 6. Tradeoff feasibility
  let tradeVal: number = 0.60;
  let tradeStatus: 'assessed' | 'not_assessed' | 'unsupported' = 'assessed';
  if (candidate.hasConflictingEvidence) {
    tradeVal = 0.25; // Severe tradeoff (e.g. FPS1 osmotic lysis, GPD1 yield loss, TPS1 stuck fermentation)
  } else if (candidate.potentialTradeoffs.includes('ATP burden') || candidate.potentialTradeoffs.includes('growth')) {
    tradeVal = 0.50;
  } else {
    tradeVal = 0.80;
  }

  return {
    stressRelevance: { value: stressVal, status: stressStatus },
    expressionReproducibility: { value: exprVal, status: exprStatus },
    functionalEvidence: { value: funcVal, status: funcStatus },
    biologicalPlausibility: { value: bioVal, status: bioStatus },
    dataQuality: { value: dataVal, status: dataStatus },
    tradeoffFeasibility: { value: tradeVal, status: tradeStatus }
  };
}

/**
 * Calculate transparent candidate score with contribution breakdown
 */
export function calculateCandidateScore(
  candidate: CandidateGene,
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS
): CandidatePrioritizationResult {
  const { normalized } = normalizeWeights(weights);
  const criterionValues = extractCriterionValues(candidate);

  const criteriaKeys: (keyof ScoringWeights)[] = [
    'stressRelevance',
    'expressionReproducibility',
    'functionalEvidence',
    'biologicalPlausibility',
    'dataQuality',
    'tradeoffFeasibility'
  ];

  const criteriaNames: Record<keyof ScoringWeights, string> = {
    stressRelevance: 'Relevance to Ethanol Stress',
    expressionReproducibility: 'Expression Reproducibility (GSE44863)',
    functionalEvidence: 'Strength of Functional Evidence',
    biologicalPlausibility: 'Mechanistic Biological Plausibility',
    dataQuality: 'Assay Completeness & Data Quality',
    tradeoffFeasibility: 'Trade-off & Fermentation Feasibility'
  };

  const contributions: CriterionContribution[] = [];
  let totalWeightedScore = 0;
  let totalAssessedWeight = 0;
  let missingCount = 0;

  for (const key of criteriaKeys) {
    const weight = normalized[key];
    const { value, status } = criterionValues[key];

    if (value !== null && status === 'assessed') {
      const contribution = value * weight * 100;
      totalWeightedScore += contribution;
      totalAssessedWeight += weight;
      contributions.push({
        criterion: key,
        name: criteriaNames[key],
        weight: Math.round(weight * 100) / 100,
        rawScore: Math.round(value * 100) / 100,
        weightedContribution: Math.round(contribution * 10) / 10,
        status: 'assessed'
      });
    } else {
      missingCount++;
      contributions.push({
        criterion: key,
        name: criteriaNames[key],
        weight: Math.round(weight * 100) / 100,
        rawScore: 0,
        weightedContribution: 0,
        status: status
      });
    }
  }

  // Renormalize if some criteria were missing/unassessed so missingness does NOT silently become zero-quality biology
  let finalScore = 0;
  if (totalAssessedWeight > 0) {
    finalScore = (totalWeightedScore / totalAssessedWeight);
  }

  const roundedFinal = Math.round(finalScore * 10) / 10;

  return {
    symbol: candidate.symbol,
    score: roundedFinal,
    isPreliminary: candidate.preliminaryScore !== undefined,
    isAuditRequired: candidate.scoreVerificationStatus.includes('AUDIT REQUIRED') || candidate.scoreVerificationStatus === 'PENDING_AUDIT',
    contributions,
    missingCriteriaCount: missingCount,
    notes: missingCount > 0 
      ? `${missingCount} criteria not assessed or missing empirical data. Score normalized over assessed dimensions.`
      : 'All 6 criteria evaluated based on documented evidence.'
  };
}

/**
 * Conduct sensitivity analysis by shifting a specific criterion weight by delta (+20% / -20%)
 */
export function runSensitivityAnalysis(
  candidates: CandidateGene[],
  baseWeights: ScoringWeights = DEFAULT_SCORING_WEIGHTS,
  adjustedWeights: ScoringWeights
): SensitivityItem[] {
  // Base rankings
  const baseResults = candidates.map(c => {
    // If candidate has preliminary score preserved, use it as baseline
    const baseScore = c.preliminaryScore !== undefined 
      ? c.preliminaryScore 
      : calculateCandidateScore(c, baseWeights).score;
    return { symbol: c.symbol, baseScore };
  });

  baseResults.sort((a, b) => b.baseScore - a.baseScore);
  const baseRankMap = new Map<string, number>();
  baseResults.forEach((r, idx) => baseRankMap.set(r.symbol, idx + 1));

  // Adjusted rankings
  const adjustedResults = candidates.map(c => {
    const calc = calculateCandidateScore(c, adjustedWeights);
    return { symbol: c.symbol, adjustedScore: calc.score };
  });

  adjustedResults.sort((a, b) => b.adjustedScore - a.adjustedScore);
  const adjustedRankMap = new Map<string, number>();
  adjustedResults.forEach((r, idx) => adjustedRankMap.set(r.symbol, idx + 1));

  return candidates.map(c => {
    const baseScore = baseResults.find(b => b.symbol === c.symbol)?.baseScore ?? 0;
    const baseRank = baseRankMap.get(c.symbol) ?? 0;
    const adjustedScore = adjustedResults.find(a => a.symbol === c.symbol)?.adjustedScore ?? 0;
    const adjustedRank = adjustedRankMap.get(c.symbol) ?? 0;
    return {
      symbol: c.symbol,
      baseScore: Math.round(baseScore * 10) / 10,
      baseRank,
      adjustedScore: Math.round(adjustedScore * 10) / 10,
      adjustedRank,
      rankDelta: baseRank - adjustedRank // Positive = improved rank, Negative = dropped rank
    };
  }).sort((a, b) => a.baseRank - b.baseRank);
}
