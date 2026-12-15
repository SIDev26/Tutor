/**
 * Released grade 4 mathematics items from the NAEP Questions Tool
 * (https://www.nationsreportcard.gov/nqt). Percent-correct values are the
 * whole-number percentages that tool displays for all students.
 *
 * Jurisdictions: National public (NP), Florida (FL), Miami-Dade (XI).
 * Each sourceUrl opens the Questions Tool on that one question.
 *
 * Gap: no released grade 4 item about rounding to the nearest 10, 100, or
 * 1,000 has a published Miami-Dade percent. 1992-4M12 #2 and 2005-4M4 #9
 * predate Miami-Dade in TUDA, so they are not used. The place-value item
 * is the closest verified question for that skill.
 */

export type NaepJurisdiction = "nationalPublic" | "florida" | "miamiDade";

export type NaepReleasedItem = {
  questionId: string;
  naepId: string;
  itemTableId: number;
  year: number;
  alignedSkill: string;
  prompt: string;
  choices: string[] | null;
  /** Constructed-response items use the published "Correct" (full credit) percent. */
  fullCredit: boolean;
  preview: boolean;
  /** Official correct response. Used only so Leo can answer the question in the demo. */
  answer: string;
  hint: string;
  percentCorrect: Record<NaepJurisdiction, number>;
  sourceName: string;
  sourceUrl: string;
};

const NCES = "U.S. Department of Education, Institute of Education Sciences, National Center for Education Statistics, National Assessment of Educational Progress (NAEP), NAEP Questions Tool";

function source(year: number, bookmark: string): { sourceName: string; sourceUrl: string } {
  return {
    sourceName: `${NCES}, ${year} Mathematics Assessment, grade 4, all students`,
    sourceUrl: `https://www.nationsreportcard.gov/nqt/ETSBookmark?${bookmark}`,
  };
}

export const NAEP_RELEASED_ITEMS: NaepReleasedItem[] = [
  {
    questionId: "2013-4M3 #9",
    naepId: "M146001",
    itemTableId: 11655,
    year: 2013,
    alignedSkill: "Add like fractions",
    prompt: "2/5 + 3/5 + 4/5 =",
    choices: ["7/5", "8/5", "9/5", "9/15"],
    fullCredit: false,
    preview: true,
    answer: "9/5",
    hint: "Add the top numbers. The bottom number stays 5.",
    percentCorrect: { nationalPublic: 55, florida: 27, miamiDade: 28 },
    ...source(2013, "2013-4M3:9"),
  },
  {
    questionId: "2024-4M13 #3",
    naepId: "MACC04012N01E10",
    itemTableId: 90176,
    year: 2024,
    alignedSkill: "Multiply a 3-digit number by a 2-digit number",
    prompt: "A school bought 324 boxes of pencils. Each box contains 12 pencils. How many pencils did the school buy?",
    choices: null,
    fullCredit: true,
    preview: true,
    answer: "3888",
    hint: "Count 324 groups of 12.",
    percentCorrect: { nationalPublic: 36, florida: 41, miamiDade: 46 },
    ...source(2024, "2024-4M13:3"),
  },
  {
    questionId: "2024-4M13 #4",
    naepId: "MACC03997N01RK0",
    itemTableId: 90177,
    year: 2024,
    alignedSkill: "Value of a digit (place value)",
    prompt: "What is the value of the 5 in 2,517?",
    choices: ["Five thousand", "Five hundred", "Fifty", "Five"],
    fullCredit: false,
    preview: false,
    answer: "Five hundred",
    hint: "Look at the place the 5 sits in.",
    percentCorrect: { nationalPublic: 87, florida: 94, miamiDade: 94 },
    ...source(2024, "2024-4M13:4"),
  },
  {
    questionId: "2013-4M3 #1",
    naepId: "M145201",
    itemTableId: 11647,
    year: 2013,
    alignedSkill: "Multiply whole numbers",
    prompt: "4 × 50 × 9 =",
    choices: ["180", "360", "1,800", "3,600"],
    fullCredit: false,
    preview: false,
    answer: "1,800",
    hint: "Start with 4 times 50.",
    percentCorrect: { nationalPublic: 75, florida: 78, miamiDade: 82 },
    ...source(2013, "2013-4M3:1"),
  },
];

export const NAEP_COMPARE_LABEL =
  "Leo is an example child. Comparison uses released NAEP questions and published results for the same questions. Not an official NAEP score or a percentile rank.";

/** Example only. Not computed from the published percents. */
export const LEO_EXAMPLE_CORRECT = 3;

export function averageNumberCorrect(place: NaepJurisdiction): number {
  const sum = NAEP_RELEASED_ITEMS.reduce((total, item) => total + item.percentCorrect[place], 0);
  return sum / 100;
}

export type AverageBand = "Above average" | "At average" | "Below average";

function shown(value: number) {
  return Math.round(value * 100) / 100;
}

/** Compares a count correct with the average number correct. Not a percentile. */
export function averageBand(leoCorrect: number, average: number): AverageBand {
  const leo = shown(leoCorrect);
  const group = shown(average);
  if (leo > group) return "Above average";
  if (leo < group) return "Below average";
  return "At average";
}

/** Gap between Leo's count and the published average, using the same hundredths shown in the UI. */
export function gapFromAverage(leoCorrect: number, average: number): number {
  return shown(shown(leoCorrect) - shown(average));
}

export function gapPhrase(leoCorrect: number, average: number): string {
  const gap = gapFromAverage(leoCorrect, average);
  if (gap === 0) return "Leo is at the average";
  const amount = Math.abs(gap).toFixed(2);
  return gap > 0 ? `Leo is ${amount} above` : `Leo is ${amount} below`;
}
