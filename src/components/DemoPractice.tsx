"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalmPanel } from "@/components/CalmPanel";
import { StepMark } from "@/components/StepMark";
import { ThemeArt } from "@/components/ThemeArt";
import { shouldEnterCalm } from "@/lib/calm";
import { THEMES, type FractionPair, type InterestId } from "@/lib/interest";

type DemoProblem = {
  theme: InterestId;
  scene: string;
  tag: string;
  stem: string;
  hint: string;
  choices: { id: string; text: string }[];
  correctId: string;
  fractions: FractionPair | null;
  explanation: string;
};

const PROBLEMS: DemoProblem[] = [
  {
    theme: "sports",
    scene: "Free Throw Friday",
    tag: "Fractions · Add like parts",
    stem: "Leo practiced free throws for 2/5 of an hour, then 1/5 of an hour more. How much of an hour did he practice?",
    hint: "Both parts are fifths. Add the tops, 2 + 1, and keep the 5 on the bottom.",
    choices: [
      { id: "a", text: "2/10" },
      { id: "b", text: "3/5" },
      { id: "c", text: "3/10" },
      { id: "d", text: "4/5" },
    ],
    correctId: "b",
    fractions: { a: 2, b: 1, den: 5 },
    explanation: "Both parts are fifths. Add the tops, 2 + 1, and keep the 5 on the bottom. That is 3/5.",
  },
  {
    theme: "space",
    scene: "Fuel check",
    tag: "Fractions · Add like parts",
    stem: "Leo used 1/4 of a fuel tank, then 2/4 of the tank more. How much of the tank was used?",
    hint: "Both parts are fourths. Add the tops, 1 + 2, and keep the 4 on the bottom.",
    choices: [
      { id: "a", text: "3/8" },
      { id: "b", text: "2/4" },
      { id: "c", text: "3/4" },
      { id: "d", text: "1/4" },
    ],
    correctId: "c",
    fractions: { a: 1, b: 2, den: 4 },
    explanation: "The bottoms match, so add the tops. 1 + 2 = 3. The fraction is 3/4.",
  },
  {
    theme: "gaming",
    scene: "Level up",
    tag: "Fractions · Add like parts",
    stem: "Leo finished 2/6 of a level, then 1/6 of the level more. How much of the level is finished?",
    hint: "Both parts are sixths. Add the tops, 2 + 1, and keep the 6 on the bottom.",
    choices: [
      { id: "a", text: "3/12" },
      { id: "b", text: "2/6" },
      { id: "c", text: "3/6" },
      { id: "d", text: "1/6" },
    ],
    correctId: "c",
    fractions: { a: 2, b: 1, den: 6 },
    explanation: "Add the tops only. 2 + 1 = 3, and the bottom stays 6.",
  },
  {
    theme: "movies",
    scene: "Feature",
    tag: "Fractions · Add like parts",
    stem: "Leo watched 1/8 of a movie, then 2/8 of the movie more. How much of the movie did Leo watch?",
    hint: "Both parts are eighths. Add the tops, 1 + 2, and keep the 8 on the bottom.",
    choices: [
      { id: "a", text: "3/16" },
      { id: "b", text: "2/8" },
      { id: "c", text: "3/8" },
      { id: "d", text: "1/8" },
    ],
    correctId: "c",
    fractions: { a: 1, b: 2, den: 8 },
    explanation: "The parts are the same size. 1 + 2 = 3, so the movie watched is 3/8.",
  },
];

export function DemoPractice() {
  const [themeId, setThemeId] = useState<InterestId>("sports");
  const order = useMemo(() => {
    const first = PROBLEMS.findIndex((problem) => problem.theme === themeId);
    if (first <= 0) return PROBLEMS;
    return [...PROBLEMS.slice(first), ...PROBLEMS.slice(0, first)];
  }, [themeId]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const [calm, setCalm] = useState(false);
  const [retried, setRetried] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [done, setDone] = useState(false);

  const problem = order[index] ?? order[0]!;
  const theme = THEMES[problem.theme];
  const correct = picked === problem.correctId;
  const showFeedback = picked !== null && !calm;

  function resetCard() {
    setPicked(null);
    setHintOpen(false);
    setCalm(false);
    setRetried(false);
  }

  function choose(id: string) {
    if (picked || calm) return;
    setPicked(id);
    if (id === problem.correctId) {
      setMisses(0);
      return;
    }
    const nextMisses = misses + 1;
    setMisses(nextMisses);
    if (shouldEnterCalm(nextMisses)) setCalm(true);
  }

  function nextProblem() {
    if (index >= order.length - 1) {
      setDone(true);
      return;
    }
    setIndex((value) => value + 1);
    setMisses(0);
    resetCard();
  }

  function tryAgain() {
    if (!retried) {
      setRetried(true);
      setPicked(null);
      setCalm(false);
      setHintOpen(false);
      return;
    }
    nextProblem();
  }

  if (done) {
    return (
      <section className="card practice-card done-card">
        <StepMark state="mastery" size={72} />
        <p className="example-pill">Example data</p>
        <h1>Nice focus, Leo.</h1>
        <p className="done-copy">
          This practice used example problems for Leo, grade 4. Nothing was saved to an account.
        </p>
        <Link className="btn" href="/demo/note">See the weekly note</Link>
      </section>
    );
  }

  return (
    <section className="practice-screen">
      <p className="example-banner">
        Example data · Leo · Grade 4
        <Link href="/demo/note">Weekly note</Link>
      </p>
      <div className="theme-switch" role="group" aria-label="Interest theme">
        {(Object.keys(THEMES) as InterestId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={id === themeId ? "on" : undefined}
            onClick={() => {
              setThemeId(id);
              setIndex(0);
              setMisses(0);
              resetCard();
              setDone(false);
            }}
          >
            {THEMES[id].name}
          </button>
        ))}
      </div>
      {calm ? (
        <CalmPanel
          explanation={problem.explanation}
          fractions={problem.fractions}
          retryLabel={retried ? "Next question" : "Try it again"}
          onRetry={tryAgain}
        />
      ) : (
        <>
          <div className="theme-strip" style={{ background: theme.tint, borderColor: theme.border, color: theme.ink }}>
            <ThemeArt id={theme.id} />
            <b>
              {theme.name} · {problem.scene}
            </b>
            <span>Grade 4</span>
          </div>
          <div className="practice-top">
            <div className="practice-progress">
              <div className="progress-dots" aria-hidden="true">
                {order.map((item, dot) => (
                  <i
                    key={item.theme}
                    className={dot < index ? "done" : dot === index ? "current" : undefined}
                    style={{
                      borderColor: theme.ink,
                      background: dot < index ? theme.ink : undefined,
                      boxShadow: dot === index ? "0 0 0 3px #c9dcfb" : undefined,
                    }}
                  />
                ))}
              </div>
              <p>
                Question {index + 1} of {order.length}
              </p>
            </div>
            <StepMark state={showFeedback && correct ? "mastery" : "ready"} size={42} />
          </div>
          <article className="problem-card">
            <p className="problem-tag">{problem.tag}</p>
            <p className="problem-stem">{problem.stem}</p>
          </article>
          {showFeedback && !correct && (
            <div className="retry-card" role="status">
              <div className="retry-icon" aria-hidden="true">!</div>
              <div>
                <b>Not yet. Here&apos;s a hint.</b>
                <span>{problem.hint}</span>
              </div>
            </div>
          )}
          {showFeedback && correct && (
            <div className="right-card" role="status">
              <b>That&apos;s right.</b>
              <span>{problem.explanation}</span>
            </div>
          )}
          <div className="choice-grid">
            {problem.choices.map((choice) => {
              const isPicked = picked === choice.id;
              const isRight = correct && choice.id === problem.correctId;
              const className = isRight ? "choice right" : isPicked ? "choice picked" : "choice";
              return (
                <button key={choice.id} className={className} type="button" disabled={picked !== null} onClick={() => choose(choice.id)}>
                  {choice.text}
                </button>
              );
            })}
          </div>
          {!picked && (
            hintOpen ? (
              <p className="hint-open">{problem.hint}</p>
            ) : (
              <button className="hint-button" type="button" onClick={() => setHintOpen(true)}>
                Show a hint
              </button>
            )
          )}
          {picked && correct && (
            <button className="btn practice-next" type="button" onClick={nextProblem}>
              Next question
            </button>
          )}
          {picked && !correct && (
            <button
              className="btn practice-next"
              type="button"
              onClick={() => {
                setPicked(null);
                setHintOpen(false);
              }}
            >
              Try again
            </button>
          )}
        </>
      )}
    </section>
  );
}
