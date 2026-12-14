import { benchmarksForGrade } from "@/saige/benchmarks";

/** Saige pacing line. Not a published test figure. */
export const PACING_YEAR = {
  start: "2026-08-10",
  end: "2027-05-28",
  label: "August 10, 2026 through May 28, 2027",
};

export function pacingShare(today: Date): number {
  const start = Date.parse(`${PACING_YEAR.start}T00:00:00Z`);
  const end = Date.parse(`${PACING_YEAR.end}T00:00:00Z`);
  const at = today.getTime();
  if (at <= start) return 0;
  if (at >= end) return 1;
  return (at - start) / (end - start);
}

export function gradeMasteryView(input: { grade: number; mastered: number; today: Date }) {
  const total = benchmarksForGrade(input.grade).filter((skill) => skill.phase === "P0").length;
  const mastered = Math.max(0, Math.min(input.mastered, total));
  const expected = Math.round(total * pacingShare(input.today));
  return {
    total,
    mastered,
    expected,
    masteredShare: total === 0 ? 0 : mastered / total,
    expectedShare: total === 0 ? 0 : expected / total,
  };
}

export const HONESTY_NOTE =
  "Home-education students do not take these tests. Saige compares this child's grade-level mastery with the share of students meeting grade level in each group. It is not a test score or a percentile.";

export const NAEP_GRADE_NOTE =
  "NCES states that NAEP Proficient does not signify meeting grade-level expectations.";

export function paceLabel(mastered: number, expected: number): { text: string; tone: "leaf" | "blue" | "amber" } {
  if (mastered >= expected) return { text: "On track", tone: "leaf" };
  if (expected - mastered <= 2) return { text: "Close", tone: "blue" };
  return { text: "Building", tone: "amber" };
}
