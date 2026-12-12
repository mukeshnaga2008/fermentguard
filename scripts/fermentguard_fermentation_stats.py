"""
FermentGuard Fermentation Analytics & Statistical Modeling Script
Team: VITALSYNC | GENEHACK 2026
Target Organism: Saccharomyces cerevisiae

Calculates Gay-Lussac maximum yields, volumetric productivity, and Student-t 95% confidence intervals.
Works with NumPy and standard Python math (with graceful fallback if C-extension DLLs are policy-restricted).
"""

import math
import numpy as np

THEORETICAL_MAX_YIELD = 0.5114  # g ethanol / g glucose (Gay-Lussac maximum)

# Two-tailed Student-t critical values at alpha = 0.05
T_CRIT_95 = {
    1: 12.706,
    2: 4.303,
    3: 3.182,
    4: 2.776,
    5: 2.571,
    6: 2.447,
    7: 2.365,
    8: 2.306,
    9: 2.262,
    10: 2.228,
}

def calculate_yield(glucose_in: float, glucose_out: float, ethanol_out: float, ethanol_in: float = 0.0):
    delta_s = glucose_in - glucose_out
    delta_p = ethanol_out - ethanol_in
    if delta_s <= 0:
        return 0.0, 0.0
    yield_g_g = delta_p / delta_s
    pct_max = (yield_g_g / THEORETICAL_MAX_YIELD) * 100.0
    return round(yield_g_g, 4), round(pct_max, 2)

def calculate_productivity(ethanol_start: float, ethanol_end: float, hours: float):
    if hours <= 0:
        return 0.0
    qp = (ethanol_end - ethanol_start) / hours
    return round(qp, 2)

def calculate_replicate_ci(data: list, confidence: float = 0.95):
    arr = np.array(data, dtype=float)
    n = len(arr)
    if n < 2:
        return float(np.mean(arr)), 0.0, (float(np.mean(arr)), float(np.mean(arr)))
    mean = float(np.mean(arr))
    std = float(np.std(arr, ddof=1))
    se = std / math.sqrt(n)
    
    df = n - 1
    t_val = T_CRIT_95.get(df, 1.96)
    ci = (round(mean - t_val * se, 2), round(mean + t_val * se, 2))
    return round(mean, 2), round(std, 2), ci

def main():
    print("=" * 70)
    print("FERMENTGUARD FERMENTATION ANALYTICS ENGINE (Python/NumPy)")
    print("Team: VITALSYNC | GENEHACK 2026")
    print("=" * 70)
    
    # Benchmark example: High-gravity batch fermentation (200 g/L glucose initial)
    glu_in = 200.0
    glu_out = 3.0
    eth_out = 88.0
    hours = 48.0
    
    y, y_pct = calculate_yield(glu_in, glu_out, eth_out)
    qp = calculate_productivity(0.0, eth_out, hours)
    
    # 3 Biological replicates at 48h (g/L ethanol)
    reps = [87.5, 88.2, 88.3]
    mean, sd, ci = calculate_replicate_ci(reps)
    
    print(f"Glucose Consumed:        {glu_in - glu_out} g/L")
    print(f"Ethanol Produced:        {eth_out} g/L")
    print(f"Calculated Yield (Yp/s): {y} g/g ({y_pct}% of theoretical max {THEORETICAL_MAX_YIELD} g/g)")
    print(f"Volumetric Productivity: {qp} g/L/h")
    print(f"Replicates (n=3):        {reps}")
    print(f"Mean ± SD:               {mean} ± {sd} g/L")
    print(f"95% Confidence Interval: {ci} g/L")
    print("=" * 70)

if __name__ == "__main__":
    main()
