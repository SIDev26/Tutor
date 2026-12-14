import type { WorldId } from "@/demo/worlds/types";

/** Rewords a demo problem for the world. Every digit stays in the same order. */
export function flavorPrompt(world: WorldId, prompt: string): string {
  if (world === "space") return prompt;
  if (world === "tennis") {
    return prompt
      .replace(/scoreboard/gi, "court")
      .replace(/free throws/gi, "serves")
      .replace(/points/gi, "balls")
      .replace(/games/gi, "sets")
      .replace(/players/gi, "players on the court");
  }
  return prompt
    .replace(/scoreboard/gi, "field guide")
    .replace(/mission/gi, "trail")
    .replace(/stars/gi, "paw prints")
    .replace(/a fuel check/gi, "tracking")
    .replace(/fuel tank/gi, "water bowl")
    .replace(/fuel/gi, "water")
    .replace(/snacks/gi, "berries")
    .replace(/points/gi, "tracks")
    .replace(/games/gi, "trails")
    .replace(/free throws/gi, "steps");
}
