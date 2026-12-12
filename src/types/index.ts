// Scientific Data Models & Type Definitions for FermentGuard

export type CellularCategory = 'membrane' | 'proteostasis' | 'metabolic' | 'regulatory';

export type ScoreVerificationStatus = 
  | 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED'
  | 'PENDING_AUDIT'
  | 'VERIFIED';

export type ExperimentalStatus = 
  | 'NOT_TESTED'
  | 'PROPOSED_FOR_VALIDATION'
  | 'IN_PROGRESS'
  | 'EXPERIMENTALLY_TESTED';

export type EvidenceCoverage = 'High' | 'Medium' | 'Low' | 'Preliminary' | 'Needs investigation';

export interface GeneDossier {
  functionSummary: string;
  relevantLiterature: {
    title: string;
    doi: string;
    finding: string;
    url?: string;
  }[];
  gse44863Data?: {
    pe35m_1h?: number;
    temo_1h?: number;
    pe35m_expo?: number;
    temo_expo?: number;
    mean_1h?: number;
    mean_expo?: number;
    availableValues: number;
  };
  expressionEvidence: string;
  geneticInterventionEvidence: string;
  potentialMechanism: string;
  contradictoryOrUncertainFindings: string;
  possibleExperimentalHypothesis: string;
  proposedValidationApproach: string;
  potentialFitnessAndProductionTradeoffs: string;
  references: {
    citation: string;
    doi?: string;
    type: 'Peer-reviewed paper' | 'Dataset' | 'Review' | 'Computational prediction' | 'Hypothesis';
    verified: boolean;
  }[];
}

export interface CandidateGene {
  symbol: string;
  systematicId: string;
  organism: 'Saccharomyces cerevisiae';
  biologicalRole: string;
  cellularCategory: CellularCategory;
  preliminaryScore?: number; // Only 8 candidates have preliminary scores!
  scoreVerificationStatus: ScoreVerificationStatus;
  experimentalStatus: ExperimentalStatus;
  evidenceCoverage: EvidenceCoverage;
  potentialTradeoffs: string;
  lastReviewed: string;
  hasConflictingEvidence: boolean;
  requiresReview: boolean;
  dossier: GeneDossier;
}

export interface ScoringWeights {
  stressRelevance: number; // e.g. 0.25
  expressionReproducibility: number; // e.g. 0.20
  functionalEvidence: number; // e.g. 0.20
  biologicalPlausibility: number; // e.g. 0.15
  dataQuality: number; // e.g. 0.10
  tradeoffFeasibility: number; // e.g. 0.10
}

export interface DatasetFileInventory {
  name: string;
  size: string;
  type: string;
  isSourceImmutable: boolean;
}

export interface DatasetRecord {
  accession: string;
  database: 'GEO' | 'SRA' | 'ArrayExpress' | 'Internal Lab';
  studyTitle: string;
  organism: string;
  experimentalDesign: string;
  sampleIdentifiers: string[];
  conditions: string[];
  assayType: string;
  measurementType: string;
  sourceUrl: string;
  downloadStatus: 'REGISTERED_PENDING_VERIFICATION' | 'DOWNLOADED' | 'CLEANED' | 'ANALYZED';
  fileInventory: DatasetFileInventory[];
  metadataCompleteness: number; // 0-100%
  missingValueSummary: string;
  analysisStatus: 'NOT_STARTED' | 'EXPLORATORY_DONE' | 'DIFFERENTIAL_EXPRESSION_DONE' | 'UNSUPPORTED_DATA_FORMAT';
  dateRetrieved: string;
  dataProvenance: string;
}

export type ProtocolLifecycle = 
  | 'draft'
  | 'under_review'
  | 'approved'
  | 'in_progress'
  | 'completed'
  | 'results_pending'
  | 'archived';

export interface ExperimentalProtocol {
  id: string;
  version: string;
  title: string;
  researchQuestion: string;
  targetGene: string;
  biologicalRationale: string;
  strainBackground: string;
  experimentalGroups: string[];
  controlConditions: string;
  biologicalReplicates: number;
  ethanolStressConditions: string; // User-justified concentration & time
  measurementEndpoints: string[];
  samplingSchedule: string;
  analyticalMethods: string;
  statisticalPlan: string;
  inclusionExclusionCriteria: string;
  qualityControlChecks: string;
  safetyRequirements: string;
  responsibleReviewer: string;
  lifecycleState: ProtocolLifecycle;
  createdAt: string;
  updatedAt: string;
  resultsRecorded: boolean;
}

export interface FermentationMeasurement {
  id: string;
  protocolId: string;
  strain: string;
  condition: string;
  replicateId: string;
  timeHours: number;
  ethanolConcentrationGperL: number; // g/L
  glucoseConcentrationGperL: number; // g/L
  od600: number; // Optical density at 600 nm
  viabilityPercent: number; // % viable cells via CFU / PI
  ethanolYieldGperG: number; // g ethanol / g glucose consumed
  volumetricProductivityGperLh: number; // g/L/h
  isDemonstrationData: boolean;
  instrument: string;
  operator: string;
  timestamp: string;
}

export interface FacilityZone {
  id: number;
  name: string;
  code: string;
  role: string;
  purpose: string;
  equipment: string[];
  status: 'operational' | 'monitoring' | 'proposed_validation' | 'idle';
  associatedDatasets: string[];
  associatedProtocols: string[];
  sensorReadouts: {
    metric: string;
    value: string;
    unit?: string;
    isSimulated: boolean;
  }[];
  position: [number, number, number];
  linkedModule: string;
}

export type EvidenceType = 
  | 'Research paper'
  | 'Review article'
  | 'Public dataset'
  | 'Dataset-derived observation'
  | 'Computational result'
  | 'Experimental protocol'
  | 'Experimental measurement'
  | 'Statistical report'
  | 'Technical documentation'
  | 'Prototype screenshot'
  | 'Unverified claim';

export interface EvidenceRecord {
  id: string;
  title: string;
  evidenceType: EvidenceType;
  sourceUrlOrDoi: string;
  authorOrOrganization: string;
  publicationDate: string;
  accessDate: string;
  organism: string;
  relevantGene: string;
  researchQuestion: string;
  findingSummary: string;
  exactPassage: string;
  methodology: string;
  limitations: string;
  evidenceStatus: 'Verified' | 'Preliminary' | 'Pending review' | 'Unverified';
  reviewer: string;
  linkedClaimId?: string;
}

export type ClaimStatus = 
  | 'Supported by literature'
  | 'Supported by computational analysis'
  | 'Supported by project experiments'
  | 'Partially supported'
  | 'Conflicting evidence'
  | 'Hypothesis only'
  | 'Not verified';

export interface ScientificClaim {
  id: string;
  claimText: string;
  gene: string;
  status: ClaimStatus;
  supportingEvidenceIds: string[];
  contradictoryEvidenceIds: string[];
  confidenceRationale: string;
  remainingGaps: string;
  relatedExperiment: string;
  finalDisposition: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  phase: string;
  status: 'completed' | 'in_progress' | 'planned' | 'blocked' | 'unverified';
  owner: string;
  dueDate: string;
  dependencies: string[];
  completionCriteria: string;
  notes: string;
  linkedEvidenceCount: number;
}
