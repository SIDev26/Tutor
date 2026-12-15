import { describe, expect, it } from "vitest";
import { chooseVoice, isNoveltyVoice, readMath, speechParts, type VoiceLike } from "../src/lib/voice";

const voices: VoiceLike[] = [
  { name: "Albert", lang: "en-US", default: true },
  { name: "Samantha", lang: "en-US" },
  { name: "Google US English", lang: "en-US" },
  { name: "Microsoft Ava Online (Natural)", lang: "en-US" },
  { name: "Alex", lang: "en-US" },
];

describe("voice ranking", () => {
  it("prefers Ava, then Google US English, and never a novelty voice", () => {
    expect(chooseVoice(voices)?.name).toBe("Microsoft Ava Online (Natural)");
    const withoutAva = voices.filter((voice) => voice.name !== "Microsoft Ava Online (Natural)" && voice.name !== "Samantha");
    expect(chooseVoice(withoutAva)?.name).toBe("Google US English");
    expect(chooseVoice([{ name: "Albert", lang: "en-US", default: true }, { name: "Alex", lang: "en-US" }])?.name).toBe("Alex");
    expect(isNoveltyVoice("Bad News")).toBe(true);
    expect(isNoveltyVoice("Samantha")).toBe(false);
  });

  it("falls through enhanced names, then a female en-US name, then the default", () => {
    expect(chooseVoice([{ name: "Samantha (Enhanced)", lang: "en-US" }, { name: "Alex", lang: "en-US", default: true }])?.name).toBe("Samantha (Enhanced)");
    expect(chooseVoice([{ name: "Victoria", lang: "en-US" }, { name: "Alex", lang: "en-US", default: true }])?.name).toBe("Victoria");
    expect(chooseVoice([{ name: "Alex", lang: "en-US", default: true }, { name: "Daniel", lang: "en-GB" }])?.name).toBe("Alex");
  });
});

describe("math reading", () => {
  it("says times, fractions, equals, money, and clock times", () => {
    expect(readMath("3 × 4")).toBe("3 times 4");
    expect(readMath("1/2")).toBe("one half");
    expect(readMath("3/6")).toBe("three sixths");
    expect(readMath("2 + 2 = 4")).toBe("2 + 2 equals 4");
    expect(readMath("$2.50")).toBe("two dollars and fifty cents");
    expect(readMath("7:30")).toBe("seven thirty");
  });

  it("keeps each spoken piece short enough for Chrome", () => {
    const parts = speechParts("One. Two. Three.");
    expect(parts).toEqual(["One.", "Two.", "Three."]);
    const long = speechParts(Array.from({ length: 40 }, () => "word").join(" "));
    expect(long.every((part) => part.split(/\s+/).length <= 24)).toBe(true);
  });
});
