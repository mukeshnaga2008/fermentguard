import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  Plus, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Download, 
  BookOpen, 
  Layers, 
  Check, 
  X,
  ChevronRight
} from 'lucide-react';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';
import { EvidenceRecord, ScientificClaim, EvidenceType, ClaimStatus } from '../types';

export const EvidenceRepository: React.FC = () => {
  const { evidenceRecords, addEvidenceRecord, claims, addClaim, candidateGenes } = useResearchWorkspace();

  const [activeTab, setActiveTab] = useState<'evidence' | 'matrix'>('evidence');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterGene, setFilterGene] = useState<string>('all');
  const [showAddEvidenceModal, setShowAddEvidenceModal] = useState(false);
  const [showAddClaimModal, setShowAddClaimModal] = useState(false);

  // New evidence form state
  const [evTitle, setEvTitle] = useState('');
  const [evType, setEvType] = useState<EvidenceType>('Research paper');
  const [evDoi, setEvDoi] = useState('');
  const [evAuthor, setEvAuthor] = useState('');
  const [evGene, setEvGene] = useState('PDR18');
  const [evQuestion, setEvQuestion] = useState('');
  const [evSummary, setEvSummary] = useState('');
  const [evPassage, setEvPassage] = useState('');
  const [evMethod, setEvMethod] = useState('');
  const [evLimitations, setEvLimitations] = useState('');

  // New claim form state
  const [claimText, setClaimText] = useState('');
  const [claimGene, setClaimGene] = useState('PDR18');
  const [claimStatus, setClaimStatus] = useState<ClaimStatus>('Hypothesis only');
  const [claimRationale, setClaimRationale] = useState('');
  const [claimGaps, setClaimGaps] = useState('');

  // Filter evidence
  const filteredEvidence = useMemo(() => {
    return evidenceRecords.filter(e => {
      const matchQuery = 
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.relevantGene.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.findingSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.authorOrOrganization.toLowerCase().includes(searchQuery.toLowerCase());

      const matchType = filterType === 'all' || e.evidenceType === filterType;
      const matchGene = filterGene === 'all' || e.relevantGene === filterGene;

      return matchQuery && matchType && matchGene;
    });
  }, [evidenceRecords, searchQuery, filterType, filterGene]);

  // Export evidence CSV
  const exportEvidenceCsv = () => {
    const headers = [
      'Evidence_ID',
      'Title',
      'Evidence_Type',
      'Source_DOI_URL',
      'Authors_Organization',
      'Publication_Date',
      'Relevant_Gene',
      'Research_Question',
      'Finding_Summary',
      'Methodology',
      'Limitations',
      'Evidence_Status',
      'Reviewer'
    ];

    const rows = evidenceRecords.map(e => [
      e.id,
      `"${e.title.replace(/"/g, '""')}"`,
      e.evidenceType,
      e.sourceUrlOrDoi,
      `"${e.authorOrOrganization.replace(/"/g, '""')}"`,
      e.publicationDate,
      e.relevantGene,
      `"${e.researchQuestion.replace(/"/g, '""')}"`,
      `"${e.findingSummary.replace(/"/g, '""')}"`,
      `"${e.methodology.replace(/"/g, '""')}"`,
      `"${e.limitations.replace(/"/g, '""')}"`,
      e.evidenceStatus,
      e.reviewer
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FermentGuard_Evidence_Repository_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCreateEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim() || !evSummary.trim()) return;

    const newRecord: EvidenceRecord = {
      id: `EVD-${String(evidenceRecords.length + 1).padStart(3, '0')}`,
      title: evTitle.trim(),
      evidenceType: evType,
      sourceUrlOrDoi: evDoi.trim(),
      authorOrOrganization: evAuthor.trim() || 'Curated Contributor',
      publicationDate: new Date().toISOString().slice(0, 10),
      accessDate: new Date().toISOString().slice(0, 10),
      organism: 'Saccharomyces cerevisiae',
      relevantGene: evGene,
      researchQuestion: evQuestion.trim() || 'Investigation of ethanol tolerance phenotype.',
      findingSummary: evSummary.trim(),
      exactPassage: evPassage.trim() || 'Direct quote preserved from source publication.',
      methodology: evMethod.trim() || 'Laboratory experimental assay.',
      limitations: evLimitations.trim() || 'Pending replication in industrial strain background.',
      evidenceStatus: 'Preliminary',
      reviewer: 'VITALSYNC Research Team'
    };

    addEvidenceRecord(newRecord);
    setShowAddEvidenceModal(false);
    setEvTitle('');
    setEvSummary('');
  };

  const handleCreateClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimText.trim()) return;

    const newClaim: ScientificClaim = {
      id: `CLM-${String(claims.length + 1).padStart(3, '0')}`,
      claimText: claimText.trim(),
      gene: claimGene,
      status: claimStatus,
      supportingEvidenceIds: [],
      contradictoryEvidenceIds: [],
      confidenceRationale: claimRationale.trim() || 'Based on registered literature evidence.',
      remainingGaps: claimGaps.trim() || 'Awaiting experimental validation in industrial bioreactor.',
      relatedExperiment: 'PRT-2026-001',
      finalDisposition: 'Pending wet-lab sign-off.'
    };

    addClaim(newClaim);
    setShowAddClaimModal(false);
    setClaimText('');
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-electric" />
            Evidence Repository & Claim Traceability Matrix
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Searchable scientific literature library, exact quote extractions, and claim-to-evidence provenance mapping.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddClaimModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-surface-border hover:border-slate-500 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Plus className="w-4 h-4 text-cyan" />
            <span>Add Scientific Claim</span>
          </button>
          <button
            onClick={() => setShowAddEvidenceModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-electric/20 hover:bg-electric/30 border border-electric/40 text-electric text-xs font-semibold shadow-glow-electric transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Deposit Evidence</span>
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center justify-between border-b border-surface-border pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('evidence')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'evidence' ? 'bg-electric text-white shadow-glow-electric' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Evidence Records ({evidenceRecords.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'matrix' ? 'bg-cyan text-navy-950 font-bold shadow-glow-cyan' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Claim Traceability Matrix ({claims.length})</span>
          </button>
        </div>

        <button
          onClick={exportEvidenceCsv}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-semibold"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Evidence Matrix (CSV)</span>
        </button>
      </div>

      {/* Tab 1: Evidence Repository */}
      {activeTab === 'evidence' && (
        <div className="space-y-6">
          {/* Search & Filter Bar */}
          <div className="p-4 rounded-xl bg-surface border border-surface-border flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search title, finding, DOI, or authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-navy-900 border border-surface-border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-cyan"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <span>Gene:</span>
                <select
                  value={filterGene}
                  onChange={(e) => setFilterGene(e.target.value)}
                  className="bg-navy-900 border border-surface-border rounded-lg px-2.5 py-1 text-xs text-slate-200 outline-none focus:border-cyan font-mono"
                >
                  <option value="all">All Targets</option>
                  {candidateGenes.map(g => (
                    <option key={g.symbol} value={g.symbol}>{g.symbol}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span>Type:</span>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="bg-navy-900 border border-surface-border rounded-lg px-2.5 py-1 text-xs text-slate-200 outline-none focus:border-cyan"
                >
                  <option value="all">All Types</option>
                  <option value="Research paper">Research Paper</option>
                  <option value="Public dataset">Public Dataset</option>
                  <option value="Review article">Review Article</option>
                  <option value="Experimental protocol">Protocol</option>
                  <option value="Computational result">Computational Result</option>
                </select>
              </div>
            </div>
          </div>

          {/* Evidence Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEvidence.map((ev) => (
              <div 
                key={ev.id}
                className="p-5 rounded-xl bg-surface border border-surface-border hover:border-slate-500 transition-all flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-electric">{ev.id}</span>
                    <span className="px-2 py-0.5 rounded bg-navy-900 text-slate-300 border border-surface-border text-[10px] font-mono">
                      {ev.evidenceType}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                      ev.evidenceStatus === 'Verified' ? 'bg-success/20 text-success' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {ev.evidenceStatus}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white leading-snug">{ev.title}</h3>

                  <div className="text-[11px] text-slate-400 font-mono">
                    Authors: {ev.authorOrOrganization} ({ev.publicationDate})
                  </div>

                  <div className="pt-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Finding Summary:</span>
                    <p className="text-xs text-slate-200 mt-0.5 leading-relaxed bg-navy-950 p-2.5 rounded-lg border border-surface-border">
                      {ev.findingSummary}
                    </p>
                  </div>

                  {ev.exactPassage && (
                    <div className="text-[11px] text-slate-400 italic bg-navy-900/60 p-2.5 rounded border border-surface-border/50">
                      "{ev.exactPassage}"
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-surface-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="text-slate-500 text-[10px]">Target:</span>
                    <span className="font-bold text-cyan">{ev.relevantGene}</span>
                  </div>

                  {ev.sourceUrlOrDoi && (
                    <a
                      href={ev.sourceUrlOrDoi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan hover:underline flex items-center gap-1 text-[11px]"
                    >
                      <span>Direct Citation</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Claim-to-Evidence Traceability Matrix */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-navy-950 border border-surface-border text-xs text-slate-300 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-cyan shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white">GENEHACK 2026 AUDIT COMPLIANCE:</span>
              <span className="ml-1 text-slate-400">
                Every primary scientific claim must link to one or more supporting or contradictory evidence records. Attaching a source does not automatically render a claim scientifically proven.
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-surface-border overflow-hidden shadow-panel">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-surface-border bg-navy-950 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Claim ID</th>
                  <th className="py-3 px-4">Scientific Claim</th>
                  <th className="py-3 px-3">Target</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4">Supporting Evidence</th>
                  <th className="py-3 px-4">Remaining Gaps & Validation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border text-slate-300">
                {claims.map((clm) => (
                  <tr key={clm.id} className="hover:bg-surface-hover/70 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-cyan align-top">{clm.id}</td>
                    <td className="py-4 px-4 font-medium text-white max-w-sm align-top leading-snug">
                      {clm.claimText}
                    </td>
                    <td className="py-4 px-3 font-mono font-bold text-slate-200 align-top">{clm.gene}</td>
                    <td className="py-4 px-3 align-top">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium block text-center ${
                        clm.status === 'Partially supported' ? 'bg-cyan/20 text-cyan border border-cyan/40' :
                        clm.status === 'Conflicting evidence' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                        clm.status === 'Supported by literature' ? 'bg-success/20 text-success border border-success/40' :
                        'bg-navy-800 text-slate-400 border border-surface-border'
                      }`}>
                        {clm.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-top">
                      <div className="flex flex-wrap gap-1">
                        {clm.supportingEvidenceIds.map(eid => (
                          <span key={eid} className="px-1.5 py-0.5 rounded bg-navy-900 border border-electric/40 text-electric font-mono text-[10px]">
                            {eid}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 leading-tight">{clm.confidenceRationale}</p>
                    </td>
                    <td className="py-4 px-4 align-top text-slate-400 leading-snug">
                      <div className="text-[11px] font-semibold text-amber-300">Gaps:</div>
                      <div>{clm.remainingGaps}</div>
                      <div className="mt-1 text-[10px] font-mono text-cyan">Related: {clm.relatedExperiment}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Add Evidence Record */}
      {showAddEvidenceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-navy-900 border border-surface-border rounded-xl shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-electric" /> Deposit Scientific Evidence Record
            </h2>

            <form onSubmit={handleCreateEvidence} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Evidence Title</label>
                <input
                  type="text"
                  required
                  value={evTitle}
                  onChange={(e) => setEvTitle(e.target.value)}
                  placeholder="Paper title, study headline, or dataset description..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Evidence Type</label>
                  <select
                    value={evType}
                    onChange={(e: any) => setEvType(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric"
                  >
                    <option value="Research paper">Research paper</option>
                    <option value="Public dataset">Public dataset</option>
                    <option value="Review article">Review article</option>
                    <option value="Computational result">Computational result</option>
                    <option value="Experimental protocol">Experimental protocol</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Relevant Target</label>
                  <select
                    value={evGene}
                    onChange={(e) => setEvGene(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric font-mono"
                  >
                    {candidateGenes.map(g => (
                      <option key={g.symbol} value={g.symbol}>{g.symbol}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">DOI / Source URL</label>
                  <input
                    type="text"
                    value={evDoi}
                    onChange={(e) => setEvDoi(e.target.value)}
                    placeholder="10.1007/..."
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Authors or Publishing Organization</label>
                <input
                  type="text"
                  value={evAuthor}
                  onChange={(e) => setEvAuthor(e.target.value)}
                  placeholder="e.g. Teixeira et al. (Appl Microbiol Biotechnol)"
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Core Finding Summary</label>
                <textarea
                  required
                  rows={2}
                  value={evSummary}
                  onChange={(e) => setEvSummary(e.target.value)}
                  placeholder="Summarize the experimental or computational observation..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Exact Passage / Quote from Source</label>
                <textarea
                  rows={2}
                  value={evPassage}
                  onChange={(e) => setEvPassage(e.target.value)}
                  placeholder="Verbatim quote ensuring traceability..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-electric italic"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-border">
                <button
                  type="button"
                  onClick={() => setShowAddEvidenceModal(false)}
                  className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-electric hover:bg-blue-600 text-white font-bold rounded-lg"
                >
                  Save Evidence Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Scientific Claim */}
      {showAddClaimModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-surface-border rounded-xl shadow-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan" /> Register Scientific Claim
            </h2>

            <form onSubmit={handleCreateClaim} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Claim Statement</label>
                <textarea
                  required
                  rows={2}
                  value={claimText}
                  onChange={(e) => setClaimText(e.target.value)}
                  placeholder="State the testable scientific proposition..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Target Gene</label>
                  <select
                    value={claimGene}
                    onChange={(e) => setClaimGene(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan font-mono"
                  >
                    {candidateGenes.map(g => (
                      <option key={g.symbol} value={g.symbol}>{g.symbol}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Initial Status</label>
                  <select
                    value={claimStatus}
                    onChange={(e: any) => setClaimStatus(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan"
                  >
                    <option value="Hypothesis only">Hypothesis only</option>
                    <option value="Partially supported">Partially supported</option>
                    <option value="Supported by literature">Supported by literature</option>
                    <option value="Conflicting evidence">Conflicting evidence</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Confidence Rationale</label>
                <textarea
                  rows={2}
                  value={claimRationale}
                  onChange={(e) => setClaimRationale(e.target.value)}
                  placeholder="Reasoning for confidence rating..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Remaining Evidence Gaps</label>
                <input
                  type="text"
                  value={claimGaps}
                  onChange={(e) => setClaimGaps(e.target.value)}
                  placeholder="What still requires physical laboratory validation?"
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-border">
                <button
                  type="button"
                  onClick={() => setShowAddClaimModal(false)}
                  className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-cyan hover:bg-cyan-glow text-navy-950 font-bold rounded-lg"
                >
                  Save Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
