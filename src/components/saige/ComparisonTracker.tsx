"use client";

import { useState } from "react";
import { HONESTY_NOTE, PACING_YEAR, gradeMasteryView } from "@/saige/comparison";
import { DISTRICT_NAMES, figuresFor } from "@/saige/publicBenchmarks";

export function ComparisonTracker({
  childName,
  grade,
  mastered,
  example = false,
  today = "2026-12-14",
}: {
  childName: string;
  grade: number;
  mastered: number;
  example?: boolean;
  today?: string;
}) {
  const [district, setDistrict] = useState<(typeof DISTRICT_NAMES)[number] | "other">("Miami-Dade");
  const view = gradeMasteryView({ grade, mastered, today: new Date(`${today}T12:00:00Z`) });
  const nation = figuresFor("nation", grade);
  const state = figuresFor("florida", grade);
  const local = district === "other" ? [] : figuresFor("district", grade, district);

  return (
    <section className="compare" aria-label="Grade-level comparison">
      <header className="compare-head">
        <div>
          <p className="compare-kicker">Parent view{example ? " · Example data" : ""}</p>
          <h2>{childName} · Grade {grade}</h2>
        </div>
        {example && <span className="example-pill">Example data</span>}
      </header>
      <p className="compare-note">{HONESTY_NOTE}</p>
      <div className="compare-bars">
        <Bar
          label={`${childName}'s grade-level skills mastered`}
          detail={`${view.mastered} of ${view.total} B.E.S.T. benchmarks`}
          share={view.masteredShare}
          tone="leaf"
        />
        <Bar
          label="Saige pacing line for this date"
          detail={`${view.expected} of ${view.total}. Share of ${PACING_YEAR.label} that has passed. Not a published test figure.`}
          share={view.expectedShare}
          tone="amber"
        />
      </div>
      <h3>Nation</h3>
      <FigureList figures={nation} empty="NAEP tests grades 4 and 8 only. Data not available for this grade." />
      <h3>Florida</h3>
      <FigureList figures={state} empty="Data not available. FAST Mathematics PM3 in the 2026 packet starts at grade 3." />
      <h3>School district</h3>
      <label className="compare-select">
        <span>District</span>
        <select value={district} onChange={(event) => setDistrict(event.target.value as typeof district)}>
          {DISTRICT_NAMES.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
          <option value="other">Another district</option>
        </select>
      </label>
      {district === "other" ? (
        <p className="compare-missing">Data not available. The grade-level district workbook on the FLDOE 2026 results page was not loaded into this file. Miami-Dade, Broward, and Palm Beach are the districts with a checked grade-level figure.</p>
      ) : (
        <FigureList figures={local} empty="Data not available for this grade in the district table we checked." />
      )}
    </section>
  );
}

function FigureList({
  figures,
  empty,
}: {
  figures: { id: string; label: string; percent: number | null; year: string; sourceName: string; sourceUrl: string; note: string }[];
  empty: string;
}) {
  if (figures.length === 0 || figures.every((figure) => figure.percent === null)) {
    const source = figures[0];
    return (
      <p className="compare-missing">
        Data not available. {empty}
        {source ? (
          <>
            {" "}
            <a href={source.sourceUrl}>{source.sourceName}</a>, {source.year}.
          </>
        ) : null}
      </p>
    );
  }
  return (
    <div className="compare-bars">
      {figures.map((figure) =>
        figure.percent === null ? null : (
          <Bar
            key={figure.id}
            label={figure.label}
            detail={`${figure.sourceName}, ${figure.year}. ${figure.note}`}
            share={figure.percent / 100}
            tone="blue"
            sourceUrl={figure.sourceUrl}
            percentLabel={`${figure.percent}%`}
          />
        ),
      )}
    </div>
  );
}

function Bar({
  label,
  detail,
  share,
  tone,
  sourceUrl,
  percentLabel,
}: {
  label: string;
  detail: string;
  share: number;
  tone: "leaf" | "amber" | "blue";
  sourceUrl?: string;
  percentLabel?: string;
}) {
  const width = `${Math.round(Math.max(0, Math.min(1, share)) * 100)}%`;
  return (
    <article className="compare-row">
      <div className="compare-row-top">
        <span>{label}</span>
        <b>{percentLabel ?? width}</b>
      </div>
      <div className="compare-track" aria-hidden="true">
        <div className={tone} style={{ width }} />
      </div>
      <p>
        {detail}
        {sourceUrl ? (
          <>
            {" "}
            <a href={sourceUrl}>Source</a>
          </>
        ) : null}
      </p>
    </article>
  );
}
