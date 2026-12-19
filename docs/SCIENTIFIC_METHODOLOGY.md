# FERMENTGUARD — Scientific Methodology & Limitations

## Biological Context

- **Organism:** *Saccharomyces cerevisiae* (industrial bioethanol fermentation host).
- **Problem:** High ethanol accumulation induces membrane fluidization, oxidative stress, and metabolic slowdown, reducing fermentation yield.
- **Approach:** Computational prioritization combining transcriptomic expression profiles, pathway relevance, and curated literature evidence matrices.

## Computational Pipeline

1. **Input Curation:** Expression and literature evidence CSV matrices (`src/data/`).
2. **Statistical Screening:** Deterministic summary metrics via `scripts/fermentguard_fermentation_stats.py` and `src/utils/fermentationMath.ts`.
3. **Candidate Ranking:** Multi-criteria scoring implemented in `scripts/fermentguard_prioritization.py` and mirrored client-side in `src/utils/prioritizationEngine.ts`.
4. **Acceptance Checks:** `scripts/verify_acceptance_tests.py` and Vitest unit suites in `src/utils/__tests__/`.

## Scientific Limitations

- **No Wet-Lab Validation:** This repository contains computational software and scoring pipelines only; it does **not** report newly generated wet-lab fermentation trials.
- **Dataset Scope:** Results depend strictly on the curated input matrices provided locally; changing weights alters candidate rank ordering.
- **Intended Use:** Research exploration, prioritization support, and educational visualization — not direct industrial process control.
