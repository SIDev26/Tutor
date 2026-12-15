import { readFileSync, readdirSync, statSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";
import { answersMatch } from "../src/saige/answers";
import { gradeMasteryView, paceLabel } from "../src/saige/comparison";
import { heroVariant } from "../src/saige/hero";
import { averageBand, averageNumberCorrect, gapFromAverage, gapPhrase, LEO_EXAMPLE_CORRECT, NAEP_COMPARE_LABEL, NAEP_RELEASED_ITEMS } from "../src/demo/naepReleasedItems";
import { PUBLIC_FIGURES, benchmarkLine } from "../src/saige/publicBenchmarks";
import { BENCHMARKS, K1_PROBE, benchmarksForGrade } from "../src/saige/benchmarks";
import { k1GapFound, nextDiagnosticItem } from "../src/saige/diagnostic";
import { templateCount } from "../src/saige/items";
import { masteryDecision } from "../src/saige/mastery";
import { REVIEW_DAYS, nextReview } from "../src/saige/review";
import { countStreak } from "../src/saige/streak";

describe("benchmark map", () => {
  it("seeds all 184 K–5 benchmarks", () => {
    expect(BENCHMARKS).toHaveLength(184);
    expect(benchmarksForGrade(0)).toHaveLength(22);
    expect(benchmarksForGrade(1)).toHaveLength(26);
    expect(benchmarksForGrade(2)).toHaveLength(27);
    expect(benchmarksForGrade(3)).toHaveLength(34);
    expect(benchmarksForGrade(4)).toHaveLength(39);
    expect(benchmarksForGrade(5)).toHaveLength(36);
    const codes = new Set(BENCHMARKS.map((skill) => skill.code));
    for (const skill of BENCHMARKS) {
      for (const prereq of skill.prereqs) expect(codes.has(prereq)).toBe(true);
    }
  });

  it("gives every grade 2–5 benchmark three templates, and grades 3–4 a fourth", () => {
    for (const skill of BENCHMARKS.filter((item) => item.phase === "P0")) {
      expect(templateCount(skill.code)).toBeGreaterThanOrEqual(3);
      if (skill.grade === 3 || skill.grade === 4) expect(templateCount(skill.code)).toBe(4);
    }
    for (const code of K1_PROBE) expect(BENCHMARKS.some((skill) => skill.code === code)).toBe(true);
  });
});

describe("answer equivalence", () => {
  it("accepts equivalent fractions and decimals", () => {
    expect(answersMatch("1/2", "2/4")).toBe(true);
    expect(answersMatch("0.50", "0.5")).toBe(true);
    expect(answersMatch("3/5", "3/10")).toBe(false);
  });
});

describe("mastery gate", () => {
  const attempt = (index: number, sessionId: string, overrides: Partial<{ correct: boolean; hintsUsed: number; themed: boolean; at: string }> = {}) => ({
    correct: true,
    level: "STANDARD" as const,
    hintsUsed: 0,
    themed: index === 0,
    sessionId,
    at: overrides.at ?? new Date(Date.UTC(2026, 11, 1 + (index % 3))).toISOString(),
    ...overrides,
  });

  it("stays in practice until accuracy, independence, application, and spread are met", () => {
    const attempts = Array.from({ length: 8 }, (_, index) => attempt(index, index < 4 ? "a" : "b"));
    expect(masteryDecision(attempts, new Date("2026-12-10T00:00:00Z")).status).toBe("PRACTICING");
  });

  it("marks almost there, then mastered after a later correct review", () => {
    const attempts = [
      ...Array.from({ length: 10 }, (_, index) => attempt(index, index < 5 ? "a" : "b", { at: "2026-12-01T00:00:00Z", themed: index === 9 })),
    ];
    expect(masteryDecision(attempts, new Date("2026-12-02T00:00:00Z")).status).toBe("ALMOST_THERE");
    const later = [...attempts, attempt(11, "c", { at: "2026-12-04T00:00:00Z" })];
    expect(masteryDecision(later, new Date("2026-12-05T00:00:00Z")).status).toBe("MASTERED");
  });
});

describe("review scheduler", () => {
  it("uses 3, 7, 16, 35, then 60 days and resets after a miss", () => {
    expect(REVIEW_DAYS).toEqual([3, 7, 16, 35, 60]);
    expect(nextReview(0, true).days).toBe(7);
    expect(nextReview(3, true).days).toBe(60);
    expect(nextReview(2, false)).toEqual({ index: 0, days: 3 });
  });
});

describe("streak freeze", () => {
  it("uses a freeze on a missed planned day", () => {
    const result = countStreak({
      completedDates: ["2026-12-11", "2026-12-09"],
      freezes: 2,
      today: "2026-12-11",
    });
    expect(result.current).toBe(2);
    expect(result.freezesLeft).toBe(0);
  });
});

describe("diagnostic", () => {
  it("samples every strand before walking on, and names a K–1 gap", () => {
    const first = nextDiagnosticItem({ grade: 4, results: [], probed: [] });
    expect(first?.code.startsWith("MA.4.")).toBe(true);
    const gap = k1GapFound({
      grade: 4,
      results: [
        { code: "MA.K.NSO.1.1", result: "miss" },
        { code: "MA.K.NSO.3.2", result: "miss" },
      ],
      probed: ["MA.K.NSO.1.1", "MA.K.NSO.3.2"],
    });
    expect(gap).toBe(true);
  });
});

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return /\.(tsx|css)$/.test(path) ? [path] : [];
  });
}

describe("published comparison figures", () => {
  it("stores a source and a year for every figure", () => {
    expect(PUBLIC_FIGURES.length).toBeGreaterThan(0);
    for (const figure of PUBLIC_FIGURES) {
      expect(figure.sourceUrl.startsWith("https://")).toBe(true);
      expect(figure.year.length).toBeGreaterThan(3);
      expect(figure.sourceName.length).toBeGreaterThan(3);
      if (figure.percent !== null) {
        expect(figure.percent).toBeGreaterThanOrEqual(0);
        expect(figure.percent).toBeLessThanOrEqual(100);
      }
    }
    const grade4Proficient = PUBLIC_FIGURES.find((figure) => figure.id === "naep-g4-proficient");
    expect(grade4Proficient?.percent).toBe(39);
    expect(grade4Proficient?.year).toBe("2024");
    const miami = PUBLIC_FIGURES.filter((figure) => figure.district === "Miami-Dade" && figure.percent !== null);
    expect(miami.length).toBeGreaterThan(0);
    for (const figure of miami) {
      expect(figure.sourceName.toLowerCase()).toContain("secondary summary");
    }
    expect(benchmarkLine("nation", 4).text).toBe(
      "Nation, 2024: 39% of 4th graders scored at or above NAEP Proficient (76% at or above Basic).",
    );
    expect(benchmarkLine("nation", 4).sourceLabel).toBe("NCES");
    expect(benchmarkLine("florida", 4).text).toBe(
      "Florida, 2025-26: 65% of 4th graders scored at grade level (Level 3+) on FAST math.",
    );
    expect(benchmarkLine("district", 4, "Miami-Dade").text).toBe(
      "Miami-Dade, 2025-26: 71% at grade level on FAST math.",
    );
    expect(benchmarkLine("district", 4, "Miami-Dade").sourceLabel).toBe("Palm Beach County summary of the FLDOE release");
    expect(benchmarkLine("nation", 4).text).not.toMatch(/snapshot text|grade table lists/i);
  });

  it("defaults the hero to the placement check and keeps the pace label off red", () => {
    expect(heroVariant()).toBe("placement");
    expect(heroVariant({ search: "?hero=trial" })).toBe("trial");
    expect(heroVariant({ env: "current" })).toBe("current");
    expect(paceLabel(14, 17).tone).not.toBe("red" as string);
    expect(["leaf", "blue", "amber"]).toContain(paceLabel(14, 17).tone);
  });

  it("counts Leo's example mastery against the grade 4 map without calling it a test score", () => {
    const view = gradeMasteryView({ grade: 4, mastered: 14, today: new Date("2026-12-14T12:00:00Z") });
    expect(view.total).toBe(39);
    expect(view.mastered).toBe(14);
    expect(view.expected).toBeGreaterThan(0);
    expect(view.expected).toBeLessThan(39);
  });
});

describe("child safety checks", () => {
  const files = [
    ...walk("src/components/saige"),
    ...walk("src/app/child"),
    ...walk("src/app/demo"),
  ];

  it("has no red tokens in child or demo views", () => {
    const banned = /#(?:b42318|fdecea|ff0000|dc2626)|(?:\btext-red\b|\bbg-red\b)/i;
    for (const file of files) {
      expect(readFileSync(file, "utf8")).not.toMatch(banned);
    }
  });

  it("does not show the comparison tracker on child practice routes", () => {
    const childFiles = [...walk("src/app/child"), "src/app/demo/practice/page.tsx", "src/components/saige/Player.tsx"];
    for (const file of childFiles) {
      const source = readFileSync(file, "utf8");
      expect(source).not.toMatch(/ComparisonTracker|publicBenchmarks|NAEP|FAST Mathematics|See public benchmarks/);
    }
  });

  it("keeps build notes off public pages and sizes the hero for a wide screen", () => {
    const banned = /this build|comes later|seeded local|homeschool-demo|Judges can/i;
    for (const file of ["src/app/page.tsx", "src/app/pricing/page.tsx", "src/app/login/page.tsx", "src/app/register/page.tsx", "src/app/demo/page.tsx"]) {
      expect(readFileSync(file, "utf8")).not.toMatch(banned);
    }
    const css = readFileSync("src/app/globals.css", "utf8");
    expect(css).toContain("minmax(0, 1.1fr) minmax(0, 0.9fr)");
    expect(css).toContain("overflow-x: auto");
    expect(css).toContain("max-width: 767px");
    expect(css).toContain(".child-shell");
    expect(css).toMatch(/\.child-shell\s*\{[^}]*font-size:\s*18px/);
  });

  it("keeps public benchmarks collapsed on the parent app and off the demo's first view", () => {
    const tracker = readFileSync("src/components/saige/ComparisonTracker.tsx", "utf8");
    expect(tracker).toContain("<details");
    expect(tracker).not.toMatch(/<details[^>]*\bopen\b/);
    expect(tracker).not.toMatch(/#(?:b42318|fdecea|ff0000|dc2626)|(?:\btext-red\b|\bbg-red\b)/i);
    const demo = readFileSync("src/components/saige/DemoShowcase.tsx", "utf8");
    expect(demo).toContain("1 · Customized learning");
    expect(demo).toContain("2 · Parent dashboard");
    expect(demo).toContain("3 · How Leo ranks");
    expect(demo).toContain('useState<TabId>("practice")');
    expect(demo).not.toContain("See public benchmarks");
    expect(demo).not.toContain("ComparisonTracker");
    const dash = readFileSync("src/components/saige/DemoParentDashboard.tsx", "utf8");
    expect(dash).toContain("See how Leo ranks");
    expect(dash).toContain("What to tell Leo");
    expect(dash.indexOf("<WeeklyNote")).toBeLessThan(dash.indexOf("What to tell Leo"));
    expect(dash.indexOf("What to tell Leo")).toBeLessThan(dash.indexOf('aria-label="This week"'));
    expect(dash).toContain("dash-col");
    const layout = readFileSync("src/app/globals.css", "utf8");
    expect(layout).toContain(".parent-dash .weekly-note");
    expect(layout).toContain("grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)");
    expect(dash).toContain("Above grade level");
    expect(dash).toContain("At grade level");
    expect(dash).toContain("Still building");
    expect(dash).not.toContain("Context, not a rank");
    expect(dash).not.toContain("Same questions, compared");
    expect(dash).not.toMatch(/\b71%/);
    expect(dash).not.toMatch(/#(?:b42318|fdecea|ff0000|dc2626)|(?:\btext-red\b|\bbg-red\b)/i);
    const compare = readFileSync("src/components/saige/DemoCompare.tsx", "utf8");
    expect(compare).toContain("How Leo ranks");
    expect(compare).toContain("on the quick check");
    expect(compare).toContain("leo-score-num");
    expect(compare).toContain("rank-leo-dot");
    expect(compare).toContain("The dot on each bar is Leo.");
    expect(compare).not.toContain("rank-chart");
    expect(compare).not.toContain("rank-mark");
    expect(compare).toContain("gapPhrase");
    expect(compare).toContain("Above average");
    expect(compare).toContain("At average");
    expect(compare).toContain("Below average");
    expect(compare).toContain("Coming as Saige grows");
    expect(compare).toContain("Unlocks when enough families use Saige");
    expect(compare).toContain("City");
    expect(compare).toContain("School");
    expect(compare).toContain("All Saige students");
    expect(compare).not.toContain("Write a number");
    expect(compare).not.toContain("naep-question");
    expect(compare).toContain("Context, not a rank");
    expect(compare).toContain("NAEP_COMPARE_LABEL");
    expect(NAEP_COMPARE_LABEL).toBe(
      "Leo is an example child. Comparison uses released NAEP questions and published results for the same questions. Not an official NAEP score or a percentile rank.",
    );
    expect(compare).toContain("fast-state-g4");
    expect(compare).toContain("naep-g4-proficient");
    expect(compare).toContain("TODO: Miami-Dade");
    expect(compare).not.toMatch(/\b71%/);
    expect(compare).not.toMatch(/#(?:b42318|fdecea|ff0000|dc2626)|(?:\btext-red\b|\bbg-red\b)/i);
    expect(NAEP_RELEASED_ITEMS).toHaveLength(4);
    const sum = (place: "nationalPublic" | "florida" | "miamiDade") =>
      NAEP_RELEASED_ITEMS.reduce((total, item) => total + item.percentCorrect[place], 0);
    expect(sum("nationalPublic")).toBe(55 + 36 + 87 + 75);
    expect(sum("florida")).toBe(27 + 41 + 94 + 78);
    expect(sum("miamiDade")).toBe(28 + 46 + 94 + 82);
    expect(averageNumberCorrect("nationalPublic")).toBe(sum("nationalPublic") / 100);
    expect(averageNumberCorrect("florida")).toBe(sum("florida") / 100);
    expect(averageNumberCorrect("miamiDade")).toBe(sum("miamiDade") / 100);
    expect(averageBand(LEO_EXAMPLE_CORRECT, averageNumberCorrect("nationalPublic"))).toBe("Above average");
    expect(averageBand(LEO_EXAMPLE_CORRECT, averageNumberCorrect("florida"))).toBe("Above average");
    expect(averageBand(LEO_EXAMPLE_CORRECT, averageNumberCorrect("miamiDade"))).toBe("Above average");
    expect(averageBand(2.53, 2.53)).toBe("At average");
    expect(averageBand(2, 2.53)).toBe("Below average");
    expect(gapFromAverage(LEO_EXAMPLE_CORRECT, averageNumberCorrect("nationalPublic"))).toBe(0.47);
    expect(gapFromAverage(LEO_EXAMPLE_CORRECT, averageNumberCorrect("florida"))).toBe(0.6);
    expect(gapFromAverage(LEO_EXAMPLE_CORRECT, averageNumberCorrect("miamiDade"))).toBe(0.5);
    expect(gapPhrase(LEO_EXAMPLE_CORRECT, averageNumberCorrect("nationalPublic"))).toBe("Leo is 0.47 above");
    expect(gapPhrase(LEO_EXAMPLE_CORRECT, averageNumberCorrect("florida"))).toBe("Leo is 0.60 above");
    expect(gapPhrase(LEO_EXAMPLE_CORRECT, averageNumberCorrect("miamiDade"))).toBe("Leo is 0.50 above");
    expect(gapPhrase(2.53, 2.53)).toBe("Leo is at the average");
    expect(gapPhrase(2, 2.53)).toBe("Leo is 0.53 below");
    const player = readFileSync("src/components/saige/DemoPlayer.tsx", "utf8");
    expect(player).toContain("Quick check");
    expect(player).toContain("Placement start");
    expect(player).toContain("Today&apos;s focus");
    expect(player).not.toMatch(/percentile|Above average|How Leo ranks/);
    for (const item of NAEP_RELEASED_ITEMS) {
      expect(item.sourceUrl).toContain("nationsreportcard.gov/nqt/");
      expect(item.percentCorrect.nationalPublic).toBeGreaterThan(0);
      expect(item.percentCorrect.florida).toBeGreaterThan(0);
      expect(item.percentCorrect.miamiDade).toBeGreaterThan(0);
    }
  });

  it("has no purchase element reachable from child or demo routes", () => {
    const banned = /\/pricing|Kids' Promise|\$24|\$399|\$120|upsell|paywall|Add to cart/i;
    for (const file of files) {
      expect(readFileSync(file, "utf8")).not.toMatch(banned);
    }
  });
});
