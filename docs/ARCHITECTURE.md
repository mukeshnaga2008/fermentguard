# FERMENTGUARD — System Architecture

> Branch: `sovereign-v2` • Repository: `mukeshnaga2008/fermentguard` • Status: Prototype / Research Workbench

## Overview

FERMENTGUARD is a computational biotechnology workbench for exploring ethanol-tolerance gene candidates in *Saccharomyces cerevisiae*. It pairs a React 19 + TypeScript + Three.js interactive web application with reproducible Python prioritization scripts under `scripts/`.

## Component Architecture

```mermaid
flowchart LR
  subgraph Data["Local Data Layer"]
    CSV["src/data/*.csv<br/>(Expression &amp; Literature Matrices)"]
    SEED["src/data/seedData.ts"]
    PYOUT["scripts/prioritization_audit_output.csv"]
  end

  subgraph Scripts["Python Scientific Scripts"]
    STATS["scripts/fermentguard_fermentation_stats.py"]
    PRIO["scripts/fermentguard_prioritization.py"]
    ACC["scripts/verify_acceptance_tests.py"]
  end

  subgraph Core["TypeScript Domain Logic"]
    MATH["src/utils/fermentationMath.ts"]
    ENGINE["src/utils/prioritizationEngine.ts"]
    TESTS["src/utils/__tests__/*.test.ts"]
  end

  subgraph UI["React 19 + R3F Interface"]
    CTX["src/context/ResearchWorkspaceContext.tsx"]
    PAGES["Dashboard / DatasetExplorer / GeneIntelligence /<br/>MolecularExplorer / FermentationAnalytics /<br/>FacilityDigitalTwin / ExperimentalPlanner / Reports"]
  end

  CSV --> STATS
  CSV --> PRIO
  PRIO --> PYOUT
  SEED --> CTX
  MATH --> UI
  ENGINE --> UI
  TESTS -.-> MATH
  TESTS -.-> ENGINE
  CTX --> PAGES
```

## Module Responsibilities

- **`src/utils/fermentationMath.ts`** — Deterministic fermentation kinetics/statistics helper functions.
- **`src/utils/prioritizationEngine.ts`** — Client-side candidate scoring and filtering logic.
- **`src/pages/FacilityDigitalTwin.tsx`** — 3D biorefinery/fermentation visual interface built with `@react-three/fiber` and `@react-three/drei`.
- **`scripts/fermentguard_prioritization.py`** — Reproducible offline scoring pipeline producing `prioritization_audit_output.csv`.
- **`src/context/ResearchWorkspaceContext.tsx`** — Shared workspace state across all 10 application pages.

## Audit Findings (`sovereign-v2`)

1. **`src/data/` Hygiene:** Contains multiple numbered duplicate CSV exports (`FermentGuard_candidate_results (1..28).csv`, `FermentGuard_literature_evidence_matrix (1..26).csv`). Preserved untouched for review; should be deduplicated into canonical versioned CSVs after team sign-off.
2. **Test Script:** `vitest` is installed in `devDependencies`, with two test suites under `src/utils/__tests__/`; adding `"test": "vitest run"` to `package.json` standardizes CI and local execution.
3. **Validation Boundary:** All candidate rankings are computational hypotheses and require wet-lab *S. cerevisiae* strain engineering and fermentation validation.
