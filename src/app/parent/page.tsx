import Link from "next/link";
import { redirect } from "next/navigation";
import { ComparisonTracker } from "@/components/saige/ComparisonTracker";
import { TrackVisit } from "@/components/saige/TrackVisit";
import { TrustBanner } from "@/components/TrustBanner";
import { worldIdFor, WORLD_CHOICES } from "@/lib/interest";
import { BENCHMARK_BY_CODE } from "@/saige/benchmarks";
import { prisma } from "@/server/db";
import { readParent } from "@/server/auth";
export const dynamic = "force-dynamic";

export default async function HouseholdPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string; created?: string }>;
}) {
  const parent = await readParent();
  if (!parent) redirect("/login");
  const params = await searchParams;
  const children = await prisma.child.findMany({
    where: { parentId: parent.sub },
    include: { states: true, alerts: { where: { readAt: null } }, saigeProgress: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <main>
      {params.created === "1" ? <TrackVisit event="account_created" /> : null}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">Household</h1>
          <p className="mt-1 text-[var(--muted)]">Each child has a nickname, a grade, a session length, and an interest theme. Nothing else is stored about them.</p>
        </div>
        <Link className="btn" href="/parent/children/new">Add a child</Link>
      </div>
      <div className="mt-5"><TrustBanner /></div>
      {params.deleted && <p className="note mt-4">That child&apos;s record was deleted.</p>}
      {children.length === 0 ? (
        <section className="card mt-6 p-6">
          <h2 className="font-serif text-2xl">No children yet</h2>
          <p className="mt-2 text-[var(--muted)]">Add a nickname and grade 2, 3, 4, or 5. Then start the placement check.</p>
        </section>
      ) : (
        <div className="mt-6 grid gap-4">
          {children.map((child) => {
            const gradeRows = child.saigeProgress.filter((row) => BENCHMARK_BY_CODE.get(row.skillCode)?.grade === child.grade);
            const mastered = gradeRows.filter((row) => row.state === "MASTERED").length;
            const progress = gradeRows.filter((row) => row.state !== "MASTERED" && row.state !== "NOT_STARTED").length;
            return (
              <article key={child.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h2 className="font-serif text-3xl">
                    <Link href={`/parent/children/${child.id}`}>{child.nickname}</Link>
                  </h2>
                  <p className="text-[var(--muted)]">Grade {child.grade} · {child.dailyMinutes} min · {WORLD_CHOICES.find((choice) => choice.id === worldIdFor(child.interest))?.name}</p>
                  <p className="mt-2 flex flex-wrap gap-2">
                    <span className="pill mastered">{mastered} mastered</span>
                    <span className="pill progress">{progress} in progress</span>
                    {child.alerts.length > 0 && <span className="pill">{child.alerts.length} alert{child.alerts.length === 1 ? "" : "s"}</span>}
                  </p>
                </div>
                <Link className="btn" href={`/parent/children/${child.id}`}>Open map</Link>
              </article>
            );
          })}
        </div>
      )}
      {children.map((child) => {
        const masteredCodes = child.saigeProgress.filter((row) => {
          const skill = BENCHMARK_BY_CODE.get(row.skillCode);
          return row.state === "MASTERED" && skill?.grade === child.grade;
        }).map((row) => row.skillCode);
        return (
          <ComparisonTracker
            key={`${child.id}-compare`}
            childName={child.nickname}
            grade={child.grade}
            masteredCodes={masteredCodes}
            startingMastered={child.startingMastered}
          />
        );
      })}
      <p className="mt-8 text-sm text-[var(--muted)]">
        Saige keeps this record on your account. Names, emails, and answers are not sent with analytics events.
      </p>
    </main>
  );
}
