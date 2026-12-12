import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Dna, 
  Search, 
  Filter, 
  Download, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ExternalLink, 
  Sliders, 
  FileText, 
  FlaskConical, 
  ChevronRight, 
  X, 
  Info,
  ShieldAlert,
  ArrowUpDown
} from 'lucide-react';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';
import { CandidateGene, ScoringWeights } from '../types';
import { 
  calculateCandidateScore, 
  runSensitivityAnalysis, 
  DEFAULT_SCORING_WEIGHTS,
  normalizeWeights 
} from '../utils/prioritizationEngine';

export const GeneIntelligence: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { candidateGenes, scoringWeights, updateScoringWeights } = useResearchWorkspace();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortField, setSortField] = useState<'symbol' | 'score' | 'evidence'>('score');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [showPrioritizationModal, setShowPrioritizationModal] = useState<boolean>(false);
  const [showSensitivityView, setShowSensitivityView] = useState<boolean>(false);

  // Selected gene for 12-section research dossier
  const selectedSymbol = searchParams.get('selected');
  const selectedGene = useMemo(() => {
    return candidateGenes.find(g => g.symbol === selectedSymbol) || null;
  }, [candidateGenes, selectedSymbol]);

  // Temporary weights for slider tuning
  const [tempWeights, setTempWeights] = useState<ScoringWeights>(scoringWeights);

  // Filter and sort genes
  const filteredGenes = useMemo(() => {
    return candidateGenes.filter(g => {
      const matchesSearch = 
        g.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.systematicId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.biologicalRole.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = filterCategory === 'all' || g.cellularCategory === filterCategory;

      let matchesStatus = true;
      if (filterStatus === 'scored') matchesStatus = g.preliminaryScore !== undefined;
      else if (filterStatus === 'pending') matchesStatus = g.preliminaryScore === undefined;
      else if (filterStatus === 'proposed') matchesStatus = g.experimentalStatus === 'PROPOSED_FOR_VALIDATION';
      else if (filterStatus === 'conflicts') matchesStatus = g.hasConflictingEvidence;
      else if (filterStatus === 'audit_required') matchesStatus = g.requiresReview;

      return matchesSearch && matchesCat && matchesStatus;
    }).sort((a, b) => {
      let comp = 0;
      if (sortField === 'symbol') {
        comp = a.symbol.localeCompare(b.symbol);
      } else if (sortField === 'score') {
        const scoreA = a.preliminaryScore ?? -1;
        const scoreB = b.preliminaryScore ?? -1;
        comp = scoreA - scoreB;
      } else if (sortField === 'evidence') {
        comp = a.evidenceCoverage.localeCompare(b.evidenceCoverage);
      }
      return sortAsc ? comp : -comp;
    });
  }, [candidateGenes, searchQuery, filterCategory, filterStatus, sortField, sortAsc]);

  // Export gene table to CSV
  const exportCsv = () => {
    const headers = [
      'Gene_Symbol',
      'Systematic_ID',
      'Organism',
      'Biological_Role',
      'Cellular_Category',
      'Preliminary_Score',
      'Score_Verification_Status',
      'Experimental_Status',
      'Evidence_Coverage',
      'Potential_Tradeoffs',
      'Last_Reviewed'
    ];

    const rows = candidateGenes.map(g => [
      g.symbol,
      g.systematicId,
      g.organism,
      `"${g.biologicalRole.replace(/"/g, '""')}"`,
      g.cellularCategory,
      g.preliminaryScore ?? 'PENDING_AUDIT',
      `"${g.scoreVerificationStatus}"`,
      g.experimentalStatus,
      g.evidenceCoverage,
      `"${g.potentialTradeoffs.replace(/"/g, '""')}"`,
      g.lastReviewed
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FermentGuard_Candidate_Genes_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSelectGene = (symbol: string) => {
    setSearchParams({ selected: symbol });
  };

  const handleCloseDossier = () => {
    setSearchParams({});
  };

  const sensitivityResults = useMemo(() => {
    return runSensitivityAnalysis(candidateGenes, scoringWeights, tempWeights);
  }, [candidateGenes, scoringWeights, tempWeights]);

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <Dna className="w-6 h-6 text-cyan" />
            Gene Intelligence & Target Prioritization
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Systematic evidence evaluation for 14 <em>S. cerevisiae</em> candidate genes under ethanol challenge.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPrioritizationModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-cyan/15 hover:bg-cyan/25 border border-cyan/40 text-cyan text-xs font-semibold shadow-glow-cyan transition-colors"
          >
            <Sliders className="w-4 h-4" />
            <span>Prioritization Framework</span>
          </button>
          <button
            onClick={exportCsv}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-surface-border hover:border-slate-500 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Preliminary Score Scientific Disclaimer Alert */}
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold tracking-wide">
            AUDIT STATUS: PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED
          </div>
          <p className="text-slate-300 leading-relaxed">
            Only the 8 candidates with documented initial preliminary values (PDR18, SYM1, FPS1, ETP1, TPS1, HSP104, HSP12, STF2) are scored. The remaining 6 candidates (HAC1, OLE1, MSN4, GPD1, YAP1, CTT1) display <strong>PENDING AUDIT</strong> status. These preliminary scores represent screening aids, not proof of gene causality or validated fermentation outcomes.
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="p-4 rounded-xl bg-surface border border-surface-border flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search gene symbol, systematic ID, role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-navy-900 border border-surface-border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-cyan"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Category filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Category:</span>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-navy-900 border border-surface-border rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan"
            >
              <option value="all">All Categories</option>
              <option value="membrane">Membrane & Lipid</option>
              <option value="proteostasis">Proteostasis & Chaperones</option>
              <option value="metabolic">Metabolic & Redox</option>
              <option value="regulatory">Regulatory</option>
            </select>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Filter:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-navy-900 border border-surface-border rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan"
            >
              <option value="all">All Candidates (14)</option>
              <option value="scored">Preliminary Scored (8)</option>
              <option value="pending">Pending Audit (6)</option>
              <option value="proposed">Proposed for Validation</option>
              <option value="conflicts">Conflicting Evidence</option>
              <option value="audit_required">Requires Review</option>
            </select>
          </div>

          {/* Sort toggle */}
          <button
            onClick={() => setSortAsc(!sortAsc)}
            className="p-1.5 bg-navy-900 border border-surface-border rounded-lg text-slate-400 hover:text-white"
            title={`Toggle sort order (${sortAsc ? 'Ascending' : 'Descending'})`}
          >
            <ArrowUpDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Candidate Gene Table */}
      <div className="rounded-xl bg-surface border border-surface-border overflow-hidden shadow-panel">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-surface-border bg-navy-950/80 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => { setSortField('symbol'); setSortAsc(!sortAsc); }}>
                  Gene Symbol
                </th>
                <th className="py-3 px-3">Systematic ID</th>
                <th className="py-3 px-4">Proposed Biological Role</th>
                <th className="py-3 px-3">GSE44863 Data</th>
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => { setSortField('score'); setSortAsc(!sortAsc); }}>
                  Provisional Score
                </th>
                <th className="py-3 px-3">Audit Status</th>
                <th className="py-3 px-3">Validation Status</th>
                <th className="py-3 px-4">Potential Risks / Trade-offs</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {filteredGenes.map((gene) => {
                const isSelected = selectedGene?.symbol === gene.symbol;
                const hasScore = gene.preliminaryScore !== undefined;

                return (
                  <tr
                    key={gene.symbol}
                    onClick={() => handleSelectGene(gene.symbol)}
                    className={`hover:bg-surface-hover/70 transition-colors cursor-pointer ${
                      isSelected ? 'bg-cyan/10 border-l-2 border-cyan' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-sm text-cyan flex items-center gap-2">
                      <span>{gene.symbol}</span>
                      {gene.hasConflictingEvidence && (
                        <span title="Contains conflicting or high-risk evidence" className="text-amber-400">
                          <AlertTriangle className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-slate-400">
                      {gene.systematicId}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 max-w-xs truncate" title={gene.biologicalRole}>
                      {gene.biologicalRole}
                    </td>
                    <td className="py-3.5 px-3">
                      {gene.dossier.gse44863Data && gene.dossier.gse44863Data.availableValues > 0 ? (
                        <span className="font-mono text-xs text-teal">
                          {gene.dossier.gse44863Data.mean_1h !== undefined
                            ? `${gene.dossier.gse44863Data.mean_1h > 0 ? '+' : ''}${gene.dossier.gse44863Data.mean_1h} log2`
                            : `${gene.dossier.gse44863Data.mean_expo} log2 (expo)`}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500 italic">No probe data</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      {hasScore ? (
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-white text-sm">
                            {gene.preliminaryScore}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">/100</span>
                        </div>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono text-[10px]">
                          Pending Audit
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      {hasScore ? (
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-medium">
                          PRELIMINARY
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-navy-800 text-slate-400 border border-surface-border text-[10px] font-mono">
                          AUDIT PENDING
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                        gene.experimentalStatus === 'PROPOSED_FOR_VALIDATION'
                          ? 'bg-cyan/20 text-cyan border border-cyan/40'
                          : 'bg-navy-800 text-slate-400'
                      }`}>
                        {gene.experimentalStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 max-w-xs truncate" title={gene.potentialTradeoffs}>
                      {gene.potentialTradeoffs}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectGene(gene.symbol);
                        }}
                        className="px-2.5 py-1 rounded bg-navy-900 hover:bg-navy-800 text-cyan text-xs font-semibold border border-surface-border flex items-center gap-1 ml-auto"
                      >
                        <span>Dossier</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed 12-Section Research Dossier Modal / Drawer */}
      {selectedGene && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-4xl bg-navy-900 border border-surface-border rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Dossier Header */}
            <div className="p-6 border-b border-surface-border bg-navy-950 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold font-mono text-cyan">{selectedGene.symbol}</h2>
                  <span className="text-sm font-mono text-slate-400">({selectedGene.systematicId})</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal/20 text-teal text-xs font-mono font-semibold">
                    {selectedGene.organism}
                  </span>
                  {selectedGene.preliminaryScore && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-bold">
                      Score: {selectedGene.preliminaryScore}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 mt-2 max-w-2xl">{selectedGene.biologicalRole}</p>
              </div>
              <button
                onClick={handleCloseDossier}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-surface-hover"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Dossier Body with all 12 sections */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 flex-1 divide-y divide-surface-border">
              {/* 1. Gene Identity & Organism */}
              <div className="space-y-2 pt-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">01.</span> Gene Identity & Systematic Annotation
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-navy-950/60 p-3 rounded-lg border border-surface-border">
                  <div><span className="text-slate-500">Standard Symbol:</span> <strong className="text-white font-mono">{selectedGene.symbol}</strong></div>
                  <div><span className="text-slate-500">Systematic ID:</span> <strong className="text-cyan font-mono">{selectedGene.systematicId}</strong></div>
                  <div><span className="text-slate-500">Organism:</span> <strong className="text-white italic">{selectedGene.organism}</strong></div>
                  <div><span className="text-slate-500">Category:</span> <strong className="text-teal capitalize">{selectedGene.cellularCategory}</strong></div>
                </div>
              </div>

              {/* 2. Biological Function */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">02.</span> Known Biological Function
                </h3>
                <p className="leading-relaxed bg-surface p-3.5 rounded-lg border border-surface-border text-slate-200">
                  {selectedGene.dossier.functionSummary}
                </p>
              </div>

              {/* 3. Relevant Literature */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">03.</span> Peer-Reviewed Literature Findings
                </h3>
                <div className="space-y-2">
                  {selectedGene.dossier.relevantLiterature.map((lit, i) => (
                    <div key={i} className="p-3 bg-surface rounded-lg border border-surface-border space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{lit.title}</span>
                        {lit.url && (
                          <a href={lit.url} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline flex items-center gap-1">
                            DOI Link <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <p className="text-slate-400">{lit.finding}</p>
                      <div className="text-[10px] text-slate-500 font-mono">DOI: {lit.doi}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Public Dataset Observations */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">04.</span> Public Dataset Observations (GEO GSE44863)
                </h3>
                {selectedGene.dossier.gse44863Data && selectedGene.dossier.gse44863Data.availableValues > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-navy-950 p-3 rounded-lg border border-surface-border font-mono text-center">
                    <div className="p-2 bg-surface rounded">
                      <div className="text-[10px] text-slate-400">PE35M 1h Shock</div>
                      <div className="text-sm font-bold text-cyan mt-1">
                        {selectedGene.dossier.gse44863Data.pe35m_1h !== undefined ? `${selectedGene.dossier.gse44863Data.pe35m_1h} log2` : 'N/A'}
                      </div>
                    </div>
                    <div className="p-2 bg-surface rounded">
                      <div className="text-[10px] text-slate-400">TEMO 1h Shock</div>
                      <div className="text-sm font-bold text-white mt-1">
                        {selectedGene.dossier.gse44863Data.temo_1h !== undefined ? `${selectedGene.dossier.gse44863Data.temo_1h} log2` : 'N/A'}
                      </div>
                    </div>
                    <div className="p-2 bg-surface rounded">
                      <div className="text-[10px] text-slate-400">PE35M Expo</div>
                      <div className="text-sm font-bold text-white mt-1">
                        {selectedGene.dossier.gse44863Data.pe35m_expo !== undefined ? `${selectedGene.dossier.gse44863Data.pe35m_expo} log2` : 'N/A'}
                      </div>
                    </div>
                    <div className="p-2 bg-surface rounded">
                      <div className="text-[10px] text-slate-400">TEMO Expo</div>
                      <div className="text-sm font-bold text-white mt-1">
                        {selectedGene.dossier.gse44863Data.temo_expo !== undefined ? `${selectedGene.dossier.gse44863Data.temo_expo} log2` : 'N/A'}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-navy-950 rounded-lg border border-dashed border-surface-border text-slate-400">
                    No probe measurements available on the GSE44863 microarray platform for this gene. Independent validation required.
                  </div>
                )}
              </div>

              {/* 5. Expression Evidence */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">05.</span> Expression Profile Evidence
                </h3>
                <p className="leading-relaxed bg-surface p-3.5 rounded-lg border border-surface-border">
                  {selectedGene.dossier.expressionEvidence}
                </p>
              </div>

              {/* 6. Genetic Intervention Evidence */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">06.</span> Published Genetic Interventions
                </h3>
                <p className="leading-relaxed bg-surface p-3.5 rounded-lg border border-surface-border">
                  {selectedGene.dossier.geneticInterventionEvidence}
                </p>
              </div>

              {/* 7. Potential Mechanism */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">07.</span> Proposed Molecular Mechanism
                </h3>
                <p className="leading-relaxed bg-surface p-3.5 rounded-lg border border-surface-border">
                  {selectedGene.dossier.potentialMechanism}
                </p>
              </div>

              {/* 8. Contradictory Findings */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">08.</span> Contradictory Findings & Uncertainty
                </h3>
                <p className="leading-relaxed bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-lg text-amber-200">
                  {selectedGene.dossier.contradictoryOrUncertainFindings}
                </p>
              </div>

              {/* 9. Possible Experimental Hypothesis */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">09.</span> Testable Experimental Hypothesis
                </h3>
                <p className="leading-relaxed bg-surface p-3.5 rounded-lg border border-surface-border italic text-cyan">
                  "{selectedGene.dossier.possibleExperimentalHypothesis}"
                </p>
              </div>

              {/* 10. Proposed Validation Approach */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">10.</span> Proposed Laboratory Validation Approach
                </h3>
                <p className="leading-relaxed bg-surface p-3.5 rounded-lg border border-surface-border">
                  {selectedGene.dossier.proposedValidationApproach}
                </p>
              </div>

              {/* 11. Potential Fitness and Production Trade-offs */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">11.</span> Potential Fitness & Yield Trade-offs
                </h3>
                <p className="leading-relaxed bg-navy-950 p-3.5 rounded-lg border border-surface-border text-slate-300">
                  {selectedGene.dossier.potentialFitnessAndProductionTradeoffs}
                </p>
              </div>

              {/* 12. References & Provenance */}
              <div className="space-y-2 pt-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="text-cyan font-mono">12.</span> References & Provenance
                </h3>
                <div className="space-y-2">
                  {selectedGene.dossier.references.map((ref, idx) => (
                    <div key={idx} className="p-3 bg-surface rounded-lg border border-surface-border flex items-center justify-between text-[11px]">
                      <div>
                        <span className="text-white font-medium">{ref.citation}</span>
                        {ref.doi && <div className="text-slate-500 font-mono mt-0.5">DOI: {ref.doi}</div>}
                      </div>
                      <span className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                        ref.verified ? 'bg-success/20 text-success' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {ref.verified ? 'VERIFIED SOURCE' : 'PENDING AUDIT'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Dossier Footer */}
            <div className="p-4 border-t border-surface-border bg-navy-950 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                Last reviewed: {selectedGene.lastReviewed} • VITALSYNC Curation Engine
              </span>
              <button
                onClick={handleCloseDossier}
                className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-white rounded-lg border border-surface-border text-xs"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Prioritization Framework Modal & Sensitivity Analysis */}
      {showPrioritizationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-3xl bg-navy-900 border border-surface-border rounded-2xl shadow-2xl p-6 space-y-6 my-8">
            <div className="flex items-start justify-between border-b border-surface-border pb-4">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-cyan" />
                  Prioritization Framework & Sensitivity Engine
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Adjust multi-criteria scoring weights to evaluate candidate ranking stability. All weights are automatically normalized.
                </p>
              </div>
              <button
                onClick={() => setShowPrioritizationModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-surface-hover"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Weight Sliders */}
            <div className="space-y-4 bg-surface p-4 rounded-xl border border-surface-border">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Criteria Weights (0.00 - 1.00)</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Relevance to Ethanol Stress</span>
                    <span className="font-mono text-cyan font-bold">{tempWeights.stressRelevance.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempWeights.stressRelevance}
                    onChange={(e) => setTempWeights({ ...tempWeights, stressRelevance: parseFloat(e.target.value) })}
                    className="w-full accent-cyan"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Expression Reproducibility</span>
                    <span className="font-mono text-cyan font-bold">{tempWeights.expressionReproducibility.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempWeights.expressionReproducibility}
                    onChange={(e) => setTempWeights({ ...tempWeights, expressionReproducibility: parseFloat(e.target.value) })}
                    className="w-full accent-cyan"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Functional Intervention Evidence</span>
                    <span className="font-mono text-cyan font-bold">{tempWeights.functionalEvidence.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempWeights.functionalEvidence}
                    onChange={(e) => setTempWeights({ ...tempWeights, functionalEvidence: parseFloat(e.target.value) })}
                    className="w-full accent-cyan"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Biological Plausibility</span>
                    <span className="font-mono text-cyan font-bold">{tempWeights.biologicalPlausibility.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempWeights.biologicalPlausibility}
                    onChange={(e) => setTempWeights({ ...tempWeights, biologicalPlausibility: parseFloat(e.target.value) })}
                    className="w-full accent-cyan"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Data Completeness & Quality</span>
                    <span className="font-mono text-cyan font-bold">{tempWeights.dataQuality.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempWeights.dataQuality}
                    onChange={(e) => setTempWeights({ ...tempWeights, dataQuality: parseFloat(e.target.value) })}
                    className="w-full accent-cyan"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Trade-off & Feasibility</span>
                    <span className="font-mono text-cyan font-bold">{tempWeights.tradeoffFeasibility.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempWeights.tradeoffFeasibility}
                    onChange={(e) => setTempWeights({ ...tempWeights, tradeoffFeasibility: parseFloat(e.target.value) })}
                    className="w-full accent-cyan"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-surface-border text-xs text-slate-400">
                <button
                  onClick={() => setTempWeights(DEFAULT_SCORING_WEIGHTS)}
                  className="text-cyan hover:underline"
                >
                  Reset to Default Verified Weights
                </button>
                <button
                  onClick={() => setShowSensitivityView(!showSensitivityView)}
                  className="px-3 py-1 bg-navy-800 hover:bg-navy-700 text-slate-200 rounded border border-surface-border font-semibold"
                >
                  {showSensitivityView ? 'Hide Sensitivity Analysis' : 'Run Sensitivity Analysis'}
                </button>
              </div>
            </div>

            {/* Sensitivity Analysis Table */}
            {showSensitivityView && (
              <div className="bg-navy-950 p-4 rounded-xl border border-surface-border space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Sensitivity Analysis (Rank Delta under Shifted Weights)
                  </h3>
                  <span className="text-[10px] text-slate-400">Comparing base vs adjusted weights</span>
                </div>

                <div className="max-h-48 overflow-y-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="border-b border-surface-border text-slate-400">
                        <th className="py-1">Gene</th>
                        <th className="py-1">Base Score</th>
                        <th className="py-1">Base Rank</th>
                        <th className="py-1">Adjusted Score</th>
                        <th className="py-1">Adjusted Rank</th>
                        <th className="py-1 text-right">Rank Delta</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-border">
                      {sensitivityResults.map(item => (
                        <tr key={item.symbol} className="text-slate-300">
                          <td className="py-1 font-bold text-cyan">{item.symbol}</td>
                          <td className="py-1">{item.baseScore}</td>
                          <td className="py-1">#{item.baseRank}</td>
                          <td className="py-1">{item.adjustedScore}</td>
                          <td className="py-1">#{item.adjustedRank}</td>
                          <td className={`py-1 text-right font-bold ${
                            item.rankDelta > 0 ? 'text-success' : item.rankDelta < 0 ? 'text-danger' : 'text-slate-500'
                          }`}>
                            {item.rankDelta > 0 ? `+${item.rankDelta}` : item.rankDelta}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-surface-border">
              <span className="text-xs text-slate-400 italic">
                *Computational prioritization does not constitute experimental proof of improved fermentation.
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowPrioritizationModal(false)}
                  className="px-4 py-2 bg-surface hover:bg-surface-hover text-white rounded-lg border border-surface-border text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateScoringWeights(tempWeights);
                    setShowPrioritizationModal(false);
                  }}
                  className="px-4 py-2 bg-cyan hover:bg-cyan-glow text-navy-950 font-bold rounded-lg text-xs transition-colors"
                >
                  Save & Apply Weights
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
