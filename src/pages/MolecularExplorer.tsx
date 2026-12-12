import React, { useState, useRef, useEffect, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Eye, 
  RotateCcw, 
  Maximize2, 
  Layers, 
  Info, 
  Dna, 
  GitFork, 
  Box, 
  AlertTriangle,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { useResearchWorkspace } from '../context/ResearchWorkspaceContext';

// ============================================================================
// MODE A: PROCEDURAL DNA DOUBLE HELIX (Three.js R3F)
// ============================================================================
const DnaHelixScene: React.FC<{ selectedGene: string; onSelectBp: (bp: any) => void }> = ({ selectedGene, onSelectBp }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  const numBp = 36;
  const radius = 1.4;
  const rise = 0.32;
  const bpTurn = 10.5;

  const basePairs = useMemo(() => {
    const list: any[] = [];
    const bases = ['A', 'T', 'G', 'C'];
    const complements: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
    const colors: Record<string, string> = { A: '#10b981', T: '#ef4444', G: '#f59e0b', C: '#3b82f6' };

    for (let i = 0; i < numBp; i++) {
      const angle = (i / bpTurn) * Math.PI * 2;
      const y = (i - numBp / 2) * rise;
      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;

      const base1 = bases[i % 4];
      const base2 = complements[base1];

      list.push({
        index: i + 1,
        y,
        p1: [x1, y, z1],
        p2: [x2, y, z2],
        base1,
        base2,
        color1: colors[base1],
        color2: colors[base2],
      });
    }
    return list;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Central Axis Light */}
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#06b6d4" distance={5} />

      {basePairs.map((bp) => (
        <group key={bp.index} onClick={() => onSelectBp(bp)}>
          {/* Backbone Strand 1 */}
          <mesh position={bp.p1}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial color={bp.color1} roughness={0.3} metalness={0.4} />
          </mesh>

          {/* Backbone Strand 2 */}
          <mesh position={bp.p2}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial color={bp.color2} roughness={0.3} metalness={0.4} />
          </mesh>

          {/* Base Pair Rung Cylinder */}
          <mesh 
            position={[(bp.p1[0] + bp.p2[0]) / 2, bp.y, (bp.p1[2] + bp.p2[2]) / 2]}
            rotation={[0, -Math.atan2(bp.p2[2] - bp.p1[2], bp.p2[0] - bp.p1[0]), 0]}
          >
            <cylinderGeometry args={[0.045, 0.045, radius * 2, 8]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ============================================================================
// MODE C: PROCEDURAL 3D YEAST CELL CUTAWAY (Three.js R3F)
// ============================================================================
const YeastCellScene: React.FC<{ onSelectOrganelle: (name: string, role: string) => void }> = ({ onSelectOrganelle }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Cell Wall (Transparent gold mesh) */}
      <mesh 
        onClick={(e) => { e.stopPropagation(); onSelectOrganelle('Cell Wall', 'Glucan and mannoprotein outer matrix; provides mechanical rigidity and prevents osmotic bursting under turgor pressure.'); }}
      >
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshStandardMaterial color="#d97706" transparent opacity={0.25} wireframe roughness={0.5} />
      </mesh>

      {/* Plasma Membrane */}
      <mesh 
        onClick={(e) => { e.stopPropagation(); onSelectOrganelle('Plasma Membrane', 'Lipid bilayer containing ergosterol and membrane transporters (e.g. Pdr18, Fps1, Hsp12). Critical target of ethanol-induced fluidization.'); }}
      >
        <sphereGeometry args={[2.3, 32, 32]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.4} roughness={0.2} />
      </mesh>

      {/* Cytoplasm Broth */}
      <mesh>
        <sphereGeometry args={[2.1, 24, 24]} />
        <meshStandardMaterial color="#0f766e" transparent opacity={0.2} />
      </mesh>

      {/* Nucleus */}
      <mesh 
        position={[-0.6, 0.4, 0.2]}
        onClick={(e) => { e.stopPropagation(); onSelectOrganelle('Nucleus', 'Compartment for genomic DNA and stress-responsive transcription factors (Msn4, Yap1, Hac1). Drives transcriptional reprogramming.'); }}
      >
        <sphereGeometry args={[0.8, 24, 24]} />
        <meshStandardMaterial color="#7c3aed" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Vacuole */}
      <mesh 
        position={[0.7, -0.4, -0.2]}
        onClick={(e) => { e.stopPropagation(); onSelectOrganelle('Vacuole', 'Large acidic storage organelle responsible for protein degradation (autophagy) and intracellular ion/pH homeostasis during solvent stress.'); }}
      >
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshStandardMaterial color="#0284c7" transparent opacity={0.7} roughness={0.1} />
      </mesh>

      {/* Mitochondrion (Curved bean) */}
      <mesh 
        position={[0.8, 0.8, 0.4]} 
        rotation={[0.4, 0.6, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectOrganelle('Mitochondrion', 'Hosts Sym1 and ATP synthase (Stf2); crucial for mitochondrial membrane potential and redox/ROS management.'); }}
      >
        <capsuleGeometry args={[0.3, 0.8, 8, 16]} />
        <meshStandardMaterial color="#ea580c" roughness={0.3} metalness={0.3} />
      </mesh>

      {/* Endoplasmic Reticulum (Curved tubular ribbons) */}
      <mesh 
        position={[-0.8, -0.6, 0.3]}
        onClick={(e) => { e.stopPropagation(); onSelectOrganelle('Endoplasmic Reticulum', 'Site of membrane lipid synthesis and secretory protein folding. Ethanol triggers the Unfolded Protein Response (Hac1 splicing).'); }}
      >
        <torusGeometry args={[0.6, 0.15, 12, 24]} />
        <meshStandardMaterial color="#ec4899" roughness={0.4} />
      </mesh>

      {/* Bud Scar */}
      <mesh position={[2.2, 0.3, 0.5]} rotation={[0, 1.2, 0]}>
        <ringGeometry args={[0.2, 0.35, 16]} />
        <meshStandardMaterial color="#f59e0b" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export const MolecularExplorer: React.FC = () => {
  const { candidateGenes } = useResearchWorkspace();
  const [mode, setMode] = useState<'dna' | 'pathway' | 'cell'>('dna');
  const [selectedGeneSymbol, setSelectedGeneSymbol] = useState<string>('PDR18');
  const [selectedBpInfo, setSelectedBpInfo] = useState<any>(null);
  const [selectedOrganelle, setSelectedOrganelle] = useState<{ name: string; role: string } | null>({
    name: 'Plasma Membrane',
    role: 'Lipid bilayer containing ergosterol and membrane transporters (e.g. Pdr18, Fps1, Hsp12). Critical target of ethanol-induced fluidization.'
  });
  const [showLabels, setShowLabels] = useState(true);
  const controlsRef = useRef<any>(null);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  // Pathway Data (Mode B)
  const pathwayNodes = [
    { id: 'gene', label: `${selectedGeneSymbol} (Gene Target)`, type: 'gene', x: 50, y: 150 },
    { id: 'process', label: 'Lipid / Ergosterol Homeostasis', type: 'process', x: 250, y: 90 },
    { id: 'mechanism', label: 'Active Membrane Flippase / Pumping', type: 'mechanism', x: 450, y: 120 },
    { id: 'response', label: 'Sustained Proton Motive Force (ΔpH)', type: 'response', x: 650, y: 150 },
    { id: 'phenotype', label: 'Reduced Fermentation Lag Phase (>10% EtOH)', type: 'phenotype', x: 850, y: 150 },
  ];

  const pathwayEdges = [
    { from: 'gene', to: 'process', type: 'factual', label: 'Documented Literature (Teixeira et al.)' },
    { from: 'process', to: 'mechanism', type: 'proposed', label: 'Proposed Mechanism' },
    { from: 'mechanism', to: 'response', type: 'factual', label: 'Measured pH Preservation' },
    { from: 'response', to: 'phenotype', type: 'proposed', label: 'Hypothesized Fermentation Gain' },
  ];

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <Eye className="w-6 h-6 text-cyan" />
            3D Molecular & Cellular Explorer
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Interactive structural, pathway, and cellular models of <em>S. cerevisiae</em> under ethanol stress.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2 bg-surface p-1 rounded-xl border border-surface-border">
          <button
            onClick={() => setMode('dna')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              mode === 'dna' ? 'bg-cyan text-navy-950 shadow-glow-cyan' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Dna className="w-4 h-4" />
            <span>Mode A: DNA Double Helix</span>
          </button>
          <button
            onClick={() => setMode('pathway')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              mode === 'pathway' ? 'bg-teal text-navy-950 shadow-glow-teal' : 'text-slate-400 hover:text-white'
            }`}
          >
            <GitFork className="w-4 h-4" />
            <span>Mode B: Gene-Phenotype Pathway</span>
          </button>
          <button
            onClick={() => setMode('cell')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              mode === 'cell' ? 'bg-electric text-white shadow-glow-electric' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>Mode C: Yeast Cell Cutaway</span>
          </button>
        </div>
      </div>

      {/* Main Visualization Viewport Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Visualizer Canvas (3 cols) */}
        <div className="lg:col-span-3 rounded-2xl bg-gradient-to-b from-navy-950 to-navy-900 border border-surface-border h-[520px] relative overflow-hidden shadow-panel">
          {/* Top Control Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-navy-900/90 border border-surface-border text-xs font-mono text-cyan backdrop-blur">
                {mode === 'dna' && 'Procedural B-DNA Double Helix Model'}
                {mode === 'pathway' && 'Gene-to-Phenotype Evidence Pathway'}
                {mode === 'cell' && 'Conceptual Saccharomyces cerevisiae Cutaway'}
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                onClick={resetCamera}
                className="p-2 rounded-lg bg-navy-900/90 border border-surface-border text-slate-300 hover:text-white hover:border-cyan text-xs flex items-center gap-1.5 backdrop-blur shadow"
                title="Reset Camera Orientation"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reset Camera</span>
              </button>
            </div>
          </div>

          {/* Mode A: 3D DNA Helix */}
          {mode === 'dna' && (
            <div className="w-full h-full">
              <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 10, 10]} intensity={1.2} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                <Suspense fallback={null}>
                  <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
                    <DnaHelixScene 
                      selectedGene={selectedGeneSymbol} 
                      onSelectBp={(bp) => setSelectedBpInfo(bp)}
                    />
                  </Float>
                </Suspense>
                <OrbitControls ref={controlsRef} enablePan={true} enableZoom={true} enableRotate={true} />
              </Canvas>
            </div>
          )}

          {/* Mode B: Interactive Pathway Graph */}
          {mode === 'pathway' && (
            <div className="w-full h-full p-8 flex flex-col justify-center items-center overflow-x-auto">
              <div className="w-[960px] h-[360px] relative bg-navy-950/70 rounded-xl border border-surface-border p-6 flex flex-col justify-between">
                <div className="text-xs text-slate-400 flex items-center justify-between pb-3 border-b border-surface-border">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-cyan inline-block" /> Solid Edge: Documented Literature Fact
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-300">
                      <span className="w-3 h-0.5 border-t border-dashed border-amber-400 inline-block" /> Dashed Edge: Proposed Hypothesis
                    </span>
                  </div>
                  <span className="font-mono text-cyan">Selected: {selectedGeneSymbol}</span>
                </div>

                {/* Nodes & Edges Visual Pipeline */}
                <div className="flex items-center justify-between relative py-12 px-4">
                  {pathwayNodes.map((node, i) => (
                    <div key={node.id} className="flex items-center">
                      <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center shadow-lg transition-transform hover:scale-105 ${
                        node.type === 'gene' 
                          ? 'bg-cyan/15 border-cyan text-cyan' 
                          : node.type === 'phenotype' 
                          ? 'bg-success/15 border-success text-success' 
                          : 'bg-surface border-surface-border text-slate-200'
                      } w-44 h-24`}>
                        <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">{node.type}</span>
                        <span className="text-xs font-bold mt-1 line-clamp-2">{node.label}</span>
                      </div>

                      {i < pathwayNodes.length - 1 && (
                        <div className="w-16 flex flex-col items-center px-1">
                          <div className={`w-full h-0.5 ${
                            pathwayEdges[i].type === 'factual' ? 'bg-cyan' : 'border-t-2 border-dashed border-amber-400'
                          }`} />
                          <span className="text-[9px] text-slate-400 text-center mt-1 font-mono line-clamp-2">
                            {pathwayEdges[i].type === 'factual' ? 'Verified' : 'Hypothesis'}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="text-[11px] text-slate-500 pt-3 border-t border-surface-border flex items-center justify-between">
                  <span>Traceability Matrix: Every node maps back to registered evidence records.</span>
                  <span className="text-cyan font-mono">GSE44863 + Teixeira et al. 2012</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode C: 3D Yeast Cell Cutaway */}
          {mode === 'cell' && (
            <div className="w-full h-full">
              <Canvas camera={{ position: [0, 1, 6], fov: 45 }}>
                <ambientLight intensity={0.7} />
                <directionalLight position={[5, 8, 5]} intensity={1.5} />
                <pointLight position={[-5, -5, -5]} intensity={0.6} color="#06b6d4" />
                <Suspense fallback={null}>
                  <Float speed={1.0} rotationIntensity={0.15} floatIntensity={0.2}>
                    <YeastCellScene onSelectOrganelle={(name, role) => setSelectedOrganelle({ name, role })} />
                  </Float>
                </Suspense>
                <OrbitControls ref={controlsRef} enablePan={true} enableZoom={true} enableRotate={true} />
              </Canvas>
            </div>
          )}

          {/* Bottom Disclaimer Banner */}
          <div className="absolute bottom-3 left-4 right-4 z-20 pointer-events-none">
            <div className="p-2.5 rounded-lg bg-navy-950/80 backdrop-blur border border-surface-border text-[11px] text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                {mode === 'dna' && 'Conceptual Illustration: Proportions are B-DNA standard; sequence is illustrative and does not represent a specific gene.'}
                {mode === 'pathway' && 'Scientific Distinction: Solid lines reflect published findings; dashed lines reflect proposed research hypotheses.'}
                {mode === 'cell' && 'Schematic Anatomy: Organelle geometry and scale are conceptual, not an atomic-level cryo-EM tomogram.'}
              </span>
              <span className="font-mono text-cyan hidden md:inline">FermentGuard 3D Engine</span>
            </div>
          </div>
        </div>

        {/* Right Info & Interaction Panel (1 col) */}
        <div className="p-5 rounded-xl bg-surface border border-surface-border flex flex-col justify-between space-y-4 shadow-panel">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-border">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan" />
                <span>
                  {mode === 'dna' && 'Helix Inspection'}
                  {mode === 'pathway' && 'Target Selection'}
                  {mode === 'cell' && 'Organelle Dossier'}
                </span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">ACTIVE SELECTION</span>
            </div>

            {/* Content for Mode A: DNA */}
            {mode === 'dna' && (
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Highlight Candidate Target:</label>
                  <select
                    value={selectedGeneSymbol}
                    onChange={(e) => setSelectedGeneSymbol(e.target.value)}
                    className="w-full bg-navy-900 border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan font-mono"
                  >
                    {candidateGenes.map(g => (
                      <option key={g.symbol} value={g.symbol}>
                        {g.symbol} ({g.cellularCategory})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3 bg-navy-950 rounded-lg border border-surface-border space-y-2">
                  <div className="font-semibold text-white">Nucleotide Legend:</div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Adenine (A)</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Thymine (T)</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Guanine (G)</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Cytosine (C)</span>
                  </div>
                </div>

                {selectedBpInfo && (
                  <div className="p-3 bg-navy-900 rounded-lg border border-cyan/40 space-y-1">
                    <div className="font-bold text-cyan font-mono">Selected Base Pair #{selectedBpInfo.index}</div>
                    <div className="text-slate-300 font-mono">
                      Pair: {selectedBpInfo.base1} — {selectedBpInfo.base2}
                    </div>
                    <div className="text-[10px] text-slate-500">Click and drag canvas to rotate double helix.</div>
                  </div>
                )}
              </div>
            )}

            {/* Content for Mode B: Pathway */}
            {mode === 'pathway' && (
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Select Candidate Target:</label>
                  <select
                    value={selectedGeneSymbol}
                    onChange={(e) => setSelectedGeneSymbol(e.target.value)}
                    className="w-full bg-navy-900 border border-surface-border rounded-lg p-2 text-white outline-none focus:border-cyan font-mono"
                  >
                    {candidateGenes.map(g => (
                      <option key={g.symbol} value={g.symbol}>
                        {g.symbol} ({g.preliminaryScore ? `Score: ${g.preliminaryScore}` : 'Pending'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3 bg-navy-950 rounded-lg border border-surface-border space-y-2 text-slate-300">
                  <div className="font-semibold text-white">Pathway Provenance:</div>
                  <p className="text-[11px] leading-relaxed">
                    Connecting transcriptomic observation from GEO GSE44863 with downstream physiological response in ethanol challenge.
                  </p>
                </div>
              </div>
            )}

            {/* Content for Mode C: Yeast Cell */}
            {mode === 'cell' && (
              <div className="mt-4 space-y-3 text-xs">
                {selectedOrganelle ? (
                  <div className="p-4 bg-navy-950 rounded-xl border border-surface-border space-y-2">
                    <div className="font-bold text-cyan text-sm">{selectedOrganelle.name}</div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">{selectedOrganelle.role}</p>
                  </div>
                ) : (
                  <p className="text-slate-500 italic">Click any organelle in the 3D cutaway to view its biological role under ethanol stress.</p>
                )}

                <div className="space-y-1 pt-2">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Quick Jump:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Plasma Membrane', 'Cell Wall', 'Nucleus', 'Mitochondrion', 'Vacuole', 'Endoplasmic Reticulum'].map(org => (
                      <button
                        key={org}
                        onClick={() => setSelectedOrganelle({
                          name: org,
                          role: org === 'Plasma Membrane' ? 'Lipid bilayer containing ergosterol and membrane transporters (Pdr18, Fps1).' :
                                org === 'Cell Wall' ? 'Rigid glucan/chitin protective barrier preventing osmotic lysis.' :
                                org === 'Nucleus' ? 'Transcriptional control center housing Msn4, Yap1, Hac1.' :
                                org === 'Mitochondrion' ? 'Hosts Sym1 and ATP synthase (Stf2); crucial for respiration and ROS management.' :
                                org === 'Vacuole' ? 'Storage and autophagy recycling center under solvent starvation.' :
                                'Site of protein folding and Unfolded Protein Response (UPR).'
                        })}
                        className="px-2 py-1 bg-navy-900 hover:bg-navy-800 text-slate-300 rounded border border-surface-border text-[11px]"
                      >
                        {org}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-surface-border text-[10px] text-slate-500 leading-tight">
            Navigation: Left click to rotate, right click to pan, wheel to zoom.
          </div>
        </div>
      </div>

      {/* Accessible Non-3D Breakdown Table Fallback */}
      <div className="p-6 rounded-xl bg-surface border border-surface-border space-y-3">
        <h3 className="font-bold text-white text-sm flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan" />
          Accessible Organelle & Cellular Stress Reference (2D Table Fallback)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-surface-border text-slate-400 font-semibold uppercase">
                <th className="py-2.5 px-3">Organelle / Structure</th>
                <th className="py-2.5 px-4">Ethanol-Stress Vulnerability</th>
                <th className="py-2.5 px-3">Associated Target Genes</th>
                <th className="py-2.5 px-4">Engineering Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border text-slate-300">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Plasma Membrane</td>
                <td className="py-2.5 px-4">Fluidization, ergosterol displacement, proton leakage</td>
                <td className="py-2.5 px-3 font-mono text-cyan">PDR18, FPS1, HSP12, OLE1</td>
                <td className="py-2.5 px-4">Overexpress Pdr18 ABC transporter; modulate Fps1 gating; increase MUFA desaturation.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Mitochondria</td>
                <td className="py-2.5 px-4">Membrane depolarization, ROS generation, reverse ATP hydrolysis</td>
                <td className="py-2.5 px-3 font-mono text-cyan">SYM1, STF2, CTT1</td>
                <td className="py-2.5 px-4">Overexpress Sym1 to preserve inner membrane integrity; stabilize ATPase complex with Stf2.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Cytosol / Proteome</td>
                <td className="py-2.5 px-4">Protein unfolding, toxic insoluble aggregates</td>
                <td className="py-2.5 px-3 font-mono text-cyan">HSP104, ETP1</td>
                <td className="py-2.5 px-4">Hexameric Hsp104 disaggregase combined with Hsp70 refolding co-chaperones.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Endoplasmic Reticulum</td>
                <td className="py-2.5 px-4">ER stress, accumulation of misfolded secretory proteins</td>
                <td className="py-2.5 px-3 font-mono text-cyan">HAC1</td>
                <td className="py-2.5 px-4">Controlled expression of spliced active HAC1 to induce UPR folding machinery.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
