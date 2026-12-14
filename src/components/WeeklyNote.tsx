import type { NoteSkill } from "@/lib/noteView";
import { StepMark } from "@/components/StepMark";

export function WeeklyNote({
  nickname,
  grade,
  rangeLabel,
  sessions,
  problems,
  timeLabel,
  skills,
  insight,
  example = false,
}: {
  nickname: string;
  grade: number;
  rangeLabel: string;
  sessions: number;
  problems: number;
  timeLabel: string;
  skills: NoteSkill[];
  insight: string;
  example?: boolean;
}) {
  return (
    <article className="weekly-note">
      <header className="weekly-top">
        <div className="weekly-brand">
          <StepMark size={30} />
          <span>Saige</span>
        </div>
        <span className="weekly-who">Parent view · {nickname}</span>
      </header>
      <h1>Weekly Mastery Note · Grade {grade}</h1>
      <p className="weekly-meta">
        {rangeLabel} · 2-minute read
        {example && <span className="example-pill">Example data</span>}
      </p>
      <div className="weekly-stats">
        <div>
          <b>{sessions}</b>
          <span>sessions</span>
        </div>
        <div>
          <b>{problems}</b>
          <span>problems tried</span>
        </div>
        <div>
          <b>{timeLabel}</b>
          <span>practice time</span>
        </div>
      </div>
      <p className="weekly-kicker">Skills this week</p>
      {skills.length === 0 ? (
        <p className="weekly-empty">No skills to list yet. A short diagnostic places the first ones.</p>
      ) : (
        skills.map((skill) => (
          <div className="weekly-skill" key={`${skill.state}-${skill.title}`}>
            <div className="weekly-skill-top">
              <span>{skill.title}</span>
              <span className={`weekly-state ${skill.state}`}>{skill.detail}</span>
            </div>
            <div className={`weekly-bar ${skill.state}`} aria-hidden="true">
              <div style={{ width: `${Math.round(skill.progress * 100)}%` }} />
            </div>
          </div>
        ))
      )}
      <div className="weekly-insight">
        <h2>Parent insight</h2>
        <p>{insight}</p>
      </div>
      <p className="weekly-foot">
        Saved to your Florida home-education portfolio · prints cleanly in black and white
      </p>
    </article>
  );
}
