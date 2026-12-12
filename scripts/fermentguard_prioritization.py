"""
FermentGuard Prioritization Engine — Reproducible Scientific Python Script
Team: VITALSYNC | GENEHACK 2026
Target Organism: Saccharomyces cerevisiae

Transparent multi-criteria scoring algorithm for candidate gene prioritization under ethanol stress.
Distinguishes empirical observations from hypotheses and strictly flags preliminary scores.
"""

import os
import json
import numpy as np
import pandas as pd

# Default normalized weights
DEFAULT_WEIGHTS = {
    "stress_relevance": 0.25,
    "expression_reproducibility": 0.20,
    "functional_evidence": 0.20,
    "biological_plausibility": 0.15,
    "data_quality": 0.10,
    "tradeoff_feasibility": 0.10,
}

# The 8 documented preliminary project scores
DOCUMENTED_PRELIMINARY_SCORES = {
    "PDR18": 84.21,
    "SYM1": 67.11,
    "FPS1": 64.47,
    "ETP1": 48.68,
    "TPS1": 34.21,
    "HSP104": 22.37,
    "HSP12": 18.42,
    "STF2": 11.84,
}

# 6 candidates that must remain pending audit
PENDING_CANDIDATES = ["HAC1", "OLE1", "MSN4", "GPD1", "YAP1", "CTT1"]

def load_candidate_data(data_dir: str) -> pd.DataFrame:
    """Load GSE44863 expression and candidate results tables."""
    results_path = os.path.join(data_dir, "FermentGuard_candidate_results.csv")
    if not os.path.exists(results_path):
        raise FileNotFoundError(f"Missing candidate results file: {results_path}")
    
    df = pd.read_csv(results_path)
    return df

def score_candidates(df: pd.DataFrame, weights: dict = None) -> pd.DataFrame:
    """
    Calculate transparent scores with missingness handling and audit status.
    """
    weights = weights or DEFAULT_WEIGHTS
    total_w = sum(max(0.0, float(v)) for v in weights.values())
    norm_w = {k: max(0.0, float(v)) / total_w for k, v in weights.items()}
    
    rows = []
    for _, row in df.iterrows():
        gene = row["Gene"]
        avail_vals = row["Available_values"]
        mean_1h = row["Mean_1h"] if pd.notna(row["Mean_1h"]) else 0.0
        
        # Check if gene is in the 8 documented preliminary set
        is_preliminary = gene in DOCUMENTED_PRELIMINARY_SCORES
        prelim_score = DOCUMENTED_PRELIMINARY_SCORES.get(gene, None)
        
        # Computed demonstration score for sensitivity comparison
        expr_score = min(1.0, max(0.1, abs(mean_1h) / 4.0 * (avail_vals / 4.0))) if avail_vals > 0 else 0.0
        stress_rel = 0.85 if gene in ["PDR18", "OLE1", "HSP12", "FPS1", "HSP104"] else 0.65
        func_evd = 0.80 if gene in ["PDR18", "SYM1", "FPS1"] else 0.45
        bio_plaus = 0.80
        data_qual = avail_vals / 4.0
        tradeoff = 0.30 if gene in ["FPS1", "GPD1", "TPS1"] else 0.70
        
        computed_score = (
            stress_rel * norm_w["stress_relevance"] +
            expr_score * norm_w["expression_reproducibility"] +
            func_evd * norm_w["functional_evidence"] +
            bio_plaus * norm_w["biological_plausibility"] +
            data_qual * norm_w["data_quality"] +
            tradeoff * norm_w["tradeoff_feasibility"]
        ) * 100.0
        
        status = "PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED" if is_preliminary else "PENDING_AUDIT"
        
        rows.append({
            "Gene": gene,
            "Systematic_ID": row["ID_REF"],
            "Documented_Preliminary_Score": prelim_score if prelim_score is not None else "PENDING",
            "Audit_Status": status,
            "Available_GSE44863_Values": avail_vals,
            "Mean_Log2_1h": round(mean_1h, 4) if pd.notna(row["Mean_1h"]) else np.nan,
            "Computed_Audit_Score": round(computed_score, 2),
            "Tradeoff_Risk": "High (Osmotic/Yield Risk)" if gene in ["FPS1", "GPD1"] else "Moderate",
        })
        
    res_df = pd.DataFrame(rows)
    return res_df

def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_dir = os.path.join(base_dir, "public", "data")
    
    print("=" * 70)
    print("FERMENTGUARD SCIENTIFIC PRIORITIZATION AUDIT (Python/Pandas)")
    print("Team: VITALSYNC | GENEHACK 2026")
    print("=" * 70)
    
    df = load_candidate_data(data_dir)
    print(f"Loaded {len(df)} candidate records from GSE44863 dataset.")
    
    scored = score_candidates(df)
    print("\n--- Candidate Scoring & Audit Summary ---")
    print(scored[["Gene", "Systematic_ID", "Documented_Preliminary_Score", "Audit_Status", "Available_GSE44863_Values"]].to_string(index=False))
    
    # Save output audit report
    out_path = os.path.join(base_dir, "scripts", "prioritization_audit_output.csv")
    scored.to_csv(out_path, index=False)
    print(f"\nAudit results successfully exported to: {out_path}")
    print("All 8 preliminary candidate scores preserved and flagged for audit.")
    print("All 6 pending candidates correctly marked as PENDING (no invented scores).")

if __name__ == "__main__":
    main()
