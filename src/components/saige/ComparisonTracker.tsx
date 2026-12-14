"use client";

import { useState } from "react";
import { track } from "@/saige/analytics";
import { HONESTY_NOTE, NAEP_GRADE_NOTE, PACING_YEAR, gradeMasteryView, paceLabel } from "@/saige/comparison";
import { nextSkills } from "@/saige/plan";
import { DISTRICT_NAMES, figuresFor, type PublicFigure } from "@/saige/publicBenchmarks";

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
          <p className="compare-kicker">On track for grade level{example ? " · Example data" : ""}</p>
          <h2>{childName} · Grade {grade}</h2>
        </div>
        <span className={`pace pace-${pace.tone}`}>{pace.text}</span>
      </header>
      {example && <span className="example-pill">Example data</span>}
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
          <p>Saige&apos;s pacing assumption: the share of {PACING_YEAR.label} that has passed. Not a published test figure.</p>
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
        <h3>Nation</h3>
        <Sentences figures={figuresFor("nation", grade)} empty="NAEP tests grades 4 and 8 only. Data not available for this grade." />
        <h3>Florida</h3>
        <Sentences figures={figuresFor("florida", grade)} empty="Data not available. FAST Mathematics PM3 in the 2026 packet starts at grade 3." />
        <h3>School district</h3>
        <label className="compare-select">
          <span>District</span>
          <select value={district} onChange={(event) => setDistrict(event.target.value as typeof district)}>
            {DISTRICT_NAMES.map((name) => <option key={name} value={name}>{name}</option>)}
            <option value="other">Another district</option>
          </select>
        </label>
        {district === "other" ? (
          <p className="compare-missing">Data not available. The official FLDOE grade-level district workbook was not loaded. Miami-Dade, Broward, and Palm Beach are the districts with a checked figure.</p>
        ) : (
          <Sentences figures={figuresFor("district", grade, district)} empty="Data not available for this grade." />
        )}
      </details>
    </section>
  );
}

function Sentences({ figures, empty }: { figures: PublicFigure[]; empty: string }) {
  const known = figures.filter((figure) => figure.percent !== null);
  if (known.length === 0) {
    const source = figures[0];
    return (
      <p className="compare-missing">
        Data not available. {empty}
        {source ? <> <a href={source.sourceUrl}>{source.sourceName}</a>, {source.year}.</> : null}
      </p>
    );
  }
  return (
    <div>
      {known.map((figure) => (
        <p key={figure.id} className="compare-sentence">
          {figure.year}: {figure.percent}% {figure.label}. {figure.note} Source: <a href={figure.sourceUrl}>{figure.sourceName}</a>.
        </p>
      ))}
    </div>
  );
}
