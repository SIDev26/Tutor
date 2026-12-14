"use client";

import { useState } from "react";
import { calmSteps } from "@/lib/calm";
import type { FractionPair } from "@/lib/interest";
import { StepMark } from "@/components/StepMark";

export function CalmPanel({
  explanation,
  fractions,
  busy,
  retryLabel,
  onRetry,
}: {
  explanation: string;
  fractions: FractionPair | null;
  busy?: boolean;
  retryLabel: string;
  onRetry: () => void;
}) {
  const steps = calmSteps(explanation, fractions);
  const [index, setIndex] = useState(0);
  const last = index >= steps.length - 1;
  const shown = steps[index] ?? steps[0]!;

  return (
    <section className="calm-screen" aria-label="Calm Mode">
      <p className="calm-pill">
        <span className="calm-dot" aria-hidden="true" />
        Calm Mode
      </p>
      <div className="calm-mark">
        <StepMark state="calm" size={92} />
      </div>
      <div className="calm-copy">
        <h2>Let&apos;s take a breath and look at it together.</h2>
        <p>Same problem, one small step at a time.</p>
      </div>
      {fractions ? (
        <FractionModel pair={fractions} step={index} />
      ) : (
        <div className="calm-text-step">
          <p className="calm-step-label">{shown.label}</p>
          <p>{shown.text}</p>
        </div>
      )}
      <div className="calm-steps" aria-label="Steps">
        {steps.map((step, stepIndex) => (
          <span key={step.id} className={stepIndex === index ? "on" : undefined}>
            {step.label}
          </span>
        ))}
      </div>
      {fractions && <p className="calm-step-caption">{shown.text}</p>}
      <button
        className="btn calm-go"
        type="button"
        disabled={busy}
        onClick={() => {
          if (!last) {
            setIndex((value) => value + 1);
            return;
          }
          onRetry();
        }}
      >
        {last ? retryLabel : "Next step"}
        {last ? <span aria-hidden="true"> →</span> : null}
      </button>
    </section>
  );
}

function FractionModel({ pair, step }: { pair: FractionPair; step: number }) {
  const cells = Array.from({ length: pair.den }, (_, index) => {
    if (index < pair.a) return "teal";
    if (index < pair.a + pair.b) return "blue";
    return "empty";
  });
  const sum = pair.a + pair.b;
  const result = sum === pair.den ? "1" : `${sum}/${pair.den}`;
  return (
    <div className="fraction-card">
      <p className="fraction-cap">
        {pair.a}/{pair.den} + {pair.b}/{pair.den}
      </p>
      <div className="fraction-bar" style={{ gridTemplateColumns: `repeat(${pair.den}, 1fr)` }}>
        {cells.map((kind, index) => (
          <div key={index} className={kind}>
            1/{pair.den}
          </div>
        ))}
      </div>
      {step >= 1 && (
        <div className="fraction-breaks" style={{ gridTemplateColumns: `repeat(${pair.den}, 1fr)` }}>
          <div className="teal" style={{ gridColumn: `1 / span ${pair.a}` }} />
          <div className="blue" style={{ gridColumn: `${pair.a + 1} / span ${pair.b}` }} />
        </div>
      )}
      {step >= 1 && (
        <div className="fraction-labels" style={{ gridTemplateColumns: `repeat(${pair.den}, 1fr)` }}>
          <div className="teal" style={{ gridColumn: `1 / span ${pair.a}` }}>
            {pair.a}/{pair.den}
          </div>
          <div className="blue" style={{ gridColumn: `${pair.a + 1} / span ${pair.b}` }}>
            {pair.b}/{pair.den}
          </div>
        </div>
      )}
      {step >= 2 && (
        <p className="fraction-eqn">
          <span className="teal">
            {pair.a}/{pair.den}
          </span>
          {" + "}
          <span className="blue">
            {pair.b}/{pair.den}
          </span>
          {" = "}
          {result}
        </p>
      )}
    </div>
  );
}
