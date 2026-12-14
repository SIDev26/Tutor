export const REVIEW_DAYS = [3, 7, 16, 35, 60] as const;

export function nextReview(index: number, correct: boolean): { index: number; days: number } {
  if (!correct) return { index: 0, days: REVIEW_DAYS[0] };
  const next = Math.min(index + 1, REVIEW_DAYS.length - 1);
  return { index: next, days: REVIEW_DAYS[next] };
}

export function addDays(from: Date, days: number): Date {
  return new Date(from.getTime() + days * 24 * 60 * 60 * 1000);
}
