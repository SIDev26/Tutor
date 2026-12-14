import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { WeeklyNote } from "@/components/WeeklyNote";
import { formatWhen } from "@/lib/labels";
import { formatPracticeTime, parentInsight, pickNoteSkills } from "@/lib/noteView";
import { readParent } from "@/server/auth";
import { childOverview, weeklyReportFor } from "@/server/learning";

export const dynamic = "force-dynamic";

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const parent = await readParent();
  if (!parent) redirect("/login");
  const { id } = await params;
  const overview = await childOverview(id);
  if (!overview || overview.child.parentId !== parent.sub) notFound();
  const report = await weeklyReportFor(id);
  if (!report) notFound();

  const nextTitles = report.report.nextSteps.map((step) => step.split(". ")[0] ?? step);
  const skills = pickNoteSkills(overview.skills, nextTitles);
  const insight = parentInsight({
    nickname: report.child.nickname,
    masteredTitle: skills.find((skill) => skill.state === "mastered")?.title ?? null,
    buildingTitle: skills.find((skill) => skill.state === "building")?.title ?? null,
    upNextTitle: skills.find((skill) => skill.state === "upnext")?.title ?? null,
    fallback: report.report.paragraphs[0] ?? report.report.headline,
  });
  const from = report.stats.from.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const to = formatWhen(report.stats.to);

  return (
    <main className="portfolio-page">
      <div className="no-print portfolio-actions">
        <Link className="btn-quiet" href={`/parent/children/${id}`}>Back to {report.child.nickname}</Link>
        <PrintButton label="Print Florida Portfolio PDF" />
        <Link className="btn-quiet" href={`/parent/children/${id}/record`}>Full portfolio</Link>
      </div>
      <WeeklyNote
        nickname={report.child.nickname}
        grade={report.child.grade}
        rangeLabel={`${from} – ${to}`}
        sessions={report.stats.sessions}
        problems={report.stats.answered}
        timeLabel={formatPracticeTime(report.stats.minutes)}
        skills={skills}
        insight={insight}
      />
      {report.report.paragraphs.length > 0 && (
        <section className="portfolio-extra">
          <h2>This week, in words</h2>
          {report.report.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      )}
      <div className="no-print mt-4 flex flex-wrap gap-2">
        <a className="btn-quiet" href={`/api/children/${id}/export?format=csv`}>Download CSV</a>
        <a className="btn-quiet" href={`/api/children/${id}/export?format=pdf`}>Download PDF file</a>
      </div>
    </main>
  );
}
