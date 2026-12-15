import { gradeMasteryView, paceLabel } from "@/saige/comparison";
import { exampleMasteredCodes, nextSkills } from "@/saige/plan";

export function HeroPreview() {
  const codes = exampleMasteredCodes(4, 14);
  const view = gradeMasteryView({ grade: 4, mastered: codes.length, today: new Date("2026-12-14T12:00:00Z") });
  const pace = paceLabel(view.mastered, view.expected);
  const upcoming = nextSkills(4, codes, 3);

  return (
    <aside className="hero-preview" aria-label="Example starting point report">
      <p className="example-pill">Example data</p>
      <p className="compare-kicker">Starting point</p>
      <h2>Leo · Grade 4</h2>
      <p className="hero-preview-line"><b>Secure so far.</b> Adding like fractions.</p>
      <p className="hero-preview-line"><b>Gap to close.</b> Multi-digit multiplication.</p>
      <div className="hero-preview-score">
        <div>
          <b>{view.mastered} of {view.total}</b>
          <span>grade-level skills mastered</span>
        </div>
        <span className={`pace pace-${pace.tone}`}>{pace.text}</span>
      </div>
      <p className="hero-preview-label">Next 3 skills</p>
      <ol className="next-skills">
        {upcoming.map((skill) => (
          <li key={skill.code}><b>{skill.childTitle}</b> <span>{skill.code}</span></li>
        ))}
      </ol>
      <p className="hero-preview-foot">Not a test score. The placement check takes under 15 minutes.</p>
    </aside>
  );
}
