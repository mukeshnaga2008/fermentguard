import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  CandidateGene, 
  ScoringWeights, 
  DatasetRecord, 
  ExperimentalProtocol, 
  FermentationMeasurement, 
  FacilityZone, 
  EvidenceRecord, 
  ScientificClaim, 
  ProjectMilestone 
} from '../types';
import { 
  INITIAL_CANDIDATE_GENES, 
  INITIAL_DATASETS, 
  INITIAL_FACILITY_ZONES, 
  INITIAL_EVIDENCE_RECORDS, 
  INITIAL_CLAIMS, 
  INITIAL_PROTOCOLS, 
  INITIAL_MILESTONES, 
  DEMO_FERMENTATION_DATA 
} from '../data/seedData';
import { DEFAULT_SCORING_WEIGHTS } from '../utils/prioritizationEngine';

export interface ActivityEvent {
  id: string;
  timestamp: string;
  action: string;
  category: 'Evidence' | 'Prioritization' | 'Dataset' | 'Protocol' | 'Fermentation' | 'System';
  details: string;
}

export interface ResearchAlert {
  id: string;
  type: 'warning' | 'info' | 'critical';
  title: string;
  message: string;
  link: string;
}

interface ResearchWorkspaceContextType {
  candidateGenes: CandidateGene[];
  scoringWeights: ScoringWeights;
  datasets: DatasetRecord[];
  protocols: ExperimentalProtocol[];
  fermentationMeasurements: FermentationMeasurement[];
  useDemonstrationData: boolean;
  facilityZones: FacilityZone[];
  evidenceRecords: EvidenceRecord[];
  claims: ScientificClaim[];
  milestones: ProjectMilestone[];
  activityLog: ActivityEvent[];
  alerts: ResearchAlert[];
  
  // Actions
  updateCandidateGene: (symbol: string, updates: Partial<CandidateGene>) => void;
  updateScoringWeights: (weights: ScoringWeights) => void;
  addDataset: (dataset: DatasetRecord) => void;
  addProtocol: (protocol: ExperimentalProtocol) => void;
  updateProtocol: (id: string, updates: Partial<ExperimentalProtocol>) => void;
  addMeasurement: (measurement: FermentationMeasurement) => void;
  setUseDemonstrationData: (enabled: boolean) => void;
  addEvidenceRecord: (record: EvidenceRecord) => void;
  addClaim: (claim: ScientificClaim) => void;
  updateMilestone: (id: string, updates: Partial<ProjectMilestone>) => void;
  resetWorkspaceToDefault: () => void;
  exportWorkspaceJson: () => string;
  importWorkspaceJson: (json: string) => boolean;
}

const STORAGE_KEY = 'fermentguard_workspace_state_v1';

const ResearchWorkspaceContext = createContext<ResearchWorkspaceContextType | undefined>(undefined);

export const ResearchWorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [candidateGenes, setCandidateGenes] = useState<CandidateGene[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_genes`);
    return saved ? JSON.parse(saved) : INITIAL_CANDIDATE_GENES;
  });

  const [scoringWeights, setScoringWeights] = useState<ScoringWeights>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_weights`);
    return saved ? JSON.parse(saved) : DEFAULT_SCORING_WEIGHTS;
  });

  const [datasets, setDatasets] = useState<DatasetRecord[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_datasets`);
    return saved ? JSON.parse(saved) : INITIAL_DATASETS;
  });

  const [protocols, setProtocols] = useState<ExperimentalProtocol[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_protocols`);
    return saved ? JSON.parse(saved) : INITIAL_PROTOCOLS;
  });

  const [fermentationMeasurements, setFermentationMeasurements] = useState<FermentationMeasurement[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_measurements`);
    return saved ? JSON.parse(saved) : [];
  });

  const [useDemonstrationData, setUseDemonstrationDataState] = useState<boolean>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_use_demo`);
    return saved ? JSON.parse(saved) : false; // Default: FALSE, prioritize genuine project records!
  });

  const [facilityZones, setFacilityZones] = useState<FacilityZone[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_zones`);
    return saved ? JSON.parse(saved) : INITIAL_FACILITY_ZONES;
  });

  const [evidenceRecords, setEvidenceRecords] = useState<EvidenceRecord[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_evidence`);
    return saved ? JSON.parse(saved) : INITIAL_EVIDENCE_RECORDS;
  });

  const [claims, setClaims] = useState<ScientificClaim[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_claims`);
    return saved ? JSON.parse(saved) : INITIAL_CLAIMS;
  });

  const [milestones, setMilestones] = useState<ProjectMilestone[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_milestones`);
    return saved ? JSON.parse(saved) : INITIAL_MILESTONES;
  });

  const [activityLog, setActivityLog] = useState<ActivityEvent[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_activity`);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'ACT-001',
        timestamp: new Date().toISOString(),
        action: 'Workspace Initialized',
        category: 'System',
        details: 'Loaded 14 candidate genes, 8 preliminary scores, GSE44863 metadata, and 10 facility zones.'
      }
    ];
  });

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_genes`, JSON.stringify(candidateGenes));
  }, [candidateGenes]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_weights`, JSON.stringify(scoringWeights));
  }, [scoringWeights]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_datasets`, JSON.stringify(datasets));
  }, [datasets]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_protocols`, JSON.stringify(protocols));
  }, [protocols]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_measurements`, JSON.stringify(fermentationMeasurements));
  }, [fermentationMeasurements]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_use_demo`, JSON.stringify(useDemonstrationData));
  }, [useDemonstrationData]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_zones`, JSON.stringify(facilityZones));
  }, [facilityZones]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_evidence`, JSON.stringify(evidenceRecords));
  }, [evidenceRecords]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_claims`, JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_milestones`, JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_activity`, JSON.stringify(activityLog));
  }, [activityLog]);

  const logActivity = (action: string, category: ActivityEvent['category'], details: string) => {
    const newEvent: ActivityEvent = {
      id: `ACT-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action,
      category,
      details
    };
    setActivityLog(prev => [newEvent, ...prev.slice(0, 49)]); // keep last 50 events
  };

  const updateCandidateGene = (symbol: string, updates: Partial<CandidateGene>) => {
    setCandidateGenes(prev => prev.map(g => g.symbol === symbol ? { ...g, ...updates } : g));
    logActivity(`Candidate ${symbol} Updated`, 'Prioritization', `Updated fields: ${Object.keys(updates).join(', ')}`);
  };

  const updateScoringWeights = (weights: ScoringWeights) => {
    setScoringWeights(weights);
    logActivity('Prioritization Weights Adjusted', 'Prioritization', 'Recalculated multi-criteria weighting matrix.');
  };

  const addDataset = (dataset: DatasetRecord) => {
    setDatasets(prev => [dataset, ...prev]);
    logActivity(`Dataset Registered: ${dataset.accession}`, 'Dataset', dataset.studyTitle);
  };

  const addProtocol = (protocol: ExperimentalProtocol) => {
    setProtocols(prev => [protocol, ...prev]);
    logActivity(`Protocol Created: ${protocol.id}`, 'Protocol', protocol.title);
  };

  const updateProtocol = (id: string, updates: Partial<ExperimentalProtocol>) => {
    setProtocols(prev => prev.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p));
    logActivity(`Protocol Updated: ${id}`, 'Protocol', `Status: ${updates.lifecycleState || 'Updated'}`);
  };

  const addMeasurement = (measurement: FermentationMeasurement) => {
    setFermentationMeasurements(prev => [...prev, measurement]);
    logActivity(`Measurement Recorded (${measurement.strain})`, 'Fermentation', `Time ${measurement.timeHours}h: ${measurement.ethanolConcentrationGperL} g/L ethanol`);
  };

  const setUseDemonstrationData = (enabled: boolean) => {
    setUseDemonstrationDataState(enabled);
    logActivity(
      enabled ? 'Demonstration Data Activated' : 'Project Data Mode Active',
      'System',
      enabled ? 'Loaded labeled simulated fermentation curves for testing visualization.' : 'Switched to physical project measurements.'
    );
  };

  const addEvidenceRecord = (record: EvidenceRecord) => {
    setEvidenceRecords(prev => [record, ...prev]);
    logActivity(`Evidence Record Added: ${record.id}`, 'Evidence', `${record.evidenceType}: ${record.title}`);
  };

  const addClaim = (claim: ScientificClaim) => {
    setClaims(prev => [claim, ...prev]);
    logActivity(`Scientific Claim Registered: ${claim.id}`, 'Evidence', claim.claimText);
  };

  const updateMilestone = (id: string, updates: Partial<ProjectMilestone>) => {
    setMilestones(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
    logActivity(`Milestone Updated: ${id}`, 'System', `Status changed to ${updates.status}`);
  };

  const resetWorkspaceToDefault = () => {
    setCandidateGenes(INITIAL_CANDIDATE_GENES);
    setScoringWeights(DEFAULT_SCORING_WEIGHTS);
    setDatasets(INITIAL_DATASETS);
    setProtocols(INITIAL_PROTOCOLS);
    setFermentationMeasurements([]);
    setUseDemonstrationDataState(false);
    setFacilityZones(INITIAL_FACILITY_ZONES);
    setEvidenceRecords(INITIAL_EVIDENCE_RECORDS);
    setClaims(INITIAL_CLAIMS);
    setMilestones(INITIAL_MILESTONES);
    logActivity('Workspace Reset', 'System', 'Restored all modules to pristine GENEHACK seed records.');
  };

  const exportWorkspaceJson = (): string => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      candidateGenes,
      scoringWeights,
      datasets,
      protocols,
      fermentationMeasurements,
      useDemonstrationData,
      evidenceRecords,
      claims,
      milestones,
      activityLog
    };
    return JSON.stringify(data, null, 2);
  };

  const importWorkspaceJson = (json: string): boolean => {
    try {
      const data = JSON.parse(json);
      if (data.candidateGenes) setCandidateGenes(data.candidateGenes);
      if (data.scoringWeights) setScoringWeights(data.scoringWeights);
      if (data.datasets) setDatasets(data.datasets);
      if (data.protocols) setProtocols(data.protocols);
      if (data.fermentationMeasurements) setFermentationMeasurements(data.fermentationMeasurements);
      if (data.evidenceRecords) setEvidenceRecords(data.evidenceRecords);
      if (data.claims) setClaims(data.claims);
      if (data.milestones) setMilestones(data.milestones);
      logActivity('Workspace Imported', 'System', 'Imported research records from external JSON backup.');
      return true;
    } catch (e) {
      console.error('Failed to import JSON', e);
      return false;
    }
  };

  // Derive genuine alerts dynamically from state
  const alerts: ResearchAlert[] = [];

  // Check preliminary scores needing audit
  const unverifiedScoreCount = candidateGenes.filter(g => g.preliminaryScore !== undefined && g.scoreVerificationStatus.includes('AUDIT REQUIRED')).length;
  if (unverifiedScoreCount > 0) {
    alerts.push({
      id: 'ALT-SCORES-AUDIT',
      type: 'warning',
      title: 'Preliminary Candidate Scores Require Audit',
      message: `${unverifiedScoreCount} candidate genes hold preliminary prioritization scores that require scoring method documentation and peer audit.`,
      link: '/genes'
    });
  }

  // Check pending candidates
  const pendingCount = candidateGenes.filter(g => g.preliminaryScore === undefined).length;
  if (pendingCount > 0) {
    alerts.push({
      id: 'ALT-PENDING-SCORES',
      type: 'info',
      title: 'Unscored Candidates Pending Evidence Intake',
      message: `${pendingCount} candidates (including HAC1, OLE1, GPD1, YAP1, CTT1) display pending score status until evidence curation is completed.`,
      link: '/genes'
    });
  }

  // Check GSE44863 data completeness
  const ctt1 = candidateGenes.find(g => g.symbol === 'CTT1');
  if (ctt1 && (!ctt1.dossier.gse44863Data || ctt1.dossier.gse44863Data.availableValues === 0)) {
    alerts.push({
      id: 'ALT-CTT1-MISSING',
      type: 'info',
      title: 'Platform Missing Value: CTT1',
      message: 'Microarray probe data for CTT1 is missing in GSE44863; independent RT-qPCR validation is recommended.',
      link: '/datasets'
    });
  }

  // Check physical fermentation data status
  if (fermentationMeasurements.length === 0 && !useDemonstrationData) {
    alerts.push({
      id: 'ALT-NO-WETLAB-DATA',
      type: 'info',
      title: 'Physical Fermentation Data Awaiting Entry',
      message: 'No physical fermentation measurements entered yet for PRT-2026-001. You can review the protocol or toggle labeled demonstration curves.',
      link: '/analytics'
    });
  }

  // Check protocol approval status
  const draftProtocols = protocols.filter(p => p.lifecycleState === 'draft' || p.lifecycleState === 'under_review').length;
  if (draftProtocols > 0) {
    alerts.push({
      id: 'ALT-DRAFT-PROTOCOLS',
      type: 'info',
      title: 'Protocols Under Review',
      message: `${draftProtocols} research protocol(s) currently await formal reviewer sign-off.`,
      link: '/planner'
    });
  }

  return (
    <ResearchWorkspaceContext.Provider
      value={{
        candidateGenes,
        scoringWeights,
        datasets,
        protocols,
        fermentationMeasurements: useDemonstrationData ? DEMO_FERMENTATION_DATA : fermentationMeasurements,
        useDemonstrationData,
        facilityZones,
        evidenceRecords,
        claims,
        milestones,
        activityLog,
        alerts,
        updateCandidateGene,
        updateScoringWeights,
        addDataset,
        addProtocol,
        updateProtocol,
        addMeasurement,
        setUseDemonstrationData,
        addEvidenceRecord,
        addClaim,
        updateMilestone,
        resetWorkspaceToDefault,
        exportWorkspaceJson,
        importWorkspaceJson
      }}
    >
      {children}
    </ResearchWorkspaceContext.Provider>
  );
};

export const useResearchWorkspace = () => {
  const context = useContext(ResearchWorkspaceContext);
  if (!context) {
    throw new Error('useResearchWorkspace must be used within a ResearchWorkspaceProvider');
  }
  return context;
};
