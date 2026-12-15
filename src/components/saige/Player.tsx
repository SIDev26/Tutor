"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/saige/analytics";
import { CalmPanel } from "@/components/CalmPanel";
import { StepMark } from "@/components/StepMark";
import { ThemeArt } from "@/components/ThemeArt";
import { themeFor, worldIdFor, WORLD_CHOICES, type FractionPair, type WorldChoice } from "@/lib/interest";
import { answersMatch } from "@/saige/answers";
import { buildItem, type Level } from "@/saige/items";

type Choice = { id: string; text: string };

type Item = {
  mode: "item";
  attemptId?: string;
  prompt: string;
  choices: Choice[];
  skillTitle: string;
  theme: WorldChoice;
  listen: boolean;
  visual: { visual?: { kind: string; parts?: number; shaded?: number; extra?: number } };
  index: number;
  total: number;
  nickname: string;
  grade: number;
  answer?: string;
  hints?: string[];
};

const THEME_NAME = { tennis: "Tennis", space: "Space", animals: "Animals" } as const;

export function SaigePlayer({ demo = false, grade = 4, name = "Leo" }: { demo?: boolean; grade?: number; name?: string }) {
  const [item, setItem] = useState<Item | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; hint: string; calm: boolean } | null>(null);
  const [hintStep, setHintStep] = useState(0);
  const [hintText, setHintText] = useState<string | null>(null);
  const [done, setDone] = useState<{ minutes: number; answered: number; correct: number; kind?: string } | null>(null);
  const [seed, setSeed] = useState(1);
  const [theme, setTheme] = useState<WorldChoice>("tennis");
  const [misses, setMisses] = useState(0);
  const reported = useRef(false);

  async function loadLive() {
    const response = await fetch("/api/saige/play", { cache: "no-store" });
    const json = await response.json();
    if (json.mode === "done") {
      setDone({ minutes: json.minutes, answered: json.answered, correct: json.correct, kind: json.kind });
      setItem(null);
      return;
    }
    if (json.mode === "item") {
      setItem(json);
      setTheme(worldIdFor(json.theme));
      setPicked(null);
      setFeedback(null);
      setHintStep(0);
      setHintText(null);
    }
  }

  function loadDemo(nextSeed = seed, nextTheme = theme) {
    const codes = ["MA.4.FR.2.2", "MA.4.NSO.2.1", "MA.3.NSO.2.4", "MA.5.FR.2.1", "MA.2.NSO.2.3"];
    const code = codes[(nextSeed - 1) % codes.length]!;
    const level: Level = nextSeed % 3 === 0 ? "APPLY" : "STANDARD";
    const built = buildItem({ code, level, theme: nextTheme === "tennis" ? "sports" : "space", name, seed: nextSeed, listen: grade <= 2 });
    setItem({
      mode: "item",
      prompt: built.prompt,
      choices: built.choices.map((choice) => ({ id: choice.id, text: choice.text })),
      skillTitle: built.skillCode,
      theme: nextTheme,
      listen: built.listen,
      visual: { visual: built.visual.kind === "fraction" ? { kind: "fraction", parts: built.visual.parts, shaded: built.visual.shaded, extra: built.visual.extra } : { kind: "none" } },
      index: nextSeed,
      total: 5,
      nickname: name,
      grade,
      answer: built.answer,
      hints: built.hints,
    });
    setPicked(null);
    setFeedback(null);
    setHintStep(0);
    setHintText(null);
  }

  useEffect(() => {
    if (!done || reported.current) return;
    reported.current = true;
    if (demo) track("demo_complete");
    else if (done.kind === "DIAGNOSTIC") track("placement_complete");
  }, [done, demo]);

  useEffect(() => {
    if (demo) loadDemo(1, "tennis");
    else void loadLive();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo]);

  function speak() {
    if (!item || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(item.prompt.replace(/●/g, "dot ")));
  }

  useEffect(() => {
    if (item?.listen) speak();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.prompt]);

  async function choose(choiceId: string, text: string) {
    if (!item || picked) return;
    setPicked(choiceId);
    if (demo) {
      const correct = answersMatch(item.answer ?? "", text);
      const nextMisses = correct ? 0 : misses + 1;
      setMisses(nextMisses);
      setFeedback({ correct, hint: item.hints?.[0] ?? "Look again.", calm: nextMisses >= 2 });
      return;
    }
    const response = await fetch("/api/saige/play", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId: item.attemptId, choiceId }),
    });
    const json = await response.json();
    if (json.answer) setItem({ ...item, answer: json.answer });
    setFeedback({ correct: Boolean(json.correct), hint: json.hint ?? "Look again.", calm: Boolean(json.calm) });
  }

  async function showHint() {
    if (!item) return;
    if (demo) {
      const next = Math.min(hintStep, (item.hints?.length ?? 1) - 1);
      setHintText(item.hints?.[next] ?? null);
      setHintStep(next + 1);
      return;
    }
    const response = await fetch("/api/saige/play", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ intent: "hint", attemptId: item.attemptId }),
    });
    const json = await response.json();
    setHintText(json.hint ?? null);
    setHintStep(json.step ?? hintStep + 1);
  }

  function next() {
    if (demo) {
      if (seed >= 5) {
        setDone({ minutes: 15, answered: 5, correct: 5 - misses });
        setItem(null);
        return;
      }
      const nextSeed = seed + 1;
      setSeed(nextSeed);
      loadDemo(nextSeed, theme);
      return;
    }
    void loadLive();
  }

  if (done) {
    return (
      <section className="card practice-card done-card">
        <StepMark state="mastery" size={72} />
        <h1>Today&apos;s {done.minutes} minutes are done.</h1>
        <p className="done-copy">{name} tried {done.answered} problems. {done.correct} were correct. That is the end of this session.</p>
        <p className="done-copy">There is no extra round. A grown-up can see the map and the weekly note.</p>
        {demo ? <a className="btn" href="/demo/note">See the weekly note</a> : <a className="btn" href="/child/unlock">All done</a>}
      </section>
    );
  }

  if (!item) return <p className="practice-loading">Getting the next problem ready…</p>;

  const colors = themeFor(item.theme === "tennis" ? "sports" : item.theme === "animals" ? "gaming" : "space");
  const fraction: FractionPair | null = item.visual.visual?.kind === "fraction" && item.visual.visual.parts && item.visual.visual.shaded
    ? { a: item.visual.visual.shaded, b: item.visual.visual.extra ?? 0, den: item.visual.visual.parts }
    : null;

  if (feedback?.calm) {
    return (
      <CalmPanel
        explanation={feedback.hint}
        fractions={fraction && fraction.b > 0 ? fraction : null}
        retryLabel="Try it again"
        onRetry={() => {
          setFeedback(null);
          setPicked(null);
          setMisses(0);
          next();
        }}
      />
    );
  }

  return (
    <section className="practice-screen">
      {demo && (
        <p className="example-banner">Example data · {name} · Grade {grade}</p>
      )}
      <div className="theme-strip" style={{ background: colors.tint, borderColor: colors.border, color: colors.ink }}>
        <ThemeArt id={item.theme === "animals" ? "gaming" : item.theme === "tennis" ? "sports" : "space"} />
        <b>{THEME_NAME[item.theme]} · {item.skillTitle}</b>
        <span>Grade {item.grade}</span>
      </div>
      <div className="practice-top">
        <p>Question {item.index} of {item.total}</p>
        <StepMark state={feedback?.correct ? "mastery" : "ready"} size={42} />
      </div>
      <article className="problem-card">
        <p className="problem-stem" style={{ whiteSpace: "pre-wrap" }}>{item.prompt}</p>
      </article>
      {fraction && (
        <div className="fraction-bar" style={{ gridTemplateColumns: `repeat(${fraction.den}, 1fr)` }}>
          {Array.from({ length: fraction.den }, (_, index) => (
            <div key={index} className={index < fraction.a ? "teal" : index < fraction.a + fraction.b ? "blue" : "empty"}>1/{fraction.den}</div>
          ))}
        </div>
      )}
      {feedback && !feedback.correct && (
        <div className="retry-card" role="status">
          <div>
            <b>Not yet. Here&apos;s a hint.</b>
            <span>{feedback.hint}</span>
          </div>
        </div>
      )}
      {feedback?.correct && (
        <div className="right-card" role="status">
          <b>Yes. {item.answer}</b>
          <span>That answer is correct.</span>
        </div>
      )}
      <div className="choice-grid">
        {item.choices.map((choice) => {
          const isPicked = picked === choice.id;
          const showRight = Boolean(feedback?.correct) && choice.text === item.answer;
          return (
            <button key={choice.id} className={showRight ? "choice right" : isPicked ? "choice picked" : "choice"} type="button" disabled={Boolean(picked)} onClick={() => void choose(choice.id, choice.text)}>
              {choice.text}
            </button>
          );
        })}
      </div>
      {!feedback && (
        hintText ? <p className="hint-open">{hintText}</p> : <button className="hint-button" type="button" onClick={() => void showHint()}>Show a hint</button>
      )}
      <button className="hint-button" type="button" onClick={speak}>Listen</button>
      {feedback && <button className="btn practice-next" type="button" onClick={next}>{feedback.correct ? "Next" : "Try again"}</button>}
      {demo && (
        <div className="theme-switch" aria-label="Theme">
          {WORLD_CHOICES.map((choice) => (
            <button key={choice.id} type="button" className={choice.id === theme ? "on" : undefined} onClick={() => { setTheme(choice.id); loadDemo(seed, choice.id); }}>{choice.name}</button>
          ))}
        </div>
      )}
    </section>
  );
}
