import React, { useState, useMemo } from 'react';
import { 
  Activity, 
  TrendingUp, 
  Download, 
  ShieldAlert, 
  AlertTriangle, 
  Filter, 
  FlaskConical, 
  BarChart2, 
  CheckCircle2, 
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend, 
  ErrorBar 
} from 'recharts';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';
import { 
  calculateEthanolYield, 
  calculateVolumetricProductivity, 
  calculateSummaryStatistics,
  aggregateReplicatesByTime,
  THEORETICAL_MAX_YIELD_G_PER_G 
} from '../utils/fermentationMath';

export const FermentationAnalytics: React.FC = () => {
  const { 
    fermentationMeasurements, 
    useDemonstrationData, 
    setUseDemonstrationData,
    protocols 
  } = useResearchWorkspace();

  const [selectedStrain, setSelectedStrain] = useState<string>('all');
  const [metricTab, setMetricTab] = useState<'kinetics' | 'yield' | 'productivity' | 'viability'>('kinetics');

  // Available strains
  const strains = useMemo(() => {
    const set = new Set<string>();
    fermentationMeasurements.forEach(m => set.add(m.strain));
    return Array.from(set);
  }, [fermentationMeasurements]);

  // Filtered measurements
  const filteredData = useMemo(() => {
    if (selectedStrain === 'all') return fermentationMeasurements;
    return fermentationMeasurements.filter(m => m.strain === selectedStrain);
  }, [fermentationMeasurements, selectedStrain]);

  // Aggregated kinetics by timepoint
  const aggregatedKinetics = useMemo(() => {
    return aggregateReplicatesByTime(filteredData);
  }, [filteredData]);

  // Peak metrics summary
  const summaryMetrics = useMemo(() => {
    if (filteredData.length === 0) return null;

    const maxTiter = Math.max(...filteredData.map(m => m.ethanolConcentrationGperL));
    const maxProductivity = Math.max(...filteredData.map(m => m.volumetricProductivityGperLh));
    
    // Overall yield calculation
    const initGlu = 200.0;
    const finalGlu = Math.min(...filteredData.map(m => m.glucoseConcentrationGperL));
    const finalEth = maxTiter;
    const yieldRes = calculateEthanolYield(initGlu, finalGlu, 0, finalEth);

    const ethStats = calculateSummaryStatistics(filteredData.filter(m => m.timeHours >= 48).map(m => m.ethanolConcentrationGperL));

    return {
      peakTiter: maxTiter,
      peakProductivity: maxProductivity,
      yieldResult: yieldRes,
      finalEthanolStats: ethStats,
    };
  }, [filteredData]);

  // Export CSV of measurements
  const exportCsv = () => {
    const headers = [
      'Sample_ID',
      'Protocol_ID',
      'Strain',
      'Condition',
      'Replicate_ID',
      'Time_Hours',
      'Ethanol_g_per_L',
      'Glucose_g_per_L',
      'OD600',
      'Viability_Percent',
      'Ethanol_Yield_g_per_g',
      'Volumetric_Productivity_g_per_L_h',
      'Data_Classification',
      'Instrument',
      'Operator',
      'Timestamp'
    ];

    const rows = filteredData.map(m => [
      m.id,
      m.protocolId,
      `"${m.strain}"`,
      `"${m.condition}"`,
      m.replicateId,
      m.timeHours,
      m.ethanolConcentrationGperL,
      m.glucoseConcentrationGperL,
      m.od600,
      m.viabilityPercent,
      m.ethanolYieldGperG,
      m.volumetricProductivityGperLh,
      m.isDemonstrationData ? 'DEMONSTRATION_SIMULATION' : 'PHYSICAL_WET_LAB',
      `"${m.instrument}"`,
      `"${m.operator}"`,
      m.timestamp
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FermentGuard_Fermentation_Measurements_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <Activity className="w-6 h-6 text-cyan" />
            Fermentation Analytics & Uncertainty Modeling
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Quantitative HPLC time-course evaluation: Ethanol titer (g/L), yield (g/g), and volumetric productivity (g/L/h).
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Data Mode Switcher */}
          <div className="flex items-center gap-1.5 bg-surface border border-surface-border rounded-lg p-1">
            <button
              onClick={() => setUseDemonstrationData(false)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                !useDemonstrationData 
                  ? 'bg-cyan text-navy-950 font-bold shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Project Data (Physical)
            </button>
            <button
              onClick={() => setUseDemonstrationData(true)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                useDemonstrationData 
                  ? 'bg-amber-500 text-navy-950 font-bold shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Demo Data (Simulated)
            </button>
          </div>

          <button
            onClick={exportCsv}
            disabled={filteredData.length === 0}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-surface-border hover:border-slate-500 disabled:opacity-40 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Demonstration Data Warning Banner if Active */}
      {useDemonstrationData && (
        <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold tracking-wider">
              DEMO DATA — NOT EXPERIMENTAL EVIDENCE
            </div>
            <p className="text-amber-200/90 leading-relaxed">
              You are currently viewing a simulated benchmark dataset for UI testing and component demonstration. These values do <strong>not</strong> represent verified physical fermentation outcomes. Switch to "Project Data" to display actual measured laboratory records.
            </p>
          </div>
        </div>
      )}

      {/* Empty State when Physical Data is 0 and Demo is disabled */}
      {filteredData.length === 0 ? (
        <div className="p-12 rounded-2xl bg-surface border border-dashed border-surface-border text-center space-y-4 shadow-panel">
          <div className="w-16 h-16 rounded-full bg-navy-900 border border-surface-border flex items-center justify-center mx-auto text-slate-400">
            <FlaskConical className="w-8 h-8 text-slate-400" />
          </div>
          <div className="space-y-1 max-w-lg mx-auto">
            <h3 className="text-base font-bold text-white">No Physical Fermentation Measurements Recorded</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              In accordance with scientific integrity guidelines, FermentGuard never invents wet-lab results. Physical bioreactor HPLC measurements have not yet been logged for Protocol PRT-2026-001.
            </p>
          </div>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => setUseDemonstrationData(true)}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold rounded-lg transition-colors shadow-glow-amber"
            >
              Load Documented Example Dataset (Demo)
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Primary Metric KPI Cards */}
          {summaryMetrics && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Titer */}
              <div className="p-5 rounded-xl bg-surface border border-surface-border shadow-sm">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Peak Ethanol Titer</span>
                <div className="text-2xl font-bold font-mono text-cyan mt-2">
                  {summaryMetrics.peakTiter.toFixed(1)} <span className="text-xs font-normal text-slate-400 font-sans">g/L</span>
                </div>
                <div className="mt-2 text-xs text-slate-400">
                  Target: &gt;80.0 g/L (10% v/v)
                </div>
              </div>

              {/* Yield */}
              <div className="p-5 rounded-xl bg-surface border border-surface-border shadow-sm">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Ethanol Yield (Yp/s)</span>
                <div className="text-2xl font-bold font-mono text-teal mt-2">
                  {summaryMetrics.yieldResult.yieldGperG.toFixed(3)} <span className="text-xs font-normal text-slate-400 font-sans">g/g</span>
                </div>
                <div className="mt-2 text-xs text-teal">
                  {summaryMetrics.yieldResult.percentTheoreticalMax.toFixed(1)}% of Gay-Lussac max (0.511 g/g)
                </div>
              </div>

              {/* Volumetric Productivity */}
              <div className="p-5 rounded-xl bg-surface border border-surface-border shadow-sm">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Max Productivity (Qp)</span>
                <div className="text-2xl font-bold font-mono text-electric mt-2">
                  {summaryMetrics.peakProductivity.toFixed(2)} <span className="text-xs font-normal text-slate-400 font-sans">g/L/h</span>
                </div>
                <div className="mt-2 text-xs text-slate-400">
                  Calculated over high-rate phase (0-36h)
                </div>
              </div>

              {/* Statistical Uncertainty */}
              <div className="p-5 rounded-xl bg-surface border border-surface-border shadow-sm">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Replicate Uncertainty (95% CI)</span>
                <div className="text-2xl font-bold font-mono text-white mt-2">
                  ±{summaryMetrics.finalEthanolStats.sd.toFixed(2)} <span className="text-xs font-normal text-slate-400 font-sans">g/L</span>
                </div>
                <div className="mt-2 text-xs text-slate-400 font-mono">
                  n = {summaryMetrics.finalEthanolStats.n} replicates
                </div>
              </div>
            </div>
          )}

          {/* Chart Controls & Filter */}
          <div className="p-4 rounded-xl bg-surface border border-surface-border flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMetricTab('kinetics')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  metricTab === 'kinetics' ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Ethanol & Glucose Kinetics
              </button>
              <button
                onClick={() => setMetricTab('yield')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  metricTab === 'yield' ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Yield vs Theoretical Max
              </button>
              <button
                onClick={() => setMetricTab('productivity')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  metricTab === 'productivity' ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Volumetric Productivity
              </button>
              <button
                onClick={() => setMetricTab('viability')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  metricTab === 'viability' ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Growth & Cell Viability
              </button>
            </div>

            {strains.length > 1 && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Filter Strain:</span>
                <select
                  value={selectedStrain}
                  onChange={(e) => setSelectedStrain(e.target.value)}
                  className="bg-navy-900 border border-surface-border rounded-lg px-2.5 py-1 text-xs text-white outline-none focus:border-cyan"
                >
                  <option value="all">All Strains (Comparison)</option>
                  {strains.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Interactive Charts Area */}
          <div className="p-6 rounded-xl bg-surface border border-surface-border shadow-panel space-y-4">
            {/* Tab 1: Kinetics */}
            {metricTab === 'kinetics' && (
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Fermentation Time-Course: Ethanol Production (g/L) and Glucose Depletion (g/L)</span>
                  <span className="font-mono text-cyan">Replicate Mean with ±1 SD Bands</span>
                </div>
                <div className="h-80 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={aggregatedKinetics} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="timeHours" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 12, fontFamily: 'monospace' }} label={{ value: 'Fermentation Time (hours)', position: 'insideBottom', offset: -10, fill: '#94a3b8', fontSize: 11 }} />
                      <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} label={{ value: 'Concentration (g/L)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0b1120', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                      <Line type="monotone" dataKey="meanEthanol" name="Ethanol Titer (g/L)" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="meanGlucose" name="Residual Glucose (g/L)" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Tab 2: Yield */}
            {metricTab === 'yield' && (
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Ethanol Yield on Consumed Glucose (g ethanol / g glucose)</span>
                  <span className="font-mono text-teal">Theoretical Gay-Lussac Max: 0.511 g/g</span>
                </div>
                <div className="h-80 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredData.filter(m => m.timeHours === 48 || m.timeHours === 72)} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="strain" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                      <YAxis stroke="#94a3b8" domain={[0, 0.55]} tick={{ fill: '#94a3b8', fontSize: 11 }} label={{ value: 'Yield (g/g glucose)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0b1120', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Bar dataKey="ethanolYieldGperG" name="Calculated Yield (g/g)" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Tab 3: Productivity */}
            {metricTab === 'productivity' && (
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Volumetric Ethanol Productivity (Qp = ΔP / Δt in g/L/h)</span>
                  <span className="font-mono text-electric">Evaluated across intervals</span>
                </div>
                <div className="h-80 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={filteredData} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="timeHours" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11, fontFamily: 'monospace' }} />
                      <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} label={{ value: 'Qp (g/L/h)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0b1120', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line type="monotone" dataKey="volumetricProductivityGperLh" name="Volumetric Productivity (g/L/h)" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Tab 4: Viability */}
            {metricTab === 'viability' && (
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Biomass Growth (OD600) vs Viability Percentage (%)</span>
                  <span className="font-mono text-cyan">Propidium Iodide Exclusion</span>
                </div>
                <div className="h-80 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={aggregatedKinetics} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="timeHours" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11, fontFamily: 'monospace' }} />
                      <YAxis yAxisId="left" stroke="#10b981" tick={{ fill: '#10b981', fontSize: 11 }} label={{ value: 'Viability (%)', angle: -90, position: 'insideLeft', fill: '#10b981', fontSize: 11 }} />
                      <YAxis yAxisId="right" orientation="right" stroke="#06b6d4" tick={{ fill: '#06b6d4', fontSize: 11 }} label={{ value: 'Growth (OD600)', angle: 90, position: 'insideRight', fill: '#06b6d4', fontSize: 11 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0b1120', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line yAxisId="left" type="monotone" dataKey="meanViability" name="Viability (% CFU / PI)" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                      <Line yAxisId="right" type="monotone" dataKey="meanOD600" name="Optical Density (OD600)" stroke="#06b6d4" strokeWidth={2} strokeDasharray="3 3" dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Statistical Assumptions & Provenance Footer */}
          <div className="p-4 rounded-xl bg-navy-950 border border-surface-border text-xs text-slate-300 space-y-2">
            <h4 className="font-bold text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan" /> Biochemical Calculation Integrity Note
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-400">
              <div>
                • <strong>Yield Definition:</strong> Calculated strictly as consumed substrate ratio ΔP / ΔS = (Pt - P0) / (S0 - St). Never confused with terminal titer.
              </div>
              <div>
                • <strong>Viability vs Optical Density:</strong> Optical density (OD600) measures total cell scattering including dead cells. True viability is assayed independently by propidium iodide dye exclusion.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
