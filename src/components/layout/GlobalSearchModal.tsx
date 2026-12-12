import React, { useState } from 'react';
import { Search, X, Dna, Database, FileText, FlaskConical, CheckSquare, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResearchWorkspace } from '../../context/ResearchWorkspaceContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { candidateGenes, datasets, evidenceRecords, protocols, milestones, claims } = useResearchWorkspace();

  if (!isOpen) return null;

  const cleanQuery = query.toLowerCase().trim();

  // Search genes
  const matchingGenes = cleanQuery
    ? candidateGenes.filter(g => 
        g.symbol.toLowerCase().includes(cleanQuery) || 
        g.systematicId.toLowerCase().includes(cleanQuery) ||
        g.biologicalRole.toLowerCase().includes(cleanQuery)
      )
    : [];

  // Search datasets
  const matchingDatasets = cleanQuery
    ? datasets.filter(d => 
        d.accession.toLowerCase().includes(cleanQuery) || 
        d.studyTitle.toLowerCase().includes(cleanQuery)
      )
    : [];

  // Search evidence
  const matchingEvidence = cleanQuery
    ? evidenceRecords.filter(e => 
        e.title.toLowerCase().includes(cleanQuery) || 
        e.relevantGene.toLowerCase().includes(cleanQuery) ||
        e.findingSummary.toLowerCase().includes(cleanQuery)
      )
    : [];

  // Search protocols
  const matchingProtocols = cleanQuery
    ? protocols.filter(p => 
        p.id.toLowerCase().includes(cleanQuery) || 
        p.title.toLowerCase().includes(cleanQuery) ||
        p.targetGene.toLowerCase().includes(cleanQuery)
      )
    : [];

  // Search milestones
  const matchingMilestones = cleanQuery
    ? milestones.filter(m => 
        m.title.toLowerCase().includes(cleanQuery) || 
        m.phase.toLowerCase().includes(cleanQuery)
      )
    : [];

  const totalResults = matchingGenes.length + matchingDatasets.length + matchingEvidence.length + matchingProtocols.length + matchingMilestones.length;

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-surface border border-surface-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search header */}
        <div className="flex items-center px-4 py-3 border-b border-surface-border gap-3">
          <Search className="w-5 h-5 text-cyan" />
          <input
            type="text"
            placeholder="Search genes, datasets, evidence records, protocols, milestones..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-400 text-sm"
          />
          <button 
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-surface-hover"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-4 space-y-4 flex-1">
          {cleanQuery && totalResults === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
              No matching records found for "{query}". Try searching for <span className="text-cyan font-mono">PDR18</span>, <span className="text-cyan font-mono">GSE44863</span>, or <span className="text-cyan font-mono">protocol</span>.
            </div>
          )}

          {!cleanQuery && (
            <div className="text-xs text-slate-400 space-y-2">
              <p className="font-semibold text-slate-300 uppercase tracking-wider">Suggested Quick Searches:</p>
              <div className="flex flex-wrap gap-2">
                {['PDR18', 'SYM1', 'FPS1', 'HSP104', 'GSE44863', 'Bioreactor', 'Ethanol yield'].map(term => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-2.5 py-1 bg-navy-800 hover:bg-navy-700 text-slate-300 rounded border border-navy-700 text-xs"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Genes */}
          {matchingGenes.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Dna className="w-3.5 h-3.5 text-cyan" /> Candidate Genes ({matchingGenes.length})
              </div>
              <div className="space-y-1">
                {matchingGenes.map(gene => (
                  <button
                    key={gene.symbol}
                    onClick={() => handleSelect(`/genes?selected=${gene.symbol}`)}
                    className="w-full text-left p-2 rounded-lg hover:bg-surface-hover flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-cyan text-sm">{gene.symbol}</span>
                        <span className="text-xs text-slate-400 font-mono">({gene.systematicId})</span>
                        {gene.preliminaryScore && (
                          <span className="text-xs bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">
                            Score: {gene.preliminaryScore}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{gene.biologicalRole}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Datasets */}
          {matchingDatasets.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-teal" /> Datasets ({matchingDatasets.length})
              </div>
              <div className="space-y-1">
                {matchingDatasets.map(ds => (
                  <button
                    key={ds.accession}
                    onClick={() => handleSelect('/datasets')}
                    className="w-full text-left p-2 rounded-lg hover:bg-surface-hover flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <span className="font-mono font-bold text-teal text-sm">{ds.accession}</span>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{ds.studyTitle}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Evidence */}
          {matchingEvidence.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-electric" /> Evidence Records ({matchingEvidence.length})
              </div>
              <div className="space-y-1">
                {matchingEvidence.map(ev => (
                  <button
                    key={ev.id}
                    onClick={() => handleSelect('/evidence')}
                    className="w-full text-left p-2 rounded-lg hover:bg-surface-hover flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-slate-400">{ev.id}</span>
                        <span className="text-xs font-semibold text-white line-clamp-1">{ev.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{ev.findingSummary}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-electric" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Protocols */}
          {matchingProtocols.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-warning" /> Protocols ({matchingProtocols.length})
              </div>
              <div className="space-y-1">
                {matchingProtocols.map(proto => (
                  <button
                    key={proto.id}
                    onClick={() => handleSelect('/planner')}
                    className="w-full text-left p-2 rounded-lg hover:bg-surface-hover flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-warning">{proto.id}</span>
                        <span className="text-xs font-semibold text-white line-clamp-1">{proto.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{proto.researchQuestion}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-warning" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Milestones */}
          {matchingMilestones.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-success" /> Project Milestones ({matchingMilestones.length})
              </div>
              <div className="space-y-1">
                {matchingMilestones.map(m => (
                  <button
                    key={m.id}
                    onClick={() => handleSelect('/overview')}
                    className="w-full text-left p-2 rounded-lg hover:bg-surface-hover flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-slate-400">{m.id}</span>
                        <span className="text-xs font-semibold text-white">{m.title}</span>
                        <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-surface-border text-slate-300">
                          {m.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{m.completionCriteria}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-success" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-surface-border bg-navy-950/50 flex items-center justify-between text-xs text-slate-400">
          <span>Press ESC or click outside to dismiss</span>
          <span>{totalResults} items matched</span>
        </div>
      </div>
    </div>
  );
};
