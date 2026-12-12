# FermentGuard — AI-Driven Biotechnology Intelligence Platform
**Team:** VITALSYNC | **Competition:** GENEHACK 2026  
**Target Organism:** *Saccharomyces cerevisiae*  
**Tagline:** Evidence-Led Molecular Target Discovery for Ethanol-Stress-Tolerant Industrial Yeast

---

## 💡 Problem Statement & Solution

**Problem Statement:** Industrial *Saccharomyces cerevisiae* bioethanol fermentation suffers significant yield loss under high-ethanol stress, while target discovery across transcriptomic datasets (`GSE44863`) often lacks transparent provenance, separating preliminary heuristics from verified wet-lab evidence.

**Solution:** **FermentGuard** provides a unified biotechnology intelligence workspace that links transcriptomic exploration, sensitivity-audited gene prioritization, 3D molecular/cellular visualization, HPLC experimental planning, and Python scientific audit scripts while strictly separating measured data from preliminary or benchmark estimates.

## 🛠️ Technology Stack

- **Frontend:** React 19, TypeScript, React Router v7, Tailwind CSS
- **3D & Visualization:** Three.js (`@react-three/fiber`, `@react-three/drei`), Recharts, Lucide React
- **Build & Testing:** Vite 8, Vitest, Oxlint, Python audit scripts (`scripts/`)

---

## 🔬 Core Research Modules Implemented

1. **Dashboard Command Center (`/` or `/overview`)**
   - Real-time KPI cards distinguishing genuine counts, planned work, and simulated demo data.
   - Interactive 8-stage research pipeline routing to respective modules.
   - Documented preliminary scores chart & state-derived live research alerts.

2. **Gene Intelligence & Target Prioritization (`/genes`)**
   - 14 Candidate genes: `PDR18, SYM1, FPS1, HSP12, STF2, ETP1, HAC1, HSP104, OLE1, TPS1, MSN4, GPD1, YAP1, CTT1`.
   - Exactly 8 preliminary scores populated (`PDR18: 84.21, SYM1: 67.11, FPS1: 64.47, ETP1: 48.68, TPS1: 34.21, HSP104: 22.37, HSP12: 18.42, STF2: 11.84`).
   - Labeled: `PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED`.
   - 6 pending candidates (`HAC1, OLE1, MSN4, GPD1, YAP1, CTT1`) displayed as **Pending Audit** (zero invented scores).
   - 12-section research dossier for every candidate.
   - Configurable multi-criteria prioritization framework with real-time sensitivity analysis.

3. **Dataset Explorer (`/datasets`)**
   - Registered GEO accession `GSE44863` (industrial PE35M vs lab TEMO at 10% ethanol shock).
   - Column-validated CSV/TSV table import with duplicate checks and missing-value summaries.
   - Interactive differential log2 expression charts.

4. **3D Molecular & Cellular Explorer (`/molecular`)**
   - **Mode A:** Procedural 3D B-DNA double helix with clickable base pairs (A-T, G-C).
   - **Mode B:** Gene-to-phenotype pathway graph (factual solid edges vs proposed dashed edges).
   - **Mode C:** 3D yeast cell cutaway with interactive organelles (plasma membrane, vacuole, mitochondria, nucleus, ER).
   - 2D accessible table fallback.

5. **Experimental Protocol Planner (`/planner`)**
   - Protocol `PRT-2026-001` (Evaluation of PDR18 overexpression in PE35M).
   - Validated protocol builder and reviewer lifecycle management.
   - Real physical HPLC measurement entry with replicate tracking.

6. **Fermentation Analytics & Uncertainty (`/analytics`)**
   - Ethanol titer (g/L), yield on glucose ($Y_{p/s}$), volumetric productivity ($Q_p$ in g/L/h), OD600, and viability %.
   - Gay-Lussac theoretical maximum yield constraint ($0.511$ g/g).
   - Toggle between physical project measurements and labeled demo benchmark curves.

7. **3D Biotechnology Facility Digital Twin (`/facility`)**
   - 10 Industrial facility zones (Bioinformatics, Evidence Curation, Strain Prep, Bioreactor Hall, HPLC Analytics, Pilot Scale).
   - 3D camera controls, zone inspection drawer, real-time telemetry, and direct module routing.

8. **Evidence Repository & Claim Matrix (`/evidence`)**
   - Searchable scientific literature database with direct DOI and quote extractions.
   - Claim-to-evidence traceability matrix with status tags.

9. **Scientific Reports Center (`/reports`)**
   - 8 jury-ready report types with browser print/PDF stylesheets and JSON audit export.

10. **Project Settings & Copilot Assistant (`/settings`)**
    - Local persistent workspace backup/restore.
    - Grounded AI Research Copilot with zero hallucination constraints.

---

## 🛠 Setup & Run Commands

```bash
# Clone the repository
git clone https://github.com/mukeshnaga2008/fermentguard.git
cd fermentguard

# Install dependencies
npm install

# Run web platform (http://localhost:5173)
npm run dev

# Build production bundle
npm run build

# Run automated Vitest test suite
npx vitest run

# Run Python scientific audit scripts
python scripts/fermentguard_prioritization.py
python scripts/fermentguard_fermentation_stats.py
python scripts/verify_acceptance_tests.py
```

---

## Limitations & Scientific Transparency

- **Pending Candidates:** Six of the 14 candidate genes (`HAC1`, `OLE1`, `MSN4`, `GPD1`, `YAP1`, `CTT1`) remain explicitly flagged as **Pending Audit** with zero fabricated scores.
- **Preliminary Scoring:** Populated gene scores require formal wet-lab HPLC confirmation and transcriptomic provenance auditing before strain-engineering deployment.
- **Scale Context:** Analytical models represent bench-scale *S. cerevisiae* benchmarks and cannot directly predict pilot-scale bioreactor fluid dynamics without empirical validation.

## Development Roadmap

- [x] `GSE44863` dataset explorer, sensitivity-audited gene prioritization, 3D cellular explorer, Vitest & Python audit suite.
- [ ] Complete source audit and scoring validation for the 6 remaining pending candidates.
- [ ] Integrate automated `pytest` verification into GitHub Actions alongside Vitest.
- [ ] Export reproducible Jupyter/Markdown research notebooks for each prioritized target.

## Scientific References & Data Sources

- **NCBI GEO Accession `GSE44863`:** Transcriptomic profiling of industrial vs. laboratory *Saccharomyces cerevisiae* strains under ethanol shock.
- **Gay-Lussac Bioethanol Stoichiometry:** Theoretical maximum glucose-to-ethanol yield constraint ($0.511\ \text{g/g}$).

## License

Licensed under the [MIT License](./LICENSE).

