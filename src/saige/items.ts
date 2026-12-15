import { BENCHMARK_BY_CODE, type Benchmark, type Family } from "@/saige/benchmarks";
import { fractionText } from "@/saige/answers";

export type Level = "SUPPORT" | "STANDARD" | "APPLY";
export type ThemeId = "sports" | "space" | "gaming" | "movies";

export type Choice = {
  id: string;
  text: string;
  correct: boolean;
  misconception: string | null;
};

export type BuiltItem = {
  skillCode: string;
  level: Level;
  itemType: string;
  prompt: string;
  speak: string;
  theme: ThemeId;
  choices: Choice[];
  answer: string;
  hints: [string, string, string, string];
  visual: { kind: "fraction"; parts: number; shaded: number; extra?: number } | { kind: "none" };
  themed: boolean;
  listen: boolean;
};

const THEME_ACTIVITY: Record<ThemeId, string> = {
  sports: "free throws",
  space: "a fuel check",
  gaming: "a level",
  movies: "a movie",
};

function mulberry(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rand: () => number, min: number, max: number): number {
  return min + Math.floor(rand() * (max - min + 1));
}

function shuffle<T>(rand: () => number, items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function choicesFrom(correct: string, wrong: { text: string; misconception: string }[], deep: boolean): Choice[] {
  const unique = new Map<string, { text: string; misconception: string | null; correct: boolean }>();
  unique.set(correct, { text: correct, misconception: null, correct: true });
  for (const item of wrong) {
    if (!unique.has(item.text)) unique.set(item.text, { ...item, correct: false });
  }
  let n = 1;
  while (unique.size < 4) {
    const filler = `${correct}+${n}`;
    if (!unique.has(filler) && filler !== correct) {
      unique.set(filler, { text: filler, misconception: deep ? "nearby-value" : "nearby-value", correct: false });
    }
    n += 1;
    if (n > 12) break;
  }
  return [...unique.values()].slice(0, 4).map((item, index) => ({
    id: `c${index + 1}`,
    text: item.text,
    correct: item.correct,
    misconception: item.misconception,
  }));
}

function hints(skill: Benchmark, answer: string, nudge: string): BuiltItem["hints"] {
  return [
    nudge,
    `Use the model for ${skill.childTitle}. The answer is not shown yet.`,
    `The first step is done. Finish it. The result should be ${answer}.`,
    `Worked example: the answer is ${answer}. A new problem comes next.`,
  ];
}

function story(theme: ThemeId, name: string, text: string): string {
  const frame: Record<ThemeId, string> = {
    sports: `${name}'s scoreboard`,
    space: `${name}'s mission`,
    gaming: `${name}'s game`,
    movies: `${name}'s movie`,
  };
  return `${frame[theme]}: ${text}`;
}

export function buildItem(input: {
  code: string;
  level: Level;
  theme: ThemeId;
  name: string;
  seed: number;
  listen?: boolean;
}): BuiltItem {
  const skill = BENCHMARK_BY_CODE.get(input.code);
  if (!skill) throw new Error(`Unknown benchmark ${input.code}`);
  const rand = mulberry(input.seed);
  const deep = skill.grade === 3 || skill.grade === 4;
  const made = make(skill, input.level, input.theme, input.name, rand, deep);
  const ordered = shuffle(rand, made.choices);
  const answer = ordered.find((choice) => choice.correct)?.text ?? made.answer;
  return {
    ...made,
    choices: ordered.map((choice, index) => ({ ...choice, id: `c${index + 1}` })),
    answer,
    listen: input.listen ?? (skill.grade <= 2 || skill.family === "probe"),
    speak: made.prompt,
  };
}

function make(
  skill: Benchmark,
  level: Level,
  theme: ThemeId,
  name: string,
  rand: () => number,
  deep: boolean,
): Omit<BuiltItem, "listen" | "speak"> {
  const family = skill.family;
  if (family === "fraction_like" || (family === "fraction" && level === "APPLY" && skill.grade >= 4)) {
    return likeFraction(skill, level, theme, name, rand, deep);
  }
  if (family === "fraction_unlike") return unlikeFraction(skill, level, theme, name, rand, deep);
  if (family === "fraction_mul") return fractionTimes(skill, level, theme, name, rand, deep);
  if (family === "fraction_div") return fractionShare(skill, level, theme, name, deep);
  if (family === "fraction") return fractionMeaning(skill, level, theme, name, rand, deep);
  if (family === "decimal") return decimalItem(skill, level, theme, name, rand, deep);
  if (family === "mul") return product(skill, level, theme, name, rand, deep);
  if (family === "div") return quotient(skill, level, theme, name, rand, deep);
  if (family === "sub") return difference(skill, level, theme, name, rand, deep);
  if (family === "round") return rounding(skill, level, theme, name, rand, deep);
  if (family === "compare") return comparing(skill, level, theme, name, rand, deep);
  if (family === "place") return placeValue(skill, level, theme, name, rand, deep);
  if (family === "true_false") return truth(skill, level, theme, name, rand, deep);
  if (family === "even_odd") return parity(skill, theme, name, rand);
  if (family === "pattern") return patterning(skill, level, theme, name, rand);
  if (family === "time") return clock(skill, level, theme, name, rand);
  if (family === "money") return coins(skill, level, theme, name, rand, deep);
  if (family === "area" || family === "volume" || family === "perimeter") return measureShape(skill, level, theme, name, rand, deep);
  if (family === "order_ops") return operations(skill, theme, name);
  if (family === "probe") return probe(skill, name, rand);
  return addition(skill, level, theme, name, rand, deep);
}

function pack(
  skill: Benchmark,
  level: Level,
  theme: ThemeId,
  prompt: string,
  answer: string,
  wrong: { text: string; misconception: string }[],
  deep: boolean,
  nudge: string,
  visual: BuiltItem["visual"] = { kind: "none" },
  itemType = "multiple_choice",
  themed = level === "APPLY",
): Omit<BuiltItem, "listen" | "speak"> {
  return {
    skillCode: skill.code,
    level,
    itemType,
    prompt,
    theme,
    choices: choicesFrom(answer, wrong, deep),
    answer,
    hints: hints(skill, answer, nudge),
    visual,
    themed,
  };
}

function addition(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const span = skill.grade >= 4 ? 400 : skill.grade === 3 ? 80 : 20;
  const a = pick(rand, 2, span);
  const b = pick(rand, 2, Math.min(span, 30));
  const sum = a + b;
  const prompt = level === "APPLY"
    ? story(theme, name, `${name} scored ${a} and then ${b} more. How many in all?`)
    : level === "SUPPORT"
      ? `Count on from ${a}. What is ${a} + ${b}?`
      : `What is ${a} + ${b}?`;
  return pack(skill, level, theme, prompt, String(sum), [
    { text: String(sum - 1), misconception: "off-by-one" },
    { text: String(Math.abs(a - b)), misconception: "subtracted-instead" },
    { text: String(a + a), misconception: "doubled-one-addend" },
  ], deep, "The amounts are joining. Add them.");
}

function difference(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const a = pick(rand, 12, 40);
  const b = pick(rand, 2, 9);
  const prompt = level === "APPLY"
    ? story(theme, name, `There were ${a}. ${b} are used. How many are left?`)
    : `What is ${a} − ${b}?`;
  return pack(skill, level, theme, prompt, String(a - b), [
    { text: String(a + b), misconception: "added-instead" },
    { text: String(a - b - 1), misconception: "off-by-one" },
    { text: String(b), misconception: "answered-with-subtrahend" },
  ], deep, "Some are going away. Subtract.");
}

function product(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const a = pick(rand, 2, skill.grade >= 5 ? 12 : 9);
  const b = pick(rand, 2, 9);
  const prompt = level === "APPLY"
    ? story(theme, name, `${name} scored ${a} points in each of ${b} games. How many points is that?`)
    : `What is ${a} × ${b}?`;
  return pack(skill, level, theme, prompt, String(a * b), [
    { text: String(a + b), misconception: "added-instead" },
    { text: String(a * b + a), misconception: "extra-group" },
    { text: String(Math.max(a, b)), misconception: "answered-with-factor" },
  ], deep, "These are equal groups. Multiply.", { kind: "none" }, level === "SUPPORT" ? "array_builder" : "multiple_choice");
}

function quotient(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const b = pick(rand, 2, 9);
  const q = pick(rand, 2, 9);
  const a = b * q;
  const prompt = level === "APPLY"
    ? story(theme, name, `${a} points are shared by ${b} players. How many does each player get?`)
    : `What is ${a} ÷ ${b}?`;
  return pack(skill, level, theme, prompt, String(q), [
    { text: String(a - b), misconception: "subtracted-instead" },
    { text: String(q + 1), misconception: "off-by-one" },
    { text: String(b), misconception: "answered-with-divisor" },
  ], deep, "Split into equal groups. Divide.");
}

function likeFraction(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const den = pick(rand, 3, 8);
  const a = pick(rand, 1, den - 2);
  const b = pick(rand, 1, den - a);
  const answer = fractionText(a + b, den);
  const activity = THEME_ACTIVITY[theme];
  const prompt = level === "APPLY" || level === "STANDARD"
    ? `${name} practiced ${activity} for ${a}/${den} of an hour, then ${b}/${den} of an hour more. How much of an hour in all?`
    : `What is ${a}/${den} + ${b}/${den}?`;
  return pack(skill, level, theme, prompt, answer, [
    { text: `${a + b}/${den * 2}`, misconception: "added-denominators" },
    { text: `${a}/${den}`, misconception: "ignored-second-fraction" },
    { text: `${a * b}/${den}`, misconception: "multiplied-numerators" },
  ], deep, `Both parts are the same size. Add the tops, ${a} + ${b}, and keep the ${den}.`, {
    kind: "fraction",
    parts: den,
    shaded: a,
    extra: b,
  }, "fraction_model", true);
}

function unlikeFraction(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const a = 1;
  const b = 2;
  const c = 1;
  const d = 4;
  const answer = "3/4";
  const prompt = level === "SUPPORT"
    ? "What is 1/2 + 1/4? The model shows halves and fourths."
    : story(theme, name, `${name} used ${a}/${b} of a tank, then ${c}/${d} more. How much of the tank was used?`);
  return pack(skill, level, theme, prompt, answer, [
    { text: "2/6", misconception: "added-denominators" },
    { text: "1/4", misconception: "ignored-first-fraction" },
    { text: "2/4", misconception: "did-not-convert" },
  ], deep, "Rename 1/2 as 2/4, then add the tops.", { kind: "fraction", parts: 4, shaded: 2, extra: 1 }, "fraction_model", true);
}

function fractionTimes(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const whole = pick(rand, 2, 4);
  const den = pick(rand, 2, 5);
  const answer = fractionText(whole, den);
  const prompt = story(theme, name, `${name} does ${whole} groups of 1/${den}. How much is that?`);
  return pack(skill, level, theme, prompt, answer, [
    { text: `1/${den * whole}`, misconception: "divided-instead" },
    { text: `${whole}/${den * whole}`, misconception: "scaled-denominator" },
    { text: String(whole + den), misconception: "added-instead" },
  ], deep, `Multiply the whole number by the top. ${whole} × 1 = ${whole}, and the bottom stays ${den}.`, { kind: "fraction", parts: den, shaded: Math.min(whole, den) }, "fraction_model", true);
}

function fractionShare(skill: Benchmark, level: Level, theme: ThemeId, name: string, deep: boolean) {
  const prompt = story(theme, name, `${name} shares 1/2 of a snack bar with 2 friends equally, including ${name}. What fraction does each person get? Wait: 1/2 split into 2 equal shares.`);
  const clean = story(theme, name, "One half is shared equally by 2. What fraction does each share get?");
  return pack(skill, level, theme, level === "SUPPORT" ? prompt : clean, "1/4", [
    { text: "1/2", misconception: "did-not-divide" },
    { text: "2/2", misconception: "inverted" },
    { text: "1/3", misconception: "wrong-share-count" },
  ], deep, "Splitting 1/2 into 2 equal shares makes 1/4.", { kind: "fraction", parts: 4, shaded: 1 }, "fraction_model", true);
}

function fractionMeaning(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const den = pick(rand, 2, 8);
  const num = pick(rand, 1, den - 1);
  const answer = `${num}/${den}`;
  const prompt = level === "APPLY"
    ? story(theme, name, `A bar is split into ${den} equal parts. ${num} are shaded. What fraction is shaded?`)
    : `What fraction is ${num} shaded part${num === 1 ? "" : "s"} out of ${den}?`;
  return pack(skill, level, theme, prompt, answer, [
    { text: `${den}/${num}`, misconception: "inverted-fraction" },
    { text: `${num}/${den + 1}`, misconception: "wrong-denominator" },
    { text: `1/${den}`, misconception: "unit-only" },
  ], deep, "The bottom counts all equal parts. The top counts the shaded parts.", { kind: "fraction", parts: den, shaded: num }, "fraction_model", level === "APPLY");
}

function decimalItem(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const a = pick(rand, 1, 9);
  const b = pick(rand, 1, 9);
  const sum = ((a + b) / 10).toFixed(1);
  const prompt = level === "APPLY"
    ? story(theme, name, `${name} spent 0.${a} dollars and then 0.${b} dollars. How many dollars is that?`)
    : `What is 0.${a} + 0.${b}?`;
  return pack(skill, level, theme, prompt, sum, [
    { text: `0.${a}${b}`, misconception: "concatenated-digits" },
    { text: (Math.max(0, a + b - 10) / 10).toFixed(1), misconception: "dropped-regroup" },
    { text: `${a + b}`, misconception: "ignored-decimal" },
  ], deep, "Line up the decimal points, then add the tenths.", { kind: "none" }, "decimal_grid", level === "APPLY");
}

function rounding(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const n = pick(rand, 11, 89);
  const nearest = Math.round(n / 10) * 10;
  const other = nearest > n ? nearest - 10 : nearest + 10;
  const prompt = level === "APPLY"
    ? story(theme, name, `The score is ${n}. Round it to the nearest 10.`)
    : `Round ${n} to the nearest 10.`;
  return pack(skill, level, theme, prompt, String(nearest), [
    { text: String(other), misconception: "rounded-wrong-way" },
    { text: String(n), misconception: "did-not-round" },
    { text: String(Math.floor(n / 10)), misconception: "dropped-ones" },
  ], deep, "Look at the ones digit. 5 or more rounds up.");
}

function comparing(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const a = pick(rand, 20, 80);
  const b = a + pick(rand, 3, 15);
  const prompt = story(theme, name, `Which number is greater, ${a} or ${b}?`);
  return pack(skill, level, theme, prompt, String(b), [
    { text: String(a), misconception: "chose-smaller" },
    { text: "They are equal", misconception: "called-equal" },
    { text: String(a + b), misconception: "added-instead" },
  ], deep, "Compare the tens first, then the ones.");
}

function placeValue(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const hundreds = pick(rand, 1, 9);
  const tens = pick(rand, 1, 9);
  const ones = pick(rand, 0, 9);
  const number = hundreds * 100 + tens * 10 + ones;
  const prompt = story(theme, name, `The scoreboard shows ${number}. What is the value of the ${tens}?`);
  return pack(skill, level, theme, prompt, String(tens * 10), [
    { text: String(tens), misconception: "digit-not-value" },
    { text: String(hundreds * 100), misconception: "wrong-place" },
    { text: String(ones), misconception: "ones-place" },
  ], deep, "The tens digit tells how many tens. Multiply it by 10.");
}

function truth(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const a = pick(rand, 2, 9);
  const b = pick(rand, 2, 9);
  const trueEq = rand() > 0.5;
  const right = trueEq ? a + b : a + b + 1;
  const prompt = `Is this equation true? ${a} + ${b} = ${right}`;
  return pack(skill, level, theme, story(theme, name, prompt), trueEq ? "True" : "Not true", [
    { text: trueEq ? "Not true" : "True", misconception: "flipped-truth" },
    { text: String(a + b), misconception: "answered-with-sum" },
    { text: String(right), misconception: "answered-with-right-side" },
  ], deep, "Compute the left side, then compare.", { kind: "none" }, "true_not_true", true);
}

function parity(skill: Benchmark, theme: ThemeId, name: string, rand: () => number) {
  const n = pick(rand, 2, 40);
  const answer = n % 2 === 0 ? "Even" : "Odd";
  return pack(skill, "STANDARD", theme, story(theme, name, `Is ${n} even or odd?`), answer, [
    { text: answer === "Even" ? "Odd" : "Even", misconception: "flipped-parity" },
    { text: "Both", misconception: "both" },
    { text: "Neither", misconception: "neither" },
  ], false, "If it can be split into pairs with none left over, it is even.");
}

function patterning(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number) {
  const start = pick(rand, 2, 8);
  const step = pick(rand, 2, 5);
  const seq = [start, start + step, start + step * 2];
  return pack(skill, level, theme, story(theme, name, `The pattern is ${seq.join(", ")}, … What comes next?`), String(start + step * 3), [
    { text: String(start + step * 2), misconception: "repeated-last" },
    { text: String(start + step * 3 + 1), misconception: "off-by-one" },
    { text: String(step), misconception: "answered-with-step" },
  ], skill.grade >= 3, `The pattern adds ${step} each time.`);
}

function clock(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number) {
  const hour = pick(rand, 1, 12);
  const minute = [0, 5, 10, 15, 30][pick(rand, 0, 4)]!;
  const label = `${hour}:${String(minute).padStart(2, "0")}`;
  return pack(skill, level, theme, story(theme, name, `The mission clock shows ${label}. What time is it?`), label, [
    { text: `${minute}:${String(hour).padStart(2, "0")}`, misconception: "swapped-hands" },
    { text: `${hour}:${String((minute + 5) % 60).padStart(2, "0")}`, misconception: "off-by-five" },
    { text: `${hour + 1}:${String(minute).padStart(2, "0")}`, misconception: "next-hour" },
  ], false, "The short hand is the hour. The long hand counts minutes by fives.", { kind: "none" }, "clock", true);
}

function coins(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const quarters = pick(rand, 1, 3);
  const dimes = pick(rand, 0, 3);
  const total = quarters * 25 + dimes * 10;
  return pack(skill, level, theme, story(theme, name, `${name} has ${quarters} quarter${quarters === 1 ? "" : "s"} and ${dimes} dime${dimes === 1 ? "" : "s"}. How many cents is that?`), String(total), [
    { text: String(quarters + dimes), misconception: "counted-coins" },
    { text: String(quarters * 10 + dimes * 25), misconception: "swapped-values" },
    { text: String(total + 5), misconception: "off-by-nickel" },
  ], deep, "A quarter is 25 cents. A dime is 10 cents.", { kind: "none" }, "money", true);
}

function measureShape(skill: Benchmark, level: Level, theme: ThemeId, name: string, rand: () => number, deep: boolean) {
  const length = pick(rand, 2, 9);
  const width = pick(rand, 2, 6);
  if (skill.family === "perimeter") {
    const answer = String(2 * (length + width));
    return pack(skill, level, theme, story(theme, name, `A court is ${length} by ${width}. What is the perimeter?`), answer, [
      { text: String(length * width), misconception: "used-area" },
      { text: String(length + width), misconception: "added-two-sides" },
      { text: String(length * 2), misconception: "one-pair" },
    ], deep, "Add all four sides, or double the length and the width.", { kind: "none" }, "shape_canvas", true);
  }
  if (skill.family === "volume") {
    const height = pick(rand, 2, 4);
    return pack(skill, level, theme, story(theme, name, `A bin is ${length} by ${width} by ${height} cubes. What is the volume?`), String(length * width * height), [
      { text: String(length * width), misconception: "forgot-height" },
      { text: String(length + width + height), misconception: "added-edges" },
      { text: String(length * width * height + 1), misconception: "off-by-one" },
    ], deep, "Volume is length × width × height.", { kind: "none" }, "unit_cubes_3d", true);
  }
  return pack(skill, level, theme, story(theme, name, `A floor is ${length} by ${width}. What is the area?`), String(length * width), [
    { text: String(2 * (length + width)), misconception: "used-perimeter" },
    { text: String(length + width), misconception: "added-sides" },
    { text: String(length * width + length), misconception: "extra-row" },
  ], deep, "Area of a rectangle is length × width.", { kind: "none" }, "area_model", true);
}

function operations(skill: Benchmark, theme: ThemeId, name: string) {
  return pack(skill, "STANDARD", theme, story(theme, name, "What is 2 + 3 × 4?"), "14", [
    { text: "20", misconception: "left-to-right" },
    { text: "24", misconception: "multiplied-all" },
    { text: "9", misconception: "added-only" },
  ], true, "Multiply before you add. 3 × 4 is 12, then add 2.", { kind: "none" }, "expression_tiles", true);
}

function probe(skill: Benchmark, name: string, rand: () => number) {
  const count = pick(rand, 3, 10);
  const answer = String(count);
  return pack(skill, "STANDARD", "sports", `${"●".repeat(count)}\nHow many dots, ${name}?`, answer, [
    { text: String(count - 1), misconception: "skipped-one" },
    { text: String(count + 1), misconception: "counted-extra" },
    { text: "10", misconception: "stopped-at-ten" },
  ], false, "Tap one object for each count.", { kind: "none" }, "tap_count", false);
}

export const LEVELS: Level[] = ["SUPPORT", "STANDARD", "APPLY"];

export function templateCount(code: string): number {
  const skill = BENCHMARK_BY_CODE.get(code);
  if (!skill || skill.phase !== "P0") return 0;
  return skill.grade === 3 || skill.grade === 4 ? 4 : 3;
}

export function coverageRow(code: string): {
  code: string;
  grade: number;
  phase: string;
  templates: number;
  family: Family;
  themed: boolean;
  distractors: boolean;
} {
  const skill = BENCHMARK_BY_CODE.get(code);
  if (!skill) throw new Error(code);
  return {
    code,
    grade: skill.grade,
    phase: skill.phase,
    templates: templateCount(code),
    family: skill.family,
    themed: skill.phase === "P0",
    distractors: skill.grade === 3 || skill.grade === 4,
  };
}
