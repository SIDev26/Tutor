import { PrintButton } from "@/components/PrintButton";
import { WeeklyNote } from "@/components/WeeklyNote";

const WEEK = {
  range: "Dec 7–Dec 13, 2026",
  sessions: 5,
  problems: 48,
  time: "1h 40m",
  mastered: 1,
};

type LevelLabel = "Above grade level" | "At grade level" | "Still building";

const STANDARDS: { code: string; title: string; level: LevelLabel }[] = [
  { code: "MA.4.FR.2.2", title: "Add and subtract like fractions", level: "At grade level" },
  { code: "MA.4.NSO.2.2", title: "Multiply up to 3 digits by 2 digits", level: "Still building" },
  { code: "MA.4.NSO.1.4", title: "Round to 10, 100, or 1,000", level: "Still building" },
];

function levelClass(level: LevelLabel) {
  if (level === "Above grade level") return "level above";
  if (level === "At grade level") return "level at";
  return "level building";
}

export function DemoParentDashboard({ compareHref = "#compare" }: { compareHref?: string }) {
  return (
    <div className="parent-dash">
      <p className="example-pill dash-span">Example data · Leo, grade 4</p>

      <div className="dash-col">
      <WeeklyNote
        nickname="Leo"
        grade={4}
        rangeLabel="Dec 7 – Dec 13, 2026"
        sessions={WEEK.sessions}
        problems={WEEK.problems}
        timeLabel={WEEK.time}
        skills={[
          { title: "Fractions", state: "mastered", detail: "At grade level", progress: 1 },
          { title: "Multi-digit multiplication", state: "building", detail: "Still building", progress: 0.6 },
          { title: "Rounding", state: "upnext", detail: "Still building", progress: 0.2 },
        ]}
        example
        insight="Leo adds fractions with the same denominator without hints. Multiplication of bigger numbers is still building. This is a practice note, not an evaluation outcome."
      />

      <section className="card dash-block" aria-label="What to tell Leo">
        <h2>What to tell Leo</h2>
        <ul className="tell-leo">
          <li>You stayed with the fraction problems this week. Five sessions is steady work.</li>
          <li>Ask him: when you multiply a three-digit number by a two-digit number, which part do you write first?</li>
          <li>Rounding is still in progress. One careful try tonight is enough.</li>
        </ul>
      </section>
      </div>

      <div className="dash-col">
      <section className="card dash-block" aria-label="This week">
        <h2>This week</h2>
        <p className="dash-range">{WEEK.range}</p>
        <div className="weekly-stats">
          <div>
            <b>{WEEK.time}</b>
            <span>time practiced</span>
          </div>
          <div>
            <b>{WEEK.problems}</b>
            <span>problems</span>
          </div>
          <div>
            <b>{WEEK.mastered}</b>
            <span>skills mastered</span>
          </div>
        </div>
        <p className="dash-note">{WEEK.sessions} sessions. Example data. Not a test score.</p>
      </section>

      <section className="card dash-block" aria-label="Progress by standard">
        <h2>Progress by Florida B.E.S.T. standard</h2>
        <ul className="standard-list">
          {STANDARDS.map((skill) => (
            <li key={skill.code}>
              <div>
                <b>{skill.title}</b>
                <span>{skill.code}</span>
              </div>
              <em className={levelClass(skill.level)}>{skill.level}</em>
            </li>
          ))}
        </ul>
        <p className="dash-link">
          <a href={compareHref}>See how Leo ranks</a>
        </p>
      </section>
      </div>

      <section className="card dash-block portfolio-extra dash-span">
        <h2>Florida home-education portfolio summary</h2>
        <p>
          Example data for Leo, grade 4. This is a practice record for a home-education portfolio. It is not a formal evaluation and not a score on a standardized test.
        </p>
        <table>
          <thead>
            <tr>
              <th>Standard</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {STANDARDS.map((skill) => (
              <tr key={skill.code}>
                <td>{skill.title}</td>
                <td>{skill.level}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="no-print portfolio-actions">
          <PrintButton label="Print or save the portfolio" />
        </div>
      </section>
    </div>
  );
}
