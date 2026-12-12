import React, { useState } from 'react';
import { 
  Settings, 
  RotateCcw, 
  Download, 
  Upload, 
  ShieldCheck, 
  Key, 
  Database, 
  User, 
  CheckCircle2, 
  AlertTriangle,
  Info
} from 'lucide-react';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';

export const ProjectSettings: React.FC = () => {
  const { 
    resetWorkspaceToDefault, 
    exportWorkspaceJson, 
    importWorkspaceJson, 
    candidateGenes, 
    evidenceRecords, 
    protocols 
  } = useResearchWorkspace();

  const [currentRole, setCurrentRole] = useState<'Viewer' | 'Researcher' | 'Reviewer' | 'Administrator'>('Administrator');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleDownloadBackup = () => {
    const jsonStr = exportWorkspaceJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FermentGuard_Workspace_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importWorkspaceJson(content);
      if (success) {
        setImportStatus('Workspace restored successfully from backup.');
      } else {
        setImportStatus('Failed to import JSON: Invalid workspace schema.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-8 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-slate-300" />
          Project Identity & Workspace Configuration
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage platform parameters, persistent local storage, audit logs, and access permissions.
        </p>
      </div>

      {/* Project Identity Card */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-4 shadow-panel">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan" /> Project Identity
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-navy-950 rounded-lg border border-surface-border">
            <span className="text-slate-500 text-[10px]">Product Name:</span>
            <div className="font-bold text-white text-sm font-mono mt-0.5">FermentGuard</div>
          </div>
          <div className="p-3 bg-navy-950 rounded-lg border border-surface-border">
            <span className="text-slate-500 text-[10px]">Team & Competition:</span>
            <div className="font-bold text-cyan text-sm font-mono mt-0.5">Team VITALSYNC (GENEHACK 2026)</div>
          </div>
          <div className="p-3 bg-navy-950 rounded-lg border border-surface-border">
            <span className="text-slate-500 text-[10px]">Target Organism:</span>
            <div className="font-semibold text-white italic mt-0.5">Saccharomyces cerevisiae</div>
          </div>
          <div className="p-3 bg-navy-950 rounded-lg border border-surface-border">
            <span className="text-slate-500 text-[10px]">Scientific Domain:</span>
            <div className="font-semibold text-teal mt-0.5">Industrial Biotechnology & Yeast Stress Tolerance</div>
          </div>
        </div>

        <div className="text-xs text-slate-400 italic">
          Tagline: “Evidence-Led Molecular Target Discovery for Ethanol-Stress-Tolerant Industrial Yeast.”
        </div>
      </div>

      {/* Role-Based Access Control Simulation */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-4 shadow-panel">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-teal" /> User Role & Access Controls
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Role permissions enforce integrity gates (e.g. only Reviewers/Admins can approve protocols).
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded bg-cyan/20 text-cyan font-mono text-xs font-bold">
            Active: {currentRole}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {(['Viewer', 'Researcher', 'Reviewer', 'Administrator'] as const).map(role => (
            <button
              key={role}
              onClick={() => setCurrentRole(role)}
              className={`p-3 rounded-lg border text-left transition-colors ${
                currentRole === role
                  ? 'bg-cyan/15 border-cyan text-white shadow-glow-cyan'
                  : 'bg-navy-950 border-surface-border text-slate-400 hover:text-white'
              }`}
            >
              <div className="font-bold font-mono">{role}</div>
              <div className="text-[10px] text-slate-400 mt-1">
                {role === 'Viewer' && 'Read-only inspection'}
                {role === 'Researcher' && 'Create drafts & deposit data'}
                {role === 'Reviewer' && 'Audit scores & approve protocols'}
                {role === 'Administrator' && 'Full permissions'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Persistence & Data Backup */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-4 shadow-panel">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Database className="w-4 h-4 text-warning" /> Workspace Persistence & State Ledger
        </h2>
        <p className="text-xs text-slate-400">
          All changes, evidence annotations, and protocol drafts are locally synchronized in your browser's persistent storage. You can create JSON backups or restore pristine seed records.
        </p>

        {importStatus && (
          <div className="p-3 bg-navy-950 rounded-lg border border-cyan/40 text-xs text-cyan flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{importStatus}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleDownloadBackup}
            className="flex items-center gap-2 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-lg border border-surface-border text-xs font-semibold transition-colors"
          >
            <Download className="w-4 h-4 text-cyan" />
            <span>Download Workspace JSON Backup</span>
          </button>

          <label className="flex items-center gap-2 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-lg border border-surface-border text-xs font-semibold cursor-pointer transition-colors">
            <Upload className="w-4 h-4 text-teal" />
            <span>Restore From JSON</span>
            <input type="file" accept=".json" onChange={handleFileImport} className="hidden" />
          </label>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to restore the default GENEHACK seed records? Any unsaved edits will be reset.')) {
                resetWorkspaceToDefault();
                alert('Workspace reset to pristine GENEHACK 2026 seed state.');
              }
            }}
            className="flex items-center gap-2 px-4 py-2 bg-red-950/40 hover:bg-red-900/60 text-red-300 rounded-lg border border-red-800 text-xs font-semibold ml-auto transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Pristine Seed</span>
          </button>
        </div>
      </div>

      {/* External Service Credentials Note */}
      <div className="p-4 rounded-xl bg-navy-950 border border-surface-border space-y-2 text-xs text-slate-400">
        <h3 className="font-bold text-slate-300 flex items-center gap-2">
          <Key className="w-4 h-4 text-amber-400" />
          External Service & API Security Protocol
        </h3>
        <p className="leading-relaxed">
          In compliance with security standards, FermentGuard never bundles raw API credentials or service role keys in frontend JavaScript packages. When Supabase or external AI APIs are not configured via environment variables, the system automatically runs in local verified mode with zero feature lockouts.
        </p>
      </div>
    </div>
  );
};
