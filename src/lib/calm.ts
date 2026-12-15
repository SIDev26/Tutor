import { partWord, type FractionPair } from "@/lib/interest";

export function missStreakFrom(correctNewestFirst: boolean[]): number {
  let streak = 0;
  for (const correct of correctNewestFirst) {
    if (correct) break;
    streak += 1;
  }
  return streak;
}

/** Calm Mode starts after repeated misses, not after a single mix-up. */
export function shouldEnterCalm(missStreak: number): boolean {
  return missStreak >= 2;
}

export type CalmStep = {
  id: string;
  label: string;
  text: string;
};

export function calmSteps(explanation: string, fractions: FractionPair | null): CalmStep[] {
  if (fractions) {
    const word = partWord(fractions.den);
    const sum = fractions.a + fractions.b;
    const result = sum === fractions.den ? "1" : `${sum}/${fractions.den}`;
    return [
      {
        id: "count",
        label: `1 Count ${word}`,
        text: `The whole is split into ${fractions.den} equal ${word}.`,
      },
      {
        id: "add",
        label: "2 Add tops",
        text: `Add the tops: ${fractions.a} + ${fractions.b} = ${sum}.`,
      },
      {
        id: "keep",
        label: `3 Keep the ${fractions.den}`,
        text: `The bottom stays ${fractions.den}. That is ${result}.`,
      },
    ];
  }

  const sentences = explanation
    .split(/(?<=[.!])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, 3);
  while (sentences.length < 3) {
    sentences.push("Check the last step before you answer.");
  }
  return [
    { id: "look", label: "1 Look", text: sentences[0]! },
    { id: "step", label: "2 One step", text: sentences[1]! },
    { id: "check", label: "3 Check", text: sentences[2]! },
  ];
}
