import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { TrustBanner } from "@/components/TrustBanner";

export default function DemoHubPage() {
  return (
    <>
      <PublicHeader />
      <main className="shell page-main demo-hub">
        <p className="example-pill">Example data</p>
        <h1>Try Saige as Leo, grade 4.</h1>
        <p className="lede">
          No account. Nothing you do here is saved. Leo is an example child, not a real student.
          The practice uses pre-written problems. The weekly note uses example numbers.
        </p>
        <TrustBanner />
        <div className="demo-grid">
          <article className="card demo-card">
            <h2>Child practice</h2>
            <p>Sports, Space, Gaming, or Movies. Miss twice and Calm Mode slows the same problem down.</p>
            <Link className="btn" href="/demo/practice">Start the example</Link>
          </article>
          <article className="card demo-card">
            <h2>Weekly Mastery Note</h2>
            <p>A two-minute parent note, and a Florida home-education portfolio summary you can print.</p>
            <Link className="btn" href="/demo/note">Open the note</Link>
          </article>
        </div>
        <p className="demo-foot">
          Ready to keep a real record? <Link href="/register">Create a parent account</Link>.
        </p>
      </main>
    </>
  );
}
