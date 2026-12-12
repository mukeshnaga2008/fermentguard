import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Dna, 
  Database, 
  FlaskConical, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ArrowRight, 
  FileText, 
  Layers, 
  TrendingUp, 
  ShieldAlert,
  Info
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Cell 
} from 'recharts';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';

export const DashboardOverview: React.FC = () => {
  const navigate = useNavigate();
  const { 
    candidateGenes, 
    datasets, 
    protocols, 
    fermentationMeasurements, 
    useDemonstrationData, 
    setUseDemonstrationData,
    evidenceRecords, 
    milestones, 
    activityLog, 
    alerts 
  } = useResearchWorkspace();

  // Completed evidence reviews
  const completedReviews = candidateGenes.filter(g => g.preliminaryScore !== undefined).length;
  const pendingReviews = candidateGenes.filter(g => g.preliminaryScore === undefined).length;

  // Milestone completion
  const completedMilestones = milestones.filter(m => m.status === 'completed').length;
  const progressPercent = Math.round((completedMilestones / milestones.length) * 100);

  // Workflow pipeline stages
  const pipelineStages = [
    { id: 'intake', name: 'Literature & Dataset Intake', status: 'completed', link: '/evidence' },
    { id: 'qc', name: 'Data Quality Review', status: 'completed', link: '/datasets' },
    { id: 'evidence', name: 'Candidate Gene Evidence', status: 'in_progress', link: '/genes' },
    { id: 'prioritization', name: 'Transparent Prioritization', status: 'in_progress', link: '/genes' },
    { id: 'design', name: 'Experimental Design', status: 'completed', link: '/planner' },
    { id: 'validation', name: 'Laboratory Validation', status: 'planned', link: '/planner' },
    { id: 'analytics', name: 'Fermentation Analytics', status: useDemonstrationData ? 'simulated' : 'planned', link: '/analytics' },
    { id: 'scaleup', name: 'Scale-Up Evaluation', status: 'planned', link: '/facility' },
  ];

  // Candidates for chart (showing documented preliminary scores)
  const chartData = candidateGenes
    .filter(g => g.preliminaryScore !== undefined)
    .map(g => ({
      name: g.symbol,
      score: g.preliminaryScore,
      status: g.scoreVerificationStatus
    }))
    .sort((a, b) => (b.score || 0) - (a.score || 0));

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-navy-950 via-navy-900 to-navy-850 border border-surface-border shadow-panel relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded bg-cyan/20 border border-cyan/40 text-cyan text-xs font-mono font-semibold">
                GENEHACK 2026 COMPETITION
              </span>
              <span className="text-slate-400 text-xs">•</span>
              <span className="text-slate-300 text-xs font-mono">Team VITALSYNC</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              FERMENT<span className="text-cyan">GUARD</span>
            </h1>
            <p className="text-cyan text-sm font-medium mt-0.5">
              Evidence-Led Molecular Target Discovery for Ethanol-Stress-Tolerant Industrial Yeast
            </p>
            <p className="text-slate-400 text-xs mt-2 max-w-2xl leading-relaxed italic">
              “From biological evidence to experimentally testable fermentation hypotheses.”
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-navy-900/80 p-4 rounded-xl border border-surface-border">
            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Current Phase</div>
              <div className="text-sm font-bold text-teal flex items-center gap-1.5 mt-0.5">
                <FlaskConical className="w-4 h-4 text-teal" />
                Target Prioritization & Audit
              </div>
            </div>
            <div className="h-8 w-px bg-surface-border hidden sm:block" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Project Tasks Completed</div>
              <div className="text-sm font-mono font-bold text-white mt-0.5">
                {completedMilestones} / {milestones.length} ({progressPercent}%)
              </div>
            </div>
          </div>
        </div>

        {/* Subtle grid decoration */}
        <div className="absolute inset-0 pointer-events-none scientific-grid opacity-30" />
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Candidate Genes */}
        <div 
          onClick={() => navigate('/genes')}
          className="p-5 rounded-xl bg-surface border border-surface-border hover:border-cyan/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Candidate Genes</span>
            <div className="p-2 rounded-lg bg-cyan/10 text-cyan group-hover:scale-110 transition-transform">
              <Dna className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono mt-3">
            {candidateGenes.length} <span className="text-xs font-normal text-slate-400">candidates</span>
          </div>
          <div className="mt-2 text-xs text-slate-400 flex items-center justify-between">
            <span>Reviewed: <strong className="text-cyan font-mono">{completedReviews}</strong></span>
            <span>Pending: <strong className="text-amber-400 font-mono">{pendingReviews}</strong></span>
          </div>
        </div>

        {/* Datasets Registered */}
        <div 
          onClick={() => navigate('/datasets')}
          className="p-5 rounded-xl bg-surface border border-surface-border hover:border-teal/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Datasets Registered</span>
            <div className="p-2 rounded-lg bg-teal/10 text-teal group-hover:scale-110 transition-transform">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono mt-3">
            {datasets.length} <span className="text-xs font-normal text-slate-400">dataset (GSE44863)</span>
          </div>
          <div className="mt-2 text-xs text-teal flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Candidate expression extracted</span>
          </div>
        </div>

        {/* Experimental Protocols */}
        <div 
          onClick={() => navigate('/planner')}
          className="p-5 rounded-xl bg-surface border border-surface-border hover:border-warning/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Experimental Protocols</span>
            <div className="p-2 rounded-lg bg-warning/10 text-warning group-hover:scale-110 transition-transform">
              <FlaskConical className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono mt-3">
            {protocols.length} <span className="text-xs font-normal text-slate-400">protocol</span>
          </div>
          <div className="mt-2 text-xs text-slate-400 flex items-center justify-between">
            <span>Status: <strong className="text-success uppercase font-mono">{protocols[0]?.lifecycleState}</strong></span>
            <span>Replicates: <strong className="text-white font-mono">3</strong></span>
          </div>
        </div>

        {/* Physical Fermentation Data */}
        <div 
          onClick={() => navigate('/analytics')}
          className="p-5 rounded-xl bg-surface border border-surface-border hover:border-electric/50 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fermentation Measurements</span>
            <div className="p-2 rounded-lg bg-electric/10 text-electric group-hover:scale-110 transition-transform">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono mt-3">
            {fermentationMeasurements.length > 0 ? fermentationMeasurements.length : '0'}
            <span className="text-xs font-normal text-slate-400 ml-1">
              {useDemonstrationData ? 'points (DEMO)' : 'points (WET-LAB)'}
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {useDemonstrationData ? (
              <span className="text-amber-400 font-semibold flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> Showing labeled demo curves
              </span>
            ) : (
              <span className="text-slate-400">Awaiting wet-lab execution</span>
            )}
          </div>
        </div>
      </div>

      {/* Research Workflow Interactive Pipeline */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Evidence-Led Research Workflow Pipeline</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any stage to inspect documentation, verification gates, and analytical modules.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-success" /> Completed
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse" /> In Progress
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" /> Planned
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 pt-2">
          {pipelineStages.map((stage, idx) => {
            const isCompleted = stage.status === 'completed';
            const isInProgress = stage.status === 'in_progress';
            const isSimulated = stage.status === 'simulated';

            return (
              <button
                key={stage.id}
                onClick={() => navigate(stage.link)}
                className={`p-3 rounded-lg border text-left transition-all flex flex-col justify-between h-28 relative group ${
                  isCompleted 
                    ? 'bg-navy-900 border-success/40 hover:border-success' 
                    : isInProgress 
                    ? 'bg-cyan/10 border-cyan/50 hover:border-cyan shadow-glow-cyan' 
                    : isSimulated 
                    ? 'bg-amber-500/10 border-amber-500/40 hover:border-amber-400' 
                    : 'bg-navy-950/60 border-surface-border hover:border-slate-500'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-slate-400 font-semibold">0{idx + 1}</span>
                    {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-success" />}
                    {isInProgress && <Clock className="w-3.5 h-3.5 text-cyan animate-spin" />}
                    {isSimulated && <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <h3 className="font-semibold text-xs text-white mt-1.5 line-clamp-2 leading-tight">
                    {stage.name}
                  </h3>
                </div>

                <div className="text-[10px] uppercase font-mono tracking-wider font-semibold">
                  {isCompleted && <span className="text-success">Verified</span>}
                  {isInProgress && <span className="text-cyan">Active</span>}
                  {isSimulated && <span className="text-amber-300">Simulated</span>}
                  {!isCompleted && !isInProgress && !isSimulated && <span className="text-slate-500">Planned</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Gene Evidence Chart & Live Research Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Documented Preliminary Scores Chart */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-surface border border-surface-border flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <span>Documented Candidate Scores (8 Evaluated)</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Showing strictly the 8 candidates with documented preliminary scoring. The other 6 candidates (HAC1, OLE1, MSN4, GPD1, YAP1, CTT1) remain pending audit.
                </p>
              </div>
              <button
                onClick={() => navigate('/genes')}
                className="text-xs text-cyan hover:underline flex items-center gap-1 font-semibold"
              >
                Prioritization Engine <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Warning Banner */}
            <div className="mt-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <div>
                <span className="font-bold">PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED.</span>
                <span className="ml-1 text-slate-300">
                  Scores represent initial computational screening aids, NOT proof of gene causality or final ranking.
                </span>
              </div>
            </div>

            {/* Chart */}
            <div className="h-64 mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8" 
                    tick={{ fill: '#cbd5e1', fontSize: 12, fontFamily: 'monospace' }} 
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    domain={[0, 100]} 
                    tick={{ fill: '#94a3b8', fontSize: 11 }} 
                    label={{ value: 'Provisional Score (0-100)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
                  />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="p-3 bg-navy-900 border border-surface-border rounded-lg shadow-xl text-xs space-y-1">
                            <div className="font-bold font-mono text-cyan">{data.name}</div>
                            <div className="text-white">Score: <strong className="font-mono">{data.score}</strong> / 100</div>
                            <div className="text-[10px] text-amber-300 font-semibold">{data.status}</div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.name === 'PDR18' ? '#06b6d4' : entry.name === 'SYM1' || entry.name === 'FPS1' ? '#14b8a6' : '#3b82f6'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 border-t border-surface-border text-xs text-slate-400 flex items-center justify-between">
            <span>Formula: Multi-criteria weighted sum over 6 verified biological dimensions</span>
            <span className="font-mono text-cyan">Top candidate: PDR18 (84.21)</span>
          </div>
        </div>

        {/* Right Col: Live Research Alerts & Audit Ledger */}
        <div className="p-6 rounded-xl bg-surface border border-surface-border flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-border">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Research Alerts ({alerts.length})
              </h2>
              <span className="text-[10px] uppercase font-mono text-slate-400">STATE-DERIVED</span>
            </div>

            <div className="mt-4 space-y-3">
              {alerts.map(alert => (
                <div 
                  key={alert.id}
                  onClick={() => navigate(alert.link)}
                  className="p-3 rounded-lg bg-navy-900 border border-surface-border hover:border-amber-400/40 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-300 group-hover:text-amber-200">
                      {alert.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300" />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    {alert.message}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-navy-950/70 border border-surface-border text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Integrity Gate:</span> All alerts derive directly from database state and record missingness.
          </div>
        </div>
      </div>

      {/* Fermentation Quick Look & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fermentation Section */}
        <div className="p-6 rounded-xl bg-surface border border-surface-border">
          <div className="flex items-center justify-between pb-3 border-b border-surface-border">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan" /> Fermentation Performance Status
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Target metrics: Titer (g/L), Yield (g/g glucose), Volumetric productivity (g/L/h)
              </p>
            </div>
            <button
              onClick={() => navigate('/analytics')}
              className="text-xs text-cyan hover:underline font-semibold flex items-center gap-1"
            >
              Full Analytics <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-4">
            {fermentationMeasurements.length === 0 ? (
              <div className="py-10 text-center space-y-3 bg-navy-950/40 rounded-xl border border-dashed border-surface-border">
                <FlaskConical className="w-8 h-8 text-slate-500 mx-auto" />
                <div>
                  <h4 className="text-sm font-semibold text-white">No Physical Fermentation Data Recorded</h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                    Protocol PRT-2026-001 has been approved for wet-lab execution. Physical measurements will be entered following bioreactor HPLC assays.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setUseDemonstrationData(true)}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold rounded-lg transition-colors"
                  >
                    Load Documented Demo Curves
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>DEMO DATA ACTIVE: The curves shown below are for interface demonstration only.</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-navy-900 rounded-lg border border-surface-border">
                    <span className="text-[11px] text-slate-400">Peak Ethanol</span>
                    <div className="text-lg font-bold font-mono text-cyan mt-1">89.5 g/L*</div>
                    <span className="text-[10px] text-slate-500">*Simulated Target</span>
                  </div>
                  <div className="p-3 bg-navy-900 rounded-lg border border-surface-border">
                    <span className="text-[11px] text-slate-400">Ethanol Yield</span>
                    <div className="text-lg font-bold font-mono text-teal mt-1">0.449 g/g*</div>
                    <span className="text-[10px] text-slate-500">87.9% of Gay-Lussac</span>
                  </div>
                  <div className="p-3 bg-navy-900 rounded-lg border border-surface-border">
                    <span className="text-[11px] text-slate-400">Max Productivity</span>
                    <div className="text-lg font-bold font-mono text-electric mt-1">2.18 g/L/h*</div>
                    <span className="text-[10px] text-slate-500">Measured at 36h</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Research Activity */}
        <div className="p-6 rounded-xl bg-surface border border-surface-border flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-border">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal" /> Research Activity & Audit Log
              </h2>
              <span className="text-[10px] font-mono text-slate-400">{activityLog.length} events</span>
            </div>

            <div className="mt-4 space-y-2.5 max-h-64 overflow-y-auto">
              {activityLog.slice(0, 6).map(act => (
                <div key={act.id} className="p-2.5 rounded bg-navy-900/60 border border-surface-border text-xs flex items-start gap-3">
                  <span className="px-1.5 py-0.5 rounded bg-surface border border-surface-border text-[10px] font-mono text-cyan shrink-0">
                    {act.category}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">{act.action}</span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{act.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-surface-border text-[11px] text-slate-500 flex items-center justify-between">
            <span>Provenance tracking: All user edits recorded</span>
            <button onClick={() => navigate('/settings')} className="text-cyan hover:underline">
              Export Audit Trail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
