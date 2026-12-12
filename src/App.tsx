import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ResearchWorkspaceProvider } from './context/ResearchWorkspaceContext';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { ResearchCopilotDrawer } from './components/layout/ResearchCopilotDrawer';

// Pages
import { DashboardOverview } from './pages/DashboardOverview';
import { GeneIntelligence } from './pages/GeneIntelligence';
import { DatasetExplorer } from './pages/DatasetExplorer';
import { MolecularExplorer } from './pages/MolecularExplorer';
import { ExperimentalPlanner } from './pages/ExperimentalPlanner';
import { FermentationAnalytics } from './pages/FermentationAnalytics';
import { FacilityDigitalTwin } from './pages/FacilityDigitalTwin';
import { EvidenceRepository } from './pages/EvidenceRepository';
import { ReportsCenter } from './pages/ReportsCenter';
import { ProjectSettings } from './pages/ProjectSettings';

export function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  // Global hotkey Ctrl+K / Cmd+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ResearchWorkspaceProvider>
      <BrowserRouter>
        <div className="flex min-h-screen bg-background text-slate-100 font-sans selection:bg-cyan/30 selection:text-white">
          {/* Collapsible Persistent Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Navigation Bar */}
            <Navbar 
              onOpenSearch={() => setIsSearchOpen(true)} 
              onOpenCopilot={() => setIsCopilotOpen(true)} 
            />

            {/* Application Page Routing */}
            <main className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<DashboardOverview />} />
                <Route path="/overview" element={<Navigate to="/" replace />} />
                <Route path="/genes" element={<GeneIntelligence />} />
                <Route path="/datasets" element={<DatasetExplorer />} />
                <Route path="/molecular" element={<MolecularExplorer />} />
                <Route path="/planner" element={<ExperimentalPlanner />} />
                <Route path="/analytics" element={<FermentationAnalytics />} />
                <Route path="/facility" element={<FacilityDigitalTwin />} />
                <Route path="/evidence" element={<EvidenceRepository />} />
                <Route path="/reports" element={<ReportsCenter />} />
                <Route path="/settings" element={<ProjectSettings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>

          {/* Global Search Dialog */}
          <GlobalSearchModal 
            isOpen={isSearchOpen} 
            onClose={() => setIsSearchOpen(false)} 
          />

          {/* Grounded Research Copilot Drawer */}
          <ResearchCopilotDrawer 
            isOpen={isCopilotOpen} 
            onClose={() => setIsCopilotOpen(false)} 
          />
        </div>
      </BrowserRouter>
    </ResearchWorkspaceProvider>
  );
}

export default App;
