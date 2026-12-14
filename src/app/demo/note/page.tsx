import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { WeeklyNote } from "@/components/WeeklyNote";

const EXAMPLE_SKILLS = [
  { title: "Fractions", state: "mastered" as const, detail: "Mastered", progress: 1 },
  { title: "Multi-digit Multiplication", state: "building" as const, detail: "Building · 3 of 5 steps", progress: 0.6 },
  { title: "Rounding & Estimation", state: "upnext" as const, detail: "Up next", progress: 0 },
];

export default function DemoNotePage() {
  return (
    <main className="shell page-main portfolio-page">
      <div className="no-print portfolio-actions">
        <Link className="btn-quiet" href="/demo">Back to the example</Link>
        <PrintButton label="Print Florida Portfolio PDF" />
      </div>
      <WeeklyNote
        nickname="Leo"
        grade={4}
        rangeLabel="Dec 7 – Dec 13, 2026"
        sessions={5}
        problems={48}
        timeLabel="1h 40m"
        skills={EXAMPLE_SKILLS}
        example
        insight="Leo now adds fractions with matching denominators without hints, so fractions are marked Mastered. Next week he'll practice multiplying 3-digit by 2-digit numbers using area models."
      />
      <section className="portfolio-extra">
        <h2>Florida home-education portfolio summary</h2>
        <p>
          Example data for Leo, grade 4. This is a practice record for a portfolio, not a formal
          evaluation and not a score on a standardized test. Confirm what an evaluator needs.
        </p>
        <table>
          <thead>
            <tr>
              <th>Skill</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fractions · add like denominators</td>
              <td>Mastered</td>
            </tr>
            <tr>
              <td>Multi-digit multiplication</td>
              <td>Building</td>
            </tr>
            <tr>
              <td>Rounding and estimation</td>
              <td>Up next</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}
