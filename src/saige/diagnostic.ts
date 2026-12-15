import { BENCHMARK_BY_CODE, BENCHMARKS, K1_PROBE, type Benchmark } from "@/saige/benchmarks";

export type DiagnosticResult = "clean" | "hint" | "miss";

export type DiagnosticState = {
  grade: number;
  results: { code: string; result: DiagnosticResult }[];
  probed: string[];
};

const STRANDS = ["NSO", "FR", "AR", "M", "GR", "DP"] as const;

function misses(state: DiagnosticState, code: string): number {
  return state.results.filter((item) => item.code === code && item.result === "miss").length;
}

function cleans(state: DiagnosticState, code: string): number {
  return state.results.filter((item) => item.code === code && item.result === "clean").length;
}

function gradeSkills(grade: number): Benchmark[] {
  return BENCHMARKS.filter((skill) => skill.grade === grade).sort((a, b) => a.code.localeCompare(b.code));
}

export function nextDiagnosticItem(state: DiagnosticState): { code: string; listen: boolean } | null {
  if (state.results.length >= 25) return null;
  const asked = new Set(state.results.map((item) => item.code));
  for (const strand of STRANDS) {
    const sampled = state.results.some((item) => BENCHMARK_BY_CODE.get(item.code)?.strand === strand);
    if (sampled) continue;
    const skill = gradeSkills(state.grade).find((item) => item.strand === strand);
    if (skill) return { code: skill.code, listen: state.grade <= 2 };
  }
  const last = state.results[state.results.length - 1];
  if (last) {
    const skill = BENCHMARK_BY_CODE.get(last.code);
    if (skill && misses(state, skill.code) >= 2) {
      const prereq = skill.prereqs.find((code) => !asked.has(code));
      if (prereq) {
        const below = BENCHMARK_BY_CODE.get(prereq);
        if (below && below.grade <= 1) {
          const probe = K1_PROBE.find((code) => !state.probed.includes(code) && !asked.has(code));
          if (probe) return { code: probe, listen: true };
        }
        return { code: prereq, listen: (BENCHMARK_BY_CODE.get(prereq)?.grade ?? 2) <= 2 };
      }
    }
    if (skill && cleans(state, skill.code) >= 2 && skill.grade < 5) {
      const ahead = gradeSkills(skill.grade + 1).find((item) => item.strand === skill.strand && !asked.has(item.code));
      if (ahead && state.results.length < 22) return { code: ahead.code, listen: false };
    }
  }
  const next = gradeSkills(state.grade).find((item) => !asked.has(item.code));
  if (!next) return null;
  return { code: next.code, listen: state.grade <= 2 };
}

export function k1GapFound(state: DiagnosticState): boolean {
  const probeMisses = state.results.filter(
    (item) => (K1_PROBE as readonly string[]).includes(item.code) && item.result === "miss",
  );
  return probeMisses.length >= 2;
}
