"use client";

import { useEffect, useState } from "react";
import { CalmPanel } from "@/components/CalmPanel";
import { StepMark } from "@/components/StepMark";
import { flavorPrompt } from "@/demo/flavor";
import { loadWorld, worldFromQuery } from "@/demo/worlds";
import type { WorldId } from "@/demo/worlds/types";
import { WORK_CARD } from "@/demo/worlds/types";
import { answersMatch } from "@/saige/answers";
import { buildItem, type Level, type ThemeId } from "@/saige/items";
import { speak, stop, selectedVoiceName } from "@/lib/voice";

const WORLDS: WorldId[] = ["tennis", "space", "animals"];

type Loaded = Awaited<ReturnType<typeof loadWorld>>;

function engineTheme(world: WorldId): ThemeId {
  return world === "space" || world === "animals" ? "space" : "sports";
}

export function DemoPlayer() {
  const [worldId, setWorldId] = useState<WorldId>("tennis");
  const [pack, setPack] = useState<Loaded | null>(null);
  const [seed, setSeed] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [choices, setChoices] = useState<{ id: string; text: string }[]>([]);
  const [answer, setAnswer] = useState("");
  const [hints, setHints] = useState<string[]>([]);
  const [skill, setSkill] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [hintStep, setHintStep] = useState(0);
  const [calm, setCalm] = useState(false);
  const [misses, setMisses] = useState(0);
  const [done, setDone] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [voiceName, setVoiceName] = useState<string | null>(null);
  const [fraction, setFraction] = useState<{ a: number; b: number; den: number } | null>(null);

  function load(nextSeed: number, world: WorldId) {
    const codes = ["MA.4.FR.2.2", "MA.4.NSO.2.1", "MA.3.NSO.2.4", "MA.5.FR.2.1", "MA.2.NSO.2.3"];
    const code = codes[(nextSeed - 1) % codes.length]!;
    const level: Level = nextSeed % 3 === 0 ? "APPLY" : "STANDARD";
    const built = buildItem({ code, level, theme: engineTheme(world), name: "Leo", seed: nextSeed, listen: false });
    setPrompt(flavorPrompt(world, built.prompt));
    setChoices(built.choices.map((choice) => ({ id: choice.id, text: choice.text })));
    setAnswer(built.answer);
    setHints(built.hints);
    setSkill(built.skillCode);
    setPicked(null);
    setCorrect(null);
    setHint(null);
    setHintStep(0);
    setCalm(false);
    setCelebrate(false);
    setFraction(built.visual.kind === "fraction" ? { a: built.visual.shaded, b: built.visual.extra ?? 0, den: built.visual.parts } : null);
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = worldFromQuery(params.get("theme"));
    setWorldId(initial);
    load(1, initial);
    if (params.get("voice") === "debug") void selectedVoiceName().then(setVoiceName);
    return () => stop();
  }, []);

  useEffect(() => {
    let cancel = false;
    void loadWorld(worldId).then((mod) => {
      if (!cancel) setPack(mod);
    });
    return () => {
      cancel = true;
    };
  }, [worldId]);

  useEffect(() => {
    if (!celebrate) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setCelebrate(false), reduced ? 400 : 1200);
    return () => window.clearTimeout(timer);
  }, [celebrate]);

  function chooseWorld(next: WorldId) {
    stop();
    setWorldId(next);
    const url = new URL(window.location.href);
    url.searchParams.set("theme", next);
    window.history.replaceState(null, "", url);
    load(seed, next);
    void speak(next === "tennis" ? "Tennis" : next === "space" ? "Space" : "Animals");
  }

  function choose(choiceId: string, text: string) {
    if (picked) return;
    setPicked(choiceId);
    const right = answersMatch(answer, text);
    const nextMisses = right ? 0 : misses + 1;
    setMisses(nextMisses);
    setCorrect(right);
    if (!right) setHint(hints[0] ?? "Look again.");
    if (nextMisses >= 2) setCalm(true);
    if (right) setCelebrate(true);
  }

  function goNext() {
    stop();
    setCelebrate(false);
    if (seed >= 5) {
      setDone(true);
      return;
    }
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    load(nextSeed, worldId);
  }

  if (!pack) return <p className="practice-loading">Getting the court ready…</p>;
  const { world, Icon, Scene, Dots, MapArt } = pack;

  if (done) {
    return (
      <section className="world-stage" style={{ background: world.tokens.background, "--world-primary": world.tokens.primary, "--world-secondary": world.tokens.secondary, "--world-accent": world.tokens.accent } as React.CSSProperties}>
        <Scene />
        <div className="world-work" style={{ background: WORK_CARD.background, color: WORK_CARD.ink }}>
          <StepMark state="mastery" size={72} />
          <h1>Today&apos;s 15 minutes are done.</h1>
          <p className="done-copy">Leo tried 5 problems. That is the end of this session.</p>
          <ul className="world-collect">
            {world.collectibles.map((item) => <li key={item.id}>{item.label}</li>)}
          </ul>
          <a className="btn" href="/demo">Back to the demo</a>
        </div>
      </section>
    );
  }

  if (calm && correct === false) {
    return (
      <CalmPanel
        explanation={hint ?? "Let's take a breath and look at it together."}
        fractions={fraction && fraction.b > 0 ? fraction : null}
        retryLabel="Try it again"
        onRetry={() => {
          setCalm(false);
          setPicked(null);
          setCorrect(null);
          setMisses(0);
        }}
      />
    );
  }

  return (
    <section className="world-stage" data-world={world.id} style={{ background: world.tokens.background, "--world-primary": world.tokens.primary, "--world-secondary": world.tokens.secondary, "--world-accent": world.tokens.accent } as React.CSSProperties}>
      <Scene />
      <header className="world-head">
        <Icon />
        <div>
          <p className="world-kicker" style={{ color: world.tokens.primary }}>{world.name}</p>
          <p className="world-encourage">{world.encouragement}</p>
        </div>
        <StepMark size={42} />
      </header>
      <Dots index={seed} total={5} />
      <MapArt />
      <div className="world-switch" role="group" aria-label="Theme">
        {WORLDS.map((id) => (
          <button key={id} type="button" className={id === worldId ? "on" : undefined} aria-pressed={id === worldId} onClick={() => chooseWorld(id)}>
            {id === "tennis" ? "Tennis" : id === "space" ? "Space" : "Animals"}
          </button>
        ))}
      </div>
      {voiceName && <p className="voice-debug">Voice: {voiceName}</p>}
      {celebrate && (
        <div className="world-celebrate" role="status">
          <b>{world.celebration}</b>
          <button type="button" onClick={() => setCelebrate(false)}>Skip</button>
        </div>
      )}
      <article className="world-work" style={{ background: WORK_CARD.background, color: WORK_CARD.ink }}>
        <p className="problem-tag">{skill}</p>
        <p className="problem-stem">{prompt}</p>
        {fraction && (
          <div className="fraction-bar" style={{ gridTemplateColumns: `repeat(${fraction.den}, 1fr)` }}>
            {Array.from({ length: fraction.den }, (_, index) => (
              <div key={index} className={index < fraction.a ? "teal" : index < fraction.a + fraction.b ? "blue" : "empty"}>1/{fraction.den}</div>
            ))}
          </div>
        )}
        {correct === false && hint && (
          <div className="retry-card" role="status">
            <b>Not yet. Here&apos;s a hint.</b>
            <span>{hint}</span>
          </div>
        )}
        {correct === true && <div className="right-card" role="status"><b>Yes. {answer}</b></div>}
        <div className="choice-grid">
          {choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              className={correct && choice.text === answer ? "choice right" : picked === choice.id ? "choice picked" : "choice"}
              disabled={Boolean(picked)}
              onClick={() => choose(choice.id, choice.text)}
            >
              {choice.text}
            </button>
          ))}
        </div>
        {correct === null && (
          hint ? <p className="hint-open">{hint}</p> : (
            <button className="hint-button" type="button" onClick={() => { setHint(hints[Math.min(hintStep, hints.length - 1)] ?? "Look again."); setHintStep((step) => step + 1); }}>Show a hint</button>
          )
        )}
        <button className="hint-button" type="button" onClick={() => void speak(prompt)}>Listen</button>
        {correct !== null && <button className="btn practice-next" type="button" onClick={goNext}>{correct ? "Next" : "Try again"}</button>}
      </article>
    </section>
  );
}
