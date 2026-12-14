import { describe, expect, it } from "vitest";
import { calmSteps, missStreakFrom, shouldEnterCalm } from "../src/lib/calm";
import { themeStem } from "../src/lib/interest";
import { formatPracticeTime, parentInsight, pickNoteSkills } from "../src/lib/noteView";

describe("interest themes", () => {
  it("turns a like-denominator item into a sports story without changing the fractions", () => {
    const themed = themeStem("What is 2/5 + 1/5?", "sports", "Leo");
    expect(themed.stem).toContain("2/5");
    expect(themed.stem).toContain("1/5");
    expect(themed.stem).toContain("free throws");
    expect(themed.fractions).toEqual({ a: 2, b: 1, den: 5 });
    expect(themed.hint).toMatch(/Add the tops, 2 \+ 1/);
    expect(themed.scene).toBe("Free Throw Friday");
  });

  it("keeps the same numbers when the theme changes", () => {
    const sports = themeStem("What is 1/4 + 2/4?", "sports", "Leo");
    const space = themeStem("What is 1/4 + 2/4?", "space", "Leo");
    expect(sports.fractions).toEqual(space.fractions);
    expect(space.stem).toContain("fuel tank");
    expect(space.stem).not.toContain("free throws");
  });

  it("turns a multiplication fact into a word problem and keeps both factors", () => {
    const themed = themeStem("What is 10 × 3?", "sports", "Leo");
    expect(themed.stem).toContain("10");
    expect(themed.stem).toContain("3");
    expect(themed.stem).toMatch(/points/);
    expect(themed.stem).not.toMatch(/×/);
  });

  it("leaves an unrecognized stem's question intact", () => {
    const themed = themeStem("In 345, what is the value of the 4?", "gaming", "Leo");
    expect(themed.stem).toBe("In 345, what is the value of the 4?");
    expect(themed.fractions).toBeNull();
  });
});

describe("calm mode", () => {
  it("starts after two misses in a row", () => {
    expect(shouldEnterCalm(missStreakFrom([false]))).toBe(false);
    expect(shouldEnterCalm(missStreakFrom([false, false, true]))).toBe(true);
    expect(missStreakFrom([true, false, false])).toBe(0);
  });

  it("splits a fraction problem into three small steps", () => {
    const steps = calmSteps("Add the tops.", { a: 2, b: 1, den: 5 });
    expect(steps).toHaveLength(3);
    expect(steps[0]?.text).toMatch(/5 equal fifths/);
    expect(steps[2]?.text).toMatch(/3\/5/);
  });
});

describe("weekly note", () => {
  it("formats practice time and picks one skill of each kind", () => {
    expect(formatPracticeTime(100)).toBe("1h 40m");
    expect(formatPracticeTime(15)).toBe("15m");
    const rows = pickNoteSkills(
      [
        { title: "Fractions", status: "MASTERED", pMastery: 0.97 },
        { title: "Multiplication", status: "IN_PROGRESS", pMastery: 0.4 },
        { title: "Rounding", status: "NOT_STARTED", pMastery: 0.15 },
      ],
      ["Rounding"],
    );
    expect(rows.map((row) => row.state)).toEqual(["mastered", "building", "upnext"]);
    expect(parentInsight({
      nickname: "Leo",
      masteredTitle: "Fractions",
      buildingTitle: null,
      upNextTitle: "Rounding",
      fallback: "No practice yet.",
    })).toMatch(/marked Mastered/);
  });
});
