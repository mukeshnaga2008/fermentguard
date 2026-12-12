import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Dna, 
  Database, 
  Eye, 
  FlaskConical, 
  Activity, 
  Building2, 
  FileText, 
  FileCheck2, 
  Settings, 
  Sparkles,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { useResearchWorkspace } from '../../context/ResearchWorkspaceContext';

export const Sidebar: React.FC = () => {
  const { milestones, useDemonstrationData } = useResearchWorkspace();

  const completedMilestones = milestones.filter(m => m.status === 'completed').length;
  const progressPercent = Math.round((completedMilestones / milestones.length) * 100);

  const navItems = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Gene Intelligence', path: '/genes', icon: Dna },
    { name: 'Dataset Explorer', path: '/datasets', icon: Database },
    { name: 'Molecular Explorer', path: '/molecular', icon: Eye },
    { name: 'Experimental Planner', path: '/planner', icon: FlaskConical },
    { name: 'Fermentation Analytics', path: '/analytics', icon: Activity },
    { name: '3D Facility', path: '/facility', icon: Building2 },
    { name: 'Evidence Repository', path: '/evidence', icon: FileText },
    { name: 'Reports', path: '/reports', icon: FileCheck2 },
    { name: 'Project Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-surface-border bg-navy-950 flex flex-col shrink-0 min-h-screen">
      {/* Brand Header */}
      <div className="p-5 border-b border-surface-border">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-teal flex items-center justify-center text-navy-950 shadow-glow-cyan font-black text-lg">
            FG
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white tracking-wider text-base">FERMENT<span className="text-cyan">GUARD</span></span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono tracking-tight">VITALSYNC • GENEHACK 2026</p>
          </div>
        </div>
        <p className="text-[11px] text-slate-400 mt-2.5 leading-snug">
          Evidence-Led Molecular Target Discovery for Ethanol-Tolerant Yeast
        </p>
      </div>

      {/* Target Organism Pill */}
      <div className="px-5 py-2.5 bg-navy-900/60 border-b border-surface-border flex items-center justify-between text-xs">
        <span className="text-slate-400 text-[11px]">Organism:</span>
        <span className="text-cyan font-serif italic text-xs font-semibold">S. cerevisiae</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-cyan/15 text-cyan border border-cyan/30 shadow-glow-cyan font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-surface-hover'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-40" />
            </NavLink>
          );
        })}
      </nav>

      {/* Demonstration Banner if active */}
      {useDemonstrationData && (
        <div className="mx-3 mb-3 p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px]">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
            <ShieldAlert className="w-3.5 h-3.5" /> Demo Data Active
          </div>
          <p className="text-[10px] text-amber-200/80 mt-1 leading-tight">
            Showing labeled simulated fermentation runs. Toggle to Project Data in navbar.
          </p>
        </div>
      )}

      {/* Milestone Progress Card */}
      <div className="p-4 border-t border-surface-border bg-navy-900/50">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-slate-400 text-[11px]">Milestones Completed</span>
          <span className="text-cyan font-mono font-bold text-xs">{completedMilestones} / {milestones.length}</span>
        </div>
        <div className="w-full h-1.5 bg-navy-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan to-teal transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="mt-2 text-[10px] text-slate-500 flex items-center justify-between">
          <span>GENEHACK Roadmap</span>
          <span className="font-mono text-slate-400">{progressPercent}%</span>
        </div>
      </div>
    </aside>
  );
};
