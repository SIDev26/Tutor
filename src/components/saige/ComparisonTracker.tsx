"use client";

import { useState } from "react";
import { track } from "@/saige/analytics";
import { HONESTY_NOTE, NAEP_GRADE_NOTE, gradeMasteryView, paceLabel } from "@/saige/comparison";
import { nextSkills } from "@/saige/plan";
import { DISTRICT_NAMES, benchmarkLine } from "@/saige/publicBenchmarks";

export function ComparisonTracker({
  childName,
  grade,
  masteredCodes,
  startingMastered = null,
  example = false,
  today = "2026-12-14",
}: {
  childName: string;
  grade: number;
  masteredCodes: string[];
  startingMastered?: number | null;
  example?: boolean;
  today?: string;
}) {
  const [district, setDistrict] = useState<(typeof DISTRICT_NAMES)[number] | "other">("Miami-Dade");
  const view = gradeMasteryView({ grade, mastered: masteredCodes.length, today: new Date(`${today}T12:00:00Z`) });
  const pace = paceLabel(view.mastered, view.expected);
  const upcoming = nextSkills(grade, masteredCodes, 3);
  const growth = startingMastered === null ? null : view.mastered - startingMastered;

  return (
    <section className="compare" aria-label="On track for grade level">
      <header className="compare-head">
        <div>
          <p className="compare-kicker">On track for grade level</p>
          <h2>{childName} · Grade {grade}</h2>
        </div>
        <span className={`pace pace-${pace.tone}`}>{pace.text}</span>
      </header>
      {example && <p className="example-pill">Example data</p>}
      <p className="compare-note">{HONESTY_NOTE}</p>
      <div className="compare-bars">
        <article className="compare-row">
          <div className="compare-row-top">
            <span>Skills mastered</span>
            <b>{view.mastered} of {view.total}</b>
          </div>
          <div className="compare-track" aria-hidden="true"><div className="leaf" style={{ width: `${Math.round(view.masteredShare * 100)}%` }} /></div>
          <p>Grade-level Florida B.E.S.T. benchmarks marked Mastered.</p>
        </article>
        <article className="compare-row">
          <div className="compare-row-top">
            <span>Expected by this point in the year</span>
            <b>{view.expected} of {view.total}</b>
          </div>
          <div className="compare-track" aria-hidden="true"><div className="amber" style={{ width: `${Math.round(view.expectedShare * 100)}%` }} /></div>
          <p>Based on how far we are into the school year.</p>
        </article>
      </div>
      <p className="compare-growth">
        {growth === null
          ? "Growth since the starting point: not recorded yet. The placement check sets that starting point."
          : `Growth since the starting point: ${growth >= 0 ? "+" : ""}${growth} grade-level skills${example ? " (example starting point)" : ""}.`}
      </p>
      <h3>Next 3 skills</h3>
      {upcoming.length === 0 ? <p className="compare-missing">No further grade-level skills are waiting on this map.</p> : (
        <ol className="next-skills">
          {upcoming.map((skill) => (
            <li key={skill.code}><b>{skill.childTitle}</b> <span>{skill.code}</span></li>
          ))}
        </ol>
      )}
      <details className="benchmark-panel" onToggle={(event) => { if (event.currentTarget.open) track("benchmarks_opened"); }}>
        <summary>See public benchmarks</summary>
        <p className="compare-note">{NAEP_GRADE_NOTE}</p>
        <BenchmarkSentence place="nation" grade={grade} />
        <BenchmarkSentence place="florida" grade={grade} />
        <label className="compare-select">
          <span>District</span>
          <select value={district} onChange={(event) => setDistrict(event.target.value as typeof district)}>
            {DISTRICT_NAMES.map((name) => <option key={name} value={name}>{name}</option>)}
            <option value="other">Another district</option>
          </select>
        </label>
        {district === "other" ? (
          <p className="compare-sentence">Another district: data not available. Miami-Dade, Broward, and Palm Beach are the districts with a published figure.</p>
        ) : (
          <BenchmarkSentence place="district" grade={grade} district={district} />
        )}
      </details>
    </section>
  );
}

function BenchmarkSentence({ place, grade, district }: { place: "nation" | "florida" | "district"; grade: number; district?: string }) {
  const line = benchmarkLine(place, grade, district);
  return (
    <p className="compare-sentence">
      {line.text} Source: <a href={line.sourceUrl}>{line.sourceLabel}</a>.
    </p>
  );
}
