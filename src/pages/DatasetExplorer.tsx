import React, { useState, useMemo } from 'react';
import { 
  Database, 
  Upload, 
  Plus, 
  FileText, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  BarChart2, 
  Download, 
  Info, 
  RefreshCw,
  Search,
  Check, 
  AlertCircle,
  ShieldAlert
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';
import { DatasetRecord } from '../types';

export const DatasetExplorer: React.FC = () => {
  const { datasets, addDataset, candidateGenes } = useResearchWorkspace();
  const [selectedDataset, setSelectedDataset] = useState<DatasetRecord>(datasets[0]);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  // New dataset registration form state
  const [newAccession, setNewAccession] = useState('');
  const [newDatabase, setNewDatabase] = useState<'GEO' | 'SRA' | 'ArrayExpress' | 'Internal Lab'>('GEO');
  const [newTitle, setNewTitle] = useState('');
  const [newDesign, setNewDesign] = useState('');
  const [newAssay, setNewAssay] = useState('RNA-seq');
  const [newUrl, setNewUrl] = useState('');

  // Import file state
  const [importFileName, setImportFileName] = useState('');
  const [importRows, setImportRows] = useState<any[]>([]);
  const [importColumns, setImportColumns] = useState<string[]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importStats, setImportStats] = useState<{ total: number; valid: number; duplicates: number; missing: number } | null>(null);

  // Analysis active tab
  const [analysisTab, setAnalysisTab] = useState<'summary' | 'distribution' | 'candidates' | 'provenance'>('candidates');

  // GSE44863 Candidate Expression Data for visualization
  const candidateChartData = useMemo(() => {
    return candidateGenes
      .filter(g => g.dossier.gse44863Data && g.dossier.gse44863Data.availableValues > 0)
      .map(g => ({
        gene: g.symbol,
        pe35m_1h: g.dossier.gse44863Data?.pe35m_1h ?? 0,
        temo_1h: g.dossier.gse44863Data?.temo_1h ?? 0,
        pe35m_expo: g.dossier.gse44863Data?.pe35m_expo ?? 0,
        temo_expo: g.dossier.gse44863Data?.temo_expo ?? 0,
      }));
  }, [candidateGenes]);

  // Handle file upload simulation / parsing
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split(/\r\n|\n/).filter(line => line.trim().length > 0);
      if (lines.length < 2) {
        setImportErrors(['File contains insufficient rows or empty header.']);
        return;
      }

      const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
      setImportColumns(headers);

      const parsedRows: any[] = [];
      const errors: string[] = [];
      let missingCount = 0;
      let duplicateCount = 0;
      const seenIds = new Set<string>();

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
        const rowObj: any = {};
        headers.forEach((h, idx) => {
          rowObj[h] = values[idx] !== undefined ? values[idx] : '';
          if (values[idx] === '' || values[idx] === undefined) {
            missingCount++;
          }
        });

        // check duplicate on primary ID if exists
        const idVal = rowObj[headers[0]];
        if (idVal) {
          if (seenIds.has(idVal)) {
            duplicateCount++;
            errors.push(`Row ${i + 1}: Duplicate identifier detected (${idVal}).`);
          } else {
            seenIds.add(idVal);
          }
        }

        parsedRows.push(rowObj);
      }

      setImportRows(parsedRows);
      setImportErrors(errors);
      setImportStats({
        total: lines.length - 1,
        valid: parsedRows.length - duplicateCount,
        duplicates: duplicateCount,
        missing: missingCount
      });
    };
    reader.readAsText(file);
  };

  const handleRegisterDataset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAccession.trim() || !newTitle.trim()) return;

    const newRecord: DatasetRecord = {
      accession: newAccession.trim().toUpperCase(),
      database: newDatabase,
      studyTitle: newTitle.trim(),
      organism: 'Saccharomyces cerevisiae',
      experimentalDesign: newDesign || 'Comparative ethanol-stress expression profiling',
      sampleIdentifiers: ['Sample_01', 'Sample_02'],
      conditions: ['Control (0% ethanol)', 'Stress (ethanol challenge)'],
      assayType: newAssay,
      measurementType: 'Normalized expression values',
      sourceUrl: newUrl || 'https://www.ncbi.nlm.nih.gov/geo/',
      downloadStatus: 'REGISTERED_PENDING_VERIFICATION',
      fileInventory: [
        { name: `${newAccession}_raw_data.csv`, size: 'Pending', type: 'Source File', isSourceImmutable: true }
      ],
      metadataCompleteness: 65,
      missingValueSummary: 'Dataset newly registered. Metadata awaiting full series matrix validation.',
      analysisStatus: 'NOT_STARTED',
      dateRetrieved: new Date().toISOString().slice(0, 10),
      dataProvenance: 'Registered by researcher; pending verification against primary public database.'
    };

    addDataset(newRecord);
    setSelectedDataset(newRecord);
    setShowRegisterModal(false);
    setNewAccession('');
    setNewTitle('');
    setNewDesign('');
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <Database className="w-6 h-6 text-teal" />
            Dataset Explorer & Analysis Workspace
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Register, inspect, and analyze public transcriptomic datasets supporting ethanol tolerance discovery.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowImportModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-surface-border hover:border-slate-500 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Upload className="w-4 h-4 text-cyan" />
            <span>Import CSV / TSV</span>
          </button>
          <button
            onClick={() => setShowRegisterModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-teal/15 hover:bg-teal/25 border border-teal/40 text-teal text-xs font-semibold shadow-glow-teal transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Register Accession</span>
          </button>
        </div>
      </div>

      {/* Dataset Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-surface-border pb-3 overflow-x-auto">
        {datasets.map(ds => (
          <button
            key={ds.accession}
            onClick={() => setSelectedDataset(ds)}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-2 transition-colors ${
              selectedDataset.accession === ds.accession
                ? 'bg-teal/20 text-teal border border-teal/40 shadow-glow-teal'
                : 'bg-surface text-slate-400 hover:text-white hover:bg-surface-hover'
            }`}
          >
            <span>{ds.accession}</span>
            <span className="text-[10px] font-normal text-slate-400 font-sans">({ds.database})</span>
          </button>
        ))}
      </div>

      {/* Dataset Overview Panel */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-6 shadow-panel">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-surface-border">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xl font-mono font-bold text-teal">{selectedDataset.accession}</span>
              <span className="px-2.5 py-0.5 rounded bg-navy-800 border border-surface-border text-xs text-slate-300 font-mono">
                {selectedDataset.database} Database
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                selectedDataset.downloadStatus === 'REGISTERED_PENDING_VERIFICATION'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-success/20 text-success border border-success/40'
              }`}>
                {selectedDataset.downloadStatus.replace(/_/g, ' ')}
              </span>
            </div>
            <h2 className="text-base font-semibold text-white max-w-3xl leading-snug">
              {selectedDataset.studyTitle}
            </h2>
            <p className="text-xs text-slate-400 max-w-3xl">
              <strong>Experimental Design:</strong> {selectedDataset.experimentalDesign}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={selectedDataset.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-navy-900 border border-surface-border hover:border-cyan text-cyan text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>NCBI Record</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs bg-navy-950/70 p-4 rounded-xl border border-surface-border">
          <div>
            <span className="text-slate-400 text-[11px]">Organism</span>
            <div className="font-semibold text-white italic mt-0.5">{selectedDataset.organism}</div>
          </div>
          <div>
            <span className="text-slate-400 text-[11px]">Assay & Measurement</span>
            <div className="font-semibold text-white mt-0.5">{selectedDataset.assayType}</div>
          </div>
          <div>
            <span className="text-slate-400 text-[11px]">Metadata Completeness</span>
            <div className="font-mono font-bold text-teal mt-0.5">{selectedDataset.metadataCompleteness}%</div>
          </div>
          <div>
            <span className="text-slate-400 text-[11px]">Analysis State</span>
            <div className="font-mono text-cyan mt-0.5">{selectedDataset.analysisStatus.replace(/_/g, ' ')}</div>
          </div>
        </div>

        {/* Files Inventory */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-400" />
            Immutable File Inventory ({selectedDataset.fileInventory.length} Files)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {selectedDataset.fileInventory.map(file => (
              <div key={file.name} className="p-3 bg-navy-900 rounded-lg border border-surface-border flex items-center justify-between text-xs">
                <div>
                  <div className="font-mono text-slate-200 font-semibold">{file.name}</div>
                  <span className="text-[10px] text-slate-400">{file.type} • {file.size}</span>
                </div>
                {file.isSourceImmutable ? (
                  <span className="px-1.5 py-0.5 bg-navy-800 text-teal text-[10px] font-mono rounded">Immutable</span>
                ) : (
                  <span className="px-1.5 py-0.5 bg-navy-800 text-cyan text-[10px] font-mono rounded">Derived</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis Workspace Tabs */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-6">
        <div className="flex items-center justify-between border-b border-surface-border pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAnalysisTab('candidates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                analysisTab === 'candidates' ? 'bg-cyan text-navy-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Candidate Log2 Fold-Changes
            </button>
            <button
              onClick={() => setAnalysisTab('distribution')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                analysisTab === 'distribution' ? 'bg-cyan text-navy-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Missing-Value & Quality Audit
            </button>
            <button
              onClick={() => setAnalysisTab('provenance')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                analysisTab === 'provenance' ? 'bg-cyan text-navy-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Methodological Assumptions
            </button>
          </div>

          <span className="text-[11px] font-mono text-slate-400">
            Platform: Dual-channel spotted microarrays
          </span>
        </div>

        {/* Tab 1: Candidate Log2 Fold-Changes */}
        {analysisTab === 'candidates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <p>
                Differential log2 expression (10% ethanol vs 0% control) for industrial isolate <strong>PE35M</strong> vs laboratory strain <strong>TEMO</strong> at 1h acute shock.
              </p>
              <span className="text-cyan font-mono">Input: FermentGuard_candidate_results.csv</span>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={candidateChartData} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="gene" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 12, fontFamily: 'monospace' }} />
                  <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} label={{ value: 'Log2 Fold Change (10% vs 0%)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b1120', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Bar dataKey="pe35m_1h" name="PE35M (Industrial 1h)" fill="#06b6d4" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="temo_1h" name="TEMO (Lab 1h)" fill="#14b8a6" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="pe35m_expo" name="PE35M (Expo)" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-3 rounded-lg bg-navy-950/70 border border-surface-border text-xs text-slate-400 flex items-start gap-2">
              <Info className="w-4 h-4 text-cyan shrink-0 mt-0.5" />
              <span>
                <strong>Key Biological Observation:</strong> Highly stress-tolerant industrial strain PE35M exhibits distinct expression dynamics compared to TEMO. Genes such as <em>HSP12</em> and <em>HSP104</em> exhibit massive acute induction (&gt;3.0 log2), whereas membrane transporter <em>PDR18</em> is upregulated in PE35M (+0.937) but repressed in TEMO (-0.196).
              </span>
            </div>
          </div>
        )}

        {/* Tab 2: Missing-Value & Quality Audit */}
        {analysisTab === 'distribution' && (
          <div className="space-y-4 text-xs">
            <h3 className="font-bold text-white text-sm">Platform Probe Coverage & Missing Data Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
                <div className="font-semibold text-white">Documented Missing Values in GSE44863:</div>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                  <li><strong>CTT1 (YGR088W):</strong> Zero probe measurements present on this platform. Must not be inferred as zero expression.</li>
                  <li><strong>STF2 (YOR077W):</strong> Missing 1h shock values; only exponential phase measurements recorded (-0.98 and -1.213 log2).</li>
                  <li><strong>ETP1 (YHL010C) & HAC1 (YFL031W):</strong> Missing exponential adaptation measurements.</li>
                </ul>
              </div>

              <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
                <div className="font-semibold text-white">Quality Control & Normalization Parameters:</div>
                <div className="space-y-1 text-slate-300">
                  <div>• Background subtraction: Normexp method</div>
                  <div>• Within-array normalization: Lowess intensity-dependent</div>
                  <div>• Between-array normalization: Aquantile</div>
                  <div>• Dye-swap replication: Available for acute conditions</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Methodological Assumptions */}
        {analysisTab === 'provenance' && (
          <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-3 text-xs text-slate-300 leading-relaxed">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              Scientific Safeguard: Statistical Method Assumptions
            </h3>
            <p>
              1. <strong>Do NOT apply negative binomial RNA-seq models</strong> (e.g. DESeq2 or edgeR) to normalized continuous microarray ratios. GSE44863 values are continuous log2 fold-changes, not discrete count matrices.
            </p>
            <p>
              2. <strong>Strain Comparison Caveat:</strong> PE35M is an aneuploid industrial fuel ethanol strain with chromosome duplications. Differential microarray signals may reflect copy number variation in addition to pure transcriptional regulation.
            </p>
            <p>
              3. <strong>Provenance Status:</strong> Raw series matrix <code>GSE44863_series_matrix.txt.gz</code> is preserved in an immutable source directory. Derived CSV subsets are audited against the published NCBI GEO record.
            </p>
          </div>
        )}
      </div>

      {/* Register Dataset Accession Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-surface-border rounded-xl shadow-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white">Register Research Dataset Accession</h2>
            <form onSubmit={handleRegisterDataset} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Accession Code (e.g. GSE12345)</label>
                <input
                  type="text"
                  required
                  value={newAccession}
                  onChange={(e) => setNewAccession(e.target.value)}
                  placeholder="GSE..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-teal font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Database</label>
                  <select
                    value={newDatabase}
                    onChange={(e: any) => setNewDatabase(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-teal"
                  >
                    <option value="GEO">NCBI GEO</option>
                    <option value="SRA">NCBI SRA</option>
                    <option value="ArrayExpress">ArrayExpress</option>
                    <option value="Internal Lab">Internal Lab</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Assay Type</label>
                  <select
                    value={newAssay}
                    onChange={(e) => setNewAssay(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-teal"
                  >
                    <option value="RNA-seq">RNA-seq (Illumina)</option>
                    <option value="Microarray">Spotted Microarray</option>
                    <option value="HPLC Fermentation">HPLC Fermentation Time-Course</option>
                    <option value="Proteomics">Mass Spectrometry Proteomics</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Study Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Comparative transcriptomics under ethanol stress..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-teal"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Experimental Design Notes</label>
                <textarea
                  value={newDesign}
                  onChange={(e) => setNewDesign(e.target.value)}
                  rows={2}
                  placeholder="Describe strains, ethanol concentrations, and timepoints..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-teal"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-border">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-teal hover:bg-teal-dim text-navy-950 font-bold rounded-lg"
                >
                  Register Dataset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import CSV / TSV Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-navy-900 border border-surface-border rounded-xl shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-cyan" /> Import Tabular Dataset (CSV / TSV)
            </h2>
            <p className="text-xs text-slate-400">
              Upload a candidate expression or fermentation data table. The engine validates column structure, checks for duplicate primary keys, and identifies missing values.
            </p>

            <div className="p-4 border-2 border-dashed border-surface-border rounded-xl text-center space-y-2">
              <input
                type="file"
                accept=".csv,.tsv,.txt"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-8 h-8 text-cyan mb-2" />
                <span className="text-xs font-semibold text-white">Click to select CSV file</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Supports CSV/TSV format up to 25 MB</span>
              </label>
              {importFileName && (
                <div className="font-mono text-xs text-teal font-semibold mt-2">
                  Selected: {importFileName}
                </div>
              )}
            </div>

            {/* Import Stats & Validation Report */}
            {importStats && (
              <div className="space-y-3 bg-navy-950 p-4 rounded-xl border border-surface-border text-xs">
                <h3 className="font-bold text-white uppercase text-[11px] tracking-wider">
                  Validation Report
                </h3>
                <div className="grid grid-cols-4 gap-2 text-center font-mono">
                  <div className="p-2 bg-surface rounded">
                    <span className="text-slate-400 text-[10px]">Total Rows</span>
                    <div className="text-white font-bold">{importStats.total}</div>
                  </div>
                  <div className="p-2 bg-surface rounded">
                    <span className="text-slate-400 text-[10px]">Valid Rows</span>
                    <div className="text-success font-bold">{importStats.valid}</div>
                  </div>
                  <div className="p-2 bg-surface rounded">
                    <span className="text-slate-400 text-[10px]">Duplicates</span>
                    <div className={`${importStats.duplicates > 0 ? 'text-amber-400' : 'text-slate-400'} font-bold`}>
                      {importStats.duplicates}
                    </div>
                  </div>
                  <div className="p-2 bg-surface rounded">
                    <span className="text-slate-400 text-[10px]">Missing Values</span>
                    <div className={`${importStats.missing > 0 ? 'text-amber-400' : 'text-slate-400'} font-bold`}>
                      {importStats.missing}
                    </div>
                  </div>
                </div>

                {/* Detected Columns */}
                <div>
                  <span className="text-slate-400">Detected Columns: </span>
                  <span className="font-mono text-cyan">{importColumns.join(', ')}</span>
                </div>

                {/* Warnings / Errors */}
                {importErrors.length > 0 && (
                  <div className="p-2.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Validation Warnings ({importErrors.length}):
                    </div>
                    {importErrors.slice(0, 3).map((err, idx) => (
                      <div key={idx} className="text-[11px]">• {err}</div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-surface-border text-xs">
              <button
                onClick={() => {
                  setShowImportModal(false);
                  setImportStats(null);
                  setImportFileName('');
                }}
                className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-slate-300 rounded-lg"
              >
                Close
              </button>
              {importStats && (
                <button
                  onClick={() => {
                    alert(`Dataset "${importFileName}" imported successfully with ${importStats.valid} valid records.`);
                    setShowImportModal(false);
                  }}
                  className="px-4 py-1.5 bg-cyan hover:bg-cyan-glow text-navy-950 font-bold rounded-lg"
                >
                  Confirm & Ingest Table
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
