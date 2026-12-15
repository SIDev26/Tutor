import { NAEP_GRADE_NOTE } from "@/saige/comparison";
import { PUBLIC_FIGURES } from "@/saige/publicBenchmarks";
import {
  LEO_EXAMPLE_CORRECT,
  NAEP_COMPARE_LABEL,
  NAEP_RELEASED_ITEMS,
  averageBand,
  averageNumberCorrect,
  type AverageBand,
  type NaepJurisdiction,
} from "@/demo/naepReleasedItems";

const PLACES: { key: NaepJurisdiction; label: string }[] = [
  { key: "nationalPublic", label: "National public" },
  { key: "florida", label: "Florida" },
  { key: "miamiDade", label: "Miami-Dade" },
];

/**
 * TODO: Miami-Dade grade 4 FAST Mathematics Level 3+ is omitted.
 * The official FLDOE district workbook could not be verified from fldoe.org.
 * Do not fill this in from a secondary summary.
 */
const MIAMI_DADE_OFFICIAL_PERCENT: number | null = null;

function published(id: string) {
  const figure = PUBLIC_FIGURES.find((item) => item.id === id);
  if (!figure || figure.percent === null) return null;
  return figure;
}

function ofTotal(value: number) {
  return `${value.toFixed(2)} of ${NAEP_RELEASED_ITEMS.length}`;
}

function bandClass(band: AverageBand) {
  if (band === "Above average") return "level above";
  if (band === "At average") return "level at";
  if (band === "Below average") return "level building";
  return "level building";
}

const LATER_ROWS = ["City", "School", "All Saige students"];

export function DemoCompare() {
  const florida = published("fast-state-g4");
  const nation = published("naep-g4-proficient");

  return (
    <div className="parent-dash">
      <section className="card dash-block" aria-label="How Leo ranks">
        <h2>How Leo ranks</h2>
        <p className="compare-label">{NAEP_COMPARE_LABEL}</p>
        <p className="leo-score">Leo: {LEO_EXAMPLE_CORRECT} of {NAEP_RELEASED_ITEMS.length} on the quick check</p>
        <ul className="rank-list">
          {PLACES.map((place) => {
            const average = averageNumberCorrect(place.key);
            const band = averageBand(LEO_EXAMPLE_CORRECT, average);
            const total = NAEP_RELEASED_ITEMS.length;
            return (
              <li key={place.key}>
                <div className="rank-row-head">
                  <b>{place.label}</b>
                  <span>{ofTotal(average)}</span>
                  <em className={bandClass(band)}>{band}</em>
                </div>
                <div className="rank-bar" aria-hidden="true">
                  <div className="rank-fill" style={{ width: `${(average / total) * 100}%` }} />
                  <div className="rank-mark" style={{ left: `${(LEO_EXAMPLE_CORRECT / total) * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="dash-note">
          The line on each bar marks that score. Average number correct adds the published percent-correct figures below, then divides by 100. Each question keeps its own year.
        </p>
      </section>

      <section className="card dash-block" aria-label="Coming as Saige grows">
        <h2>Coming as Saige grows</h2>
        <ul className="rank-locked">
          {LATER_ROWS.map((name) => (
            <li key={name}>
              <b>{name}</b>
              <span>Unlocks when enough families use Saige.</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card dash-block" aria-label="Sources">
        <h2>Sources</h2>
        <ul className="context-list">
          {NAEP_RELEASED_ITEMS.map((item) => (
            <li key={item.questionId}>
              <span>
                {item.questionId}, {item.year}. {item.alignedSkill}. National public {item.percentCorrect.nationalPublic}%, Florida {item.percentCorrect.florida}%, Miami-Dade {item.percentCorrect.miamiDade}%.
                {item.fullCredit ? " Percent scored Correct (full credit)." : ""}{" "}
                <a href={item.sourceUrl}>NAEP Questions Tool</a>
              </span>
            </li>
          ))}
        </ul>
        <p className="dash-note">
          No released grade 4 rounding question in the Questions Tool has a published Miami-Dade percent, so this check uses a place-value question for that skill.
        </p>
      </section>

      <section className="card dash-block" aria-label="Context, not a rank">
        <h2>Context, not a rank</h2>
        <p>
          These are public results for all students who took the test. They are not Leo&apos;s score, and they are not a percentile or a rank.
          Home-education students do not take these tests.
        </p>
        <p className="dash-note">{NAEP_GRADE_NOTE}</p>
        <ul className="context-list">
          {florida && (
            <li>
              Florida, {florida.year}: {florida.percent}% of 4th graders scored at grade level (Level 3+) on FAST math.{" "}
              <a href={florida.sourceUrl}>FLDOE</a>
            </li>
          )}
          <li>
            Miami-Dade, 2025–26: the official district figure is not shown.
            {MIAMI_DADE_OFFICIAL_PERCENT === null ? null : ` ${MIAMI_DADE_OFFICIAL_PERCENT}%.`}{" "}
            <a href="https://www.fldoe.org/accountability/assessments/k-12-student-assessment/results/2026.stml">FLDOE results</a>
          </li>
          {nation && (
            <li>
              Nation, {nation.year}: {nation.percent}% of 4th graders scored at or above NAEP Proficient.{" "}
              <a href={nation.sourceUrl}>NCES</a>
            </li>
          )}
        </ul>
      </section>
    </div>
  );
}
