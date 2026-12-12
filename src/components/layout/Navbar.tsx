import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Bot, 
  Dna, 
  FlaskConical, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  Layers,
  Sparkles,
  Database
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useResearchWorkspace } from '../../context/ResearchWorkspaceContext';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenCopilot: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenCopilot }) => {
  const location = useLocation();
  const { alerts, useDemonstrationData, setUseDemonstrationData } = useResearchWorkspace();
  const [showAlertsDropdown, setShowAlertsDropdown] = useState(false);

  // Format breadcrumb title based on path
  const getPageTitle = (path: string) => {
    switch (path) {
      case '/':
      case '/overview':
        return 'Research Command Center';
      case '/genes':
        return 'Gene Intelligence & Prioritization';
      case '/datasets':
        return 'Dataset Explorer & Expression Analytics';
      case '/molecular':
        return '3D Molecular & Cellular Explorer';
      case '/planner':
        return 'Experimental Protocol Planner';
      case '/analytics':
        return 'Fermentation Analytics & Uncertainty';
      case '/facility':
        return '3D Industrial Facility Digital Twin';
      case '/evidence':
        return 'Evidence Repository & Traceability Matrix';
      case '/reports':
        return 'Scientific Reports & Export Center';
      case '/settings':
        return 'Project & Workspace Settings';
      default:
        return 'FermentGuard Operating System';
    }
  };

  const currentTitle = getPageTitle(location.pathname);

  return (
    <header className="h-16 border-b border-surface-border bg-navy-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Breadcrumbs and title */}
      <div className="flex items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-cyan font-mono font-semibold">FERMENTGUARD</span>
            <span>/</span>
            <span className="text-slate-300">VITALSYNC</span>
            <span>/</span>
            <span className="text-slate-400">GENEHACK 2026</span>
          </div>
          <h1 className="text-sm font-semibold text-white tracking-wide mt-0.5">
            {currentTitle}
          </h1>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-surface border border-surface-border hover:border-cyan/50 text-slate-400 hover:text-white transition-all text-xs"
        >
          <Search className="w-4 h-4 text-cyan" />
          <span className="hidden sm:inline">Search records...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-navy-800 text-slate-400 rounded border border-navy-700 font-mono">
            Ctrl+K
          </kbd>
        </button>

        {/* Demo Data Mode Toggle Badge */}
        <div className="flex items-center gap-1.5 bg-surface border border-surface-border rounded-lg p-1">
          <button
            onClick={() => setUseDemonstrationData(false)}
            className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
              !useDemonstrationData 
                ? 'bg-cyan text-navy-950 font-bold shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Show only actual physical project measurements and clean empty states"
          >
            Project Data
          </button>
          <button
            onClick={() => setUseDemonstrationData(true)}
            className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
              useDemonstrationData 
                ? 'bg-amber-500 text-navy-950 font-bold shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Load labeled simulated fermentation dataset for visual demonstration"
          >
            Demo Data
          </button>
        </div>

        {/* Provenance Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-900 border border-teal/30 text-teal text-[11px] font-mono">
          <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          <span>Local Research Workspace</span>
        </div>

        {/* Alerts Bell */}
        <div className="relative">
          <button
            onClick={() => setShowAlertsDropdown(!showAlertsDropdown)}
            className="relative p-2 rounded-lg bg-surface border border-surface-border text-slate-300 hover:text-white hover:border-cyan/40 transition-colors"
            title="Research Alerts"
          >
            <Bell className="w-4 h-4" />
            {alerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-navy-950 text-[10px] font-bold flex items-center justify-center">
                {alerts.length}
              </span>
            )}
          </button>

          {/* Alerts Dropdown */}
          {showAlertsDropdown && (
            <div className="absolute right-0 mt-2 w-80 bg-surface border border-surface-border rounded-xl shadow-2xl p-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-surface-border text-xs font-semibold text-slate-200">
                <span>Active Research Alerts ({alerts.length})</span>
                <button 
                  onClick={() => setShowAlertsDropdown(false)} 
                  className="text-slate-400 hover:text-white text-[11px]"
                >
                  Close
                </button>
              </div>
              <div className="mt-2 space-y-2 max-h-64 overflow-y-auto">
                {alerts.map(alert => (
                  <div 
                    key={alert.id}
                    className="p-2 rounded bg-navy-900 border border-surface-border text-xs space-y-1"
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-amber-300">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>{alert.title}</span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{alert.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Copilot Assistant Button */}
        <button
          onClick={onOpenCopilot}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan/20 to-teal/20 border border-cyan/40 hover:border-cyan text-cyan text-xs font-semibold transition-all shadow-glow-cyan"
        >
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">Copilot</span>
        </button>
      </div>
    </header>
  );
};
