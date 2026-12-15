export const INTERESTS = ["sports", "space", "gaming", "movies"] as const;
export type InterestId = (typeof INTERESTS)[number];

export type Theme = {
  id: InterestId;
  name: string;
  scene: string;
  tint: string;
  ink: string;
  border: string;
};

export const THEMES: Record<InterestId, Theme> = {
  sports: {
    id: "sports",
    name: "Sports",
    scene: "Game day",
    tint: "#eaf0f8",
    ink: "#3b5b8c",
    border: "#c9d7ea",
  },
  space: {
    id: "space",
    name: "Space",
    scene: "Mission",
    tint: "#f1f0fc",
    ink: "#4338ca",
    border: "#d3d0f3",
  },
  gaming: {
    id: "gaming",
    name: "Gaming",
    scene: "Level up",
    tint: "#e9f4f7",
    ink: "#0e7490",
    border: "#bfdae2",
  },
  movies: {
    id: "movies",
    name: "Movies",
    scene: "Feature",
    tint: "#f8eef9",
    ink: "#a21caf",
    border: "#e8c8eb",
  },
};

export function isInterest(value: string | null | undefined): value is InterestId {
  return Boolean(value && (INTERESTS as readonly string[]).includes(value));
}

export function themeFor(value: string | null | undefined): Theme {
  return isInterest(value) ? THEMES[value] : THEMES.sports;
}

export type WorldChoice = "tennis" | "space" | "animals";

export function worldIdFor(value: string | null | undefined): WorldChoice {
  if (value === "space") return "space";
  if (value === "animals" || value === "gaming" || value === "movies") return "animals";
  return "tennis";
}

export const WORLD_CHOICES: { id: WorldChoice; name: string; scene: string }[] = [
  { id: "tennis", name: "Tennis", scene: "On the court" },
  { id: "space", name: "Space", scene: "A quiet mission" },
  { id: "animals", name: "Animals", scene: "On the trail" },
];

const PARTS: Record<number, string> = {
  2: "halves",
  3: "thirds",
  4: "fourths",
  5: "fifths",
  6: "sixths",
  8: "eighths",
  10: "tenths",
};

export function partWord(den: number): string {
  return PARTS[den] ?? `equal parts`;
}

export type FractionPair = { a: number; b: number; den: number };

export type ThemedStem = {
  stem: string;
  hint: string;
  scene: string;
  fractions: FractionPair | null;
};

/**
 * Rewrites a pre-written stem into an interest setting.
 * Numbers and the operation stay the same. Only the story changes.
 */
export function themeStem(
  stem: string,
  interest: string | null | undefined,
  name: string,
): ThemedStem {
  const theme = themeFor(interest);
  const who = name.trim() || "You";
  const like = stem.match(/^What is (\d+)\/(\d+) \+ (\d+)\/(\d+)\?$/);
  if (like && like[2] === like[4]) {
    const a = Number(like[1]);
    const den = Number(like[2]);
    const b = Number(like[3]);
    return {
      stem: fractionStory(theme.id, who, a, b, den),
      hint: `Both parts are ${partWord(den)}. Add the tops, ${a} + ${b}, and keep the ${den} on the bottom.`,
      scene: fractionScene(theme.id),
      fractions: { a, b, den },
    };
  }

  const stickers = stem.match(
    /^(\w+) has (\d+) stickers and gets (\d+) more\. How many stickers now\?$/,
  );
  if (stickers) {
    return {
      stem: joinStory(theme.id, who, stickers[2]!, stickers[3]!),
      hint: "The amounts are joining. Add them.",
      scene: theme.scene,
      fractions: null,
    };
  }

  const grapes = stem.match(/^There are (\d+) grapes\. (\d+) get eaten\. How many are left\?$/);
  if (grapes) {
    return {
      stem: leaveStory(theme.id, who, grapes[1]!, grapes[2]!),
      hint: "Some are going away. Subtract.",
      scene: theme.scene,
      fractions: null,
    };
  }

  const times = stem.match(/^What is (\d+) × (\d+)\?$/);
  if (times) {
    return {
      stem: timesStory(theme.id, who, times[1]!, times[2]!),
      hint: "These are equal groups. Multiply.",
      scene: theme.scene,
      fractions: null,
    };
  }

  const sum = stem.match(/^What is ([\d,]+) \+ ([\d,]+)\?$/);
  if (sum) {
    return {
      stem: joinStory(theme.id, who, sum[1]!, sum[2]!),
      hint: "The amounts are joining. Add them.",
      scene: theme.scene,
      fractions: null,
    };
  }

  const diff = stem.match(/^What is ([\d,]+) - ([\d,]+)\?$/);
  if (diff) {
    return {
      stem: leaveStory(theme.id, who, diff[1]!, diff[2]!),
      hint: "Some are going away. Subtract.",
      scene: theme.scene,
      fractions: null,
    };
  }

  const round = stem.match(/^Round ([\d,]+) to the nearest (ten|hundred)\.$/);
  if (round) {
    return {
      stem: `${who} has a score of ${round[1]}. Round it to the nearest ${round[2]}.`,
      hint: `Look at the next digit, then round to the nearest ${round[2]}.`,
      scene: theme.scene,
      fractions: null,
    };
  }

  const shaded = stem.match(
    /^A bar is split into (\d+) equal parts\. (\d+) parts? (?:is|are) shaded\. What fraction is shaded\?$/,
  );
  if (shaded) {
    const den = Number(shaded[1]);
    const numerator = Number(shaded[2]);
    return {
      stem: shadedStory(theme.id, who, numerator, den),
      hint: `Count the shaded parts, then write that over ${den}.`,
      scene: theme.scene,
      fractions: null,
    };
  }

  return {
    stem,
    hint: "Read it once more and decide what the question is asking you to find.",
    scene: theme.scene,
    fractions: null,
  };
}

export function childHint(themedHint: string, explanation: string): string {
  if (!themedHint.startsWith("Read it once more")) return themedHint;
  const first = explanation.split(/(?<=[.!])\s+/)[0]?.trim();
  return first || themedHint;
}

function fractionScene(id: InterestId): string {
  if (id === "sports") return "Free Throw Friday";
  if (id === "space") return "Fuel check";
  if (id === "gaming") return "Level up";
  return "Feature";
}

function fractionStory(id: InterestId, name: string, a: number, b: number, den: number): string {
  if (id === "sports") {
    return `${name} practiced free throws for ${a}/${den} of an hour, then ${b}/${den} of an hour more. How much of an hour did ${name} practice?`;
  }
  if (id === "space") {
    return `${name} used ${a}/${den} of a fuel tank, then ${b}/${den} of the tank more. How much of the tank was used?`;
  }
  if (id === "gaming") {
    return `${name} finished ${a}/${den} of a level, then ${b}/${den} of the level more. How much of the level is finished?`;
  }
  return `${name} watched ${a}/${den} of a movie, then ${b}/${den} of the movie more. How much of the movie did ${name} watch?`;
}

function joinStory(id: InterestId, name: string, a: string, b: string): string {
  if (id === "sports") return `${name} scored ${a} points and then ${b} more. How many points is that?`;
  if (id === "space") return `${name} counted ${a} stars and then ${b} more. How many stars is that?`;
  if (id === "gaming") return `${name} earned ${a} points and then ${b} more. How many points is that?`;
  return `${name} collected ${a} tickets and then ${b} more. How many tickets is that?`;
}

function timesStory(id: InterestId, name: string, a: string, b: string): string {
  if (id === "sports") return `${name} scored ${a} points in each of ${b} games. How many points is that?`;
  if (id === "space") return `There are ${a} stars in each of ${b} pictures. How many stars is that?`;
  if (id === "gaming") return `Each level gives ${a} coins. ${name} finishes ${b} levels. How many coins is that?`;
  return `Each reel has ${a} frames. There are ${b} reels. How many frames is that?`;
}

function leaveStory(id: InterestId, name: string, a: string, b: string): string {
  if (id === "sports") return `There are ${a} minutes left in the game. ${b} go by. How many minutes are left?`;
  if (id === "space") return `The crew packed ${a} snacks. They eat ${b}. How many snacks are left?`;
  if (id === "gaming") return `A level has ${a} coins. ${name} spends ${b}. How many coins are left?`;
  return `A reel has ${a} frames. ${b} already played. How many frames are left?`;
}

function shadedStory(id: InterestId, name: string, numerator: number, den: number): string {
  const part = numerator === 1 ? "part is" : "parts are";
  if (id === "sports") {
    return `A court diagram is split into ${den} equal parts. ${name} shades ${numerator}. What fraction is shaded?`;
  }
  if (id === "space") {
    return `A planet map is split into ${den} equal parts. ${numerator} ${part} shaded. What fraction is shaded?`;
  }
  if (id === "gaming") {
    return `A level map is split into ${den} equal parts. ${numerator} ${part} cleared. What fraction is cleared?`;
  }
  return `A movie strip is split into ${den} equal parts. ${numerator} ${part} shaded. What fraction is shaded?`;
}
