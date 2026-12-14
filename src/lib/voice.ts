/**
 * Read-aloud for the demo. Screens call speak() and stop().
 * A later build can register pre-recorded files with setNarrationAudio.
 * No paid speech service is called from here.
 */

export const SPEECH_RATE = 0.95;
export const SPEECH_PITCH = 1.0;
export const SENTENCE_PAUSE_MS = 280;

export const PREFERRED_VOICES = [
  "Microsoft Ava Online (Natural)",
  "Microsoft Jenny Online (Natural)",
  "Microsoft Aria Online (Natural)",
  "Microsoft Emma Online (Natural)",
  "Ava (Premium)",
  "Ava (Enhanced)",
  "Zoe (Premium)",
  "Zoe (Enhanced)",
  "Allison (Enhanced)",
  "Samantha (Enhanced)",
  "Samantha",
  "Google US English",
] as const;

export const NOVELTY_VOICES = [
  "Albert",
  "Bad News",
  "Bahh",
  "Bells",
  "Boing",
  "Bubbles",
  "Cellos",
  "Fred",
  "Junior",
  "Ralph",
  "Trinoids",
  "Whisper",
  "Zarvox",
  "Superstar",
  "Grandpa",
] as const;

const FEMALE_NAMES = /\b(ava|jenny|aria|emma|zoe|allison|samantha|susan|karen|victoria|serena|moira|fiona|samantha)\b/i;
const NATURAL = /natural|premium|enhanced|neural/i;

export type VoiceLike = { name: string; lang: string; default?: boolean };

export function isNoveltyVoice(name: string): boolean {
  return NOVELTY_VOICES.some((banned) => name.toLowerCase() === banned.toLowerCase());
}

export function chooseVoice<T extends VoiceLike>(voices: T[]): T | null {
  const usable = voices.filter((voice) => !isNoveltyVoice(voice.name));
  for (const name of PREFERRED_VOICES) {
    const match = usable.find((voice) => voice.name === name);
    if (match) return match;
  }
  const english = usable.filter((voice) => /^en([-_]|$)/i.test(voice.lang));
  const us = english.filter((voice) => /en[-_]?us/i.test(voice.lang));
  const neural = us.find((voice) => NATURAL.test(voice.name));
  if (neural) return neural;
  const named = us.find((voice) => FEMALE_NAMES.test(voice.name));
  if (named) return named;
  return us.find((voice) => voice.default) ?? english.find((voice) => voice.default) ?? us[0] ?? english[0] ?? usable.find((voice) => voice.default) ?? usable[0] ?? null;
}

const SMALL = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

export function numberWords(value: number): string {
  if (value < 20) return SMALL[value] ?? String(value);
  if (value < 100) {
    const ten = Math.floor(value / 10);
    const one = value % 10;
    return one === 0 ? TENS[ten]! : `${TENS[ten]}-${SMALL[one]}`;
  }
  return String(value);
}

const DENOMINATORS: Record<number, [string, string]> = {
  2: ["half", "halves"],
  3: ["third", "thirds"],
  4: ["fourth", "fourths"],
  5: ["fifth", "fifths"],
  6: ["sixth", "sixths"],
  8: ["eighth", "eighths"],
  10: ["tenth", "tenths"],
};

function fractionWords(numerator: number, denominator: number): string {
  const pair = DENOMINATORS[denominator];
  const top = numberWords(numerator);
  if (!pair) return `${top} over ${numberWords(denominator)}`;
  return `${top} ${numerator === 1 ? pair[0] : pair[1]}`;
}

/** Turns math notation into words a person would say. Digits stay in times facts. */
export function readMath(text: string): string {
  let spoken = text.replace(/●/g, " dot ");
  spoken = spoken.replace(/\$(\d+)\.(\d{2})/g, (_, dollars, cents) => {
    const dollarCount = Number(dollars);
    const centCount = Number(cents);
    const dollarWords = `${numberWords(dollarCount)} ${dollarCount === 1 ? "dollar" : "dollars"}`;
    if (centCount === 0) return dollarWords;
    return `${dollarWords} and ${numberWords(centCount)} ${centCount === 1 ? "cent" : "cents"}`;
  });
  spoken = spoken.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, hour, minutes) => {
    const hourCount = Number(hour);
    const minuteCount = Number(minutes);
    if (minuteCount === 0) return `${numberWords(hourCount)} o'clock`;
    if (minuteCount < 10) return `${numberWords(hourCount)} oh ${numberWords(minuteCount)}`;
    return `${numberWords(hourCount)} ${numberWords(minuteCount)}`;
  });
  spoken = spoken.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (_, numerator, denominator) => fractionWords(Number(numerator), Number(denominator)));
  spoken = spoken.replace(/(\d)\s*[×x]\s*(\d)/g, "$1 times $2");
  spoken = spoken.replace(/=/g, " equals ");
  return spoken.replace(/\s+/g, " ").trim();
}

/** Short pieces so Chrome does not cut an utterance off after about 15 seconds. */
export function speechParts(text: string): string[] {
  const spoken = readMath(text);
  const sentences = spoken.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((part) => part.trim()).filter(Boolean) ?? [spoken];
  const parts: string[] = [];
  for (const sentence of sentences) {
    const words = sentence.split(/\s+/);
    if (words.length <= 24) parts.push(sentence);
    else {
      for (let index = 0; index < words.length; index += 24) parts.push(words.slice(index, index + 24).join(" "));
    }
  }
  return parts.length > 0 ? parts : [spoken];
}

type AudioLookup = (text: string) => string | null | Promise<string | null>;
let narrationAudio: AudioLookup = () => null;

/** Register a lookup for cached audio files. Returns null until one is added. */
export function setNarrationAudio(lookup: AudioLookup) {
  narrationAudio = lookup;
}

let generation = 0;
let playing: HTMLAudioElement | null = null;

export function stop() {
  generation += 1;
  playing?.pause();
  playing = null;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !window.speechSynthesis) return Promise.resolve([]);
  const synth = window.speechSynthesis;
  const ready = synth.getVoices();
  if (ready.length > 0) return Promise.resolve(ready);
  return new Promise((resolve) => {
    const finish = () => {
      const list = synth.getVoices();
      if (list.length === 0) return;
      synth.removeEventListener("voiceschanged", finish);
      resolve(list);
    };
    synth.addEventListener("voiceschanged", finish);
    window.setTimeout(() => {
      synth.removeEventListener("voiceschanged", finish);
      resolve(synth.getVoices());
    }, 700);
  });
}

function utter(text: string, voice: SpeechSynthesisVoice | null, mine: number) {
  return new Promise<void>((resolve) => {
    if (mine !== generation || typeof window === "undefined" || !window.speechSynthesis) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = SPEECH_RATE;
    utterance.pitch = SPEECH_PITCH;
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "en-US";
    }
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    window.speechSynthesis.speak(utterance);
  });
}

export async function speak(text: string) {
  stop();
  const mine = generation;
  const url = await narrationAudio(text);
  if (mine !== generation) return;
  if (url && typeof Audio !== "undefined") {
    const audio = new Audio(url);
    playing = audio;
    await new Promise<void>((resolve) => {
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      void audio.play().catch(() => resolve());
    });
    return;
  }
  const voice = chooseVoice(await loadVoices());
  const parts = speechParts(text);
  for (let index = 0; index < parts.length; index += 1) {
    if (mine !== generation) return;
    await utter(parts[index]!, voice, mine);
    if (index < parts.length - 1) await wait(SENTENCE_PAUSE_MS);
  }
}

export async function selectedVoiceName(): Promise<string> {
  const voice = chooseVoice(await loadVoices());
  return voice?.name ?? "browser default";
}
