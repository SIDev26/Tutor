import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { WeeklyNote } from "@/components/WeeklyNote";
import { DOMAIN_LABEL, DOMAIN_ORDER } from "@/content/skills";
import { confidencePercent, formatWhen, statusLabel } from "@/lib/labels";
import { formatPracticeTime, parentInsight, pickNoteSkills } from "@/lib/noteView";
import { readParent } from "@/server/auth";
import { childOverview, exportRows, weeklyReportFor } from "@/server/learning";

export const dynamic = "force-dynamic";

export default async function RecordPage({ params }: { params: Promise<{ id: string }> }) {
  const parent = await readParent();
  if (!parent) redirect("/login");
  const { id } = await params;
  const overview = await childOverview(id);
  if (!overview || overview.child.parentId !== parent.sub) notFound();
  const report = await weeklyReportFor(id);
  const exported = await exportRows(id);
  const recent = (exported?.rows ?? []).slice(-12).reverse();
  const nextTitles = report?.report.nextSteps.map((step) => step.split(". ")[0] ?? step) ?? [];
  const skills = pickNoteSkills(overview.skills, nextTitles);
  const insight = parentInsight({
    nickname: overview.child.nickname,
    masteredTitle: skills.find((skill) => skill.state === "mastered")?.title ?? null,
    buildingTitle: skills.find((skill) => skill.state === "building")?.title ?? null,
    upNextTitle: skills.find((skill) => skill.state === "upnext")?.title ?? null,
    fallback: report?.report.headline ?? "No practice is logged for this week yet.",
  });
  const from = report
    ? report.stats.from.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
    : "";
  const to = report ? formatWhen(report.stats.to) : "";

  return (
    <main className="portfolio-page">
      <div className="no-print portfolio-actions">
        <Link className="btn-quiet" href={`/parent/children/${id}`}>Back</Link>
        <PrintButton label="Print Florida Portfolio PDF" />
        <a className="btn-quiet" href={`/api/children/${id}/export?format=csv`}>CSV</a>
        <a className="btn-quiet" href={`/api/children/${id}/export?format=pdf`}>PDF file</a>
      </div>
      {report && (
        <WeeklyNote
          nickname={overview.child.nickname}
          grade={overview.child.grade}
          rangeLabel={`${from} – ${to}`}
          sessions={report.stats.sessions}
          problems={report.stats.answered}
          timeLabel={formatPracticeTime(report.stats.minutes)}
          skills={skills}
          insight={insight}
        />
      )}
      <section className="portfolio-extra">
        <h2>Florida home-education portfolio summary</h2>
        <p>
          {overview.child.nickname}, grade {overview.child.grade}. Nickname and grade only.
          This is a practice record, not a formal evaluation. Confirm what an evaluator needs.
          It prints in black and white.
        </p>
      </section>
      {DOMAIN_ORDER.map((domain) => (
        <section key={domain} className="portfolio-extra">
          <h2>{DOMAIN_LABEL[domain]}</h2>
          <table className="skill-table">
            <thead>
              <tr>
                <th>Skill</th>
                <th>Status</th>
                <th>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {overview.skills.filter((skill) => skill.domain === domain).map((skill) => (
                <tr key={skill.id}>
                  <td>
                    {skill.title}
                    <div>{skill.id}</div>
                  </td>
                  <td>{statusLabel(skill.status, skill.inferred)}</td>
                  <td>{confidencePercent(skill.pMastery)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <section className="portfolio-extra">
        <h2>Recent attempts</h2>
        {recent.length === 0 ? <p>No attempts yet.</p> : (
          <ul>
            {recent.map((row, index) => (
              <li key={index}>
                {row[0]} · {row[3]} · {row[8] === "yes" ? "correct" : "miss"}{row[9] ? ` · ${row[9]}` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
