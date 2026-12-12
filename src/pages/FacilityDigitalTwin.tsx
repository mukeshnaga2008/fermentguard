import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  RotateCcw, 
  Layers, 
  Activity, 
  ExternalLink, 
  Info, 
  CheckCircle2, 
  AlertTriangle,
  Sliders,
  ChevronRight,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';
import { FacilityZone } from '../types';

// ============================================================================
// 3D FACILITY SCENE (R3F)
// ============================================================================
const FacilityScene: React.FC<{
  zones: FacilityZone[];
  selectedZone: FacilityZone | null;
  onSelectZone: (zone: FacilityZone) => void;
  showLabels: boolean;
}> = ({ zones, selectedZone, onSelectZone, showLabels }) => {
  const facilityGroupRef = useRef<THREE.Group>(null);

  return (
    <group ref={facilityGroupRef}>
      {/* Facility Floor Grid Platform */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[26, 0.4, 18]} />
        <meshStandardMaterial color="#080f1e" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Subtle floor border frame */}
      <mesh position={[0, -0.28, 0]}>
        <boxGeometry args={[26.4, 0.05, 18.4]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.3} wireframe />
      </mesh>

      {/* Render Each Industrial Zone */}
      {zones.map((zone) => {
        const isSelected = selectedZone?.id === zone.id;
        const color = 
          zone.status === 'operational' ? '#10b981' :
          zone.status === 'monitoring' ? '#06b6d4' :
          zone.status === 'proposed_validation' ? '#f59e0b' : '#64748b';

        return (
          <group 
            key={zone.id} 
            position={zone.position}
            onClick={(e) => {
              e.stopPropagation();
              onSelectZone(zone);
            }}
          >
            {/* Base Pedestal */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.5, 1.6, 0.4, 24]} />
              <meshStandardMaterial 
                color={isSelected ? '#0e7490' : '#0f172a'} 
                roughness={0.3} 
                metalness={0.6}
              />
            </mesh>

            {/* Glowing Accent Ring */}
            <mesh position={[0, 0.22, 0]}>
              <ringGeometry args={[1.2, 1.45, 24]} />
              <meshBasicMaterial 
                color={isSelected ? '#22d3ee' : color} 
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Zone-Specific Equipment Archetype */}
            {zone.id === 6 ? (
              // Bioreactor Vessel Assembly
              <group position={[0, 0.9, 0]}>
                {/* Stainless steel base */}
                <mesh position={[0, -0.3, 0]}>
                  <cylinderGeometry args={[0.7, 0.75, 0.5, 24]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
                </mesh>
                {/* Glass sight vessel */}
                <mesh position={[0, 0.4, 0]}>
                  <cylinderGeometry args={[0.65, 0.65, 1.0, 24]} />
                  <meshStandardMaterial color="#06b6d4" transparent opacity={0.45} roughness={0.1} />
                </mesh>
                {/* Fermentation broth inside */}
                <mesh position={[0, 0.25, 0]}>
                  <cylinderGeometry args={[0.6, 0.6, 0.7, 24]} />
                  <meshStandardMaterial color="#0d9488" transparent opacity={0.8} roughness={0.2} />
                </mesh>
                {/* Agitator motor top */}
                <mesh position={[0, 1.05, 0]}>
                  <cylinderGeometry args={[0.3, 0.35, 0.35, 16]} />
                  <meshStandardMaterial color="#334155" metalness={0.7} />
                </mesh>
              </group>
            ) : zone.id === 1 ? (
              // Compute node / server stack
              <group position={[0, 0.75, 0]}>
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[1.0, 1.2, 0.8]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
                </mesh>
                <mesh position={[0, 0.2, 0.42]}>
                  <boxGeometry args={[0.8, 0.1, 0.05]} />
                  <meshBasicMaterial color="#06b6d4" />
                </mesh>
              </group>
            ) : zone.id === 7 ? (
              // HPLC analytical instrument bench
              <group position={[0, 0.65, 0]}>
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[1.3, 0.8, 0.8]} />
                  <meshStandardMaterial color="#e2e8f0" metalness={0.3} roughness={0.2} />
                </mesh>
                <mesh position={[0.3, 0.5, 0]}>
                  <cylinderGeometry args={[0.15, 0.15, 0.35, 12]} />
                  <meshStandardMaterial color="#f59e0b" transparent opacity={0.7} />
                </mesh>
              </group>
            ) : (
              // Generic industrial equipment bench
              <mesh position={[0, 0.6, 0]}>
                <boxGeometry args={[1.0, 0.8, 1.0]} />
                <meshStandardMaterial 
                  color={isSelected ? '#0284c7' : '#1e293b'} 
                  roughness={0.4} 
                  metalness={0.5} 
                />
              </mesh>
            )}

            {/* 3D Floating Zone Code Marker */}
            {showLabels && (
              <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
                <group position={[0, 2.3, 0]}>
                  <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[0.18, 16, 16]} />
                    <meshBasicMaterial color={isSelected ? '#22d3ee' : color} />
                  </mesh>
                </group>
              </Float>
            )}
          </group>
        );
      })}

      {/* Industrial Walkway Pipes between zones */}
      <mesh position={[-6, 0.1, -3]}>
        <cylinderGeometry args={[0.06, 0.06, 6, 8]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.1, -3]}>
        <cylinderGeometry args={[0.06, 0.06, 6, 8]} />
        <meshStandardMaterial color="#10b981" metalness={0.8} />
      </mesh>
    </group>
  );
};

export const FacilityDigitalTwin: React.FC = () => {
  const navigate = useNavigate();
  const { facilityZones } = useResearchWorkspace();

  const [selectedZone, setSelectedZone] = useState<FacilityZone>(facilityZones[5]); // Default to Zone 6 (Bioreactor Hall)
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const controlsRef = useRef<any>(null);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <Building2 className="w-6 h-6 text-cyan" />
            3D Industrial Biotechnology Facility Digital Twin
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Spatial digital twin across 10 facility zones: bioinformatics, strain prep, bioreactor hall, and quality analytics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-surface p-1 rounded-lg border border-surface-border text-xs">
            <button
              onClick={() => setViewMode('3d')}
              className={`px-3 py-1.5 rounded font-semibold transition-colors ${
                viewMode === '3d' ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Interactive 3D Plant
            </button>
            <button
              onClick={() => setViewMode('2d')}
              className={`px-3 py-1.5 rounded font-semibold transition-colors ${
                viewMode === '2d' ? 'bg-cyan text-navy-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              2D Zone Directory
            </button>
          </div>
        </div>
      </div>

      {/* Main Viewport Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 3D Canvas / 2D List (3 cols) */}
        <div className="lg:col-span-3 rounded-2xl bg-gradient-to-b from-navy-950 via-navy-900 to-navy-850 border border-surface-border h-[560px] relative overflow-hidden shadow-panel">
          {viewMode === '3d' ? (
            <div className="w-full h-full relative">
              {/* Overlay controls */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <div className="pointer-events-auto flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-navy-900/90 border border-surface-border text-xs font-mono text-cyan backdrop-blur">
                    Plant Overview • 10 Connected Process Zones
                  </span>
                </div>

                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    onClick={() => setShowLabels(!showLabels)}
                    className="px-3 py-1.5 rounded-lg bg-navy-900/90 border border-surface-border text-slate-300 hover:text-white text-xs backdrop-blur font-mono"
                  >
                    {showLabels ? 'Hide Markers' : 'Show Markers'}
                  </button>
                  <button
                    onClick={resetCamera}
                    className="p-2 rounded-lg bg-navy-900/90 border border-surface-border text-slate-300 hover:text-white text-xs flex items-center gap-1.5 backdrop-blur"
                    title="Reset Camera"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Three.js Canvas */}
              <Canvas camera={{ position: [0, 14, 18], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
                <pointLight position={[-10, 10, -10]} intensity={0.6} color="#06b6d4" />
                <pointLight position={[0, 5, 0]} intensity={0.8} color="#14b8a6" />
                <Suspense fallback={null}>
                  <FacilityScene
                    zones={facilityZones}
                    selectedZone={selectedZone}
                    onSelectZone={(zone) => setSelectedZone(zone)}
                    showLabels={showLabels}
                  />
                </Suspense>
                <OrbitControls 
                  ref={controlsRef} 
                  maxPolarAngle={Math.PI / 2.1} 
                  minDistance={6} 
                  maxDistance={35}
                />
              </Canvas>

              {/* Bottom Instructions */}
              <div className="absolute bottom-3 left-4 right-4 z-20 pointer-events-none">
                <div className="p-2 rounded-lg bg-navy-950/80 backdrop-blur border border-surface-border text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Click any zone station to inspect its purpose, telemetry, and linked module.</span>
                  <span className="font-mono text-cyan">Procedural WebGL Engine</span>
                </div>
              </div>
            </div>
          ) : (
            // 2D Directory Fallback
            <div className="w-full h-full p-6 overflow-y-auto space-y-3">
              <h3 className="text-sm font-bold text-white mb-2">Facility Zone Directory (2D Accessible View)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {facilityZones.map(zone => (
                  <div
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                      selectedZone?.id === zone.id
                        ? 'bg-cyan/15 border-cyan text-white'
                        : 'bg-navy-900 border-surface-border text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-bold text-cyan">{zone.code}</span>
                      <span className="text-[10px] uppercase font-mono">{zone.status}</span>
                    </div>
                    <div className="font-semibold text-white">{zone.name}</div>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">{zone.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Zone Inspection Drawer (1 col) */}
        <div className="p-6 rounded-xl bg-surface border border-surface-border flex flex-col justify-between space-y-6 shadow-panel">
          <div className="space-y-4">
            {/* Header */}
            <div className="pb-3 border-b border-surface-border">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan">{selectedZone.code}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                  selectedZone.status === 'operational' ? 'bg-success/20 text-success' :
                  selectedZone.status === 'monitoring' ? 'bg-cyan/20 text-cyan' :
                  'bg-amber-500/20 text-amber-300'
                }`}>
                  {selectedZone.status.replace(/_/g, ' ')}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-1 leading-snug">
                {selectedZone.name}
              </h3>
              <p className="text-xs text-slate-300 mt-1">{selectedZone.role}</p>
            </div>

            {/* Purpose */}
            <div className="space-y-1 text-xs">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Operational Purpose</span>
              <p className="text-slate-300 leading-relaxed bg-navy-950 p-3 rounded-lg border border-surface-border">
                {selectedZone.purpose}
              </p>
            </div>

            {/* Sensor Telemetry */}
            <div className="space-y-2 text-xs">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Sensor Telemetry Readouts</span>
              <div className="space-y-1.5">
                {selectedZone.sensorReadouts.map((sensor, i) => (
                  <div key={i} className="p-2 bg-navy-900 rounded border border-surface-border flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-400">{sensor.metric}:</span>
                    <span className="text-cyan font-bold">
                      {sensor.value} {sensor.unit || ''}
                      {sensor.isSimulated && <span className="text-[9px] text-amber-400 ml-1 font-normal">*</span>}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment List */}
            <div className="space-y-1 text-xs">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Primary Equipment</span>
              <ul className="space-y-1 text-[11px] text-slate-300">
                {selectedZone.equipment.map((eq, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Module Navigation Link */}
          <div className="pt-4 border-t border-surface-border space-y-2">
            <button
              onClick={() => navigate(selectedZone.linkedModule)}
              className="w-full py-2.5 px-4 bg-cyan hover:bg-cyan-glow text-navy-950 font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-colors shadow-glow-cyan"
            >
              <span>Open Linked Research Module</span>
              <ExternalLink className="w-4 h-4" />
            </button>
            <span className="text-[10px] text-slate-500 block text-center">
              Routes directly to {selectedZone.linkedModule}
            </span>
          </div>
        </div>
      </div>

      {/* Facility Research Workflow Roadmap */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-3">
        <h3 className="font-bold text-white text-sm">Industrial Biotech Process Pipeline</h3>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1.5 rounded bg-navy-900 border border-cyan/40 text-cyan">Evidence Intake (Z01/02)</span>
          <span className="text-slate-500">→</span>
          <span className="px-3 py-1.5 rounded bg-navy-900 border border-teal/40 text-teal">Target Prioritization (Z01)</span>
          <span className="text-slate-500">→</span>
          <span className="px-3 py-1.5 rounded bg-navy-900 border border-warning/40 text-warning">Strain Prep & Transformation (Z03/04)</span>
          <span className="text-slate-500">→</span>
          <span className="px-3 py-1.5 rounded bg-navy-900 border border-electric/40 text-electric">Ethanol Stress Screen (Z05)</span>
          <span className="text-slate-500">→</span>
          <span className="px-3 py-1.5 rounded bg-navy-900 border border-success/40 text-success">Bioreactor Hall & HPLC (Z06/07)</span>
          <span className="text-slate-500">→</span>
          <span className="px-3 py-1.5 rounded bg-navy-900 border border-slate-700 text-slate-400">Pilot Evaluation (Z09)</span>
        </div>
      </div>
    </div>
  );
};
