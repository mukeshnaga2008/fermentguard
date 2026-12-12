import React, { useState } from 'react';
import { 
  FlaskConical, 
  Plus, 
  FileCheck2, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  ChevronRight, 
  UserCheck, 
  FileText,
  Sliders,
  X,
  Send
} from 'lucide-react';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';
import { ExperimentalProtocol, ProtocolLifecycle } from '../types';

export const ExperimentalPlanner: React.FC = () => {
  const { protocols, addProtocol, updateProtocol, candidateGenes, addMeasurement } = useResearchWorkspace();

  const [selectedProtocol, setSelectedProtocol] = useState<ExperimentalProtocol>(protocols[0]);
  const [showNewProtocolModal, setShowNewProtocolModal] = useState(false);
  const [showMeasurementModal, setShowMeasurementModal] = useState(false);

  // New protocol form state
  const [title, setTitle] = useState('');
  const [targetGene, setTargetGene] = useState('PDR18');
  const [researchQuestion, setResearchQuestion] = useState('');
  const [biologicalRationale, setBiologicalRationale] = useState('');
  const [strainBackground, setStrainBackground] = useState('Saccharomyces cerevisiae PE35M');
  const [stressConditions, setStressConditions] = useState('10% (v/v) ethanol shock for 1h followed by high-gravity batch fermentation');
  const [reviewer, setReviewer] = useState('Dr. A. Vance (Lead Scientist)');

  // New measurement entry state
  const [measStrain, setMeasStrain] = useState('PE35M-PDR18_OE');
  const [measReplicate, setMeasReplicate] = useState('R1');
  const [measTime, setMeasTime] = useState<number>(24);
  const [measEthanol, setMeasEthanol] = useState<number>(45.2);
  const [measGlucose, setMeasGlucose] = useState<number>(110.0);
  const [measOD, setMeasOD] = useState<number>(6.5);
  const [measViability, setMeasViability] = useState<number>(91.5);
  const [measOperator, setMeasOperator] = useState('Research Analyst');

  const handleCreateProtocol = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !researchQuestion.trim()) return;

    const newProto: ExperimentalProtocol = {
      id: `PRT-2026-${String(protocols.length + 1).padStart(3, '0')}`,
      version: '1.0',
      title: title.trim(),
      researchQuestion: researchQuestion.trim(),
      targetGene,
      biologicalRationale: biologicalRationale.trim() || 'Evaluated based on multi-criteria target prioritization evidence.',
      strainBackground,
      experimentalGroups: [
        'Wild-type control (empty vector)',
        `Engineered ${targetGene}_OE (constitutive overexpression)`,
        `Engineered ${targetGene}_IND (inducible expression)`
      ],
      controlConditions: 'Synthetic complete medium without ethanol challenge at 30.0°C.',
      biologicalReplicates: 3,
      ethanolStressConditions: stressConditions,
      measurementEndpoints: [
        'Viable cell counts (CFU/mL & propidium iodide exclusion)',
        'Ethanol titer (g/L) via HPLC',
        'Residual glucose (g/L) via HPLC',
        'Volumetric ethanol productivity (g/L/h)',
        'Ethanol yield (g ethanol / g glucose consumed)'
      ],
      samplingSchedule: 'Hours 0, 6, 12, 24, 36, 48, 72.',
      analyticalMethods: 'HPLC with Aminex HPX-87H column at 65°C, 5mM H2SO4 mobile phase, refractive index detection.',
      statisticalPlan: 'One-way ANOVA with Dunnett post-hoc comparison against wild-type control (alpha = 0.05).',
      inclusionExclusionCriteria: 'Inoculum viability >95%; exclude runs with temperature fluctuations >1.5°C.',
      qualityControlChecks: 'Pre-sterility check, HPLC dual injection calibration curve R² > 0.999.',
      safetyRequirements: 'Biosafety Level 1 containment, solvent exhaust extraction.',
      responsibleReviewer: reviewer,
      lifecycleState: 'draft',
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
      resultsRecorded: false
    };

    addProtocol(newProto);
    setSelectedProtocol(newProto);
    setShowNewProtocolModal(false);
    setTitle('');
    setResearchQuestion('');
  };

  const handleStatusChange = (newStatus: ProtocolLifecycle) => {
    if (!selectedProtocol) return;
    updateProtocol(selectedProtocol.id, { lifecycleState: newStatus });
    setSelectedProtocol(prev => ({ ...prev, lifecycleState: newStatus }));
  };

  const handleRecordMeasurement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProtocol) return;

    // Calculate yield & productivity
    const initialGlucose = 200.0;
    const initialEthanol = 0.0;
    const deltaGlucose = initialGlucose - measGlucose;
    const deltaEthanol = measEthanol - initialEthanol;
    const yieldGperG = deltaGlucose > 0 ? Math.round((deltaEthanol / deltaGlucose) * 1000) / 1000 : 0;
    const productivity = measTime > 0 ? Math.round((deltaEthanol / measTime) * 100) / 100 : 0;

    addMeasurement({
      id: `WETLAB-${Date.now()}`,
      protocolId: selectedProtocol.id,
      strain: measStrain,
      condition: selectedProtocol.ethanolStressConditions,
      replicateId: measReplicate,
      timeHours: Number(measTime),
      ethanolConcentrationGperL: Number(measEthanol),
      glucoseConcentrationGperL: Number(measGlucose),
      od600: Number(measOD),
      viabilityPercent: Number(measViability),
      ethanolYieldGperG: yieldGperG,
      volumetricProductivityGperLh: productivity,
      isDemonstrationData: false, // Genuine project measurement!
      instrument: 'Agilent 1260 HPLC (Aminex HPX-87H)',
      operator: measOperator,
      timestamp: new Date().toISOString()
    });

    updateProtocol(selectedProtocol.id, { resultsRecorded: true });
    setShowMeasurementModal(false);
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <FlaskConical className="w-6 h-6 text-warning" />
            Experimental Protocol Planner & Validation Registry
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Design rigorous, peer-reviewable laboratory protocols for proposed candidate target validation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowMeasurementModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-surface-border hover:border-slate-500 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Plus className="w-4 h-4 text-cyan" />
            <span>Enter HPLC Measurement</span>
          </button>
          <button
            onClick={() => setShowNewProtocolModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-warning/15 hover:bg-warning/25 border border-warning/40 text-warning text-xs font-semibold shadow-glow-amber transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Protocol</span>
          </button>
        </div>
      </div>

      {/* Purpose Banner */}
      <div className="p-4 rounded-xl bg-navy-900 border border-surface-border text-xs text-slate-300 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 shrink-0 text-cyan mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-white">SCIENTIFIC INTEGRITY NOTICE: PROPOSED WORK VS CONDUCTED EXPERIMENTS</div>
          <p className="text-slate-400 leading-relaxed">
            The Experimental Planner organizes and reviews proposed study designs. Saving a protocol does <strong>not</strong> imply that experiments have been completed. Results entry is restricted to genuine physical laboratory measurements, keeping proposed and measured data strictly separate.
          </p>
        </div>
      </div>

      {/* Protocol Selection & Details Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Protocol List (1 col) */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Protocols</h3>
          <div className="space-y-2">
            {protocols.map(proto => (
              <div
                key={proto.id}
                onClick={() => setSelectedProtocol(proto)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  selectedProtocol?.id === proto.id
                    ? 'bg-warning/10 border-warning text-white shadow-glow-amber'
                    : 'bg-surface border-surface-border text-slate-400 hover:text-slate-200 hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-warning">{proto.id}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase ${
                    proto.lifecycleState === 'approved' ? 'bg-success/20 text-success' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {proto.lifecycleState}
                  </span>
                </div>
                <div className="font-semibold text-white line-clamp-1">{proto.title}</div>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                  <span>Target: <strong className="text-cyan font-mono">{proto.targetGene}</strong></span>
                  <span>v{proto.version}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Protocol Comprehensive Dossier (3 cols) */}
        <div className="lg:col-span-3 p-6 rounded-xl bg-surface border border-surface-border space-y-6 shadow-panel">
          {/* Header & Lifecycle Management */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-surface-border">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-lg font-mono font-bold text-warning">{selectedProtocol.id}</span>
                <span className="text-xs font-mono text-slate-400">Version {selectedProtocol.version}</span>
                <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase ${
                  selectedProtocol.lifecycleState === 'approved' 
                    ? 'bg-success/20 text-success border border-success/40' 
                    : selectedProtocol.lifecycleState === 'draft'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-navy-800 text-slate-300 border border-surface-border'
                }`}>
                  {selectedProtocol.lifecycleState.replace(/_/g, ' ')}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white max-w-2xl mt-1 leading-snug">
                {selectedProtocol.title}
              </h2>
              <p className="text-xs text-slate-400">
                Reviewer: <strong className="text-slate-300">{selectedProtocol.responsibleReviewer}</strong> • Created: {selectedProtocol.createdAt}
              </p>
            </div>

            {/* Lifecycle Stage Controls */}
            <div className="flex items-center gap-2 shrink-0 bg-navy-950 p-1.5 rounded-lg border border-surface-border">
              <span className="text-[11px] text-slate-400 px-2 font-semibold">Stage:</span>
              {(['draft', 'under_review', 'approved', 'in_progress', 'completed'] as ProtocolLifecycle[]).map(st => (
                <button
                  key={st}
                  onClick={() => handleStatusChange(st)}
                  className={`px-2.5 py-1 rounded text-xs font-mono capitalize transition-colors ${
                    selectedProtocol.lifecycleState === st
                      ? 'bg-warning text-navy-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {st.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Core Protocol Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
            {/* Research Question */}
            <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-1.5">
              <span className="font-bold text-cyan uppercase tracking-wider text-[11px]">Research Question</span>
              <p className="leading-relaxed text-white font-medium">{selectedProtocol.researchQuestion}</p>
            </div>

            {/* Biological Rationale */}
            <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-1.5">
              <span className="font-bold text-teal uppercase tracking-wider text-[11px]">Biological Rationale</span>
              <p className="leading-relaxed">{selectedProtocol.biologicalRationale}</p>
            </div>

            {/* Strain & Groups */}
            <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
              <span className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">Strain & Experimental Groups</span>
              <div>Strain Background: <strong className="text-white italic">{selectedProtocol.strainBackground}</strong></div>
              <div>Planned Biological Replicates: <strong className="text-cyan font-mono">{selectedProtocol.biologicalReplicates}</strong></div>
              <div className="space-y-1 pt-1">
                {selectedProtocol.experimentalGroups.map((grp, i) => (
                  <div key={i} className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan" /> {grp}
                  </div>
                ))}
              </div>
            </div>

            {/* Ethanol Stress Conditions (Justified) */}
            <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
              <span className="font-bold text-amber-400 uppercase tracking-wider text-[11px]">Justified Ethanol-Stress Conditions</span>
              <p className="leading-relaxed">{selectedProtocol.ethanolStressConditions}</p>
              <div className="text-[10px] text-slate-500 italic">
                *Conditions are empirically justified by industrial distillery profiles, avoiding arbitrary universal stress levels.
              </div>
            </div>

            {/* Endpoints & Analytical Methods */}
            <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
              <span className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">Endpoints & Analytical Methods</span>
              <div className="space-y-1">
                {selectedProtocol.measurementEndpoints.map((ep, i) => (
                  <div key={i} className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-teal" /> {ep}
                  </div>
                ))}
              </div>
              <div className="pt-2 text-[11px] text-slate-400">
                <strong>Analytical Instrument:</strong> {selectedProtocol.analyticalMethods}
              </div>
            </div>

            {/* Statistical Plan & QC */}
            <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
              <span className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">Statistical Plan & Quality Control</span>
              <div>• <strong>Statistical Test:</strong> {selectedProtocol.statisticalPlan}</div>
              <div>• <strong>Inclusion / Exclusion:</strong> {selectedProtocol.inclusionExclusionCriteria}</div>
              <div>• <strong>QC Checks:</strong> {selectedProtocol.qualityControlChecks}</div>
              <div>• <strong>Safety & Containment:</strong> {selectedProtocol.safetyRequirements}</div>
            </div>
          </div>

          {/* Results Status Section */}
          <div className="p-4 bg-navy-900 rounded-xl border border-surface-border flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${selectedProtocol.resultsRecorded ? 'bg-success/20 text-success' : 'bg-slate-800 text-slate-400'}`}>
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-white">
                  {selectedProtocol.resultsRecorded ? 'HPLC Measurements Recorded for Protocol' : 'No Experimental Measurements Attached Yet'}
                </div>
                <p className="text-slate-400 text-[11px]">
                  {selectedProtocol.resultsRecorded 
                    ? 'Physical data is available in the Fermentation Analytics module.' 
                    : 'Awaiting completion of physical bioreactor run. Use the button to input real assay samples.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowMeasurementModal(true)}
              className="px-3.5 py-1.5 bg-cyan hover:bg-cyan-glow text-navy-950 font-bold rounded-lg text-xs"
            >
              Add Measurement Point
            </button>
          </div>
        </div>
      </div>

      {/* Modal: New Protocol Builder */}
      {showNewProtocolModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-navy-900 border border-surface-border rounded-xl shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-warning" /> Create Experimental Validation Protocol
            </h2>

            <form onSubmit={handleCreateProtocol} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Protocol Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Evaluation of target overexpression on ethanol tolerance..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 block mb-1">Target Candidate Gene</label>
                  <select
                    value={targetGene}
                    onChange={(e) => setTargetGene(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning font-mono"
                  >
                    {candidateGenes.map(g => (
                      <option key={g.symbol} value={g.symbol}>{g.symbol}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Strain Background</label>
                  <input
                    type="text"
                    value={strainBackground}
                    onChange={(e) => setStrainBackground(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning italic"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Specific Research Question</label>
                <textarea
                  required
                  rows={2}
                  value={researchQuestion}
                  onChange={(e) => setResearchQuestion(e.target.value)}
                  placeholder="Does overexpression of target gene increase viable cell counts under 12% ethanol challenge?"
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Biological Rationale</label>
                <textarea
                  rows={2}
                  value={biologicalRationale}
                  onChange={(e) => setBiologicalRationale(e.target.value)}
                  placeholder="Mechanistic basis supported by literature or GSE44863 expression..."
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Justified Ethanol-Stress Conditions</label>
                <input
                  type="text"
                  value={stressConditions}
                  onChange={(e) => setStressConditions(e.target.value)}
                  placeholder="e.g. 10% (v/v) ethanol shock for 1h followed by high-gravity batch fermentation"
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Responsible Peer Reviewer</label>
                <input
                  type="text"
                  value={reviewer}
                  onChange={(e) => setReviewer(e.target.value)}
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white outline-none focus:border-warning"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-border">
                <button
                  type="button"
                  onClick={() => setShowNewProtocolModal(false)}
                  className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-warning hover:bg-amber-400 text-navy-950 font-bold rounded-lg"
                >
                  Save Draft Protocol
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Record Real Measurement */}
      {showMeasurementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-surface-border rounded-xl shadow-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-cyan" /> Record Physical Laboratory Measurement
            </h2>
            <p className="text-xs text-slate-400">
              Enter genuine analytical results from HPLC, spectrophotometer, or flow cytometer for protocol <strong>{selectedProtocol.id}</strong>.
            </p>

            <form onSubmit={handleRecordMeasurement} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Sample Strain</label>
                  <input
                    type="text"
                    required
                    value={measStrain}
                    onChange={(e) => setMeasStrain(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Replicate ID</label>
                  <input
                    type="text"
                    required
                    value={measReplicate}
                    onChange={(e) => setMeasReplicate(e.target.value)}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Time (hours)</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={measTime}
                    onChange={(e) => setMeasTime(parseFloat(e.target.value))}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Ethanol (g/L)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={measEthanol}
                    onChange={(e) => setMeasEthanol(parseFloat(e.target.value))}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Glucose (g/L)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={measGlucose}
                    onChange={(e) => setMeasGlucose(parseFloat(e.target.value))}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Growth (OD600)</label>
                  <input
                    type="number"
                    step="0.05"
                    value={measOD}
                    onChange={(e) => setMeasOD(parseFloat(e.target.value))}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Viability (%)</label>
                  <input
                    type="number"
                    step="0.5"
                    max="100"
                    value={measViability}
                    onChange={(e) => setMeasViability(parseFloat(e.target.value))}
                    className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Operator / Analyst</label>
                <input
                  type="text"
                  value={measOperator}
                  onChange={(e) => setMeasOperator(e.target.value)}
                  className="w-full bg-surface border border-surface-border rounded-lg p-2 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-border">
                <button
                  type="button"
                  onClick={() => setShowMeasurementModal(false)}
                  className="px-4 py-1.5 bg-surface hover:bg-surface-hover text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-cyan hover:bg-cyan-glow text-navy-950 font-bold rounded-lg"
                >
                  Record Measurement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
