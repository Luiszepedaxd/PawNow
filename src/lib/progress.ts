/** Porcentaje (0–100, entero) de avance hacia la meta. */
export function getProgressPercent(raisedMxn: number, goalMxn: number): number {
  if (!Number.isFinite(raisedMxn) || !Number.isFinite(goalMxn) || goalMxn <= 0) {
    return 0;
  }
  const percent = (raisedMxn / goalMxn) * 100;
  return Math.max(0, Math.min(100, Math.round(percent)));
}

export function isGoalReached(raisedMxn: number, goalMxn: number): boolean {
  return goalMxn > 0 && raisedMxn >= goalMxn;
}
