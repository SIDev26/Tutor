import { BENCHMARKS, type Benchmark } from "@/saige/benchmarks";
import type { Level } from "@/saige/items";

export type ProgressSnap = {
  code: string;
  state: string;
};

export function targetSkill(grade: number, progress: ProgressSnap[]): Benchmark | null {
  const state = new Map(progress.map((item) => [item.code, item.state]));
  const pool = BENCHMARKS.filter((skill) => skill.phase === "P0" && skill.grade <= grade);
  return (
    pool.find((skill) => {
      const current = state.get(skill.code) ?? "NOT_STARTED";
      if (current === "MASTERED") return false;
      return skill.prereqs.every((code) => {
        const prereq = BENCHMARKS.find((item) => item.code === code);
        if (!prereq || prereq.phase !== "P0") return true;
        return state.get(code) === "MASTERED";
      });
    }) ?? null
  );
}

export function levelFor(recentMisses: number, recentCorrect: number): Level {
  if (recentMisses >= 1 && recentCorrect === 0) return "SUPPORT";
  if (recentCorrect >= 2) return "APPLY";
  return "STANDARD";
}

export function nextSkills(grade: number, masteredCodes: string[], count = 3): Benchmark[] {
  const done = new Set(masteredCodes);
  return BENCHMARKS.filter((skill) => skill.phase === "P0" && skill.grade === grade && !done.has(skill.code)).slice(0, count);
}

export function exampleMasteredCodes(grade: number, count: number): string[] {
  return BENCHMARKS.filter((skill) => skill.phase === "P0" && skill.grade === grade).slice(0, count).map((skill) => skill.code);
}

export function sessionSlots(minutes: number): { review: number; core: number; close: number } {
  const total = minutes <= 10 ? 6 : minutes <= 15 ? 8 : 10;
  const review = Math.max(1, Math.round(total * 0.2));
  const close = Math.max(1, Math.round(total * 0.2));
  return { review, core: Math.max(1, total - review - close), close };
}
