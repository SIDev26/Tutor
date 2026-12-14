"use client";

import { useEffect, useRef, useState } from "react";
import { CalmPanel } from "@/components/CalmPanel";
import { RichMath } from "@/components/RichMath";
import { StepMark } from "@/components/StepMark";
import { ThemeArt } from "@/components/ThemeArt";
import { childHint, themeFor, type FractionPair, type InterestId } from "@/lib/interest";

type Choice = { id: string; text: string };

type Question = {
  mode: "question";
  nickname: string;
  remainingSec: number;
  attemptId: string;
  stem: string;
  hint: string;
  fractions: FractionPair | null;
  themeId: InterestId;
  themeName: string;
  scene: string;
  calmRetry: boolean;
  grade: number;
  skillTitle: string;
  kidIntro: string;
  choices: Choice[];
  answered: number;
  maxItems: number | null;
  kind: string;
  reason: string;
};

type Done = {
  mode: "done";
  nickname: string;
  kind: string;
  answered: number;
  correctCount: number;
  reason: string;
};

type Feedback = {
  correct: boolean;
  explanation: string;
  correctChoiceId: string;
  selectedChoiceId: string | null;
  missStreak: number;
  enterCalm: boolean;
};

export function SessionPlayer() {
  const [data, setData] = useState<Question | Done | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [calm, setCalm] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const started = useRef(0);
  const finishing = useRef(false);
  const expired = useRef(false);

  async function load() {
    const response = await fetch("/api/child-session", { cache: "no-store" });
    const json = (await response.json()) as Question | Done | { error?: string };
    if (!response.ok || !("mode" in json)) {
      setError("error" in json ? json.error ?? "The session could not load." : "The session could not load.");
      return;
    }
    setData(json);
    setFeedback(null);
    setCalm(false);
    setHintOpen(false);
    setError(null);
    started.current = Date.now();
  }

  useEffect(() => {
    void load();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (data?.mode === "question") {
      setDeadline(Date.now() + data.remainingSec * 1000);
    }
  }, [data]);

  const remaining = deadline === null ? null : Math.max(0, Math.round((deadline - now) / 1000));

  async function finish() {
    if (finishing.current) return;
    finishing.current = true;
    setBusy(true);
    await fetch("/api/child-session/finish", { method: "POST" });
    finishing.current = false;
    setBusy(false);
    await load();
  }

  useEffect(() => {
    if (data?.mode === "question" && remaining === 0 && !expired.current && !calm) {
      expired.current = true;
      void finish();
    }
  }, [remaining, data?.mode, calm]);

  async function choose(choiceId: string) {
    if (!data || data.mode !== "question" || feedback || busy) return;
    setBusy(true);
    const response = await fetch("/api/child-session/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        attemptId: data.attemptId,
        choiceId,
        responseMs: Date.now() - started.current,
      }),
    });
    const json = (await response.json()) as Feedback & { error?: string };
    setBusy(false);
    if (!response.ok) {
      if (response.status === 409) {
        await finish();
        return;
      }
      setError(json.error ?? "That answer did not save.");
      return;
    }
    setFeedback(json);
    if (json.enterCalm) setCalm(true);
  }

  async function retry(reason: "retry" | "calm") {
    if (!data || data.mode !== "question") return;
    setBusy(true);
    const response = await fetch("/api/child-session/retry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId: data.attemptId, reason }),
    });
    setBusy(false);
    if (!response.ok) {
      await load();
      return;
    }
    await load();
  }

  if (!data && !error) {
    return <p className="practice-loading">Getting the next question ready…</p>;
  }
  if (error && !data) {
    return (
      <div className="card practice-card">
        <p>{error}</p>
        <a className="btn mt-4" href="/child/unlock">Grown-up unlock</a>
      </div>
    );
  }
  if (!data || data.mode === "done") {
    const done = data as Done | null;
    return (
      <section className="card practice-card done-card">
        <StepMark state="mastery" size={72} />
        <p className="eyebrow">Hand the device back</p>
        <h1>Nice focus today{done?.nickname ? `, ${done.nickname}` : ""}.</h1>
        <p className="done-copy">
          {done?.answered
            ? `You worked on ${done.answered} question${done.answered === 1 ? "" : "s"}.`
            : "This session is finished."}{" "}
          A grown-up can see what got stronger.
        </p>
        <a className="btn" href="/child/unlock">Grown-up unlock</a>
      </section>
    );
  }

  const theme = themeFor(data.themeId);
  const questionNumber = data.answered + 1;
  const dotCount = Math.min(data.maxItems ?? 5, 8);
  const activeDot = Math.min(data.answered, dotCount - 1);

  if (calm && feedback) {
    return (
      <CalmPanel
        explanation={feedback.explanation || data.hint}
        fractions={data.fractions}
        busy={busy}
        retryLabel={data.kind === "PRACTICE" && data.reason !== "calm" ? "Try it again" : "Next question"}
        onRetry={() => {
          if (data.kind === "PRACTICE" && data.reason !== "calm") void retry("calm");
          else void load();
        }}
      />
    );
  }

  const hintText = childHint(data.hint, feedback?.explanation || data.hint);

  return (
    <section className="practice-screen">
      <div
        className="theme-strip"
        style={{ background: theme.tint, borderColor: theme.border, color: theme.ink }}
      >
        <ThemeArt id={theme.id} />
        <b>
          {theme.name} · {data.scene}
        </b>
        <span>Grade {data.grade}</span>
      </div>
      <div className="practice-top">
        <div className="practice-progress">
          <div className="progress-dots" aria-hidden="true">
            {Array.from({ length: dotCount }, (_, index) => (
              <i
                key={index}
                className={index < activeDot ? "done" : index === activeDot ? "current" : undefined}
                style={{ borderColor: theme.ink, background: index < activeDot ? theme.ink : undefined, boxShadow: index === activeDot ? "0 0 0 3px #c9dcfb" : undefined }}
              />
            ))}
          </div>
          <p>
            {data.kind === "DIAGNOSTIC" ? "Placement" : "Practice"} · Question {questionNumber}
            {data.maxItems ? ` of ${data.maxItems}` : ""}
          </p>
        </div>
        <StepMark state={feedback?.correct ? "mastery" : "ready"} size={42} />
      </div>
      <article className="problem-card">
        <p className="problem-tag">{data.skillTitle}</p>
        <p className="problem-stem">
          <RichMath text={data.stem} />
        </p>
      </article>
      {feedback && !feedback.correct && (
        <div className="retry-card" role="status">
          <div className="retry-icon" aria-hidden="true">
            <HintIcon />
          </div>
          <div>
            <b>Not yet. Here&apos;s a hint.</b>
            <span>{hintText}</span>
          </div>
        </div>
      )}
      {feedback?.correct && (
        <div className="right-card" role="status">
          <b>That&apos;s right.</b>
          <span>{feedback.explanation}</span>
        </div>
      )}
      <div className="choice-grid">
        {data.choices.map((choice) => {
          const picked = feedback?.selectedChoiceId === choice.id;
          const right = Boolean(feedback?.correct) && feedback?.correctChoiceId === choice.id;
          const className = right ? "choice right" : picked ? "choice picked" : "choice";
          return (
            <button
              key={choice.id}
              className={className}
              disabled={Boolean(feedback) || busy}
              onClick={() => void choose(choice.id)}
            >
              <RichMath text={choice.text} />
            </button>
          );
        })}
      </div>
      {!feedback && (
        hintOpen ? (
          <p className="hint-open">{hintText}</p>
        ) : (
          <button className="hint-button" type="button" onClick={() => setHintOpen(true)}>
            <HintIcon /> Show a hint
          </button>
        )
      )}
      {feedback?.correct && (
        <button className="btn practice-next" type="button" onClick={() => void load()} disabled={busy}>
          Next question
        </button>
      )}
      {feedback && !feedback.correct && data.kind === "PRACTICE" && (
        <button className="btn practice-next" type="button" onClick={() => void retry("retry")} disabled={busy}>
          Try again
        </button>
      )}
      {feedback && !feedback.correct && data.kind !== "PRACTICE" && (
        <button className="btn practice-next" type="button" onClick={() => void load()} disabled={busy}>
          Next question
        </button>
      )}
      {error && <p className="practice-error">{error}</p>}
      <div className="practice-foot">
        <button className="btn-quiet" type="button" onClick={() => void finish()} disabled={busy}>
          Finish for today
        </button>
        <a className="btn-quiet" href="/child/unlock">Grown-up unlock</a>
      </div>
    </section>
  );
}

function HintIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18h6M10 21.5h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" />
    </svg>
  );
}
