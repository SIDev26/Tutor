import { readFileSync, readdirSync, statSync } from "fs";
import { describe, expect, it } from "vitest";
import { flavorPrompt } from "../src/demo/flavor";
import { WORK_CARD, type WorldId } from "../src/demo/worlds/types";
import { world as tennis } from "../src/demo/worlds/tennis";
import { world as space } from "../src/demo/worlds/space";
import { world as animals } from "../src/demo/worlds/animals";

const worlds = [tennis, space, animals];

function luminance(hex: string) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((start) => {
    const channel = Number.parseInt(value.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
}

function contrast(ink: string, paper: string) {
  const lighter = Math.max(luminance(ink), luminance(paper));
  const darker = Math.min(luminance(ink), luminance(paper));
  return (lighter + 0.05) / (darker + 0.05);
}

describe("demo theme worlds", () => {
  it("gives Tennis, Space, and Animals a full token and asset set", () => {
    for (const world of worlds) {
      expect(world.tokens.primary).toMatch(/^#[0-9a-f]{6}$/i);
      expect(world.tokens.secondary).toMatch(/^#[0-9a-f]{6}$/i);
      expect(world.tokens.accent).toMatch(/^#[0-9a-f]{6}$/i);
      expect(world.tokens.background.length).toBeGreaterThan(10);
      expect(world.tokens.surface).toBe("#ffffff");
      expect(world.collectibles).toHaveLength(5);
      expect(world.celebration.length).toBeGreaterThan(2);
      expect(world.encouragement.length).toBeGreaterThan(2);
      expect(world.readAloud).toBe(world.name);
    }
    const loader = readFileSync("src/demo/worlds/index.ts", "utf8");
    expect(loader).toContain("import(\"./tennis\")");
    expect(loader).toContain("import(\"./space\")");
    expect(loader).toContain("import(\"./animals\")");
    for (const file of readdirSync("src/demo/worlds")) {
      expect(statSync(`src/demo/worlds/${file}`).size).toBeLessThan(200_000);
    }
  });

  it("keeps the work card at AA contrast and out of red", () => {
    expect(contrast(WORK_CARD.ink, WORK_CARD.background)).toBeGreaterThanOrEqual(4.5);
    const banned = /#(?:b42318|fdecea|ff0000|dc2626|ef4444|e11d48|b91c1c)/i;
    for (const world of worlds) {
      expect(JSON.stringify(world.tokens)).not.toMatch(banned);
      for (const token of Object.values(world.tokens)) {
        const match = token.match(/#([0-9a-f]{6})/i);
        if (!match) continue;
        const hex = match[1]!;
        const red = Number.parseInt(hex.slice(0, 2), 16);
        const green = Number.parseInt(hex.slice(2, 4), 16);
        const blue = Number.parseInt(hex.slice(4, 6), 16);
        expect(red > 180 && green < 100 && blue < 100).toBe(false);
      }
    }
  });

  it("changes the story and keeps every number", () => {
    const prompt = "Leo scored 12 balls wait 12 points in each of 3 games. How many points is that?";
    const tennisPrompt = flavorPrompt("tennis" as WorldId, "Leo scored 12 points in each of 3 games. How many points is that?");
    expect(tennisPrompt.match(/\d+/g)).toEqual(["12", "3"]);
    expect(tennisPrompt).toContain("balls");
    expect(tennisPrompt).toContain("sets");
    expect(flavorPrompt("space", prompt)).toBe(prompt);
    expect(flavorPrompt("animals", "Leo's mission counted 4 stars")).toContain("paw prints");
    expect(flavorPrompt("animals", "Leo's mission counted 4 stars").match(/\d+/g)).toEqual(["4"]);
  });

  it("does not speak when a demo theme button is tapped", () => {
    const source = readFileSync("src/components/saige/DemoPlayer.tsx", "utf8");
    const chooseWorld = source.slice(source.indexOf("function chooseWorld"), source.indexOf("function choose("));
    expect(chooseWorld).not.toMatch(/speak\(|speechSynthesis|stop\(/);
    expect(source).toMatch(/onClick=\{\(\) => void speak\(prompt\)\}/);
  });
});
